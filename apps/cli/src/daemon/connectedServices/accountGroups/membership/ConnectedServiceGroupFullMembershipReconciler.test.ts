import { describe, expect, it } from 'vitest';

import type { ConnectedServiceAuthGroupV1, ConnectedServiceId } from '@happier-dev/protocol';

import { ConnectedServiceAuthGroupGenerationConflictError } from '@/api/connectedServices/connectedServiceCredentialApi';
import {
  parseConnectedServiceGroupsFullMembershipServiceIds,
  reconcileConnectedServiceGroupFullMembership,
  type ConnectedServiceGroupFullMembershipApi,
} from './ConnectedServiceGroupFullMembershipReconciler';

const SERVICE: ConnectedServiceId = 'claude-subscription';

function member(groupId: string, profileId: string, priority: number, enabled = true): ConnectedServiceAuthGroupV1['members'][number] {
  return { v: 1, serviceId: SERVICE, groupId, profileId, enabled, priority, createdAt: 1, updatedAt: 1, state: {} };
}

function group(groupId: string, generation: number, members: ConnectedServiceAuthGroupV1['members']): ConnectedServiceAuthGroupV1 {
  return {
    v: 1, serviceId: SERVICE, groupId, displayName: groupId, activeProfileId: members[0]?.profileId ?? null,
    generation, runtimeStateRevision: 0, state: {}, createdAt: 1, updatedAt: 1,
    policy: {} as ConnectedServiceAuthGroupV1['policy'], members,
  } as ConnectedServiceAuthGroupV1;
}

// A server stand-in that enforces generation checks the way the real member route does.
function fakeServer(input: { profiles: string[]; groups: ConnectedServiceAuthGroupV1[]; concurrentEdit?: (g: ConnectedServiceAuthGroupV1) => ConnectedServiceAuthGroupV1 | null }) {
  const groups = new Map(input.groups.map((g) => [g.groupId, g]));
  const creates: Array<{ groupId: string; profileId: string; priority?: number; enabled?: boolean; expectedGeneration: number }> = [];
  let concurrentEditPending = Boolean(input.concurrentEdit);
  const api: ConnectedServiceGroupFullMembershipApi = {
    listConnectedServiceProfiles: async () => ({ profiles: input.profiles.map((profileId) => ({ profileId })) }),
    listConnectedServiceAuthGroups: async () => [...groups.values()],
    getConnectedServiceAuthGroup: async ({ groupId }) => groups.get(groupId) ?? null,
    createConnectedServiceAuthGroupMember: async (params) => {
      creates.push(params);
      let current = groups.get(params.groupId)!;
      if (concurrentEditPending && input.concurrentEdit) {
        concurrentEditPending = false;
        const edited = input.concurrentEdit(current);
        if (edited) { groups.set(params.groupId, edited); current = edited; }
      }
      if (params.expectedGeneration !== current.generation) throw new ConnectedServiceAuthGroupGenerationConflictError(current.generation);
      const next = group(current.groupId, current.generation + 1, [
        ...current.members,
        member(current.groupId, params.profileId, params.priority ?? 0, params.enabled ?? true),
      ]);
      groups.set(next.groupId, next);
      return next;
    },
  };
  return { api, groups, creates };
}

