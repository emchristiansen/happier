import { describe, expect, it } from 'vitest';

import {
  buildProviderAccountUsageRecordId,
  type ConnectedServiceAuthGroupV1,
  type ConnectedServiceUsageSourceV1,
  type ProviderAccountUsageRecordKeyV1,
  type ProviderAccountUsageSnapshotV1,
} from '@happier-dev/protocol';

import { NO_CONNECTED_SERVICE_MEMBER_HOLDS } from '../holds/connectedServiceMemberHolds';
import {
  DEFAULT_CONNECTED_SERVICE_AUTH_GROUP_POLICY_V1,
  selectConnectedServiceAuthGroupCandidate,
} from '../selection/selectConnectedServiceAuthGroupCandidate';
import { createProviderAccountUsageStore } from '../../accountUsage/store';
import { buildConnectedServiceAuthGroupSwitchStateFromAccountUsage } from './buildConnectedServiceAuthGroupSwitchStateFromAccountUsage';

const SERVICE = 'claude-subscription' as const;
const GROUP = 'rollover';

function member(profileId: string, priority: number): ConnectedServiceAuthGroupV1['members'][number] {
  return {
    v: 1, serviceId: SERVICE, groupId: GROUP, profileId, enabled: true, priority,
    createdAt: priority, updatedAt: priority, state: { credentialHealthStatus: 'connected' },
  };
}

// Exhausted accounts listed first, the account with headroom last: the order the live
// groups had when failover kept retrying exhausted members.
function createGroup(generation: number): ConnectedServiceAuthGroupV1 {
  return {
    v: 1, serviceId: SERVICE, groupId: GROUP, displayName: 'Rollover',
    activeProfileId: 'active-exhausted', generation, runtimeStateRevision: 0, state: {},
    createdAt: 1, updatedAt: 2,
    policy: {
      ...DEFAULT_CONNECTED_SERVICE_AUTH_GROUP_POLICY_V1,
      autoSwitch: true,
      switchOn: { ...DEFAULT_CONNECTED_SERVICE_AUTH_GROUP_POLICY_V1.switchOn, usageLimit: true },
    },
    members: [member('active-exhausted', 1), member('next-exhausted', 2), member('spare', 3)],
  };
}

function createSnapshot(profileId: string, remainingPct: number): ProviderAccountUsageSnapshotV1 {
  const recordKey: ProviderAccountUsageRecordKeyV1 = {
    providerId: 'claude', accountSubjectId: `acct_${profileId}`, subjectKind: 'account', quotaScope: 'account',
  };
  return {
    v: 1, recordId: buildProviderAccountUsageRecordId(recordKey), recordKey, providerId: 'claude',
    accountSubject: { kind: 'providerSubject', id: recordKey.accountSubjectId },
    observedAtMs: 1_000, fetchedAtMs: 1_000, staleAfterMs: 300_000,
    source: 'runtimeSignal', confidence: 'confirmed', state: 'loaded_data',
    meters: [{
      meterId: 'seven_day', label: 'Weekly', used: 100 - remainingPct, limit: 100, remaining: remainingPct,
      remainingPct, usedPct: 100 - remainingPct, utilizationPct: 100 - remainingPct,
      resetsAt: 10_000, resetAtMs: 10_000, unit: 'credits', status: 'ok', limitScope: 'account',
      confidence: 'exact', details: { limitCategory: 'usage_limit' },
    }],
  };
}

// Records a fetched reading the way recordFetchedQuotaSnapshotAsAccountUsage does: under the
// member's profile source and the group-member source of the generation known at fetch time.
function recordFetched(
  store: ReturnType<typeof createProviderAccountUsageStore>,
  profileId: string,
  remainingPct: number,
  fetchGeneration: number,
): void {
  const snapshot = createSnapshot(profileId, remainingPct);
  const sources: ConnectedServiceUsageSourceV1[] = [
    { serviceId: SERVICE, profileId, bindingKind: 'profile' },
    { serviceId: SERVICE, profileId, bindingKind: 'group_member', groupId: GROUP, groupGeneration: fetchGeneration },
  ];
  store.recordSnapshot(snapshot, { sources });
}

function storeFetchedAtGeneration(fetchGeneration: number) {
  const store = createProviderAccountUsageStore();
  recordFetched(store, 'active-exhausted', 0, fetchGeneration);
  recordFetched(store, 'next-exhausted', 0, fetchGeneration);
  recordFetched(store, 'spare', 93, fetchGeneration);
  return store;
}

describe('group member usage after the group generation moves on', () => {
  it('keeps every member reading through the profile source once a switch bumps the generation', () => {
    const store = storeFetchedAtGeneration(4);
    const result = buildConnectedServiceAuthGroupSwitchStateFromAccountUsage({
      memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS, group: createGroup(5), accountUsageStore: store,
    });

    expect(result.kind).toBe('source_backed');
    expect(result.state.memberStatesByProfileId.get('spare')?.quotaSnapshot?.effectiveRemainingPercent).toBe(93);
    expect(result.state.memberStatesByProfileId.get('next-exhausted')?.quotaSnapshot).toMatchObject({ exhausted: true });
    expect(result.sourceRefsByProfileId.get('spare')?.source)
      .toEqual({ serviceId: SERVICE, profileId: 'spare', bindingKind: 'profile' });
  });

  it('fails over to the member with headroom, not the next exhausted member in priority order', () => {
    const store = storeFetchedAtGeneration(4);
    const { state } = buildConnectedServiceAuthGroupSwitchStateFromAccountUsage({
      memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS, group: createGroup(5), accountUsageStore: store,
    });

    const selection = selectConnectedServiceAuthGroupCandidate({
      ...state, nowMs: 1_000, quotaFreshnessMs: 300_000, switchReason: 'usage_limit',
    });

    expect(selection.selected?.profileId).toBe('spare');
    expect(selection.decisionTrace.candidates.find((entry) => entry.profileId === 'next-exhausted'))
      .toMatchObject({ decision: 'excluded', exclusionReason: 'quota_exhausted' });
  });

  it('prefers the current generation group-member record over the profile record', () => {
    const store = storeFetchedAtGeneration(5);
    store.recordSnapshot(createSnapshot('spare', 41), {
      sources: [{ serviceId: SERVICE, profileId: 'spare', bindingKind: 'profile' }],
    });
    store.recordSnapshot(createSnapshot('spare', 88), {
      sources: [{ serviceId: SERVICE, profileId: 'spare', bindingKind: 'group_member', groupId: GROUP, groupGeneration: 5 }],
    });
    const result = buildConnectedServiceAuthGroupSwitchStateFromAccountUsage({
      memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS, group: createGroup(5), accountUsageStore: store,
    });

    expect(result.sourceRefsByProfileId.get('spare')?.source).toMatchObject({ bindingKind: 'group_member', groupGeneration: 5 });
  });

  it('leaves a member with no reading at all unknown, never exhausted', () => {
    const store = createProviderAccountUsageStore();
    recordFetched(store, 'active-exhausted', 0, 4);
    const result = buildConnectedServiceAuthGroupSwitchStateFromAccountUsage({
      memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS, group: createGroup(5), accountUsageStore: store,
    });

    expect(result.state.memberStatesByProfileId.get('spare')?.quotaSnapshot ?? null).toBeNull();
    expect(result.sourceRefsByProfileId.has('spare')).toBe(false);
  });
});
