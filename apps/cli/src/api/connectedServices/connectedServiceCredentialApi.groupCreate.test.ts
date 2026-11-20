import axios from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('axios');
vi.mock('../client/serverHttpBaseUrl', () => ({ resolveServerHttpBaseUrl: () => 'https://server.example' }));
import { createConnectedServiceAuthGroup } from './connectedServiceCredentialApi';

const member = (profileId: string) => ({ profileId, enabled: true, priority: 17 });
const request = { groupId: 'pool', members: [member('a'), member('b')], policy: { autoSwitch: true } };
const row = (profileId: string) => ({ v: 1, serviceId: 'claude-subscription', groupId: 'pool', ...member(profileId), state: { v: 1 }, createdAt: 1, updatedAt: 1 });
function response(members = [row('a'), row('b')], overrides: Record<string, unknown> = {}) {
  return { status: 200, data: { group: { v: 1, serviceId: 'claude-subscription', groupId: 'pool', displayName: null, activeProfileId: 'a', policy: { v: 1, autoSwitch: true }, generation: 1, runtimeStateRevision: 0, state: { v: 1 }, members, createdAt: 1, updatedAt: 1, ...overrides } } };
}
const create = (body: Parameters<typeof createConnectedServiceAuthGroup>[0]['request']) => createConnectedServiceAuthGroup({ token: 'test', serviceId: 'claude-subscription', request: body });

describe('group create public receipt boundary', () => {
  beforeEach(() => vi.mocked(axios.post).mockReset());
  it('rejects duplicate request identities before posting', async () => {
    await expect(create({ ...request, members: [member('a'), member('a')] })).rejects.toThrow('Duplicate');
    expect(axios.post).not.toHaveBeenCalled();
  });
  it.each([[row('a'), row('excluded')], [row('a'), row('a')]])('refuses substituted or duplicated response members', async (...members) => {
    vi.mocked(axios.post).mockResolvedValue(response(members));
    await expect(create(request)).rejects.toThrow('unconfirmed');
  });
  it('accepts reordering of unique matching members', async () => {
    vi.mocked(axios.post).mockResolvedValue(response([row('b'), row('a')]));
    await expect(create(request)).resolves.toMatchObject({ groupId: 'pool' });
  });
  it.each([
    [{ activeProfileId: 'a' }, { activeProfileId: 'b' }],
    [{ displayName: 'intended' }, { displayName: 'different' }],
  ])('refuses mismatch of explicitly requested group fields', async (intent, actual) => {
    vi.mocked(axios.post).mockResolvedValue(response(undefined, actual));
    await expect(create({ ...request, ...intent })).rejects.toThrow('unconfirmed');
  });
  it('confirms explicitly matched group fields', async () => {
    vi.mocked(axios.post).mockResolvedValue(response(undefined, { activeProfileId: 'a', displayName: 'intended' }));
    await expect(create({ ...request, activeProfileId: 'a', displayName: 'intended' })).resolves.toMatchObject({ activeProfileId: 'a' });
  });
  it.each([undefined, null])('accepts the server default when active profile is %s', async (activeProfileId) => {
    vi.mocked(axios.post).mockResolvedValue(response());
    await expect(create({ ...request, activeProfileId })).resolves.toMatchObject({ activeProfileId: 'a' });
  });
  it.each([[[]], [[{ ...member('a'), enabled: false }]]])('accepts null default with no enabled member', async (members) => {
    const rows = members.map(m => ({ ...row(m.profileId), enabled: m.enabled }));
    vi.mocked(axios.post).mockResolvedValue(response(rows, { activeProfileId: null }));
    await expect(create({ ...request, members, activeProfileId: null })).resolves.toMatchObject({ activeProfileId: null });
  });
});