describe('reconcileConnectedServiceGroupFullMembership', () => {
  it('adds every missing stored profile to every group, leaving existing members untouched', async () => {
    const server = fakeServer({
      profiles: ['a', 'b', 'spare-1', 'spare-2'],
      groups: [
        group('g1', 7, [member('g1', 'a', 1), member('g1', 'b', 2, false)]),
        group('g2', 3, [member('g2', 'b', 5)]),
      ],
    });

    const result = await reconcileConnectedServiceGroupFullMembership({ api: server.api, serviceIds: [SERVICE] });

    expect(result.failures).toEqual([]);
    expect(result.added.map((entry) => `${entry.groupId}:${entry.profileId}`).sort())
      .toEqual(['g1:spare-1', 'g1:spare-2', 'g2:a', 'g2:spare-1', 'g2:spare-2']);
    const g1 = server.groups.get('g1')!;
    expect(g1.members.map((m) => m.profileId)).toEqual(['a', 'b', 'spare-1', 'spare-2']);
    // The deliberately disabled member stays disabled; new members are enabled after the last priority.
    expect(g1.members.find((m) => m.profileId === 'b')?.enabled).toBe(false);
    expect(g1.members.filter((m) => m.profileId.startsWith('spare')).map((m) => [m.priority, m.enabled]))
      .toEqual([[3, true], [4, true]]);
    expect(server.creates.every((create) => create.enabled === true)).toBe(true);
  });

  it('makes no writes when every group already holds every profile', async () => {
    const server = fakeServer({ profiles: ['a'], groups: [group('g1', 2, [member('g1', 'a', 1)])] });

    const result = await reconcileConnectedServiceGroupFullMembership({ api: server.api, serviceIds: [SERVICE] });

    expect(result).toEqual({ added: [], failures: [] });
    expect(server.creates).toEqual([]);
  });

  it('reloads and retries once on a generation conflict, never overwriting the concurrent edit', async () => {
    const server = fakeServer({
      profiles: ['a', 'spare'],
      groups: [group('g1', 4, [member('g1', 'a', 1)])],
      concurrentEdit: (current) => group(current.groupId, current.generation + 1, current.members.map((m) => ({ ...m, enabled: false }))),
    });

    const result = await reconcileConnectedServiceGroupFullMembership({ api: server.api, serviceIds: [SERVICE] });

    expect(result.failures).toEqual([]);
    expect(server.creates.map((create) => create.expectedGeneration)).toEqual([4, 5]);
    const g1 = server.groups.get('g1')!;
    expect(g1.members.find((m) => m.profileId === 'a')?.enabled).toBe(false);
    expect(g1.members.find((m) => m.profileId === 'spare')?.enabled).toBe(true);
  });

  it('skips the retry when the concurrent edit already added the profile', async () => {
    const server = fakeServer({
      profiles: ['a', 'spare'],
      groups: [group('g1', 4, [member('g1', 'a', 1)])],
      concurrentEdit: (current) => group(current.groupId, current.generation + 1, [...current.members, member('g1', 'spare', 9)]),
    });

    const result = await reconcileConnectedServiceGroupFullMembership({ api: server.api, serviceIds: [SERVICE] });

    expect(server.creates).toHaveLength(1);
    expect(result.failures).toEqual([]);
    expect(server.groups.get('g1')!.members.filter((m) => m.profileId === 'spare')).toHaveLength(1);
  });

  it('reports a failed addition and continues with the other groups', async () => {
    const server = fakeServer({ profiles: ['a', 'spare'], groups: [group('g1', 1, [member('g1', 'a', 1)]), group('g2', 1, [member('g2', 'a', 1)])] });
    const failing: ConnectedServiceGroupFullMembershipApi = {
      ...server.api,
      createConnectedServiceAuthGroupMember: async (params) => {
        if (params.groupId === 'g1') throw new Error('server unavailable');
        return await server.api.createConnectedServiceAuthGroupMember(params);
      },
    };

    const result = await reconcileConnectedServiceGroupFullMembership({ api: failing, serviceIds: [SERVICE] });

    expect(result.failures).toEqual([{ serviceId: SERVICE, groupId: 'g1', profileId: 'spare', error: 'server unavailable' }]);
    expect(result.added.map((entry) => entry.groupId)).toEqual(['g2']);
  });
});

describe('parseConnectedServiceGroupsFullMembershipServiceIds', () => {
  it('accepts known ids, de-duplicates and reports unknown entries', () => {
    expect(parseConnectedServiceGroupsFullMembershipServiceIds(' claude-subscription, openai-codex ,claude-subscription,bogus '))
      .toEqual({ serviceIds: ['claude-subscription', 'openai-codex'], invalid: ['bogus'] });
    expect(parseConnectedServiceGroupsFullMembershipServiceIds(undefined)).toEqual({ serviceIds: [], invalid: [] });
  });
});
