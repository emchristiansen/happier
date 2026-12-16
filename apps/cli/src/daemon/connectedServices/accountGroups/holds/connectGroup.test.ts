import axios from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as persistence from '@/persistence';
import { handleConnectCommand } from '@/cli/commands/connect';

const group = {
  v: 1, serviceId: 'claude-subscription', groupId: 'claude-all', displayName: null,
  policy: { v: 1, softSwitchRemainingPercent: 15 }, activeProfileId: null, generation: 7,
  runtimeStateRevision: 0, state: { token: 'opaque-runtime-field' }, members: [], createdAt: 1, updatedAt: 1,
};
const target = ['--service', group.serviceId, '--group', group.groupId];
const token = 'test-only-bearer';
describe('connect group', () => {
  beforeEach(() => {
    vi.spyOn(persistence, 'readCredentials').mockResolvedValue({ token, encryption: { type: 'legacy', secret: new Uint8Array(32) } });
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(process, 'exit').mockImplementation(() => { throw new Error('CLI exit'); });
    vi.spyOn(axios, 'get').mockRejectedValue(new Error('unexpected GET'));
    vi.spyOn(axios, 'patch').mockRejectedValue(new Error('unexpected PATCH'));
  });
  afterEach(() => { vi.restoreAllMocks(); });

  it.each([{ flags: [] }, { flags: ['--json'] }])('lists group thresholds using the authenticated service endpoint ($flags)', async ({ flags }) => {
    vi.mocked(axios.get).mockResolvedValue({ status: 200, data: { groups: [group] } });
    await handleConnectCommand(['group', 'list', '--service', group.serviceId, ...flags]);
    expect(axios.get).toHaveBeenCalledWith(expect.stringContaining('/v3/connect/claude-subscription/groups?'), expect.objectContaining({
      headers: expect.objectContaining({ Authorization: 'Bearer ' + token }),
    }));
    const output = vi.mocked(console.log).mock.calls.flat().join('');
    expect(output).toContain('claude-all');
    expect(output).toContain('15');
    expect(output).not.toContain(token);
    expect(output).not.toContain('opaque-runtime-field');
    if (flags.length) expect(JSON.parse(output).groups[0].policy.softSwitchRemainingPercent).toBe(15);
  });

  it('changes only the threshold at the observed generation and reports the returned group', async () => {
    vi.mocked(axios.get).mockResolvedValue({ status: 200, data: { group } });
    vi.mocked(axios.patch).mockResolvedValue({ status: 200, data: { group: { ...group, generation: 8, policy: { v: 1, softSwitchRemainingPercent: 0 } } } });
    await handleConnectCommand(['group', 'set-policy', ...target, '--soft-switch-remaining-percent', '0', '--json']);
    expect(axios.patch).toHaveBeenCalledWith(expect.stringContaining('/v3/connect/claude-subscription/groups/claude-all?'),
      { expectedGeneration: 7, policy: { softSwitchRemainingPercent: 0 } },
      expect.objectContaining({ headers: expect.objectContaining({ Authorization: 'Bearer ' + token }) }));
    expect(JSON.parse(vi.mocked(console.log).mock.calls[0][0]).group.generation).toBe(8);
  });

  it('reports a concurrent edit without overwriting it or printing credentials', async () => {
    vi.mocked(axios.get).mockResolvedValue({ status: 200, data: { group } });
    vi.mocked(axios.patch).mockRejectedValue({
      isAxiosError: true, response: { status: 409, data: { error: 'connect_group_generation_conflict', generation: 8 } },
      config: { headers: { Authorization: 'Bearer ' + token } },
    });
    await expect(handleConnectCommand(['group', 'set-policy', ...target, '--soft-switch-remaining-percent', '100'])).rejects.toThrow('CLI exit');
    expect(axios.patch).toHaveBeenCalledTimes(1);
    const diagnostic = vi.mocked(console.error).mock.calls.flat().join('');
    expect(diagnostic).toContain('generation changed');
    expect(diagnostic).not.toContain(token);
  });

  it('requires login before accessing groups', async () => {
    vi.mocked(persistence.readCredentials).mockResolvedValue(null);
    await expect(handleConnectCommand(['group', 'list', '--service', group.serviceId])).rejects.toThrow('CLI exit');
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining('auth login'));
    expect(axios.get).not.toHaveBeenCalled();
  });

  it.each([
    ['list'], ['set-policy', '--service', group.serviceId, '--soft-switch-remaining-percent', '0'],
    ['set-policy', ...target], ...['', 'bad', '101', '-1'].map(value => ['set-policy', ...target, '--soft-switch-remaining-percent', value]),
  ])('rejects invalid arguments before authentication: %s', async (...args) => {
    await expect(handleConnectCommand(['group', ...args])).rejects.toThrow('CLI exit');
    expect(console.error).toHaveBeenCalled();
    expect(persistence.readCredentials).not.toHaveBeenCalled();
    expect(axios.patch).not.toHaveBeenCalled();
  });
});
