import { spawn } from 'node:child_process';
import { createServer, type Server } from 'node:http';
import { mkdirSync, writeFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { projectPath } from '@/projectPath';
import { createTempDirSync, removeTempDirSync } from '@/testkit/fs/tempDir';

describe('connect group-member from the CLI entry', () => {
  let home: string;
  let server: Server;
  let url: string;
  let succeed: boolean;
  let requests: Array<{ method: string; path: string; body: unknown; authorization: string | undefined }>;
  beforeEach(async () => {
    home = createTempDirSync('happier-member-entry-');
    mkdirSync(join(home, 'servers', 'test'), { recursive: true });
    writeFileSync(join(home, 'servers', 'test', 'access.key'), JSON.stringify({ token: 'own-cli-token', encryption: null }));
    requests = [];
    succeed = false;
    server = createServer((req, res) => {
      let body = '';
      req.on('data', chunk => { body += String(chunk); });
      req.on('end', () => {
        requests.push({ method: req.method ?? '', path: new URL(req.url ?? '/', 'http://localhost').pathname, body: body ? JSON.parse(body) : null, authorization: req.headers.authorization });
        res.writeHead(succeed ? 200 : 409, { 'content-type': 'application/json' });
        res.end(JSON.stringify(succeed ? { group: { v: 1, serviceId: 'claude-subscription', groupId: 'pool', displayName: null, policy: { v: 1, autoSwitch: true }, activeProfileId: 'other', generation: 8, runtimeStateRevision: 0, state: { v: 1 }, members: [{ v: 1, serviceId: 'claude-subscription', groupId: 'pool', profileId: 'reserved', enabled: false, priority: 1, state: { v: 1 }, createdAt: 1, updatedAt: 1 }], createdAt: 1, updatedAt: 1 } } : { error: 'connect_group_generation_conflict', generation: 8 }));
      });
    });
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
    url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterEach(async () => {
    await new Promise<void>(resolve => server.close(() => resolve()));
    removeTempDirSync(home);
  });
  function run(args: string[], command = 'group-member'): Promise<{ code: number | null; stdout: string; stderr: string }> {
    return new Promise((resolve, reject) => {
      const child = spawn(process.execPath, ['--import', 'tsx', join(projectPath(), 'src', 'index.ts'), 'connect', command, ...args], {
        cwd: projectPath(), env: { ...process.env, HAPPIER_HOME_DIR: home, HAPPIER_ACTIVE_SERVER_ID: 'test', HAPPIER_SERVER_URL: url, HAPPIER_WEBAPP_URL: url, HAPPIER_CLI_UPDATE_CHECK: '0', HAPPIER_CLI_RUNTIME_DISABLE: '1' }, stdio: ['ignore', 'pipe', 'pipe'],
      });
      let stdout = ''; let stderr = '';
      child.stdout.on('data', chunk => { stdout += String(chunk); });
      child.stderr.on('data', chunk => { stderr += String(chunk); });
      child.on('error', reject);
      child.on('exit', code => resolve({ code, stdout, stderr }));
    });
  }
  it('reports an unavailable daemon rather than an empty census', async () => {
    const result = await run(['--service', 'claude-subscription', '--group', 'pool'], 'group-bindings');
    expect(result.code).not.toBe(0);
    expect(result.stderr).toContain('No daemon running');
    expect(requests).toEqual([]);
  }, 70_000);
  it('sends exactly one authenticated CAS disable and surfaces a conflict without retry', async () => {
    const result = await run(['disable', '--service', 'claude-subscription', '--group', 'pool', '--profile', 'reserved', '--expected-generation', '7']);
    expect(result.code).not.toBe(0);
    expect(requests).toEqual([{ method: 'PATCH', path: '/v3/connect/claude-subscription/groups/pool/members/reserved', body: { enabled: false, expectedGeneration: 7 }, authorization: 'Bearer own-cli-token' }]);
    expect(result.stderr).toContain('generation');
  }, 70_000);
  it('returns the server-confirmed disabled member on success', async () => {
    succeed = true;
    const result = await run(['disable', '--service', 'claude-subscription', '--group', 'pool', '--profile', 'reserved', '--expected-generation', '7']);
    expect(result.code, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout).group.members[0]).toMatchObject({ profileId: 'reserved', enabled: false });
    expect(requests).toHaveLength(1);
  }, 70_000);
  it.each([
    ['disable', '--service', 'claude-subscription', '--group', 'pool', '--profile', 'reserved'],
    ['disable', '--service', 'claude-subscription', '--group', 'pool', '--profile', 'reserved', '--expected-generation', '7', '--expected-generation', '8'],
    ['disable', '--service', 'claude-subscription', '--group', 'pool', '--profile', 'reserved', '--expected-generation', '7x'],
  ])('refuses invalid arguments before any request: %j', async (...args) => {
    const result = await run(args);
    expect(result.code).not.toBe(0);
    expect(requests).toEqual([]);
  }, 70_000);
});
