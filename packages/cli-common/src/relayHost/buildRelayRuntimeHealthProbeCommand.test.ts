import { createServer } from 'node:http';
import { spawn, spawnSync } from 'node:child_process';

import { describe, expect, it } from 'vitest';

import { buildRelayRuntimeHealthProbeCommand } from './buildRelayRuntimeHealthProbeCommand.js';

describe('buildRelayRuntimeHealthProbeCommand', () => {
  it('produces a shell command that exits 0 once the configured health path responds', async () => {
    const server = createServer((req, res) => {
      if (req.url === '/v1/version') {
        res.statusCode = 200;
        res.end('ok');
        return;
      }
      res.statusCode = 404;
      res.end('not found');
    });

    try {
      await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
      const address = server.address();
      if (!address || typeof address === 'string') {
        throw new Error('Unexpected http server address');
      }
      const baseUrl = `http://127.0.0.1:${address.port}`;

      const command = buildRelayRuntimeHealthProbeCommand({
        baseUrl,
        path: '/v1/version',
        maxAttempts: 2,
        sleepSeconds: 0,
        deadlineSeconds: 60,
      });
      const child = spawn('bash', ['-c', command], { stdio: 'ignore' });
      const status = await new Promise<number | null>((resolve) => {
        child.on('exit', (code) => resolve(code));
      });
      expect(status).toBe(0);
    } finally {
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
  });

  it('produces a shell command that exits non-zero when the health path never becomes ready', () => {
    const command = buildRelayRuntimeHealthProbeCommand({
      baseUrl: 'http://127.0.0.1:9',
      path: '/v1/version',
      maxAttempts: 1,
      sleepSeconds: 0,
      deadlineSeconds: 60,
    });
    const result = spawnSync('bash', ['-c', command], { encoding: 'utf8' });
    expect(result.status).not.toBe(0);
  });

  it('supports a custom health path', () => {
    const command = buildRelayRuntimeHealthProbeCommand({
      baseUrl: 'http://127.0.0.1:3005',
      path: '/v1/version',
      maxAttempts: 1,
      sleepSeconds: 0,
      deadlineSeconds: 60,
    });

    expect(command).toContain("HEALTH_URL='http://127.0.0.1:3005/v1/version'");
  });

  it("stops at the whole probe's deadline when the relay accepts connections and never answers", async () => {
    // Accepts every connection and never answers: each attempt could otherwise wait its full 60 s.
    const server = createServer(() => {});
    try {
      await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
      const address = server.address();
      if (!address || typeof address === 'string') {
        throw new Error('Unexpected http server address');
      }
      const command = buildRelayRuntimeHealthProbeCommand({
        baseUrl: `http://127.0.0.1:${address.port}`,
        path: '/v1/version',
        maxAttempts: 100,
        sleepSeconds: 0,
        deadlineSeconds: 2,
      });
      const startedAt = Date.now();
      const child = spawn('bash', ['-c', command], { stdio: 'ignore' });
      const status = await new Promise<number | null>((resolve) => {
        child.on('exit', (code) => resolve(code));
      });
      expect(status).not.toBe(0);
      // The 2 s deadline, with room for a loaded host; 100 attempts of 60 s would take far longer.
      expect(Date.now() - startedAt).toBeLessThan(15_000);
    } finally {
      server.closeAllConnections();
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
  }, 30_000);
});
