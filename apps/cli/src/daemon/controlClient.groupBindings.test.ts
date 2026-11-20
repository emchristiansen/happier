import { afterEach, describe, expect, it, vi } from 'vitest';
import * as client from './controlClient';

vi.mock('@/persistence', async (original) => ({
  ...await original<typeof import('@/persistence')>(),
  readDaemonState: async () => ({ pid: 123, httpPort: 4321, controlToken: 'fixture-token' }),
}));
afterEach(() => vi.restoreAllMocks());

describe('daemon group binding census client', () => {
  it('carries authenticated request and rejects a malformed response instead of inventing an empty census', async () => {
    vi.spyOn(process, 'kill').mockImplementation(() => true);
    const fetch = vi.fn(async () => new Response(JSON.stringify({ unexpected: true }), { status: 200 }));
    vi.stubGlobal('fetch', fetch);
    const query = (client as Record<string, any>).readDaemonGroupBindings;
    expect(typeof query).toBe('function');
    await expect(query({ serviceId: 'claude-subscription', groupId: 'pool' })).rejects.toThrow();
    const [url, options] = fetch.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('http://127.0.0.1:4321/connected-service-auth/group-bindings');
    expect(new Headers(options.headers).get('x-happier-daemon-token')).toBe('fixture-token');
    expect(JSON.parse(String(options.body))).toEqual({ serviceId: 'claude-subscription', groupId: 'pool' });
  });
});
