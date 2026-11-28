import { randomBytes } from 'node:crypto';
import { createServer, request as httpRequest } from 'node:http';
import { connect } from 'node:net';
import type { Duplex } from 'node:stream';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { buildConnectedServiceCredentialRecord, sealAccountScopedBlobCiphertext } from '@happier-dev/protocol';
import { upsertEncryptedAccountSettingsV2 } from '../../src/testkit/accountSettings';
import { startConnectedServicesCodexDaemon, startFakeTokenServer, type StartedConnectedServicesCodexDaemonFixture } from '../../src/testkit/connectedServicesCodexDaemon';
import { startInstalledConnectedServicesDaemon } from '../../src/testkit/connectedServicesInstalledRuntime';
import { seedCliAuthForServer } from '../../src/testkit/cliAuth';
import type { StartedDaemon } from '../../src/testkit/daemon/daemon';
import { daemonControlPostJson } from '../../src/testkit/daemon/controlServerClient';
import { fakeClaudeEchoResponseText, fakeClaudeFixturePath, readFakeClaudeLogEvents, waitForFakeClaudeNativeAuthContract } from '../../src/testkit/fakeClaude';
import { fetchMessagesSince, fetchSessionV2 } from '../../src/testkit/sessions';
import { decryptLegacyBase64 } from '../../src/testkit/messageCrypto';
import { fetchChanges } from '../../src/testkit/changes';
import { startHttpRequestRecordingProxy, type HttpRequestRecordingProxy } from '../../src/testkit/httpRequestRecordingProxy';
import { createRunDirs } from '../../src/testkit/runDir';
import { enqueueSessionPromptForScenario, waitForSessionActive } from '../../src/testkit/providers/scenarios/sessionRuntime';
import { waitFor } from '../../src/testkit/timing';

const image = process.env.HAPPIER_TEST_INSTALLED_RELAY_IMAGE;
const cli = process.env.HAPPIER_TEST_INSTALLED_CLI;
const run = createRunDirs({ runLabel: 'installed-claude-preservation', logsDir: join(tmpdir(), 'membership-claude-preservation-logs') });

// Hold only after the complete response has arrived from the isolated upstream.
async function startCapturedProfileGate(targetBaseUrl: string) {
  const target = new URL(targetBaseUrl);
  let armed = false;
  let captured: { status: number; body: Buffer } | undefined;
  let release: (() => void) | undefined;
  const sockets = new Set<Duplex>();
  const server = createServer((req, res) => {
    const hold = armed && req.method === 'GET' && req.url?.split('?')[0] === '/v1/account/profile';
    if (hold) armed = false;
    const upstream = httpRequest({ hostname: target.hostname, port: target.port, path: req.url, method: req.method, headers: { ...req.headers, host: target.host } }, (response) => {
      if (!hold) { res.writeHead(response.statusCode ?? 502, response.headers); response.pipe(res); return; }
      const chunks: Buffer[] = [];
      response.on('data', (chunk: Buffer) => chunks.push(chunk));
      response.on('end', () => {
        const body = Buffer.concat(chunks);
        captured = { status: response.statusCode ?? 502, body };
        release = () => { if (!res.destroyed) { res.writeHead(response.statusCode ?? 502, response.headers); res.end(body); } };
      });
      response.on('error', () => res.destroy());
    });
    upstream.on('error', () => res.destroy());
    req.pipe(upstream);
  });
  server.on('connection', (socket) => { sockets.add(socket); socket.on('close', () => sockets.delete(socket)); });
  server.on('upgrade', (req, client, head) => {
    const upstream = connect(Number(target.port), target.hostname, () => {
      upstream.write(`${req.method} ${req.url} HTTP/${req.httpVersion}\r\n${req.rawHeaders.reduce((s, v, i) => s + (i % 2 ? `${v}\r\n` : `${v}: `), '')}\r\n`);
      if (head.length) upstream.write(head);
      client.pipe(upstream).pipe(client);
    });
    sockets.add(upstream); upstream.on('close', () => sockets.delete(upstream));
    upstream.on('error', () => client.destroy()); client.on('error', () => upstream.destroy());
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('Missing test gate address');
  return { baseUrl: `http://127.0.0.1:${address.port}`, arm: () => { armed = true; }, captured: () => captured, release: () => release?.(), stop: async () => { release?.(); for (const socket of sockets) socket.destroy(); await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve())); } };
}

