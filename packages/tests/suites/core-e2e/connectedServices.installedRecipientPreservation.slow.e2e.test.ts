import { afterEach, describe, expect, it } from 'vitest';

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { ConnectedServiceBindingsV1Schema } from '@happier-dev/protocol';
import { startConnectedServicesCodexDaemon, startFakeTokenServer, spawnConnectedCodexGroupAppServerSession, type StartedConnectedServicesCodexDaemonFixture } from '../../src/testkit/connectedServicesCodexDaemon';
import { writeFakeCodexAppServerScript, readFakeCodexAppServerRequestLog } from '../../src/testkit/codexAppServerRemoteHarness';
import { enqueueSessionPromptForScenario, waitForSessionActive } from '../../src/testkit/providers/scenarios/sessionRuntime';
import { daemonControlPostJson } from '../../src/testkit/daemon/controlServerClient';
import { startHttpRequestRecordingProxy, type HttpRequestRecordingProxy } from '../../src/testkit/httpRequestRecordingProxy';
import { fetchMessagesSince, fetchSessionV2 } from '../../src/testkit/sessions';
import { decryptLegacyBase64 } from '../../src/testkit/messageCrypto';
import { fetchChanges } from '../../src/testkit/changes';
import { createRunDirs } from '../../src/testkit/runDir';
import { waitFor } from '../../src/testkit/timing';

const image = process.env.HAPPIER_TEST_INSTALLED_RELAY_IMAGE;
const cli = process.env.HAPPIER_TEST_INSTALLED_CLI;
const run = createRunDirs({ runLabel: 'installed-recipient-preservation' });
type Account = Pick<StartedConnectedServicesCodexDaemonFixture, 'serverBaseUrl' | 'auth'>;

