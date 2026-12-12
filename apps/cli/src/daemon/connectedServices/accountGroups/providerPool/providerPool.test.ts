import { describe, expect, it } from 'vitest';
import { ConnectedServiceAuthGroupV1Schema, type ConnectedServiceAuthGroupV1 } from '@happier-dev/protocol';

import type { TrackedSession } from '@/daemon/types';
import { createTestMetadata } from '@/testkit/backends/sessionMetadata';

import {
  bindConnectedServicesToProviderPools,
  ConnectedServiceProviderPoolError,
  resolveProviderPool,
} from './providerPool';
import { migrateDirectBindingsToProviderPools } from './migrateDirectBindingsToProviderPools';

function pool(input: Readonly<{
  groupId: string;
  strategy: 'per_session_softmax' | 'expiry_first';
  profileIds: readonly string[];
}>): ConnectedServiceAuthGroupV1 {
  return ConnectedServiceAuthGroupV1Schema.parse({
    v: 1,
    serviceId: 'claude-subscription',
    groupId: input.groupId,
    displayName: null,
    policy: { v: 1, strategy: input.strategy, autoSwitch: true },
    activeProfileId: input.profileIds[0] ?? null,
    generation: 1,
    runtimeStateRevision: 0,
    state: {},
    createdAt: 1,
    updatedAt: 1,
    members: input.profileIds.map((profileId) => ({
      v: 1, serviceId: 'claude-subscription', groupId: input.groupId, profileId,
      priority: 100, enabled: true, state: {}, createdAt: 1, updatedAt: 1,
    })),
  });
}

const claudeAll = pool({ groupId: 'claude-all', strategy: 'per_session_softmax', profileIds: ['work', 'spare'] });

describe('resolveProviderPool', () => {
  it('refuses a service with no pool', async () => {
    const error = await resolveProviderPool({
      serviceId: 'claude-subscription',
      listConnectedServiceAuthGroups: async () => [],
    }).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(ConnectedServiceProviderPoolError);
    expect(error).toMatchObject({ errorCode: 'provider_pool_missing', serviceId: 'claude-subscription', groupIds: [] });
  });

  it('refuses a service with more than one pool', async () => {
    const other = pool({ groupId: 'claude-other', strategy: 'per_session_softmax', profileIds: ['work'] });
    await expect(resolveProviderPool({
      serviceId: 'claude-subscription',
      listConnectedServiceAuthGroups: async () => [claudeAll, other],
    })).rejects.toMatchObject({ errorCode: 'provider_pool_ambiguous', groupIds: ['claude-all', 'claude-other'] });
  });
});

describe('bindConnectedServicesToProviderPools', () => {
  it('converts a single-account spawn binding to the provider pool starting on the named member', async () => {
    await expect(bindConnectedServicesToProviderPools({
      bindingsRaw: {
        v: 1,
        bindingsByServiceId: {
          'claude-subscription': { source: 'connected', selection: 'profile', profileId: 'work' },
          github: { source: 'native' },
        },
      },
      listConnectedServiceAuthGroups: async () => [claudeAll],
    })).resolves.toEqual({
      kind: 'rewritten',
      rewrittenServiceIds: ['claude-subscription'],
      bindings: {
        v: 1,
        bindingsByServiceId: {
          'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all', initialProfileId: 'work' },
          github: { source: 'native' },
        },
      },
    });
  });

  it('drops a named account that is not a member of the pool, and on a shared pool', async () => {
    const shared = pool({ groupId: 'claude-shared', strategy: 'expiry_first', profileIds: ['work'] });
    for (const [pools, profileId, groupId] of [[[claudeAll], 'stranger', 'claude-all'], [[shared], 'work', 'claude-shared']] as const) {
      await expect(bindConnectedServicesToProviderPools({
        bindingsRaw: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', profileId } } },
        listConnectedServiceAuthGroups: async () => pools,
      })).resolves.toMatchObject({
        kind: 'rewritten',
        bindings: { bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId } } },
      });
    }
  });

  it('leaves pool and native bindings unchanged without listing pools', async () => {
    await expect(bindConnectedServicesToProviderPools({
      bindingsRaw: {
        v: 1,
        bindingsByServiceId: {
          'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all' },
          github: { source: 'native' },
        },
      },
      listConnectedServiceAuthGroups: async () => { throw new Error('must not list pools'); },
    })).resolves.toEqual({ kind: 'unchanged' });
  });

  it('refuses a single-account binding whose service has no pool', async () => {
    await expect(bindConnectedServicesToProviderPools({
      bindingsRaw: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', profileId: 'work' } } },
      listConnectedServiceAuthGroups: async () => [],
    })).rejects.toBeInstanceOf(ConnectedServiceProviderPoolError);
  });
});