describe.runIf(image && cli)('installed Claude recipient during group creation', () => {
  let fixture: StartedConnectedServicesCodexDaemonFixture | undefined;
  let tokenServer: Awaited<ReturnType<typeof startFakeTokenServer>> | undefined;
  let releasePath = '';
  let daemonStopped = false;
  let secondDaemon: StartedDaemon | undefined;
  let proxy: HttpRequestRecordingProxy | undefined;
  let releaseProfile: (() => void) | undefined;
  let captureGate: Awaited<ReturnType<typeof startCapturedProfileGate>> | undefined;
  afterEach(async () => {
    releaseProfile?.();
    if (releasePath) await writeFile(releasePath, 'release');
    try { await secondDaemon?.stop(); }
    finally { try { if (!daemonStopped) await fixture?.daemon.stop(); }
      finally { try { await proxy?.stop(); } finally { try { await captureGate?.stop(); } finally { try { await fixture?.server.stop(); } finally { await tokenServer?.stop(); } } } } }
    daemonStopped = false; secondDaemon = undefined; fixture = undefined; proxy = undefined; tokenServer = undefined; releaseProfile = undefined;
  });

  for (const baseline of ['null', 'stale', 'concurrent', 'captured'] as const) {
  it(`keeps an active SDK turn across disjoint create with ${baseline} baseline`, async () => {
    const dir = run.testDir(baseline);
    let holdNextProfile = baseline === 'null';
    let heldRequestId: number | undefined;
    const log = join(dir, 'fake-claude.jsonl');
    releasePath = join(dir, 'release');
    await mkdir(dir, { recursive: true });
    tokenServer = await startFakeTokenServer({ respond: () => ({ status: 500, body: { error: 'unexpected refresh' } }) });
    const groupWrite = async (baseUrl: string, token: string, groupId: string) => {
      const response = await fetch(`${baseUrl}/v3/connect/claude-subscription/groups`, {
        method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ groupId, members: [{ profileId: 'work', priority: 10 }], activeProfileId: 'work', policy: { autoSwitch: true, recoveryMode: 'switch_or_wait', preTurnProbeMode: 'never' } }),
      });
      expect(response.status, await response.clone().text()).toBe(200);
    };
    const changeAuxiliary = async (baseUrl: string, token: string) => {
      const response = await fetch(`${baseUrl}/v3/connect/claude-subscription/groups/auxiliary/members/work`, { method: 'PATCH', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ expectedGeneration: 0, priority: 20 }) });
      expect(response.status, await response.clone().text()).toBe(200);
    };
    fixture = await startConnectedServicesCodexDaemon({
      testDir: dir, testName: 'installed-claude-active-turn', tokenUrl: tokenServer.tokenUrl,
      accessToken: 'synthetic-codex-access', refreshToken: 'synthetic-codex-refresh', idToken: null, expiresAt: Date.now() + 3600000,
      installedRuntime: { relayImage: image!, cliExecutable: cli! },
      daemonExtraEnv: { HAPPIER_LOG_LEVEL: 'debug', HAPPIER_CLAUDE_PATH: fakeClaudeFixturePath(), HAPPIER_E2E_FAKE_CLAUDE_SCENARIO: 'echo-user-text', HAPPIER_E2E_FAKE_CLAUDE_APPLIED_MODEL: 'fake-claude', HAPPIER_E2E_FAKE_CLAUDE_LOG: log, HAPPIER_E2E_FAKE_CLAUDE_REQUIRE_NATIVE_OAUTH: '1', HAPPIER_E2E_FAKE_CLAUDE_ALLOW_ACCESS_ONLY_NATIVE_OAUTH: '1', HAPPIER_E2E_FAKE_CLAUDE_SDK_GATE_PROMPT: 'held-turn', HAPPIER_E2E_FAKE_CLAUDE_SDK_GATE_RELEASE: releasePath },
      prepareAccount: async ({ serverBaseUrl, auth, accountSecret }) => {
        await upsertEncryptedAccountSettingsV2({ baseUrl: serverBaseUrl, token: auth.token, secret: accountSecret, settings: { claudeUnifiedTerminalEnabled: false, claudeUnifiedTerminalHost: 'auto', claudeRemoteAgentSdkEnabled: true, claudeRemoteSettingSourcesV2: ['user', 'project', 'local'] } });
        const now = Date.now();
        const record = buildConnectedServiceCredentialRecord({ now, serviceId: 'claude-subscription', profileId: 'work', kind: 'oauth', expiresAt: now + 3600000, oauth: { accessToken: 'synthetic-claude-access', refreshToken: 'synthetic-claude-refresh', idToken: null, scope: 'user:inference user:profile user:sessions:claude_code user:mcp_servers user:file_upload', tokenType: 'Bearer', providerAccountId: 'acct-claude-work', providerEmail: 'claude-work@example.test' } });
        const ciphertext = sealAccountScopedBlobCiphertext({ kind: 'connected_service_credential', material: { type: 'legacy', secret: accountSecret }, payload: record, randomBytes: (length) => randomBytes(length) });
        const response = await fetch(`${serverBaseUrl}/v2/connect/claude-subscription/profiles/work/credential`, { method: 'POST', headers: { Authorization: `Bearer ${auth.token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ sealed: { format: 'account_scoped_v1', ciphertext }, metadata: { kind: 'oauth', providerAccountId: 'acct-claude-work', providerEmail: 'claude-work@example.test', expiresAt: record.expiresAt } }) });
        expect(response.status).toBe(200);
        await groupWrite(serverBaseUrl, auth.token, 'existing');
        await groupWrite(serverBaseUrl, auth.token, 'auxiliary');
      },
      resolveDaemonServerBaseUrl: async (targetBaseUrl) => {
        if (baseline === 'captured') captureGate = await startCapturedProfileGate(targetBaseUrl);
        proxy = await startHttpRequestRecordingProxy({ targetBaseUrl: captureGate?.baseUrl ?? targetBaseUrl, delayRequestMs: async (request) => {
          if (request.path === '/v1/account/profile' && holdNextProfile) {
            holdNextProfile = false; heldRequestId = request.id;
            await new Promise<void>((resolve) => { releaseProfile = resolve; });
          }
          return 0;
        } });
        return proxy.baseUrl;
      },
    });
    const active = fixture;
    const projectionCursor = async () => {
      const changes = await fetchChanges(active.serverBaseUrl, active.auth.token);
      expect(changes.changes.length).toBeLessThan(200);
      const accountChanges = changes.changes.filter((change) => change.kind === 'account' && change.entityId === 'self' && change.hint && typeof change.hint === 'object' && 'connectedServices' in change.hint && change.hint.connectedServices === true);
      expect(accountChanges.length).toBeGreaterThan(0);
      return Math.max(...accountChanges.map((change) => change.cursor));
    };
    const waitForProjection = async (cursor: number) => {
      await waitFor(async () => {
        const settings = JSON.parse(await readFile(join(active.daemonHomeDir, 'settings.json'), 'utf8'));
        return Object.values(settings.lastChangesCursorByServerIdByAccountId?.[active.serverId] ?? {}).some((value) => typeof value === 'number' && value >= cursor);
      }, { timeoutMs: 30000, context: 'account projection consumption' });
    };
    if (baseline === 'null') {
      await waitFor(() => heldRequestId !== undefined, { timeoutMs: 30000, context: 'first profile request held' });
      expect(proxy!.entries().filter((entry) => entry.path === '/v1/account/profile' && entry.endedAtMs !== null)).toEqual([]);
    }
    expect(await readFile(`/proc/${active.daemon.state.pid}/cmdline`, 'utf8')).toContain(dirname(dirname(cli!)));
    const result = await daemonControlPostJson<{ success?: boolean; sessionId?: string }>({ port: active.daemonPort, controlToken: active.controlToken, path: '/spawn-session', timeoutMs: 150000, body: { directory: active.workspaceDir, agent: 'claude', backendTarget: { kind: 'builtInAgent', agentId: 'claude' }, terminal: { mode: 'plain' }, environmentVariables: { HAPPIER_CLAUDE_PATH: fakeClaudeFixturePath(), HAPPIER_E2E_FAKE_CLAUDE_SCENARIO: 'echo-user-text', HAPPIER_E2E_FAKE_CLAUDE_APPLIED_MODEL: 'fake-claude', HAPPIER_E2E_FAKE_CLAUDE_LOG: log, HAPPIER_E2E_FAKE_CLAUDE_REQUIRE_NATIVE_OAUTH: '1', HAPPIER_E2E_FAKE_CLAUDE_ALLOW_ACCESS_ONLY_NATIVE_OAUTH: '1', HAPPIER_E2E_FAKE_CLAUDE_SDK_GATE_PROMPT: 'held-turn', HAPPIER_E2E_FAKE_CLAUDE_SDK_GATE_RELEASE: releasePath, HAPPIER_E2E_PROVIDER_USE_CLI_SOURCE_ENTRYPOINT: '0' }, connectedServices: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'existing', profileId: 'work' } } } } });
    expect(result.status).toBe(200);
    expect(result.data.success).toBe(true);
    const sessionId = result.data.sessionId;
    if (!sessionId) throw new Error('Missing session ID');
    await waitForSessionActive({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId, timeoutMs: 30000 });
    await enqueueSessionPromptForScenario({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId, secret: active.accountSecret, text: 'held-turn' });
    await waitFor(async () => (await readFile(log, 'utf8').catch(() => '')).includes('sdk_gate_held'), { timeoutMs: 60000, context: 'fake Claude SDK accepted and holds the turn' });
    const held = (await readFakeClaudeLogEvents(log)).find((event) => event.type === 'sdk_gate_held');
    expect(typeof held?.invocationId).toBe('string');
    const native = await waitForFakeClaudeNativeAuthContract(log, (event) => event.mode === 'sdk' && event.ok && event.invocationId === held?.invocationId, { timeoutMs: 30000 });
    const credentialBefore = await readFile(native.credentialsPath, 'utf8');
    expect(JSON.parse(credentialBefore).claudeAiOauth.accessToken).toBe('synthetic-claude-access');
    const metadataBefore = decryptLegacyBase64((await fetchSessionV2(active.serverBaseUrl, active.auth.token, sessionId)).metadata, active.accountSecret);
    expect(metadataBefore).toMatchObject({ connectedServices: { bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'existing' } } } });
    const list = () => daemonControlPostJson<{ children: Array<{ pid: number; happySessionId: string }> }>({ port: active.daemonPort, controlToken: active.controlToken, path: '/list', body: {} });
    const before = await list();
    const runner = before.data.children.find((child) => child.happySessionId === sessionId);
    expect(runner).toBeDefined();
    expect(await readFile(`/proc/${runner!.pid}/cmdline`, 'utf8')).toContain(dirname(dirname(cli!)));
    const secondHome = join(dir, 'second-daemon-home');
    const secondDir = join(dir, 'second-workspace');
    const secondLog = join(dir, 'second-fake.jsonl');
    await mkdir(secondHome, { recursive: true });
    await mkdir(secondDir, { recursive: true });
    await mkdir(join(dir, 'second-daemon'), { recursive: true });
    const secondSeed = await seedCliAuthForServer({ cliHome: secondHome, serverUrl: active.serverBaseUrl, token: active.auth.token, secret: active.accountSecret });
    secondDaemon = await startInstalledConnectedServicesDaemon({ testDir: join(dir, 'second-daemon'), happyHomeDir: secondHome, runtime: { relayImage: image!, cliExecutable: cli! }, env: { ...active.daemonEnv, HAPPIER_HOME_DIR: secondHome, HAPPIER_SERVER_URL: active.serverBaseUrl, HAPPIER_WEBAPP_URL: active.serverBaseUrl, HAPPIER_E2E_FAKE_CLAUDE_LOG: secondLog, HAPPIER_E2E_FAKE_CLAUDE_SDK_GATE_PROMPT: '', HAPPIER_E2E_FAKE_CLAUDE_SDK_GATE_RELEASE: '' } });
    const second = secondDaemon;
    const secondList = () => daemonControlPostJson<{ children: Array<{ pid: number; happySessionId: string }> }>({ port: second.state.httpPort, controlToken: second.state.controlToken, path: '/list', body: {} });
    const secondSpawn = await daemonControlPostJson<{ success?: boolean; sessionId?: string }>({ port: second.state.httpPort, controlToken: second.state.controlToken, path: '/spawn-session', timeoutMs: 150000, body: { directory: secondDir, agent: 'claude', backendTarget: { kind: 'builtInAgent', agentId: 'claude' }, terminal: { mode: 'plain' }, connectedServices: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', profileId: 'work' } } } } });
    expect(secondSpawn.status).toBe(200);
    expect(secondSpawn.data.success).toBe(true);
    const secondSessionId = secondSpawn.data.sessionId;
    if (!secondSessionId) throw new Error('Missing second session ID');
    await waitForSessionActive({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId: secondSessionId, timeoutMs: 30000 });
    await enqueueSessionPromptForScenario({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId: secondSessionId, secret: active.accountSecret, text: 'second-before' });
    await waitFor(async () => (await fetchMessagesSince({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId: secondSessionId, afterSeq: 0 })).some((row) => {
      const value = decryptLegacyBase64(row.content.c, active.accountSecret);
      return !!value && typeof value === 'object' && 'role' in value && value.role === 'agent' && JSON.stringify(value).includes(fakeClaudeEchoResponseText('second-before'));
    }), { timeoutMs: 30000, context: 'second recipient is serving' });
    const secondNative = await waitForFakeClaudeNativeAuthContract(secondLog, (event) => event.mode === 'sdk' && event.ok, { timeoutMs: 30000 });
    const secondCredential = await readFile(secondNative.credentialsPath, 'utf8');
    expect(JSON.parse(secondCredential).claudeAiOauth.accessToken).toBe('synthetic-claude-access');
    const secondMetadata = decryptLegacyBase64((await fetchSessionV2(active.serverBaseUrl, active.auth.token, secondSessionId)).metadata, active.accountSecret);
    expect(secondMetadata).toMatchObject({ connectedServices: { bindingsByServiceId: { 'claude-subscription': { source: 'connected', profileId: 'work' } } } });
    const secondBefore = await secondList();
    expect(secondBefore.data.children.some((child) => child.happySessionId === secondSessionId)).toBe(true);
    expect(await readFile(`/proc/${second.state.pid}/cmdline`, 'utf8')).toContain(dirname(dirname(cli!)));
    const secondRunner = secondBefore.data.children.find((child) => child.happySessionId === secondSessionId)!;
    expect(await readFile(`/proc/${secondRunner.pid}/cmdline`, 'utf8')).toContain(dirname(dirname(cli!)));
    if (baseline !== 'null') {
      await waitForProjection(await projectionCursor());
      if (baseline === 'captured') captureGate!.arm();
      else holdNextProfile = true;
      if (baseline === 'stale' || baseline === 'captured') await changeAuxiliary(active.serverBaseUrl, active.auth.token);
      else await groupWrite(active.serverBaseUrl, active.auth.token, 'concurrent-first');
      if (baseline === 'captured') {
        try {
          await waitFor(() => captureGate!.captured() !== undefined, { timeoutMs: 30000, context: 'complete upstream profile response captured' });
        } catch (error) {
          throw new Error(`Profile capture was not reached; observed proxy paths: ${JSON.stringify(proxy!.entries().map(({ method, path, statusCode, endedAtMs }) => ({ method, path, statusCode, endedAtMs })))}`, { cause: error });
        }
        expect(captureGate!.captured()!.status).toBe(200);
        expect(captureGate!.captured()!.body.length).toBeGreaterThan(0);
      } else await waitFor(() => heldRequestId !== undefined, { timeoutMs: 30000, context: 'next profile request held' });
    }
    if (baseline !== 'captured') expect(proxy!.entries().find((entry) => entry.id === heldRequestId)?.endedAtMs).toBeNull();
    const priorCursor = await projectionCursor();
    if (baseline === 'concurrent') await Promise.all([groupWrite(active.serverBaseUrl, active.auth.token, 'disjoint-new'), changeAuxiliary(active.serverBaseUrl, active.auth.token)]);
    else await groupWrite(active.serverBaseUrl, active.auth.token, 'disjoint-new');
    const creationCursor = await projectionCursor();
    expect(creationCursor).toBeGreaterThan(priorCursor);
    if (baseline === 'captured') {
      let consumedBeforeRelease = false;
      try {
        await waitFor(async () => {
          const settings = JSON.parse(await readFile(join(active.daemonHomeDir, 'settings.json'), 'utf8'));
          return Object.values(settings.lastChangesCursorByServerIdByAccountId?.[active.serverId] ?? {}).some((value) => typeof value === 'number' && value >= creationCursor);
        }, { timeoutMs: 10000, context: 'newer creation cursor consumed before captured older response release' });
        consumedBeforeRelease = true;
      } catch (error) {
        if (!(error instanceof Error) || !error.message.includes('Timed out waiting for condition')) throw error;
      }
      expect(consumedBeforeRelease).toBe(false);
    }
    releaseProfile?.();
    captureGate?.release();
    await waitForProjection(creationCursor);
    await waitFor(async () => {
      const settings = JSON.parse(await readFile(join(secondHome, 'settings.json'), 'utf8'));
      return Object.values(settings.lastChangesCursorByServerIdByAccountId?.[secondSeed.serverId] ?? {}).some((value) => typeof value === 'number' && value >= creationCursor);
    }, { timeoutMs: 30000, context: 'second daemon consumed group creation' });
    expect((await secondList()).data).toEqual(secondBefore.data);
    await enqueueSessionPromptForScenario({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId: secondSessionId, secret: active.accountSecret, text: 'second-after' });
    await waitFor(async () => (await fetchMessagesSince({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId: secondSessionId, afterSeq: 0 })).some((row) => {
      const value = decryptLegacyBase64(row.content.c, active.accountSecret);
      return !!value && typeof value === 'object' && 'role' in value && value.role === 'agent' && JSON.stringify(value).includes(fakeClaudeEchoResponseText('second-after'));
    }), { timeoutMs: 30000, context: 'second recipient continues serving' });
    expect((await secondList()).data).toEqual(secondBefore.data);
    expect(await readFile(secondNative.credentialsPath, 'utf8')).toBe(secondCredential);
    const secondMetadataAfter = decryptLegacyBase64((await fetchSessionV2(active.serverBaseUrl, active.auth.token, secondSessionId)).metadata, active.accountSecret);
    expect(secondMetadataAfter).toMatchObject({ connectedServices: { bindingsByServiceId: { 'claude-subscription': { source: 'connected', profileId: 'work' } } } });
    expect((await list()).data).toEqual(before.data);
    expect(await readFile(native.credentialsPath, 'utf8')).toBe(credentialBefore);
    const metadataAfter = decryptLegacyBase64((await fetchSessionV2(active.serverBaseUrl, active.auth.token, sessionId)).metadata, active.accountSecret);
    expect(metadataAfter).toMatchObject({ connectedServices: { bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'existing' } } } });
    const heldEvents = (await readFakeClaudeLogEvents(log)).filter((event) => event.invocationId === held?.invocationId);
    expect(heldEvents.some((event) => event.type === 'sdk_gate_released')).toBe(false);
    expect(heldEvents.some((event) => event.type === 'sdk_stdout' && (event.messageType === 'assistant' || event.messageType === 'result'))).toBe(false);
    await writeFile(releasePath, 'release');
    await waitFor(async () => (await readFakeClaudeLogEvents(log)).some((event) => event.type === 'sdk_stdout' && event.messageType === 'result' && event.invocationId === held?.invocationId), { timeoutMs: 30000, context: 'held SDK invocation completes' });
    await waitFor(async () => (await fetchMessagesSince({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId, afterSeq: 0 })).some((row) => {
      const value = decryptLegacyBase64(row.content.c, active.accountSecret);
      return !!value && typeof value === 'object' && 'role' in value && value.role === 'agent' && JSON.stringify(value).includes(fakeClaudeEchoResponseText('held-turn'));
    }), { timeoutMs: 30000, context: 'held SDK response served in session' });
    await enqueueSessionPromptForScenario({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId, secret: active.accountSecret, text: 'after-turn' });
    await waitFor(async () => (await fetchMessagesSince({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId, afterSeq: 0 })).some((row) => {
      const value = decryptLegacyBase64(row.content.c, active.accountSecret);
      return !!value && typeof value === 'object' && 'role' in value && value.role === 'agent' && JSON.stringify(value).includes(fakeClaudeEchoResponseText('after-turn'));
    }), { timeoutMs: 30000, context: 'subsequent SDK response served in same session' });
    expect((await list()).data).toEqual(before.data);
    expect(await readFile(native.credentialsPath, 'utf8')).toBe(credentialBefore);
    const registered = await daemonControlPostJson({ port: active.daemonPort, controlToken: active.controlToken, path: '/session-started', body: { sessionId, metadata: metadataAfter }, timeoutMs: 30000 });
    expect(registered.status, JSON.stringify(registered.data)).toBe(200);
    expect((await list()).data).toEqual(before.data);
    expect(tokenServer.requests()).toEqual([]);
    await second.stop();
    secondDaemon = undefined;
    expect(second.state.daemonLogPath).toBeTypeOf('string');
    const secondDaemonLog = await readFile(second.state.daemonLogPath!, 'utf8');
    expect(secondDaemonLog).toContain('[CONTROL SERVER] Listing');
    expect(secondDaemonLog).not.toContain('[API MACHINE] Connected-services generation reconciliation awaits another domain event');
    await active.daemon.stop();
    daemonStopped = true;
    expect(active.daemon.state.daemonLogPath).toBeTypeOf('string');
    const daemonLog = await readFile(active.daemon.state.daemonLogPath!, 'utf8');
    expect(daemonLog).toContain('[CONTROL SERVER] Listing');
    expect(daemonLog).not.toContain('[API MACHINE] Connected-services generation reconciliation awaits another domain event');
  }, 300000);
  }
});
