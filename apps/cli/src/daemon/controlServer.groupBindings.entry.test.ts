import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { projectPath } from '@/projectPath';
import { createTempDirSync, removeTempDirSync } from '@/testkit/fs/tempDir';
import { createDaemonControlApp } from './controlServer';

describe('group-bindings CLI to daemon', () => {
  it('returns the daemon-owned applied member, not a pending target', async () => {
    const home = createTempDirSync('happier-bindings-composed-');
    const metadata = { path: '/', host: 'host', homeDir: '/', happyHomeDir: '/', happyLibDir: '/', happyToolsDir: '/', connectedServices: { v: 1 as const, bindingsByServiceId: { 'claude-subscription': { source: 'connected' as const, selection: 'group' as const, groupId: 'pool', member: { assignment: 'per_session' as const, profileId: 'old', decisionId: 'd1', reason: 'initial_sampled' as const, appliedAtMs: 1 }, materializedAssignment: { profileId: 'next', decisionId: 'd2', reason: 'failover' as const, materializedAtMs: 2 } } } } };
    const launchOnly = { v: 1 as const, bindingsByServiceId: { 'claude-subscription': { source: 'connected' as const, selection: 'group' as const, groupId: 'pool' } } };
    const app = createDaemonControlApp({ getChildren: () => [
      { startedBy: 'daemon', happySessionId: 's1', pid: 123, happySessionMetadataFromLocalWebhook: metadata },
      { startedBy: 'daemon', happySessionId: 'launch', pid: 124, spawnOptions: { directory: '/', connectedServices: launchOnly, environmentVariables: { HAPPIER_CONNECTED_SERVICE_SELECTIONS_JSON: JSON.stringify([{ kind: 'group', serviceId: 'claude-subscription', groupId: 'pool', activeProfileId: 'replacement', fallbackProfileId: 'replacement', generation: 7 }]) } } },
      { startedBy: 'daemon', happySessionId: 'launch-member', pid: 125, spawnOptions: { directory: '/', connectedServices: metadata.connectedServices } },
    ], machineId: 'machine', controlToken: 'test-token', stopSession: async () => ({ status: 'not_found' as const }), spawnSession: async () => ({ type: 'success', sessionId: 'unused' }), requestShutdown: () => {}, onHappySessionWebhook: () => {} });
    try {
      const address = await app.listen({ port: 0, host: '127.0.0.1' });
      mkdirSync(join(home, 'servers', 'test'), { recursive: true });
      writeFileSync(join(home, 'servers', 'test', 'daemon.state.json'), JSON.stringify({ pid: process.pid, httpPort: Number(new URL(address).port), startedAt: Date.now(), startedWithCliVersion: 'test', controlToken: 'test-token' }));
      const result = await new Promise<{ code: number | null; stdout: string; stderr: string }>((resolve, reject) => {
        const child = spawn(process.execPath, ['--import', 'tsx', join(projectPath(), 'src', 'index.ts'), 'connect', 'group-bindings', '--service', 'claude-subscription', '--group', 'pool'], { cwd: projectPath(), env: { ...process.env, HAPPIER_HOME_DIR: home, HAPPIER_ACTIVE_SERVER_ID: 'test', HAPPIER_SERVER_URL: 'http://localhost:12345', HAPPIER_CLI_UPDATE_CHECK: '0', HAPPIER_CLI_RUNTIME_DISABLE: '1' }, stdio: ['ignore', 'pipe', 'pipe'] });
        let stdout = ''; let stderr = '';
        child.stdout.on('data', chunk => { stdout += String(chunk); }); child.stderr.on('data', chunk => { stderr += String(chunk); });
        child.on('error', reject); child.on('exit', code => resolve({ code, stdout, stderr }));
      });
      expect(result.code, result.stderr).toBe(0);
      expect(JSON.parse(result.stdout)).toEqual({ children: [
        { sessionId: 's1', pid: 123, currentProfileId: 'old', pendingProfileId: 'next' },
        { sessionId: 'launch', pid: 124, currentProfileId: null, pendingProfileId: null },
        { sessionId: 'launch-member', pid: 125, currentProfileId: null, pendingProfileId: 'next' },
      ] });
    } finally { await app.close(); removeTempDirSync(home); }
  }, 70_000);
});
