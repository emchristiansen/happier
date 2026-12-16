import { afterEach, describe, expect, it, vi } from 'vitest';
import { requestDaemonSessionSwitchAccount } from './controlClient';

vi.mock('@/persistence', () => ({
  readDaemonState: async () => ({ pid: process.pid, httpPort: 12345 }),
}));

const request = {
  sessionId: 'fixture',
  serviceId: 'openai-codex',
  target: { selection: 'group', groupId: 'fixture-group' },
} as const;

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('daemon switch response diagnostics', () => {
  it.each([
    [200, '{"ok":true,"profileId":"fixture"}', { ok: true, profileId: 'fixture' }],
    [200, '{"ok":false,"errorCode":"connected_service_member_held"}', { ok: false, errorCode: 'connected_service_member_held' }],
  ])('preserves normal daemon results (%i)', async (status, body, expected) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body, { status })));
    await expect(requestDaemonSessionSwitchAccount(request)).resolves.toEqual(expected);
  });

  it.each([
    [409, '{"ok":false,"errorCode":"connected_service_member_held"}', 'connected_service_member_held'],
    [403, '{"code":"access_denied","message":"denied"}', 'access_denied'],
    [502, ' proxy response\n', 'daemon_http_error'],
    [503, '{"ok":true,"profileId":"fixture"}', 'daemon_http_error'],
    [200, ' malformed\n', 'daemon_undecodable_response'],
    [200, ' { "unexpected": 1 } ', 'daemon_undecodable_response'],
  ])('keeps the status and exact response text (%i, %s)', async (status, body, errorCode) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body, { status })));
    await expect(requestDaemonSessionSwitchAccount(request)).resolves.toEqual({
      ok: false, errorCode, details: { status, body },
    });
  });

  it('distinguishes a refused connection from a deadline', async () => {
    const cause = Object.assign(new Error('Connection refused'), { code: 'ECONNREFUSED' });
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('fetch failed', { cause })));
    await expect(requestDaemonSessionSwitchAccount(request)).resolves.toMatchObject({
      ok: false, errorCode: 'daemon_connection_refused', details: { systemCode: 'ECONNREFUSED' },
    });
    vi.spyOn(AbortSignal, 'timeout').mockReturnValue(AbortSignal.abort(new DOMException('Deadline expired', 'TimeoutError')));
    await expect(requestDaemonSessionSwitchAccount(request)).resolves.toMatchObject({
      ok: false, errorCode: 'daemon_timeout',
    });
  });
});
