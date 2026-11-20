import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { projectPath } from '@/projectPath';
import { createTempDirSync, removeTempDirSync } from '@/testkit/fs/tempDir';
import { createDaemonControlApp } from '@/daemon/controlServer';
import { createGroupBindingObserver } from '@/daemon/diagnostics/groupBindingObserver';
import { ConnectedServiceRuntimeRegistry } from '@/daemon/connectedServices/runtimeRegistry/registry';
import { createRuntimeGenerationApplicationProofResolver } from '@/daemon/connectedServices/accountGroups/generation/createRuntimeGenerationApplicationProofResolver';

// Real source CLI, authenticated canonical HTTP client, local control transport and proof composition.
// HTTP account/adapter and provider verification are synthetic boundaries, no live account effects.
describe('group-recipients source CLI vertical', () => {
  it.each(['match', 'wrong-account', 'old-server'] as const)('keeps %s scope and coverage truthful', async mode => {
    const home = createTempDirSync('happier-recipients-entry-');
    const requests: string[] = [];
    const server = createServer((req, res) => {
      requests.push(req.url!);
      if (req.headers.authorization !== 'Bearer fixture') { res.writeHead(401); res.end('{}'); return; }
      const profile = req.url === '/v1/account/profile';
      res.writeHead(!profile && mode === 'old-server' ? 404 : 200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(profile ? { id: 'account' } : { v: 1, accountId: 'account', observedAt: 1, coverage: 'adapter-snapshot', temporalScope: 'point-in-time-not-a-fence', recipients: [
        { socketId: 'local', clientType: 'machine-scoped', machineId: 'machine' },
        { socketId: 'remote', clientType: 'machine-scoped', machineId: 'remote' },
        { socketId: 'ui', clientType: 'user-scoped', machineId: null },
      ] }));
    });
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('No address');
    const url = `http://127.0.0.1:${address.port}`;
    const registry = new ConnectedServiceRuntimeRegistry();
    const children = [{ startedBy: 'daemon' as const, pid: 12, happySessionId: 'session' }];
    registry.registerTarget({ pid: 12, sessionId: 'session', agentId: 'claude', connectedServicesBindingsRaw: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool' } } }, connectedServiceSelectionsEnv: { HAPPIER_CONNECTED_SERVICE_SELECTIONS_JSON: JSON.stringify([{ kind: 'group', serviceId: 'claude-subscription', groupId: 'pool', activeProfileId: 'actual', fallbackProfileId: 'actual', generation: 7 }]) } });
    const observeGroupBindings = createGroupBindingObserver({ getChildren: () => children, registry,
      readAccountId: async () => mode === 'wrong-account' ? 'other' : 'account',
      identity: { machineId: 'machine', daemonId: 'daemon-live', daemonVersion: 'test', daemonPid: process.pid, serverUrl: url },
      resolveProofs: createRuntimeGenerationApplicationProofResolver({
        getCurrentGroup: async () => ({ serviceId: 'claude-subscription', groupId: 'pool', activeProfileId: 'actual', generation: 7 }),
        resolveLifecycleDescriptor: async () => ({ verifyGenerationApplication: async () => ({ status: 'verified', source: 'shared_surface', sharedAuthSurfaceId: 'pool', credentialRevision: 'csr_7123456789ABCDEFGHJKMNPQRS', credentialFingerprint: 'sha256:abcdef12' }) }),
      }),
    });
    const app = createDaemonControlApp({ getChildren: () => children, machineId: 'machine', observeGroupBindings, controlToken: 'test-token', stopSession: async () => ({ status: 'not_found' as const }), spawnSession: async () => ({ type: 'success', sessionId: 'unused' }), requestShutdown: () => {}, onHappySessionWebhook: () => {} });
    try {
      const controlUrl = await app.listen({ port: 0, host: '127.0.0.1' });
      mkdirSync(join(home, 'servers', 'test'), { recursive: true });
      writeFileSync(join(home, 'servers', 'test', 'access.key'), JSON.stringify({ token: 'fixture', encryption: null }));
      writeFileSync(join(home, 'servers', 'test', 'daemon.state.json'), JSON.stringify({ pid: process.pid, httpPort: Number(new URL(controlUrl).port), startedAt: Date.now(), startedWithCliVersion: 'test', controlToken: 'test-token' }));
      const result = await new Promise<{ code: number | null; stdout: string; stderr: string }>((resolve, reject) => {
        const child = spawn(process.execPath, ['--import', 'tsx', join(projectPath(), 'src', 'index.ts'), 'connect', 'group-recipients', '--service', 'claude-subscription', '--group', 'pool'], { cwd: projectPath(), env: { ...process.env, HAPPIER_HOME_DIR: home, HAPPIER_ACTIVE_SERVER_ID: 'test', HAPPIER_SERVER_URL: url, HAPPIER_WEBAPP_URL: url, HAPPIER_CLI_UPDATE_CHECK: '0', HAPPIER_CLI_RUNTIME_DISABLE: '1' }, stdio: ['ignore', 'pipe', 'pipe'] });
        let stdout = ''; let stderr = '';
        child.stdout.on('data', chunk => { stdout += String(chunk); }); child.stderr.on('data', chunk => { stderr += String(chunk); });
        child.on('error', reject); child.on('close', code => resolve({ code, stdout, stderr }));
      });
      expect(result.code, result.stderr).toBe(0);
      const output = JSON.parse(result.stdout);
      if (mode === 'old-server') expect(output).toMatchObject({ status: 'unknown', reason: 'unsupported' });
      else {
        expect(output).toMatchObject({ baseline: 'unknown', temporalScope: 'point-in-time-not-a-fence' });
        if (mode === 'wrong-account') expect(output.recipients[0].observation).toMatchObject({ status: 'unknown', reason: 'daemon-account-or-server-mismatch' });
        else expect(output.recipients[0].observation).toMatchObject({ status: 'observed', daemon: { daemonId: 'daemon-live', machineId: 'machine', children: [{ currentProfileId: 'actual', generation: 7, status: 'verified' }] } });
        expect(output.recipients[1].observation.status).toBe('unknown');
        expect(output.recipients[2].observation.status).toBe('unknown');
      }
      expect(requests).toEqual(['/v1/account/profile', '/v3/connect/recipients']);
    } finally { await app.close(); await new Promise<void>(resolve => server.close(() => resolve())); removeTempDirSync(home); }
  }, 70_000);
});