describe('migrateDirectBindingsToProviderPools', () => {
  it('rebinds a tracked direct-bound session to its provider pool and persists it; others are untouched', async () => {
    const direct: TrackedSession = {
      startedBy: 'daemon', happySessionId: 'sess-direct', pid: 11,
      spawnOptions: {
        directory: '/tmp/project',
        connectedServices: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'profile', profileId: 'work' } } },
      },
    };
    const pooled: TrackedSession = {
      startedBy: 'daemon', happySessionId: 'sess-pooled', pid: 12,
      spawnOptions: {
        directory: '/tmp/project',
        connectedServices: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all' } } },
      },
    };
    const pooledBefore = structuredClone(pooled.spawnOptions);
    const persisted: string[] = [];

    const outcomes = await migrateDirectBindingsToProviderPools({
      sessions: [direct, pooled],
      listConnectedServiceAuthGroups: async () => [claudeAll],
      runExclusiveForSession: async (_sessionId, operation) => await operation(),
      readStoredSessionBindings: async () => null,
      registerCurrentTargets: () => {},
      persistSpawnOptions: async (tracked) => { persisted.push(tracked.happySessionId ?? ''); },
      rewriteStoredSessionBindings: async () => {},
    });

    expect(outcomes).toEqual([{ kind: 'rebound', sessionId: 'sess-direct', pid: 11, rewrittenServiceIds: ['claude-subscription'] }]);
    expect(direct.spawnOptions?.connectedServices).toEqual({
      v: 1,
      bindingsByServiceId: {
        'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all', initialProfileId: 'work' },
      },
    });
    expect(pooled.spawnOptions).toEqual(pooledBefore);
    expect(persisted).toEqual(['sess-direct']);
  });

  it('reports a session whose service has no pool as refused and leaves it as it was', async () => {
    const direct: TrackedSession = {
      startedBy: 'daemon', happySessionId: 'sess-direct', pid: 11,
      spawnOptions: {
        directory: '/tmp/project',
        connectedServices: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', profileId: 'work' } } },
      },
    };
    const before = structuredClone(direct.spawnOptions);
    const outcomes = await migrateDirectBindingsToProviderPools({
      sessions: [direct],
      listConnectedServiceAuthGroups: async () => [],
      runExclusiveForSession: async (_sessionId, operation) => await operation(),
      readStoredSessionBindings: async () => null,
      registerCurrentTargets: () => { throw new Error('must not re-register'); },
      persistSpawnOptions: async () => { throw new Error('must not persist'); },
      rewriteStoredSessionBindings: async () => { throw new Error('must not persist'); },
    });
    expect(outcomes).toMatchObject([{ kind: 'refused', sessionId: 'sess-direct', error: { errorCode: 'provider_pool_missing' } }]);
    expect(direct.spawnOptions).toEqual(before);
  });
