import { spawn } from 'node:child_process';
import { createServer, type Server } from 'node:http';
import { mkdirSync, writeFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { projectPath } from '@/projectPath';
import { createTempDirSync, removeTempDirSync } from '@/testkit/fs/tempDir';
import { resolveConnectedServiceAuthGroupPriorityPrimaryProfileId } from '@/daemon/connectedServices/accountGroups/selection/selectConnectedServiceAuthGroupCandidate';

describe('connect group-member from the CLI entry', () => {
  let home: string;
  let server: Server;
  let url: string;
  let succeed: boolean;
  let createResponse: unknown;
  let createStatus: number;
  let memberStatus: number;
  let memberResponse: unknown;
  let requests: Array<{ method: string; path: string; body: unknown; authorization: string | undefined }>;
  beforeEach(async () => {
    home = createTempDirSync('happier-member-entry-');
    mkdirSync(join(home, 'servers', 'test'), { recursive: true });
    writeFileSync(join(home, 'servers', 'test', 'access.key'), JSON.stringify({ token: 'own-cli-token', encryption: null }));
    requests = [];
    succeed = false;
    createStatus = 200;
    memberStatus = 200;
    memberResponse = { group: { v: 1, serviceId: 'claude-subscription', groupId: 'pool', displayName: null, policy: { v: 1, autoSwitch: true }, activeProfileId: 'other', generation: 8, runtimeStateRevision: 0, state: { v: 1 }, members: [{ v: 1, serviceId: 'claude-subscription', groupId: 'pool', profileId: 'reserved', enabled: false, priority: 1, state: { v: 1 }, createdAt: 1, updatedAt: 1 }], createdAt: 1, updatedAt: 1 } };
    createResponse = { group: { v: 1, serviceId: 'claude-subscription', groupId: 'pool', displayName: null, policy: { v: 1, autoSwitch: true }, activeProfileId: 'other', generation: 1, runtimeStateRevision: 0, state: { v: 1 }, members: [{ v: 1, serviceId: 'claude-subscription', groupId: 'pool', profileId: 'other', enabled: true, priority: 17, state: { v: 1 }, createdAt: 1, updatedAt: 1 }], createdAt: 1, updatedAt: 1 } };
    server = createServer((req, res) => {
      let body = '';
      req.on('data', chunk => { body += String(chunk); });
      req.on('end', () => {
        requests.push({ method: req.method ?? '', path: new URL(req.url ?? '/', 'http://localhost').pathname, body: body ? JSON.parse(body) : null, authorization: req.headers.authorization });
        if (req.method === 'POST' && succeed) {
          res.writeHead(createStatus, { 'content-type': 'application/json', ...(createStatus === 307 || createStatus === 308 ? { location: '/redirect-target' } : {}) });
          res.end(JSON.stringify(createResponse));
          return;
        }
        res.writeHead(succeed ? (req.url?.startsWith('/redirect-target') ? 200 : memberStatus) : 409, { 'content-type': 'application/json', ...(succeed && [301, 302, 303, 307, 308].includes(memberStatus) && req.url?.startsWith('/v3/') ? { location: '/redirect-target' } : {}) });
        res.end(JSON.stringify(succeed ? memberResponse : { error: 'connect_group_generation_conflict', generation: 8 }));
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
  it('creates a group with explicit members and policy using one authenticated request', async () => {
    succeed = true;
    const result = await run(['--service', 'claude-subscription', '--group', 'pool', '--member-json', '{"profileId":"other","priority":17}', '--policy-json', '{"autoSwitch":true}'], 'group-create');
    expect(result.code, result.stderr).toBe(0);
    expect(requests).toEqual([{ method: 'POST', path: '/v3/connect/claude-subscription/groups', body: { groupId: 'pool', members: [{ profileId: 'other', enabled: true, priority: 17 }], policy: { autoSwitch: true } }, authorization: 'Bearer own-cli-token' }]);
    expect(JSON.parse(result.stdout).group.groupId).toBe('pool');
  }, 70_000);
  it('preserves explicit priorities through the real priority selector', async () => {
    succeed = true;
    const group = (createResponse as { group: Record<string, unknown> }).group;
    const member = (group.members as Array<Record<string, unknown>>)[0];
    group.members = [{ ...member, profileId: 'z-first', priority: 10 }, { ...member, profileId: 'a-second', priority: 20 }];
    group.policy = { v: 1, strategy: 'priority', autoSwitch: true };
    const result = await run(['--service', 'claude-subscription', '--group', 'pool', '--member-json', '{"profileId":"z-first","priority":10}', '--member-json', '{"profileId":"a-second","priority":20}', '--policy-json', '{"strategy":"priority","autoSwitch":true}'], 'group-create');
    expect(result.code, result.stderr).toBe(0);
    const body = requests[0].body as { members: Array<{ profileId: string; priority: number; enabled: boolean }> };
    const members = body.members.map(m => ({ ...m, createdAtMs: 1 }));
    expect(resolveConnectedServiceAuthGroupPriorityPrimaryProfileId(members as Parameters<typeof resolveConnectedServiceAuthGroupPriorityPrimaryProfileId>[0])).toBe('z-first');
  }, 70_000);
  it.each([
    ['all', [], [], 0],
    ['selected', ['weekly'], ['weekly'], 0],
    ['selected', ['weekly'], ['daily'], 1],
  ])('compares quota policy arrays by value (%s)', async (mode, requested, returned, failure) => {
    succeed = true;
    const group = (createResponse as { group: Record<string, unknown> }).group;
    group.policy = { v: 1, autoSwitch: true, quotaLimitSelection: { mode, providerLimitIds: returned } };
    const result = await run(['--service', 'claude-subscription', '--group', 'pool', '--member-json', '{"profileId":"other","priority":17}', '--policy-json', JSON.stringify({ quotaLimitSelection: { mode, providerLimitIds: requested } })], 'group-create');
    if (failure) { expect(result.code).not.toBe(0); expect(result.stderr).toContain('reconcile'); }
    else expect(result.code, result.stderr).toBe(0);
    expect(requests).toHaveLength(1);
  }, 70_000);
  it('does not retry a conflicting create', async () => {
    const result = await run(['--service', 'claude-subscription', '--group', 'pool', '--member-json', '{"profileId":"other","priority":17}', '--policy-json', '{"autoSwitch":true}'], 'group-create');
    expect(result.code).not.toBe(0);
    expect(requests).toHaveLength(1);
  }, 70_000);
  it.each([
    ['--service', 'claude-subscription', '--group', 'pool', '--policy-json', '{}'],
    ['--service', 'claude-subscription', '--group', 'pool', '--member-json', '{"profileId":"other","priority":17}', '--member-json', '{"profileId":"other","priority":17}', '--policy-json', '{}'],
    ['--service', 'claude-subscription', '--group', 'pool', '--member-json', '{"profileId":"other","priority":17}', '--policy-json', 'not-json'],
  ])('rejects malformed create before any request: %j', async (...args) => {
    const result = await run(args, 'group-create');
    expect(result.code).not.toBe(0);
    expect(requests).toEqual([]);
  }, 70_000);
  it.each([307, 308])('does not follow redirect %i and reports an unconfirmed create', async status => {
    succeed = true; createStatus = status;
    const result = await run(['--service', 'claude-subscription', '--group', 'pool', '--member-json', '{"profileId":"other","priority":17}', '--policy-json', '{"autoSwitch":true}'], 'group-create');
    expect(result.code).not.toBe(0);
    expect(result.stderr).toContain('reconcile');
    expect(requests.map(r => r.path)).toEqual(['/v3/connect/claude-subscription/groups']);
  }, 70_000);
  it.each(['wrong-group', 'missing-members', 'wrong-members', 'wrong-policy'])('does not confirm %s response', async variant => {
    succeed = true;
    const group = (createResponse as { group: Record<string, unknown> }).group;
    if (variant === 'wrong-group') group.groupId = 'other';
    if (variant === 'missing-members') delete group.members;
    if (variant === 'wrong-members') (group.members as Array<Record<string, unknown>>)[0].profileId = 'excluded';
    if (variant === 'wrong-policy') group.policy = { v: 1, autoSwitch: false };
    const result = await run(['--service', 'claude-subscription', '--group', 'pool', '--member-json', '{"profileId":"other","priority":17}', '--policy-json', '{"autoSwitch":true}'], 'group-create');
    expect(result.code).not.toBe(0);
    expect(result.stderr).toContain('reconcile');
    expect(requests).toHaveLength(1);
  }, 70_000);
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
  it.each([301, 302, 303, 307, 308])('does not follow member-disable redirect %i or replay the mutation', async status => {
    succeed = true;
    memberStatus = status;
    const result = await run(['disable', '--service', 'claude-subscription', '--group', 'pool', '--profile', 'reserved', '--expected-generation', '7']);
    expect({ code: result.code, requests }).toMatchObject({ code: 1, requests: [{ method: 'PATCH', path: '/v3/connect/claude-subscription/groups/pool/members/reserved' }] });
    expect(requests).toHaveLength(1);
    expect(result.stdout).toBe('');
    expect(result.stderr).toContain('reconcile');
  }, 70_000);
  it.each(['wrong-service', 'wrong-group', 'missing-members', 'wrong-profile', 'wrong-member-service', 'wrong-member-group', 'enabled', 'missing-enabled', 'duplicate-profile', 'stale-generation'])('does not confirm member-disable with %s receipt', async variant => {
    succeed = true;
    const group = (memberResponse as { group: Record<string, unknown> }).group;
    const members = group.members as Array<Record<string, unknown>>;
    if (variant === 'wrong-service') group.serviceId = 'openai-codex';
    if (variant === 'wrong-group') group.groupId = 'another';
    if (variant === 'missing-members') delete group.members;
    if (variant === 'wrong-profile') members[0].profileId = 'another';
    if (variant === 'wrong-member-service') members[0].serviceId = 'openai-codex';
    if (variant === 'wrong-member-group') members[0].groupId = 'another';
    if (variant === 'enabled') members[0].enabled = true;
    if (variant === 'missing-enabled') delete members[0].enabled;
    if (variant === 'duplicate-profile') members.push({ ...members[0] });
    if (variant === 'stale-generation') group.generation = 6;
    const result = await run(['disable', '--service', 'claude-subscription', '--group', 'pool', '--profile', 'reserved', '--expected-generation', '7']);
    expect({ code: result.code, stdout: result.stdout }).toEqual({ code: 1, stdout: '' });
    expect(result.stderr).toContain('reconcile');
    expect(requests).toHaveLength(1);
  }, 70_000);
  it.each([7, 8, 9])('returns the server-confirmed disabled member at generation %i (including a no-op)', async generation => {
    succeed = true;
    (memberResponse as { group: { generation: number } }).group.generation = generation;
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
