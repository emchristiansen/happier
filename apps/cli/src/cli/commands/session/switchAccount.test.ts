import { afterEach, describe, expect, it, vi } from 'vitest';
import { cmdSessionSwitchAccount } from './switchAccount';
import * as output from '@/cli/output/jsonEnvelope';

const request = vi.hoisted(() => vi.fn());
vi.mock('@/daemon/controlClient', () => ({ requestDaemonSessionSwitchAccount: request }));
afterEach(() => { vi.restoreAllMocks(); request.mockReset(); });

describe('session switch-account', () => {
  it.each([
    [[], 'missing target'],
    [['--group', 'pool', '--profile', 'member'], 'a single-account target beside a pool'],
    [['--profile', 'member'], 'a single-account target'],
    [['--group', 'pool', '--unknown'], 'unknown flag'],
  ] as const)('refuses %s before contacting the daemon', async (flags, _description) => {
    await expect(cmdSessionSwitchAccount(['switch-account', 'session', '--service', 'openai-codex', ...flags])).rejects.toThrow();
    expect(request).not.toHaveBeenCalled();
  });

  it('reports the existing group when it has no applied member', async () => {
    const stdout = vi.spyOn(console, 'log').mockImplementation(() => {});
    request.mockResolvedValue({ ok: true, profileId: null, groupId: 'pool' });
    await cmdSessionSwitchAccount(['switch-account', 'session', '--group', 'pool', '--service', 'claude-subscription']);
    expect(stdout).toHaveBeenCalledWith('Already bound to pool.');
  });

  it('submits only the explicitly named service and pool and prints the selected member', async () => {
    const stdout = vi.spyOn(console, 'log').mockImplementation(() => {});
    request.mockResolvedValue({ ok: true, profileId: 'member' });
    await cmdSessionSwitchAccount(['switch-account', 'session', '--group', 'claude-all', '--service', 'claude-subscription']);
    expect(request).toHaveBeenCalledWith({
      sessionId: 'session', serviceId: 'claude-subscription', target: { selection: 'group', groupId: 'claude-all' },
    });
    expect(stdout).toHaveBeenCalledWith('member');
  });

  it('prints the HTTP status and original refusal body with the failure code', async () => {
    const previousExitCode = process.exitCode;
    const stderr = vi.spyOn(console, 'error').mockImplementation(() => {});
    const details = { status: 409, body: '{"code":"connected_service_member_held"}' };
    request.mockResolvedValue({ ok: false, errorCode: 'connected_service_member_held', details });
    try {
      await cmdSessionSwitchAccount(['switch-account', 'session', '--group', 'pool', '--service', 'openai-codex']);
      expect(stderr).toHaveBeenCalledWith(`connected_service_member_held (HTTP 409)\n${details.body}`);
      expect(process.exitCode).toBe(1);
    } finally {
      process.exitCode = previousExitCode;
    }
  });

  it('includes HTTP evidence in the JSON error envelope', async () => {
    const print = vi.spyOn(output, 'printJsonEnvelope').mockResolvedValue(undefined);
    const details = { status: 503, body: ' service unavailable\n' };
    request.mockResolvedValue({ ok: false, errorCode: 'daemon_http_error', details });
    await cmdSessionSwitchAccount(['switch-account', 'session', '--group', 'pool', '--service', 'openai-codex', '--json']);
    expect(print).toHaveBeenCalledWith({
      ok: false, kind: 'session_switch_account', error: { code: 'daemon_http_error', ...details },
    }, { exitCode: 1 });
  });
});
