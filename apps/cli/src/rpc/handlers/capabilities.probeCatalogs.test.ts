import { controlCodexRpcClock } from '@/backends/codex/appServer/testkit/controlCodexRpcClock';
import { catalogRequestClock, withCatalogProbeLifecycle } from '@/capabilities/probes/catalogProbeLifecycle';
import * as catalogSharing from '@/capabilities/probes/shareCatalogProbe';
import { holdProviderRequest } from '@/backends/codex/appServer/testkit/holdProviderRequest';
import { onTestFinished, afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import axios, { type AxiosAdapter } from 'axios';
import childProcess, { ChildProcess } from 'node:child_process';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { readFile, writeFile } from 'node:fs/promises';
import fsPromises from 'node:fs/promises';
import { syncBuiltinESMExports } from 'node:module';
import { basename, dirname, join, sep } from 'node:path';
import { RPC_METHODS } from '@happier-dev/protocol/rpc';
import { buildConnectedServiceCredentialRecord } from '@happier-dev/protocol';

import { createEncryptedRpcTestClient } from './encryptedRpc.testkit';
import { registerCapabilitiesHandlers } from './capabilities';
// Load the real lazy RPC dependencies before starting the credential or cancellation request clocks.
import '@/api/api';
import * as openCodeServer from '@/backends/opencode/server/openCodeManagedServer';
import { openCodePreflightSessionControlsProbeAdapter } from '@/backends/opencode/preflight/openCodePreflightSessionControlsProbeAdapter';
import '@/backends/codex/preflight/codexPreflightSessionControlsProbeAdapter';
import { createDeferred } from '@/testkit/async/deferred';
import { withTempDir } from '@/testkit/fs/tempDir';
import { configuration } from '@/configuration';
import { resetInMemoryAccountSettingsContextForTests } from '@/settings/accountSettings/bootstrapAccountSettingsContext';
import { resolveAccountSettingsCachePath } from '@/settings/accountSettings/accountSettingsCache';
import { writeExecutableShim } from '@/testkit/fs/executableShim';

// Each fake executable runs its RPC server directly and has no descendants.
vi.mock('ps-list', () => ({ default: async () => [] }));

const startupHome = vi.hoisted(() => ({ path: '' }));
vi.mock('node:os', async importOriginal => {
  const actual = await importOriginal<typeof import('node:os')>();
  return { ...actual, userInfo: () => ({ ...actual.userInfo(), homedir: startupHome.path || actual.userInfo().homedir }) };
});
beforeEach(() => { controlCodexRpcClock(); });
beforeAll(async () => { startupHome.path = await fsPromises.mkdtemp(join(tmpdir(), 'catalog-startup-')); });
afterAll(async () => { await fsPromises.rm(startupHome.path, { recursive: true, force: true }); });

// Advance the RPC budget at the fixture boundary while child processes and filesystem I/O use real time.
function controlRequestClock() {
  let now = Date.now();
  const deadlines = new Map<() => void, number>();
  const time = vi.spyOn(catalogRequestClock, 'now').mockImplementation(() => now);
  const schedule = vi.spyOn(catalogRequestClock, 'schedule').mockImplementation((expire, delay) => {
    deadlines.set(expire, now + delay);
    return () => { deadlines.delete(expire); };
  });
  onTestFinished(() => { schedule.mockRestore(); time.mockRestore(); });
  return (elapsed: number) => {
    now += elapsed;
    for (const [expire, at] of deadlines) {
      if (at <= now) { deadlines.delete(expire); expire(); }
    }
  };
}

function observeWaiters(count: number) {
  const joined = createDeferred<void>();
  const share = catalogSharing.shareCatalogProbe;
  let seen = 0;
  const spy = vi.spyOn(catalogSharing, 'shareCatalogProbe').mockImplementation((...args) => {
    const result = share(...args);
    if (++seen === count) joined.resolve();
    return result;
  });
  onTestFinished(() => { spy.mockRestore(); });
  return joined.promise;
}

describe('capabilities.invoke pre-session catalogs', () => {
  it.each(['cancel', 'expire', 'cancel both'] as const)('gives staggered waiters independent catalog deadlines: %s', async (ending) => {
    vi.useFakeTimers();
    const first = new AbortController();
    const second = new AbortController();
    const reply = createDeferred<void>();
    const run = vi.fn(async ({ signal }: { signal: AbortSignal }) => {
      await reply.promise;
      signal.throwIfAborted();
      return { ok: true as const, result: 'native reply' };
    });
    const request = (controller: AbortController) => withCatalogProbeLifecycle(
      { timeoutMs: 5_000, signal: controller.signal },
      (waiter) => catalogSharing.shareCatalogProbe('staggered', waiter, run),
    );
    try {
      const firstFailure = expect(request(first)).rejects.toThrow(ending === 'expire' ? 'timed out' : /abort/i);
      await vi.advanceTimersByTimeAsync(1_000);
      const other = request(second);
      await vi.advanceTimersByTimeAsync(1_000);
      if (ending !== 'expire') first.abort();
      expect(run).toHaveBeenCalledTimes(1);
      const shared = run.mock.calls[0][0].signal;
      expect(shared.aborted).toBe(false);
      if (ending === 'cancel both') {
        const secondFailure = expect(other).rejects.toThrow();
        second.abort();
        await secondFailure;
        expect(shared.aborted).toBe(true);
      } else {
        await vi.advanceTimersByTimeAsync(3_100);
        expect(shared.aborted).toBe(false);
        reply.resolve();
        await expect(other).resolves.toEqual({ ok: true, result: 'native reply' });
      }
      await firstFailure;
      expect(run).toHaveBeenCalledTimes(1);
    } finally {
      reply.resolve();
      first.abort();
      second.abort();
      vi.useRealTimers();
    }
  });

  it.each([120_000, 130_000])('keeps managed startup alive for a later waiter (first budget %i)', async (firstBudget) => {
    vi.useFakeTimers();
    const spawn = vi.spyOn(childProcess, 'spawn').mockImplementation(() => new ChildProcess());
    syncBuiltinESMExports();
    const polling = createDeferred<void>();
    const readyAt = Date.now() + 125_000;
    const fetch = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const path = new URL(String(input)).pathname;
      if (path === '/global/health') {
        polling.resolve();
        return Response.json({ healthy: Date.now() >= readyAt, version: '1.18.33' });
      }
      if (path === '/command') return Response.json([{ name: 'review' }]);
      if (path === '/skill') return Response.json([]);
      return new Response(null, { status: 404 });
    });
    const request = (timeoutMs: number) => withCatalogProbeLifecycle({ timeoutMs }, waiter =>
      catalogSharing.shareCatalogProbe('opencode-staggered-start', waiter, async lifecycle => ({
        ok: true, result: await openCodePreflightSessionControlsProbeAdapter.probeCatalogsRaw!({
          ...lifecycle, cwd: startupHome.path, processEnv: { ...process.env, HAPPIER_OPENCODE_PATH: process.execPath },
          accountSettings: { opencodeBackendMode: 'server' },
        }),
      }))).catch((error: unknown) => error);
    try {
      const first = request(firstBudget);
      await Promise.race([polling.promise, first.then(result => { throw new Error(String(result)); })]);
      await vi.advanceTimersByTimeAsync(90_000);
      const second = request(120_000);
      await vi.advanceTimersByTimeAsync(35_000);
      const expected = { ok: true, result: { commands: [{ name: 'review' }] } };
      expect(await second).toMatchObject(expected);
      if (firstBudget === 120_000) expect(await first).toMatchObject({ message: 'Native catalog probe timed out' });
      else expect(await first).toMatchObject(expected);
      expect(spawn).toHaveBeenCalledTimes(1);
    } finally {
      fetch.mockRestore();
      spawn.mockRestore();
      syncBuiltinESMExports();
      vi.useRealTimers();
    }
  });

  it('keeps OpenCode catalog HTTP alive for a live 120-second shared waiter', async () => {
    vi.useFakeTimers();
    const server = vi.spyOn(openCodeServer, 'startManagedOpenCodeServer').mockResolvedValue({
      baseUrl: 'http://127.0.0.1:9999', pid: 42, close: async () => {}, logPath: '', apiGeneration: 'auto',
    });
    const started = createDeferred<void>();
    const response = createDeferred<Response>();
    const fetch = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const path = new URL(String(input)).pathname;
      if (path === '/global/health') return Response.json({ healthy: true, version: '1.18.33' });
      if (path === '/skill') return Response.json([]);
      if (path === '/command') {
        const signal = init!.signal!;
        started.resolve();
        signal.addEventListener('abort', () => response.reject(signal.reason), { once: true });
        return response.promise;
      }
      return new Response(null, { status: 404 });
    });
    try {
      const pending = withCatalogProbeLifecycle({ timeoutMs: 120_000 }, waiter =>
        catalogSharing.shareCatalogProbe('opencode-long-request', waiter, async lifecycle => ({
          ok: true, result: await openCodePreflightSessionControlsProbeAdapter.probeCatalogsRaw!({
            ...lifecycle, cwd: '/repo', processEnv: {}, accountSettings: { opencodeBackendMode: 'server' },
          }),
        })));
      const completion = pending.catch((error: unknown) => error);
      await started.promise;
      await vi.advanceTimersByTimeAsync(70_000);
      response.resolve(Response.json([{ name: 'review' }]));
      expect(await completion).toMatchObject({ ok: true, result: { commands: [{ name: 'review' }] } });
      expect(server).toHaveBeenCalledTimes(1);
    } finally {
      fetch.mockRestore();
      server.mockRestore();
      vi.useRealTimers();
    }
  });

  it('reports connected-service launch support from the registered materializer and lifecycle', async () => {
    const { call } = createEncryptedRpcTestClient({ scopePrefix: 'actual-auth-support', registerHandlers: registerCapabilitiesHandlers });
    await expect(call(RPC_METHODS.CAPABILITIES_INVOKE, { id: 'cli.agy', method: 'connectedServiceAuthSupport' }))
      .resolves.toMatchObject({ ok: true, result: { supportedServiceIds: ['antigravity'] } });
    await expect(call(RPC_METHODS.CAPABILITIES_INVOKE, { id: 'cli.cursor', method: 'connectedServiceAuthSupport' }))
      .resolves.toMatchObject({ ok: true, result: { supportedServiceIds: [] } });
  });
  it.each(['probeModels', 'probeModes', 'probeConfigOptions'])('refuses selected auth for an adapter without materialization: %s', async (method) => {
    const { call } = createEncryptedRpcTestClient({ scopePrefix: `unsupported-auth-${method}`, registerHandlers: registerCapabilitiesHandlers });
    await expect(call(RPC_METHODS.CAPABILITIES_INVOKE, {
      id: 'cli.cursor', method, params: {
        connectedServices: { v: 1, bindingsByServiceId: {
          'openai-codex': { source: 'connected', selection: 'profile', profileId: 'fixture' },
        } },
      },
    })).resolves.toMatchObject({ ok: false, error: { code: 'connected-service-preflight-failed' } });
  });
  it.each(['mkdir', 'write', 'promote', 'credential-http'] as const)('settles acquired selected-account artifacts before returning a catalog deadline: %s', async (boundary) => {
    const advance = controlRequestClock();
    await withTempDir('catalog-auth-custody-', async (cwd) => {
      const overrides = {
        happyHomeDir: cwd, activeServerDir: cwd,
        privateKeyFile: join(cwd, 'access.key'), legacyPrivateKeyFile: join(cwd, 'legacy.key'),
        apiServerUrl: 'http://catalog-auth-boundary.test', clientEncryptionRequirement: 'follow_account',
      };
      const descriptors = Object.fromEntries(Object.keys(overrides).map((key) => [key, Object.getOwnPropertyDescriptor(configuration, key)!]));
      Object.defineProperties(configuration, Object.fromEntries(Object.entries(overrides).map(([key, value]) => [key, { value, configurable: true }])));
      await writeFile(configuration.privateKeyFile, JSON.stringify({ token: 'catalog-auth-fixture', secret: Buffer.alloc(32, 7).toString('base64') }));
      vi.stubEnv('CODEX_HOME', join(cwd, 'native-codex-home'));
      vi.stubEnv('CODEX_SQLITE_HOME', join(cwd, 'native-codex-home'));
      resetInMemoryAccountSettingsContextForTests();
      const record = buildConnectedServiceCredentialRecord({
        now: Date.now(), serviceId: 'openai-codex', profileId: 'work', kind: 'oauth', expiresAt: null,
        oauth: { accessToken: 'fixture-access', refreshToken: 'fixture-refresh', idToken: 'fixture-id',
          scope: null, tokenType: null, providerAccountId: 'fixture-account', providerEmail: null },
      });
      const originalAdapter = axios.defaults.adapter;
      const acquired = createDeferred<void>();
      const release = createDeferred<void>();
      const hold = async () => {
        held = true;
        acquired.resolve();
        await release.promise;
      };
      let acquiredAttempt: string | undefined;
      let held = false;
      let armed = false;
      const requests: string[] = [];
      const adapter: AxiosAdapter = async (config) => {
        const path = new URL(config.url!).pathname;
        requests.push(path);
        if (armed && boundary === 'credential-http' && path === '/v3/connect/openai-codex/profiles/work/credential') {
          await hold();
        }
        const data = path === '/v2/account/settings'
          ? { content: { t: 'plain', v: { schemaVersion: 6, codexBackendMode: 'appServer' } }, version: 1 }
          : path === '/v1/account/encryption' ? { mode: 'plain', updatedAt: 0 }
          : path === '/v3/connect/openai-codex/profiles/work/credential'
            ? { content: { t: 'plain', v: record }, credentialRevision: 'csr_1123456789ABCDEFGHJKMNPQRS' }
          : path === '/v3/connect/openai-codex/profiles/work/credential/health'
            ? { profileId: 'work', status: 'connected', health: null }
          : path === '/v2/connect/openai-codex/profiles' ? { serviceId: 'openai-codex', profiles: [{ profileId: 'work', status: 'connected' }] }
          : null;
        if (!data) throw new Error(`Unexpected fixture HTTP request: ${path}`);
        return { config, status: 200, statusText: 'OK', headers: {}, data };
      };
      axios.defaults.adapter = adapter;
      const originalMkdir = fsPromises.mkdir;
      const mkdir = vi.spyOn(fsPromises, 'mkdir').mockImplementation(async (path, options) => {
        const result = await originalMkdir(path, options);
        const location = String(path);
        if (armed && !held && boundary === 'mkdir' && location.includes(`${join('materialized', '.attempts')}${sep}`)) {
          acquiredAttempt = location;
          await fsPromises.writeFile(join(acquiredAttempt, 'probe-artifact.txt'), `synthetic ${boundary} artifact`);
          await hold();
        }
        return result;
      });
      const originalWriteFile = fsPromises.writeFile;
      const write = vi.spyOn(fsPromises, 'writeFile').mockImplementation(async (path, data, options) => {
        await originalWriteFile(path, data, options);
        const location = String(path);
        if (armed && !held && boundary === 'write' && location.includes(`${join('materialized', '.attempts')}${sep}`) && String(data).includes('fixture-access')) {
          acquiredAttempt = dirname(dirname(location));
          await originalWriteFile(join(acquiredAttempt, 'probe-artifact.txt'), `synthetic ${boundary} artifact`);
          await hold();
        }
      });
      const originalRename = fsPromises.rename;
      const rename = vi.spyOn(fsPromises, 'rename').mockImplementation(async (source, target) => {
        await originalRename(source, target);
        if (armed && !held && boundary === 'promote' && String(source).includes(`${join('materialized', '.attempts')}${sep}`)
          && !String(target).includes(`${join('materialized', '.attempts')}${sep}`)) {
          acquiredAttempt = String(target);
          await originalWriteFile(join(acquiredAttempt, 'probe-artifact.txt'), `synthetic ${boundary} artifact`);
          await hold();
        }
      });
      syncBuiltinESMExports();
      const startupPath = join(cwd, 'native-startups');
      const { call } = createEncryptedRpcTestClient({ scopePrefix: 'catalog-auth-custody', registerHandlers: registerCapabilitiesHandlers });
      let response: unknown;
      let pending: Promise<unknown> | undefined;
      try {
        await call(RPC_METHODS.CAPABILITIES_DESCRIBE, {});
        // Resolve lazy provider imports and establish that the external credential fixture is valid.
        const warm = await call(RPC_METHODS.CAPABILITIES_INVOKE, { id: 'cli.codex', method: 'probeCatalogs', params: {
          cwd, timeoutMs: 10_000, runtimeKindOverride: 'appServer',
          connectedServices: { v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'profile', profileId: 'work' } } },
          environmentVariables: {
            HAPPIER_CODEX_APP_SERVER_BIN: fileURLToPath(new URL('../../backends/codex/preflight/__fixtures__/fakeCodexAppServer.mjs', import.meta.url)),
          },
        } });
        expect(warm, JSON.stringify({ warm, requests })).toMatchObject({ ok: true });
        expect(requests).not.toContain('/v2/connect/openai-codex/profiles');
        armed = true;
        pending = call(RPC_METHODS.CAPABILITIES_INVOKE, { id: 'cli.codex', method: 'probeCatalogs', params: {
          cwd, timeoutMs: 1_000, runtimeKindOverride: 'appServer',
          connectedServices: { v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'profile', profileId: 'work' } } },
          environmentVariables: {
            HAPPIER_CODEX_APP_SERVER_BIN: fileURLToPath(new URL('../../backends/codex/preflight/__fixtures__/fakeCodexAppServer.mjs', import.meta.url)),
            HAPPIER_TEST_CATALOG_START_FILE: startupPath,
          },
        } }).then((value) => { response = value; return value; });
        await Promise.race([
          acquired.promise,
          pending.then(() => { throw new Error('Catalog returned before it reached the selected boundary'); }),
        ]);
        expect(held).toBe(true);
        if (acquiredAttempt) expect(existsSync(acquiredAttempt)).toBe(true);
        advance(1_000);
        await new Promise<void>((resolve) => setImmediate(resolve));
        // Only acquired OS work delays the response; unknown credential HTTP does not.
        if (boundary === 'credential-http') expect(await pending).toMatchObject({ ok: false, error: { code: 'preflight-catalog-unavailable' } });
        else expect(response).toBeUndefined();
        release.resolve();
        await expect(pending).resolves.toMatchObject({ ok: false, error: { code: 'preflight-catalog-unavailable' } });
        if (acquiredAttempt) {
          if (boundary === 'promote') {
            // Cancellation rolls the promoted directory aside while retaining its distinct bytes.
            const rejected = (await fsPromises.readdir(dirname(acquiredAttempt)))
              .filter((entry) => entry.startsWith(`${basename(acquiredAttempt!)}.rejected-`));
            expect(rejected).toHaveLength(1);
            acquiredAttempt = join(dirname(acquiredAttempt), rejected[0]);
          }
          expect(await readFile(join(acquiredAttempt, 'probe-artifact.txt'), 'utf8')).toBe(`synthetic ${boundary} artifact`);
          expect(existsSync(join(acquiredAttempt, 'codex-home', 'auth.json'))).toBe(false);
        }
        expect(existsSync(startupPath)).toBe(false);
        armed = false;
        await expect(call(RPC_METHODS.CAPABILITIES_INVOKE, { id: 'cli.codex', method: 'probeCatalogs', params: {
          cwd, timeoutMs: 5_000, runtimeKindOverride: 'appServer',
          connectedServices: { v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'profile', profileId: 'work' } } },
          environmentVariables: {
            HAPPIER_CODEX_APP_SERVER_BIN: fileURLToPath(new URL('../../backends/codex/preflight/__fixtures__/fakeCodexAppServer.mjs', import.meta.url)),
            HAPPIER_TEST_CATALOG_START_FILE: startupPath,
          },
        } })).resolves.toMatchObject({ ok: true });
        const pid = Number((await readFile(startupPath, 'utf8')).trim());
        expect(Number.isSafeInteger(pid) && pid > 0).toBe(true);
        expect(() => process.kill(pid, 0)).toThrow(expect.objectContaining({ code: 'ESRCH' }));
        if (acquiredAttempt) expect(await readFile(join(acquiredAttempt, 'probe-artifact.txt'), 'utf8')).toBe(`synthetic ${boundary} artifact`);
      } finally {
        release.resolve();
        await pending;
        mkdir.mockRestore();
        write.mockRestore();
        rename.mockRestore();
        syncBuiltinESMExports();
        axios.defaults.adapter = originalAdapter;
        vi.unstubAllEnvs();
        resetInMemoryAccountSettingsContextForTests();
        Object.defineProperties(configuration, descriptors);
      }
    });
  }, 30_000);

  it.each(['connected', 'native'] as const)('admits only native authentication when the catalog adapter cannot materialize a selected account: %s', async (source) => {
    controlRequestClock();
    await withTempDir('catalog-unsupported-account-', async (cwd) => {
      const credentialKeys = ['privateKeyFile', 'legacyPrivateKeyFile'] as const;
      const credentialDescriptors = credentialKeys.map((key) => Object.getOwnPropertyDescriptor(configuration, key)!);
      credentialKeys.forEach((key) => Object.defineProperty(configuration, key, { value: join(cwd, key), configurable: true }));
      try {
        const startupPath = join(cwd, 'native-startup');
        const executable = await writeExecutableShim({
          dir: cwd, fileName: 'cursor-fixture.mjs', contents: `#!${process.execPath}\n
            import {writeFileSync} from 'node:fs';
            writeFileSync(${JSON.stringify(startupPath)}, String(process.pid));
            const send = message => process.stdout.write(JSON.stringify({jsonrpc:'2.0',...message})+'\\n');
            let buffer = '';
            process.stdin.on('data', chunk => {
              buffer += chunk;
              const lines = buffer.split('\\n'); buffer = lines.pop() || '';
              for (const line of lines) {
                if (!line.trim()) continue;
                const request = JSON.parse(line);
                if (request.method === 'initialize') send({id:request.id,result:{protocolVersion:1,
                  agentCapabilities:{sessionCapabilities:{close:{}}},authMethods:[{id:'cursor_login',name:'Native login'}]}});
                else if (request.method === 'session/new') {
                  send({method:'session/update',params:{sessionId:'native-session',update:{sessionUpdate:'available_commands_update',
                    availableCommands:[{name:'review',description:'Review the project'}]}}});
                  send({id:request.id,result:{sessionId:'native-session'}});
                } else if (request.id !== undefined) send({id:request.id,result:{}});
              }
            });
          `,
        });
        const { call } = createEncryptedRpcTestClient({ scopePrefix: 'catalog-unsupported-account', registerHandlers: registerCapabilitiesHandlers });
        const result = await call(RPC_METHODS.CAPABILITIES_INVOKE, {
          id: 'cli.cursor', method: 'probeCatalogs', params: {
            cwd, timeoutMs: 5_000,
            connectedServices: { v: 1, bindingsByServiceId: {
              'openai-codex': source === 'connected'
                ? { source, selection: 'profile', profileId: 'selected-fixture' }
                : { source },
            } },
            environmentVariables: { HAPPIER_CURSOR_PATH: executable },
          },
        });
        if (source === 'connected') {
          expect(result).toMatchObject({ ok: false, error: { code: 'connected-service-preflight-failed' } });
          expect(existsSync(startupPath)).toBe(false);
        } else {
          expect(result).toMatchObject({ ok: true, result: { commands: { supported: true, items: [{ command: 'review' }] } } });
          const pid = Number(await readFile(startupPath, 'utf8'));
          expect(() => process.kill(pid, 0)).toThrow();
        }
      } finally {
        credentialKeys.forEach((key, index) => Object.defineProperty(configuration, key, credentialDescriptors[index]));
      }
    });
  }, 30_000);

  it.each([false, true])('cancels a native catalog waiter and preserves a shared healthy waiter: %s', async (shared) => {
    controlRequestClock();
    const bothJoined = observeWaiters(2);
    await withTempDir('catalog-cancellation-', async (cwd) => {
      const shutdown = await holdProviderRequest();
      const credentialKeys = ['privateKeyFile', 'legacyPrivateKeyFile'] as const;
      const credentialDescriptors = credentialKeys.map((key) => Object.getOwnPropertyDescriptor(configuration, key)!);
      credentialKeys.forEach((key) => Object.defineProperty(configuration, key, { value: join(cwd, key), configurable: true }));
      const gate = await holdProviderRequest();
      const controller = new AbortController();
      const startupPath = join(cwd, 'native-startups');
      const { manager } = createEncryptedRpcTestClient({ scopePrefix: 'catalog-cancellation', registerHandlers: registerCapabilitiesHandlers });
      const request = {
        id: 'cli.codex', method: 'probeCatalogs', params: {
          cwd, timeoutMs: 5_000, runtimeKindOverride: 'appServer',
          environmentVariables: {
            HAPPIER_CODEX_APP_SERVER_BIN: fileURLToPath(new URL('../../backends/codex/preflight/__fixtures__/fakeCodexAppServer.mjs', import.meta.url)),
            HAPPIER_TEST_CATALOG_START_FILE: startupPath,
            HAPPIER_TEST_CATALOG_GATE: gate.url,
            HAPPIER_TEST_CATALOG_SHUTDOWN_GATE: shutdown.url,
          },
        },
      };
      let pending: Promise<unknown> | undefined;
      let other: Promise<unknown> | undefined;
      try {
        pending = manager.invokeLocal(RPC_METHODS.CAPABILITIES_INVOKE, request, { signal: controller.signal });
        if (shared) other = manager.invokeLocal(RPC_METHODS.CAPABILITIES_INVOKE, request);
        await Promise.race([Promise.all([gate.firstRequest, ...(shared ? [bothJoined] : [])]), pending.then(result => {
          throw new Error(`Catalog settled before the provider received skills/list: ${JSON.stringify(result)}`);
        })]);
        expect(existsSync(startupPath)).toBe(true);
        const startedPids = (await readFile(startupPath, 'utf8')).trim().split('\n').map(Number);
        controller.abort();
        // A new request arriving during the old launch's shutdown needs a fresh launch.
        if (!shared) other = manager.invokeLocal(RPC_METHODS.CAPABILITIES_INVOKE, request);
        await bothJoined;
        shutdown.release();
        await expect(pending).resolves.toMatchObject({ ok: false, error: { code: 'preflight-catalog-unavailable' } });
        if (shared) expect(() => process.kill(startedPids[0], 0)).not.toThrow();
        else expect(() => process.kill(startedPids[0], 0)).toThrow();
        gate.release();
        if (other) await expect(other).resolves.toMatchObject({ ok: true, result: { skills: { supported: true } } });
        const pids = (await readFile(startupPath, 'utf8')).trim().split('\n').map(Number);
        expect(pids).toHaveLength(shared ? 1 : 2);
        for (const pid of pids) expect(() => process.kill(pid, 0)).toThrow();
      } finally {
        controller.abort();
        gate.release();
        shutdown.release();
        await Promise.allSettled([pending, other]);
        await shutdown.close();
        await gate.close();
        credentialKeys.forEach((key, index) => Object.defineProperty(configuration, key, credentialDescriptors[index]));
      }
    });
  }, 30_000);

  it.each(['reply', 'leave'] as const)('carries a 120-second waiter through Codex initialize and skills/list: %s', async (ending) => {
    const advanceRequest = controlRequestClock();
    const advanceNative = controlCodexRpcClock();
    await withTempDir('catalog-codex-lifetime-', async (cwd) => {
      const credentialKeys = ['privateKeyFile', 'legacyPrivateKeyFile'] as const;
      const credentialDescriptors = credentialKeys.map((key) => Object.getOwnPropertyDescriptor(configuration, key)!);
      credentialKeys.forEach((key) => Object.defineProperty(configuration, key, { value: join(cwd, key), configurable: true }));
      const gate = await holdProviderRequest();
      const controller = new AbortController();
      const startupPath = join(cwd, 'native-startups');
      const { manager } = createEncryptedRpcTestClient({ scopePrefix: 'catalog-codex-lifetime', registerHandlers: registerCapabilitiesHandlers });
      const request = {
        id: 'cli.codex', method: 'probeCatalogs', params: {
          cwd, timeoutMs: 120_000, runtimeKindOverride: 'appServer',
          environmentVariables: {
            HAPPIER_CODEX_APP_SERVER_BIN: fileURLToPath(new URL('../../backends/codex/preflight/__fixtures__/fakeCodexAppServer.mjs', import.meta.url)),
            HAPPIER_TEST_CATALOG_START_FILE: startupPath,
            HAPPIER_TEST_CATALOG_GATE: gate.url,
          },
        },
      };
      const pending = manager.invokeLocal(RPC_METHODS.CAPABILITIES_INVOKE, request, { signal: controller.signal });
      try {
        await Promise.race([gate.firstRequest, pending.then(result => {
          throw new Error(`Catalog settled before the provider received skills/list: ${JSON.stringify(result)}`);
        })]);
        // Seventy seconds pass on both clocks: past Codex's 60-second RPC default, inside the waiter's 120.
        advanceRequest(70_000);
        advanceNative(70_000);
        if (ending === 'reply') {
          gate.release();
          await expect(pending).resolves.toMatchObject({ ok: true, result: {
            skills: { supported: true, items: [{ name: 'review', path: `${cwd}/SKILL.md` }] },
          } });
        } else {
          const [pid] = (await readFile(startupPath, 'utf8')).trim().split('\n').map(Number);
          expect(() => process.kill(pid, 0)).not.toThrow();
          // The last waiter leaves: the lifetime ends, and with it the held skills/list and its provider.
          controller.abort();
          await expect(pending).resolves.toMatchObject({ ok: false, error: { code: 'preflight-catalog-unavailable' } });
          expect(() => process.kill(pid, 0)).toThrow();
        }
      } finally {
        controller.abort();
        gate.release();
        await Promise.allSettled([pending]);
        await gate.close();
        credentialKeys.forEach((key, index) => Object.defineProperty(configuration, key, credentialDescriptors[index]));
      }
    });
  }, 30_000);

  it('bounds account-settings preparation by the catalog request budget', async () => {
    const advance = controlRequestClock();
    await withTempDir('catalog-settings-budget-', async (cwd) => {
      const overrides = {
        happyHomeDir: cwd, activeServerDir: cwd,
        privateKeyFile: join(cwd, 'access.key'), legacyPrivateKeyFile: join(cwd, 'legacy.key'),
        apiServerUrl: 'http://catalog-settings-boundary.test',
        clientEncryptionRequirement: 'follow_account',
      };
      const descriptors = Object.fromEntries(Object.keys(overrides).map((key) => [key, Object.getOwnPropertyDescriptor(configuration, key)!]));
      Object.defineProperties(configuration, Object.fromEntries(Object.entries(overrides).map(([key, value]) => [key, { value, configurable: true }])));
      await writeFile(configuration.privateKeyFile, JSON.stringify({ token: 'catalog-fixture', secret: Buffer.alloc(32, 7).toString('base64') }));
      resetInMemoryAccountSettingsContextForTests();
      const originalAdapter = axios.defaults.adapter;
      const startupPath = join(cwd, 'native-startups');
      const rpcLogPath = join(cwd, 'catalog-rpc.log');
      const cacheLockPath = `${resolveAccountSettingsCachePath({ token: 'catalog-fixture' })}.lock`;
      let settingsWriteCompleted!: () => void;
      const settingsWrite = new Promise<void>((resolve) => { settingsWriteCompleted = resolve; });
      const originalUnlink = fsPromises.unlink;
      // The cache lock's release is the final asynchronous preparation effect.
      // Wait for real filesystem completion before checking for a late native launch.
      const unlink = vi.spyOn(fsPromises, 'unlink').mockImplementation(async (path) => {
        await originalUnlink(path);
        if (path === cacheLockPath) settingsWriteCompleted();
      });
      syncBuiltinESMExports();
      let releaseHttp!: () => void;
      const httpHeld = new Promise<void>((resolve) => { releaseHttp = resolve; });
      const entered = createDeferred<void>();
      let httpEntered = false;
      // Hold only the real HTTP adapter; settings/cache/profile/RPC owners remain real.
      const adapter: AxiosAdapter = async (config) => {
        if (config.url !== 'http://catalog-settings-boundary.test/v2/account/settings') throw new Error('Unexpected fixture HTTP request');
        httpEntered = true;
        entered.resolve();
        await httpHeld;
        return { config, status: 200, statusText: 'OK', headers: {}, data: {
          content: { t: 'plain', v: { schemaVersion: 6, codexBackendMode: 'appServer' } }, version: 1,
        } };
      };
      axios.defaults.adapter = adapter;
      const { call } = createEncryptedRpcTestClient({ scopePrefix: 'catalog-settings-budget', registerHandlers: registerCapabilitiesHandlers });
      let response: unknown;
      let pending: Promise<unknown> | undefined;
      try {
        await call(RPC_METHODS.CAPABILITIES_DESCRIBE, {});
        const request = {
          id: 'cli.codex', method: 'probeCatalogs', params: {
            cwd, timeoutMs: 500, runtimeKindOverride: 'appServer',
            environmentVariables: {
              HAPPIER_CODEX_APP_SERVER_BIN: fileURLToPath(new URL('../../backends/codex/preflight/__fixtures__/fakeCodexAppServer.mjs', import.meta.url)),
              HAPPIER_TEST_CATALOG_START_FILE: startupPath,
              HAPPIER_CODEX_APP_SERVER_RPC_LOG_PATH: rpcLogPath,
            },
          },
        };
        pending = call(RPC_METHODS.CAPABILITIES_INVOKE, request).then((value) => { response = value; return value; });
        await Promise.race([entered.promise, pending.then(() => { throw new Error('Catalog settled before account settings'); })]);
        expect(httpEntered).toBe(true);
        advance(500);
        await pending;
        expect(response).toMatchObject({ ok: false, error: { code: 'preflight-catalog-unavailable' } });
        releaseHttp();
        await pending;
        await settingsWrite;
        await new Promise<void>((resolve) => setImmediate(resolve));
        expect(existsSync(startupPath)).toBe(false);
        const retry = await call(RPC_METHODS.CAPABILITIES_INVOKE, request);
        expect(retry, JSON.stringify({ retry, nativeStarted: existsSync(startupPath),
          rpcLog: await readFile(rpcLogPath, 'utf8').catch(() => null) })).toMatchObject({ ok: true });
        expect((await readFile(startupPath, 'utf8')).trim().split('\n')).toHaveLength(1);
      } finally {
        releaseHttp();
        await pending;
        if (httpEntered) await settingsWrite;
        axios.defaults.adapter = originalAdapter;
        unlink.mockRestore();
        syncBuiltinESMExports();
        resetInMemoryAccountSettingsContextForTests();
        Object.defineProperties(configuration, descriptors);
      }
    });
  }, 30_000);

  it('rejects a malformed selected-account scope before launching with ambient authentication', async () => {
    controlRequestClock();
    await withTempDir('catalog-invalid-account-', async (cwd) => {
      const credentialKeys = ['privateKeyFile', 'legacyPrivateKeyFile'] as const;
      const credentialDescriptors = credentialKeys.map((key) => Object.getOwnPropertyDescriptor(configuration, key)!);
      credentialKeys.forEach((key) => Object.defineProperty(configuration, key, { value: join(cwd, key), configurable: true }));
      try {
        const startupPath = join(cwd, 'native-startups');
        const { call } = createEncryptedRpcTestClient({ scopePrefix: 'catalog-invalid-account', registerHandlers: registerCapabilitiesHandlers });
        const result = await call(RPC_METHODS.CAPABILITIES_INVOKE, {
          id: 'cli.codex', method: 'probeCatalogs', params: {
            cwd, timeoutMs: 5_000, runtimeKindOverride: 'appServer',
            connectedServices: { v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'profile' } } },
            environmentVariables: {
              HAPPIER_CODEX_APP_SERVER_BIN: fileURLToPath(new URL('../../backends/codex/preflight/__fixtures__/fakeCodexAppServer.mjs', import.meta.url)),
              HAPPIER_TEST_CATALOG_START_FILE: startupPath,
            },
          },
        });
        expect(result).toMatchObject({ ok: false, error: { code: 'invalid-request' } });
        expect(existsSync(startupPath)).toBe(false);
      } finally {
        credentialKeys.forEach((key, index) => Object.defineProperty(configuration, key, credentialDescriptors[index]));
      }
    });
  }, 30_000);

  it('does not probe Gemini with ambient auth when its selected connected account is unavailable', async () => {
    controlRequestClock();
    await withTempDir('gemini-preflight-catalogs-', async (cwd) => {
      const { call } = createEncryptedRpcTestClient({ scopePrefix: 'gemini-catalog-test', registerHandlers: registerCapabilitiesHandlers });
      const response = await call(RPC_METHODS.CAPABILITIES_INVOKE, {
        id: 'cli.gemini', method: 'probeCatalogs', params: {
          cwd, timeoutMs: 5_000,
          environmentVariables: { HAPPIER_GEMINI_PATH: join(cwd, 'missing-native-cli') },
          connectedServices: { v: 1, bindingsByServiceId: {
            'gemini': { source: 'connected', selection: 'group', groupId: 'fixture', profileId: 'fixture' },
          } },
        },
      });
      expect(response).toMatchObject({ ok: false, error: { code: 'connected-service-preflight-failed' } });
    });
  }, 180_000);

  it('discovers cwd-scoped Codex skills without creating a provider thread or Happier session', async () => {
    controlRequestClock();
    await withTempDir('preflight-catalogs-', async (cwd) => {
      const { call } = createEncryptedRpcTestClient({
        scopePrefix: 'machine-catalog-test',
        encryptionKey: new Uint8Array(32).fill(7),
        logger: () => undefined,
        registerHandlers: registerCapabilitiesHandlers,
      });
      const startupPath = join(cwd, 'native-startups');
      const environmentPath = join(cwd, 'native-environment.json');
      const request = {
        id: 'cli.codex', method: 'probeCatalogs', params: {
          cwd, timeoutMs: 5_000, runtimeKindOverride: 'appServer', profileId: 'gui-materialized-fixture',
          environmentVariables: {
            HAPPIER_CODEX_APP_SERVER_BIN: fileURLToPath(new URL('../../backends/codex/preflight/__fixtures__/fakeCodexAppServer.mjs', import.meta.url)),
            HAPPIER_TEST_CATALOG_START_FILE: startupPath,
            HAPPIER_TEST_CATALOG_ENV_FILE: environmentPath,
            HAPPIER_HOME_DIR: join(cwd, 'caller-controlled-daemon-home'),
          },
        },
      };
      const joined = observeWaiters(3);
      const gate = await holdProviderRequest();
      Object.assign(request.params.environmentVariables, { HAPPIER_TEST_CATALOG_GATE: gate.url });
      const pending = Array.from({ length: 3 }, () => call(RPC_METHODS.CAPABILITIES_INVOKE, request));
      try {
        await Promise.race([Promise.all([joined, gate.firstRequest]), ...pending.map(result => result.then(value => {
          throw new Error('Catalog settled before all three waiters joined: ' + JSON.stringify(value));
        }))]);
        gate.release();
        const results = await Promise.all(pending);
        const result = results[0];
        expect(result).toMatchObject({ ok: true, result: {
          commands: { supported: false, items: [] },
          skills: { supported: true, items: [{ name: 'review', path: `${cwd}/SKILL.md` }] },
        } });
        expect(results[1]).toEqual(result);
        expect(results[2]).toEqual(result);
        expect((await readFile(startupPath, 'utf8')).trim().split('\n')).toHaveLength(1);
        expect(JSON.parse(await readFile(environmentPath, 'utf8'))).toMatchObject({ HAPPIER_HOME_DIR: process.env.HAPPIER_HOME_DIR });
        const fresh = await call(RPC_METHODS.CAPABILITIES_INVOKE, request);
        expect(fresh).toEqual(result);
        expect((await readFile(startupPath, 'utf8')).trim().split('\n')).toHaveLength(2);
      } finally {
        gate.release();
        await Promise.allSettled(pending);
        await gate.close();
      }
    });
  }, 180_000);
});