async function groupWrite(account: Account, path: string, method: string, body: unknown) {
  const response = await fetch(`${account.serverBaseUrl}/v3/connect/openai-codex/groups${path}`, {
    method, headers: { Authorization: `Bearer ${account.auth.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  expect(response.status, await response.clone().text()).toBe(200);
  return response.json();
}
const createGroup = (account: Account, groupId: string) => groupWrite(account, '', 'POST', {
  groupId, members: [{ profileId: 'work', priority: 10 }], activeProfileId: 'work',
  policy: { autoSwitch: true, recoveryMode: 'switch_or_wait', preTurnProbeMode: 'never' },
});

// /v2/changes persists its cursor only after the installed projection listener settles.
async function waitForProjectionConsumption(fixture: StartedConnectedServicesCodexDaemonFixture) {
  const { changes } = await fetchChanges(fixture.serverBaseUrl, fixture.auth.token);
  expect(changes.length).toBeLessThan(200);
  const projectionChanges = changes.filter((change) => change.kind === 'account' && change.entityId === 'self'
    && change.hint && typeof change.hint === 'object' && 'connectedServices' in change.hint && change.hint.connectedServices === true);
  expect(projectionChanges.length).toBeGreaterThan(0);
  const cursor = Math.max(...projectionChanges.map((change) => change.cursor));
  await waitFor(async () => {
    const settings = JSON.parse(await readFile(join(fixture.daemonHomeDir, 'settings.json'), 'utf8'));
    const accountCursors = settings.lastChangesCursorByServerIdByAccountId?.[fixture.serverId] ?? {};
    return Object.values(accountCursors).some((value) => typeof value === 'number' && value >= cursor);
  }, { timeoutMs: 30_000, context: `installed daemon completed projection through account cursor ${cursor}` });
}

async function readBinding(fixture: StartedConnectedServicesCodexDaemonFixture, sessionId: string) {
  const session = await fetchSessionV2(fixture.serverBaseUrl, fixture.auth.token, sessionId);
  const metadata = decryptLegacyBase64(session.metadata, fixture.accountSecret);
  if (!metadata || typeof metadata !== 'object' || !('connectedServices' in metadata)) throw new Error('Runner has no connected-service metadata');
  const bindings = ConnectedServiceBindingsV1Schema.parse(metadata.connectedServices);
  return { metadata, binding: bindings.bindingsByServiceId['openai-codex'] };
}

async function sendPrompt(fixture: StartedConnectedServicesCodexDaemonFixture, sessionId: string, text: string) {
  await waitForSessionActive({ baseUrl: fixture.serverBaseUrl, token: fixture.auth.token, sessionId, timeoutMs: 30_000 });
  await enqueueSessionPromptForScenario({ baseUrl: fixture.serverBaseUrl, token: fixture.auth.token, sessionId, secret: fixture.accountSecret, text });
}

async function waitForProviderTurn(fixture: StartedConnectedServicesCodexDaemonFixture, sessionId: string, requestLogPath: string, text: string) {
  // The installed runner decorates input with its normal title/context instructions.
  let expectedReply = '';
  await waitFor(async () => {
    const completed = (await readFakeCodexAppServerRequestLog(requestLogPath)).find((request) =>
      request.method === 'happier/test/turn/completed' && request.params?.status === 'completed'
      && typeof request.params?.promptText === 'string' && request.params.promptText.endsWith(text));
    if (!completed) return false;
    expectedReply = `reply:${completed.params!.promptText}:done`;
    return true;
  },
  { timeoutMs: 60_000, context: `real fake-provider turn completed for ${text}` });
  const response = await fetch(`${fixture.serverBaseUrl}/v1/sessions/${sessionId}/messages?afterSeq=0&limit=500`, { headers: { Authorization: `Bearer ${fixture.auth.token}` } });
  const body = await response.text();
  await writeFile(join(fixture.workspaceDir, `${text}-served-rows.json`), JSON.stringify({ status: response.status, body }, null, 2));
  // Streaming snapshots update the same seq; reread it rather than advancing past an unfinished row.
  await waitFor(async () => (await fetchMessagesSince({ baseUrl: fixture.serverBaseUrl, token: fixture.auth.token, sessionId, afterSeq: 0 })).some((row) => {
    const value = decryptLegacyBase64(row.content.c, fixture.accountSecret);
    if (!value || typeof value !== 'object' || !('role' in value) || value.role !== 'agent' || !('content' in value)) return false;
    const content = value.content;
    if (!content || typeof content !== 'object' || !('type' in content) || content.type !== 'acp' || !('provider' in content) || content.provider !== 'codex' || !('data' in content)) return false;
    const data = content.data;
    return !!data && typeof data === 'object' && 'type' in data && data.type === 'message' && 'message' in data && data.message === expectedReply;
  }), { timeoutMs: 60_000, context: `served complete provider reply for ${text}` });
  const complete = await fetch(`${fixture.serverBaseUrl}/v1/sessions/${sessionId}/messages?afterSeq=0&limit=500`, { headers: { Authorization: `Bearer ${fixture.auth.token}` } });
  await writeFile(join(fixture.workspaceDir, `${text}-complete-served-rows.json`), JSON.stringify({ status: complete.status, body: await complete.text() }, null, 2));
}

describe.runIf(image && cli)('installed relay → installed daemon recipient preservation', () => {
  let fixture: StartedConnectedServicesCodexDaemonFixture | undefined;
  let tokenServer: Awaited<ReturnType<typeof startFakeTokenServer>> | undefined;
  let proxy: HttpRequestRecordingProxy | undefined;
  let releaseProfile: (() => void) | undefined;
  afterEach(async () => {
    releaseProfile?.();
    try { await fixture?.daemon.stop(); }
    finally {
      try { await proxy?.stop(); }
      finally { try { await fixture?.server.stop(); } finally { await tokenServer?.stop(); } }
    }
    fixture = undefined;
    proxy = undefined;
    tokenServer = undefined;
    releaseProfile = undefined;
  });

  for (const baseline of ['null', 'stale', 'concurrent'] as const) {
    it(`preserves tracked session, provider account and binding across disjoint creation with ${baseline} baseline`, async () => {
      let holdNextProfile = baseline === 'null';
      let profileHeld = false;
      let heldRequestId: number | undefined;
      tokenServer = await startFakeTokenServer({ respond: () => ({ status: 500, body: { error: 'unexpected refresh' } }) });
      fixture = await startConnectedServicesCodexDaemon({
        testDir: run.testDir(baseline), testName: `installed-preservation-${baseline}`,
        tokenUrl: tokenServer.tokenUrl, accessToken: 'synthetic-access', refreshToken: 'synthetic-refresh',
        idToken: null, expiresAt: Date.now() + 3_600_000,
        installedRuntime: { relayImage: image!, cliExecutable: cli! },
        daemonExtraEnv: {
          HAPPIER_LOG_LEVEL: 'debug',
          HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED: '1',
          HAPPIER_CONNECTED_SERVICES_DISABLE_CODEX_QUOTA_ENDPOINT: '1',
        },
        prepareAccount: async (account) => { await createGroup(account, 'existing'); await createGroup(account, 'auxiliary'); },
        resolveDaemonServerBaseUrl: async (targetBaseUrl) => {
          proxy = await startHttpRequestRecordingProxy({ targetBaseUrl, delayRequestMs: async (request) => {
            if (request.path === '/v1/account/profile' && holdNextProfile) {
              holdNextProfile = false;
              profileHeld = true;
              heldRequestId = request.id;
              await new Promise<void>((resolve) => { releaseProfile = resolve; });
            }
            return 0;
          } });
          return proxy.baseUrl;
        },
      });
      const active = fixture;
      const installedRoot = dirname(dirname(cli!));
      expect(await readFile(`/proc/${active.daemon.state.pid}/cmdline`, 'utf8')).toContain(installedRoot);
      if (baseline === 'null') {
        await waitFor(async () => profileHeld, { timeoutMs: 30_000, context: 'first startup account projection remains held' });
        expect(proxy!.entries().filter((entry) => entry.path === '/v1/account/profile' && entry.endedAtMs !== null)).toEqual([]);
      }
      const fakeDir = join(active.workspaceDir, 'fake-provider');
      await mkdir(fakeDir, { recursive: true });
      const requestLogPath = join(fakeDir, 'requests.jsonl');
      const fakeAppServerPath = await writeFakeCodexAppServerScript({ dir: fakeDir, requestLogPath });
      const spawned = await spawnConnectedCodexGroupAppServerSession(active, {
        sessionId: `installed-preserved-${baseline}`, groupId: 'existing', fakeAppServerPath,
        environmentVariables: {
          HAPPIER_E2E_PROVIDER_USE_CLI_SOURCE_ENTRYPOINT: '0',
          HAPPIER_CONNECTED_SERVICES_DISABLE_CODEX_QUOTA_ENDPOINT: '1',
          HAPPIER_E2E_FAKE_CODEX_APP_SERVER_INITIAL_ACCOUNT_ID: 'unmaterialized',
        },
      });
      expect(spawned.status, JSON.stringify(spawned.data)).toBe(200);
      expect(spawned.data.success).toBe(true);
      const sessionId = spawned.data.sessionId;
      if (!sessionId) throw new Error('Installed daemon returned no session ID');
      await waitForSessionActive({ baseUrl: active.serverBaseUrl, token: active.auth.token, sessionId, timeoutMs: 30_000 });
      await sendPrompt(active, sessionId, 'preservation-before');
      await waitForProviderTurn(active, sessionId, requestLogPath, 'preservation-before');
      const list = () => daemonControlPostJson<{ children: Array<{ pid: number; happySessionId: string }> }>({ port: active.daemonPort, controlToken: active.controlToken, path: '/list', body: {} });
      await waitFor(async () => (await list()).data.children.some((child) => child.happySessionId === sessionId), { timeoutMs: 30_000 });
      const before = await list();
      const runner = before.data.children.find((child) => child.happySessionId === sessionId);
      expect(runner).toBeDefined();
      expect(await readFile(`/proc/${runner!.pid}/cmdline`, 'utf8')).toContain(installedRoot);
      const bindingBefore = await readBinding(active, sessionId);
      expect(bindingBefore.binding).toMatchObject({ source: 'connected', selection: 'group', groupId: 'existing' });
      // Installed metadata records selection, not provider adoption; inspect the provider boundary instead.
      const accountStatePath = join(fakeDir, 'fake-codex-app-server.account.json');
      const accountBefore = JSON.parse(await readFile(accountStatePath, 'utf8'));
      expect(accountBefore).toEqual({ accountId: 'acct-1' });
      const readCredential = async () => {
        const response = await fetch(`${active.serverBaseUrl}/v2/connect/openai-codex/profiles/work/credential`, { headers: { Authorization: `Bearer ${active.auth.token}` } });
        expect(response.status).toBe(200);
        const credential = await response.json();
        expect(credential.sealed).toBeTruthy();
        return credential.sealed;
      };
      const credentialBefore = await readCredential();
      const providerBefore = await readFakeCodexAppServerRequestLog(requestLogPath);
      expect(providerBefore.filter((request) => request.method === 'turn/start').at(-1)?.params?.threadId).toBe('thread-started');
      if (baseline !== 'null') {
        await waitForProjectionConsumption(active);
        holdNextProfile = true;
        if (baseline === 'stale') {
          await groupWrite(active, '/auxiliary/members/work', 'PATCH', { expectedGeneration: 0, priority: 20 });
        } else {
          await createGroup(active, 'concurrent-first');
        }
        await waitFor(async () => profileHeld, { timeoutMs: 30_000, context: 'next projection held while previous baseline remains installed' });
      }
      expect(proxy!.entries().find((request) => request.id === heldRequestId)?.endedAtMs).toBeNull();
      if (baseline === 'concurrent') {
        await Promise.all([
          createGroup(active, 'disjoint-new'),
          groupWrite(active, '/auxiliary/members/work', 'PATCH', { expectedGeneration: 0, priority: 20 }),
        ]);
      } else {
        await createGroup(active, 'disjoint-new');
      }
      releaseProfile?.();
      await waitForProjectionConsumption(active);
      expect((await list()).data).toEqual(before.data);
      expect((await readBinding(active, sessionId)).binding).toEqual(bindingBefore.binding);
      expect(JSON.parse(await readFile(accountStatePath, 'utf8'))).toEqual(accountBefore);
      expect(await readCredential()).toEqual(credentialBefore);
      const providerAfter = await readFakeCodexAppServerRequestLog(requestLogPath);
      expect(providerAfter.filter((request) => request.method === 'initialize' || request.method === 'account/login/start' || request.method === 'thread/start' || request.method === 'thread/resume')).toEqual(
        providerBefore.filter((request) => request.method === 'initialize' || request.method === 'account/login/start' || request.method === 'thread/start' || request.method === 'thread/resume'),
      );
      expect(tokenServer.requests()).toEqual([]);
      // Re-register the same live runner through the installed readiness/reconciliation path.
      const registered = await daemonControlPostJson({
        port: active.daemonPort, controlToken: active.controlToken, path: '/session-started',
        body: { sessionId, metadata: bindingBefore.metadata }, timeoutMs: 30_000,
      });
      expect(registered.status, JSON.stringify(registered.data)).toBe(200);
      expect((await list()).data).toEqual(before.data);
      expect((await readBinding(active, sessionId)).binding).toEqual(bindingBefore.binding);
      await sendPrompt(active, sessionId, 'preservation-after');
      await waitForProviderTurn(active, sessionId, requestLogPath, 'preservation-after');
      const providerFinal = await readFakeCodexAppServerRequestLog(requestLogPath);
      expect(providerFinal.filter((request) => request.method === 'initialize' || request.method === 'account/login/start' || request.method === 'thread/start' || request.method === 'thread/resume')).toEqual(
        providerBefore.filter((request) => request.method === 'initialize' || request.method === 'account/login/start' || request.method === 'thread/start' || request.method === 'thread/resume'),
      );
      expect(providerFinal.filter((request) => request.method === 'turn/start').at(-1)?.params?.threadId).toBe(
        providerBefore.filter((request) => request.method === 'turn/start').at(-1)?.params?.threadId,
      );
      expect((await list()).data).toEqual(before.data);
      expect(JSON.parse(await readFile(accountStatePath, 'utf8'))).toEqual(accountBefore);
      // Cursor settlement alone can hide NotAcknowledgeableError; inspect the flushed debug log too.
      await active.daemon.stop();
      expect(active.daemon.state.daemonLogPath).toBeTypeOf('string');
      const daemonLog = await readFile(active.daemon.state.daemonLogPath!, 'utf8');
      expect(daemonLog).toContain('[CONTROL SERVER] Listing');
      expect(daemonLog).not.toContain('[API MACHINE] Connected-services generation reconciliation awaits another domain event');
    }, 300_000);
  }
});
