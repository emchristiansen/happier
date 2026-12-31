import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { join } from 'node:path';

import { expect, it } from 'vitest';

import { projectPath } from '@/projectPath';
import { withTempDir } from '@/testkit/fs/tempDir';
import { CANONICAL_DAEMON_STATE_BASENAME } from '@/daemon/ownership/daemonOwnershipPaths';

async function list(home: string, extraArgs: string[], debug = '') {
  // Observe module loads without replacing the registry or any of its commands.
  const marker = join(home, extraArgs.length ? 'regular' : 'plain');
  const observer = `
    import { registerHooks } from 'node:module';
    import { writeFileSync } from 'node:fs';
    registerHooks({ load(url, context, nextLoad) {
      if (url.endsWith('/cli/commandRegistry.ts') || url.endsWith('/backends/catalog.ts')) writeFileSync(${JSON.stringify(marker)}, '');
      return nextLoad(url, context);
    } });
  `;
  const args = ['--import', 'tsx', '--import', 'data:text/javascript,' + encodeURIComponent(observer),
    join(projectPath(), 'src', 'index.ts'), 'daemon', 'list', ...extraArgs];
  return new Promise<{ code: number; stdout: Buffer; stderr: Buffer }>((resolve, reject) => {
    execFile(process.execPath, args, {
      cwd: projectPath(), encoding: 'buffer', timeout: 60_000,
      env: {
        ...process.env, HAPPIER_HOME_DIR: home, HAPPIER_DAEMON_LIFECYCLE_SCOPE_ID: 'list-test',
        HAPPIER_CLI_UPDATE_CHECK: '0', HAPPIER_CLI_RUNTIME_DISABLE: '1', DEBUG: debug,
      },
    }, (error, stdout, stderr) => {
      const code = error ? error.code : 0;
      if (typeof code !== 'number') return reject(error);
      resolve({ code, stdout, stderr });
    });
  });
}

it('lists fresh sessions without loading the command registry and preserves regular dispatch bytes', async () => {
  await withTempDir('daemon-list-', async (home) => {
    const requests: boolean[] = [];
    let status = 200;
    let body: unknown = { children: [{ pid: 42, sessionId: 'café' }] };
    const server = createServer((req, res) => {
      requests.push(req.method === 'POST' && req.url === '/list' && req.headers['x-happier-daemon-token'] === 'fixture');
      req.resume();
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(body));
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    try {
      const dir = join(home, 'servers', 'list-test');
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, CANONICAL_DAEMON_STATE_BASENAME), JSON.stringify({
        pid: process.pid, httpPort: (server.address() as AddressInfo).port,
        startedAt: Date.now(), startedWithCliVersion: '0.2.28', controlToken: 'fixture',
      }));
      // A trailing option terminator keeps the same handler on the general dispatch path.
      const compare = async (code: number) => {
        const regular = await list(home, ['--']);
        expect(regular.code, regular.stderr.toString()).toBe(code);
        expect(await list(home, [])).toEqual(regular);
      };
      await compare(0);
      expect(existsSync(join(home, 'regular'))).toBe(true);
      expect(existsSync(join(home, 'plain'))).toBe(false);
      body = { children: [] };
      await compare(0);
      status = 401;
      body = { error: 'unauthorized' };
      await compare(1);
      expect(requests).toEqual(Array(6).fill(true));
    } finally {
      server.close();
    }
  });
}, 180_000);

it('preserves the full dispatch stack when DEBUG is enabled and the daemon is down', async () => {
  await withTempDir('daemon-list-', async (home) => {
    const regular = await list(home, ['--'], '1');
    expect(regular.code).toBe(1);
    expect(regular.stderr.toString()).toContain('dispatchCli');
    expect(await list(home, [], '1')).toEqual(regular);
  });
}, 120_000);
