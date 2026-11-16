import type {
  ConnectedServiceAuthGroupV1,
  ConnectedServiceUsageSourceV1,
  ProviderAccountUsageSnapshotV1,
} from '@happier-dev/protocol';

import type { ProviderAccountUsageStore } from '../../accountUsage/store';
import { projectProviderAccountUsageSnapshotToAuthGroupRuntimeState } from '../quotas/projection';
import type { ConnectedServiceAuthGroupMemberRuntimeState } from '../selection/selectConnectedServiceAuthGroupCandidate';
import type { ConnectedServiceAuthGroupSwitchState } from './ConnectedServiceAuthGroupSwitchCoordinator';
import type { ConnectedServiceMemberHoldView } from '../holds/connectedServiceMemberHolds';
import {
  buildConnectedServiceAuthGroupSwitchStateFromPersistedMemberState,
  mergePersistedMemberRuntimeState,
  normalizeConnectedServiceAuthGroupPolicy,
} from './buildConnectedServiceAuthGroupSwitchState';

export type ConnectedServiceUsageSourceRecordRef = Readonly<{
  source: ConnectedServiceUsageSourceV1;
  recordId: string;
  fetchedAtMs: number;
  observedAtMs: number;
  state: ProviderAccountUsageSnapshotV1['state'];
}>;

export type AccountUsageStoreForAuthGroupSwitchState = Pick<
  ProviderAccountUsageStore,
  'resolveBySource'
>;

function buildGroupMemberSource(input: Readonly<{
  group: ConnectedServiceAuthGroupV1;
  profileId: string;
}>): ConnectedServiceUsageSourceV1 {
  return {
    serviceId: input.group.serviceId,
    profileId: input.profileId,
    bindingKind: 'group_member',
    groupId: input.group.groupId,
    groupGeneration: input.group.generation,
  };
}

type GroupMemberUsageReading = Readonly<{
  snapshot: ProviderAccountUsageSnapshotV1;
  source: ConnectedServiceUsageSourceV1;
}>;

type GroupMemberUsageReadingsInput = Readonly<{
  group: ConnectedServiceAuthGroupV1;
  accountUsageStore: AccountUsageStoreForAuthGroupSwitchState;
  changedProfileId?: string | null;
  changedSnapshot?: ProviderAccountUsageSnapshotV1 | null;
  changedGroupGeneration?: number | null;
}>;

/**
 * Each member's usage reading and the source it was resolved through, in order: the
 * group-member source of the current generation, the reading that just changed, then the
 * member's own profile source.
 *
 * A fetched reading is recorded under the member's profile source and under the
 * group-member source of each generation known at fetch time; it describes the account,
 * not the group. Every switch bumps the group generation, which orphans the
 * generation-keyed records. Without the profile fallback, selection lost every member's
 * quota after the first switch and walked members in priority order, retrying exhausted
 * accounts while ones with headroom waited at the end of the list.
 */
function resolveGroupMemberUsageReadings(
  input: GroupMemberUsageReadingsInput,
): Map<string, GroupMemberUsageReading> {
  const readingsByProfileId = new Map<string, GroupMemberUsageReading>();
  const changedProfileId = input.changedProfileId?.trim() || null;
  for (const member of input.group.members) {
    const profileId = member.profileId.trim();
    if (!profileId) continue;
    const memberSource = buildGroupMemberSource({ group: input.group, profileId });
    const resolved = input.accountUsageStore.resolveBySource(memberSource);
    if (resolved) {
      readingsByProfileId.set(profileId, { snapshot: resolved, source: memberSource });
      continue;
    }
    if (
      profileId === changedProfileId
      && input.changedSnapshot
      && (
        input.changedGroupGeneration === undefined
        || input.changedGroupGeneration === input.group.generation
      )
    ) {
      readingsByProfileId.set(profileId, { snapshot: input.changedSnapshot, source: memberSource });
      continue;
    }
    const profileSource: ConnectedServiceUsageSourceV1 = {
      serviceId: input.group.serviceId,
      profileId,
      bindingKind: 'profile',
    };
    const profileReading = input.accountUsageStore.resolveBySource(profileSource);
    if (profileReading) readingsByProfileId.set(profileId, { snapshot: profileReading, source: profileSource });
  }
  return readingsByProfileId;
}

export function resolveAccountUsageSnapshotsByGroupProfile(
  input: GroupMemberUsageReadingsInput,
): Map<string, ProviderAccountUsageSnapshotV1> {
  return new Map([...resolveGroupMemberUsageReadings(input)].map(([profileId, reading]) => [profileId, reading.snapshot]));
}

export function buildConnectedServiceAuthGroupSwitchStateFromAccountUsage(input: Readonly<{
  group: ConnectedServiceAuthGroupV1;
  accountUsageStore: AccountUsageStoreForAuthGroupSwitchState;
  changedProfileId?: string | null;
  changedSnapshot?: ProviderAccountUsageSnapshotV1 | null;
  changedGroupGeneration?: number | null;
  memberHolds: ConnectedServiceMemberHoldView;
}>): Readonly<{
  kind: 'source_backed' | 'provisional';
  state: ConnectedServiceAuthGroupSwitchState;
  sourceRefsByProfileId: ReadonlyMap<string, ConnectedServiceUsageSourceRecordRef>;
}> {
  const readingsByProfileId = resolveGroupMemberUsageReadings(input);
  if (readingsByProfileId.size === 0) {
    return {
      kind: 'provisional',
      state: buildConnectedServiceAuthGroupSwitchStateFromPersistedMemberState({ group: input.group, memberHolds: input.memberHolds }),
      sourceRefsByProfileId: new Map(),
    };
  }

  const memberStatesByProfileId = new Map<string, ConnectedServiceAuthGroupMemberRuntimeState>();
  const sourceRefsByProfileId = new Map<string, ConnectedServiceUsageSourceRecordRef>();
  for (const member of input.group.members) {
    const profileId = member.profileId.trim();
    if (!profileId) continue;
    const reading = readingsByProfileId.get(profileId) ?? null;
    const snapshot = reading?.snapshot ?? null;
    const projectedState = snapshot
      ? projectProviderAccountUsageSnapshotToAuthGroupRuntimeState(snapshot, input.group.policy.quotaLimitSelection)
      : null;
    memberStatesByProfileId.set(
      profileId,
      mergePersistedMemberRuntimeState(projectedState, member.state),
    );
    if (!reading) continue;
    sourceRefsByProfileId.set(profileId, {
      source: reading.source,
      recordId: reading.snapshot.recordId,
      fetchedAtMs: reading.snapshot.fetchedAtMs,
      observedAtMs: reading.snapshot.observedAtMs,
      state: reading.snapshot.state,
    });
  }

  return {
    kind: 'source_backed',
    state: {
      serviceId: input.group.serviceId,
      groupId: input.group.groupId,
      activeProfileId: input.group.activeProfileId,
      lastSwitchReason: input.group.state.lastSwitchReason,
      lastSwitchAt: input.group.state.lastSwitchAt,
      generation: input.group.generation,
      runtimeStateRevision: input.group.runtimeStateRevision,
      policy: normalizeConnectedServiceAuthGroupPolicy(input.group.policy),
      members: input.group.members.map((member) => ({
        profileId: member.profileId,
        priority: member.priority,
        enabled: member.enabled,
        createdAtMs: member.createdAt,
      })),
      memberStatesByProfileId,
      memberHolds: input.memberHolds,
    },
    sourceRefsByProfileId,
  };
}
