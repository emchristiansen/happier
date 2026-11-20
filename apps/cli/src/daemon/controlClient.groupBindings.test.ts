import { afterEach, describe, expect, it, vi } from 'vitest';
import * as client from './controlClient';

vi.mock('@/persistence', async (original) => ({
  ...await original<typeof import('@/persistence')>(),
  readDaemonState: async () => ({ pid: 123, httpPort: 4321, controlToken: 'fixture-token' }),
}));
afterEach(() => vi.restoreAllMocks());

describe('daemon group binding census client', () => {
  it.each([
    { machineId: ' ' },
    { children: [{ sessionId: 's', pid: 1, currentProfileId: 'unproved', pendingProfileId: null, trackedProfileId: null, generation: null, status: 'verified', reason: null, proofSource: null }] },
  ])('refuses malformed identity or inconsistent provider proof', async override => {
    vi.spyOn(process, 'kill').mockImplementation(() => true);
    const response = { v: 2, machineId: 'm', daemonId: 'daemon', daemonVersion: 'test', daemonPid: 12,
      accountId: 'a', serverUrl: 'http://server', serviceId: 'claude-subscription', groupId: 'pool', observedAt: 1,
      coverage: 'tracked-sessions-only', temporalScope: 'point-in-time-not-a-fence', children: [], ...override };
    vi.stubGlobal('fetch', async () => new Response(JSON.stringify(response), { status: 200 }));
    await expect(client.readDaemonGroupBindings({ serviceId: 'claude-subscription', groupId: 'pool' })).rejects.toThrow('unknown');
  });
  it.each([{ children: [] }, { v: 2, children: [], machineId: '' }])('refuses legacy or malformed daemon observations', async response => {
    vi.spyOn(process, 'kill').mockImplementation(() => true);
    vi.stubGlobal('fetch', async () => new Response(JSON.stringify(response), { status: 200 }));
    await expect(client.readDaemonGroupBindings({ serviceId: 'claude-subscription', groupId: 'pool' })).rejects.toThrow('unknown');
  });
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
