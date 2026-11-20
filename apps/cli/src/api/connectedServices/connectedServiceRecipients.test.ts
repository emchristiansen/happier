import { createServer } from 'node:http';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readConnectedServiceRecipients } from './connectedServiceRecipients';
import { reloadConfiguration } from '@/configuration';

const snapshot = { v: 1, accountId: 'a', observedAt: 1, coverage: 'adapter-snapshot', temporalScope: 'point-in-time-not-a-fence', recipients: [{ socketId: 's', clientType: 'machine-scoped', machineId: 'm' }] };
describe('canonical authenticated recipient client over HTTP', () => {
  afterEach(() => { vi.unstubAllEnvs(); reloadConfiguration(); });
  async function run(body: unknown, status = 200) {
    const requests: Array<{ url: string; authorization: string | undefined }> = [];
    const server = createServer((req, res) => {
      requests.push({ url: req.url!, authorization: req.headers.authorization });
      const profile = req.url === '/v1/account/profile';
      res.writeHead(profile ? 200 : status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(profile ? { id: 'a' } : body));
    });
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('No address');
    vi.stubEnv('HAPPIER_SERVER_URL', `http://127.0.0.1:${address.port}`);
    reloadConfiguration();
    try { return { result: await readConnectedServiceRecipients({ token: 'synthetic-token' }), requests }; }
    finally { await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve())); }
  }
  it('reads account identity and recipients using the selected authenticated server', async () => {
    const { result, requests } = await run(snapshot);
    expect(result).toMatchObject({ status: 'observed', snapshot });
    expect(requests.map(request => request.url)).toEqual(['/v1/account/profile', '/v3/connect/recipients']);
    expect(requests.every(request => request.authorization === 'Bearer synthetic-token')).toBe(true);
  });
  it('returns explicit unknown on old server 404, not an empty list', async () => {
    expect((await run({ error: 'not_found' }, 404)).result).toMatchObject({ status: 'unknown', reason: 'unsupported' });
  });
  it.each([
    { ...snapshot, accountId: 'other' },
    { ...snapshot, recipients: [{ socketId: '', clientType: 'machine-scoped', machineId: 'm' }] },
    { ...snapshot, coverage: 'local-only' },
    { ...snapshot, recipients: [...snapshot.recipients, ...snapshot.recipients] },
  ])('refuses wrong-account, malformed and incomplete observations', async (body) => {
    await expect(run(body)).rejects.toThrow('recipient');
  });
  it('does not turn adapter errors into emptiness', async () => {
    await expect(run({ error: 'connected_service_recipients_unknown' }, 503)).rejects.toThrow('503');
  });
});