it('rewrites under the session lock from the binding current there, also in the session metadata, with one pool read per service, then re-registers targets', async () => {
    const direct = (sessionId: string, pid: number): TrackedSession => ({
      startedBy: 'daemon', happySessionId: sessionId, pid,
      happySessionMetadataFromLocalWebhook: {
        connectedServices: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'profile', profileId: 'work' } } },
      } as unknown as TrackedSession['happySessionMetadataFromLocalWebhook'],
      spawnOptions: {
        directory: '/tmp/project',
        connectedServices: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'profile', profileId: 'work' } } },
      },
    });
    const first = direct('sess-a', 21);
    const second = direct('sess-b', 22);
    let poolReads = 0;
    const locked: string[] = [];
    let registered = 0;
    const storedOnServer: Array<Readonly<{ sessionId: string; bindings: unknown }>> = [];
    // A switch that held sess-b's lock moved it into the pool on another member before the repair ran.
    const switchedBinding = { v: 1 as const, bindingsByServiceId: { 'claude-subscription': { source: 'connected' as const, selection: 'group' as const, groupId: 'claude-all', initialProfileId: 'other' } } };
    const outcomes = await migrateDirectBindingsToProviderPools({
      sessions: [first, second],
      listConnectedServiceAuthGroups: async () => { poolReads += 1; return [claudeAll]; },
      readStoredSessionBindings: async () => null,
      runExclusiveForSession: async (sessionId, operation) => {
        locked.push(sessionId);
        if (sessionId === 'sess-b') {
          second.spawnOptions = { ...second.spawnOptions!, connectedServices: switchedBinding };
          second.happySessionMetadataFromLocalWebhook = { connectedServices: switchedBinding } as unknown as TrackedSession['happySessionMetadataFromLocalWebhook'];
        }
        return await operation();
      },
      registerCurrentTargets: () => { registered += 1; },
      persistSpawnOptions: async () => {},
      // The server copies mirror each session's metadata, as the switch left them.
      rewriteStoredSessionBindings: async ({ sessionId, rewrite }) => {
        const next = rewrite(sessionId === 'sess-b' ? switchedBinding : { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'profile', profileId: 'work' } } });
        if (next) storedOnServer.push({ sessionId, bindings: next });
      },
    });
    expect(poolReads).toBe(1);
    expect(locked).toEqual(['sess-a', 'sess-b']);
    expect(outcomes).toEqual([{ kind: 'rebound', sessionId: 'sess-a', pid: 21, rewrittenServiceIds: ['claude-subscription'] }]);
    const pooled = { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all', initialProfileId: 'work' } } };
    expect(first.spawnOptions?.connectedServices).toEqual(pooled);
    expect((first.happySessionMetadataFromLocalWebhook as { connectedServices?: unknown }).connectedServices).toEqual(pooled);
    // The switch's binding is kept, not overwritten from a copy read before the lock.
    expect(second.spawnOptions?.connectedServices).toEqual(switchedBinding);
    expect(registered).toBe(1);
    // Durable: the server-stored bindings of the rebound session are the pool binding; the session a
    // switch rebound meanwhile is not written.
    expect(storedOnServer).toEqual([{ sessionId: 'sess-a', bindings: pooled }]);
  });
});

describe('repairing a direct binding stored on the relay', () => {
  it.each([
    { webhook: 'absent', spawn: false },
    { webhook: 'confirmed', spawn: false },
    { webhook: 'confirmed', spawn: true },
    { webhook: 'pending', spawn: false },
  ] as const)('repairs a stored direct binding with $webhook webhook and direct spawn=$spawn', async ({ webhook, spawn }) => {
    const direct = { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'profile', profileId: 'work' } } } as const;
    const member = { assignment: 'per_session', profileId: 'work', decisionId: 'first', reason: 'initial_sampled', appliedAtMs: 1 } as const;
    const roleSession: TrackedSession = { startedBy: 'terminal', happySessionId: 'sess-role', pid: 31,
      ...(spawn ? { spawnOptions: { directory: '/project', connectedServices: direct } } : {}),
      ...(webhook !== 'absent' ? { happySessionMetadataFromLocalWebhook: createTestMetadata({ flavor: 'claude', 
        // The stored copy a later daemon write stamped; the direct launch copy is older.
        connectedServicesUpdatedAt: 5, connectedServices: {
        v: 1, bindingsByServiceId: { 'claude-subscription': {
          source: 'connected', selection: 'group', groupId: 'claude-all', initialProfileId: 'work',
          ...(webhook === 'confirmed' ? { member } : {
            appliedProfileId: 'work',
            materializedAssignment: { profileId: 'spare', decisionId: 'pending', reason: 'initial_sampled', materializedAtMs: 2 },
          }),
        } },
      } }) } : {}),
    };
    const storedOnServer: Array<Readonly<{ sessionId: string; bindings: unknown }>> = [];
    const outcomes = await migrateDirectBindingsToProviderPools({
      sessions: [roleSession],
      listConnectedServiceAuthGroups: async () => [claudeAll],
      runExclusiveForSession: async (_sessionId, operation) => await operation(),
      readStoredSessionBindings: async (sessionId) => sessionId === 'sess-role'
        ? direct : null,
      registerCurrentTargets: () => {},
      persistSpawnOptions: async (tracked) => {
        expect(spawn).toBe(true);
        expect(tracked.spawnOptions?.connectedServices).toEqual({
          v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all', initialProfileId: 'work' } },
        });
      },
      rewriteStoredSessionBindings: async ({ sessionId, rewrite }) => {
        const next = rewrite(direct);
        if (next) storedOnServer.push({ sessionId, bindings: next });
      },
    });
    expect(outcomes).toEqual([{ kind: 'rebound', sessionId: 'sess-role', pid: 31, rewrittenServiceIds: ['claude-subscription'] }]);
    expect(storedOnServer).toEqual([{
      sessionId: 'sess-role',
      bindings: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all', initialProfileId: 'work', ...(webhook === 'confirmed' ? { member } : {}) } } },
    }]);
  });
});

