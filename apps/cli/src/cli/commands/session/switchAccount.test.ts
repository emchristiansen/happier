import { afterEach, describe, expect, it, vi } from 'vitest';
import { cmdSessionSwitchAccount } from './switchAccount';

const request = vi.hoisted(() => vi.fn());
vi.mock('@/daemon/controlClient', () => ({ requestDaemonSessionSwitchAccount: request }));
afterEach(() => { vi.restoreAllMocks(); request.mockReset(); });

describe('session switch-account', () => {
  it.each([
    [[], 'missing target'],
    [['--group', 'pool', '--profile', 'member'], 'ambiguous target'],
    [['--group', 'pool', '--unknown'], 'unknown flag'],
  ] as const)('refuses %s before contacting the daemon', async (flags, _description) => {
    await expect(cmdSessionSwitchAccount(['switch-account', 'session', '--service', 'openai-codex', ...flags])).rejects.toThrow();
    expect(request).not.toHaveBeenCalled();
  });

  it('submits only the explicitly named service and profile and prints the selected member', async () => {
    const stdout = vi.spyOn(console, 'log').mockImplementation(() => {});
    request.mockResolvedValue({ ok: true, profileId: 'member' });
    await cmdSessionSwitchAccount(['switch-account', 'session', '--profile', 'member', '--service', 'claude-subscription']);
    expect(request).toHaveBeenCalledWith({
      sessionId: 'session', serviceId: 'claude-subscription', target: { selection: 'profile', profileId: 'member' },
    });
    expect(stdout).toHaveBeenCalledWith('member');
  });
});