describe('a server copy that fell off the pool while the daemon holds pool bindings (2026-12-08, groupId null)', () => {
  it('rewrites the server-stored single-account binding even though spawn options and metadata are pools', async () => {
    const pooled = { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all' } } };
    const direct = { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'profile', profileId: 'spare' } } };
    const session = {
      startedBy: 'daemon', happySessionId: 'sess-fell-off', pid: 51,
      spawnOptions: { directory: '/tmp', connectedServices: pooled },
      happySessionMetadataFromLocalWebhook: { connectedServices: pooled },
    } as unknown as TrackedSession;
    let serverCopy: unknown = direct;
    const outcomes = await migrateDirectBindingsToProviderPools({
      sessions: [session],
      listConnectedServiceAuthGroups: async () => [claudeAll],
      runExclusiveForSession: async (_sessionId, operation) => await operation(),
      readStoredSessionBindings: async () => serverCopy,
      registerCurrentTargets: () => {},
      persistSpawnOptions: async () => { throw new Error('the respawn descriptor is already a pool binding'); },
      rewriteStoredSessionBindings: async ({ rewrite }) => {
        const next = rewrite(serverCopy);
        if (next) serverCopy = next;
      },
    });
    expect(outcomes).toEqual([{ kind: 'rebound', sessionId: 'sess-fell-off', pid: 51, rewrittenServiceIds: ['claude-subscription'] }]);
    expect(serverCopy).toEqual({
      v: 1,
      bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all', initialProfileId: 'spare' } },
    });
  });
});

describe('the server copy is rewritten from the copy its update reads (2026-12-08 write-back race)', () => {
  it('leaves a stored binding a switch already moved to the pool, though the daemon read the old direct one', async () => {
    const roleSession: TrackedSession = { startedBy: 'terminal', happySessionId: 'sess-race', pid: 41 };
    const direct = { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'profile', profileId: 'work' } } };
    // Between the repair's read and its write, a switch moved the session onto the pool's other member.
    const movedBySwitch = { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all', initialProfileId: 'spare' } } };
    let serverCopy: unknown = direct;
    await migrateDirectBindingsToProviderPools({
      sessions: [roleSession],
      listConnectedServiceAuthGroups: async () => [claudeAll],
      runExclusiveForSession: async (_sessionId, operation) => await operation(),
      readStoredSessionBindings: async () => { const read = serverCopy; serverCopy = movedBySwitch; return read; },
      registerCurrentTargets: () => {},
      persistSpawnOptions: async () => {},
      rewriteStoredSessionBindings: async ({ rewrite }) => {
        const next = rewrite(serverCopy);
        if (next) serverCopy = next;
      },
    });
    expect(serverCopy).toEqual(movedBySwitch);
  });
});
