import { compareConnectedServiceQuotaObservationRecency, type ConnectedServiceAuthGroupV1 } from '@happier-dev/protocol';

import type { ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore } from '../quotas/ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore';
import {
  buildConnectedServiceAuthGroupSwitchState,
  buildConnectedServiceAuthGroupSwitchStateFromPersistedMemberState,
  mergePersistedMemberRuntimeState,
} from '../switching/buildConnectedServiceAuthGroupSwitchState';
import {
  buildConnectedServiceAuthGroupSwitchStateFromAccountUsage,
  type AccountUsageStoreForAuthGroupSwitchState,
} from '../switching/buildConnectedServiceAuthGroupSwitchStateFromAccountUsage';
import type { ConnectedServiceAuthGroupSwitchState } from '../switching/ConnectedServiceAuthGroupSwitchCoordinator';
import type { ConnectedServiceMemberHoldView } from '../holds/connectedServiceMemberHolds';
import {
  applyProfileCredentialHealthToMemberStates,
  type ConnectedServiceProfileCredentialHealthView,
} from '../switching/profileCredentialHealth';

/**
 * Score state for a per-session draw (spawn or failover). A per-session decision moves no shared
 * pointer, so it may use the daemon's runtime quota snapshots when account usage is not yet
 * source-backed (cold store); without either, members carry only persisted state and a draw that
 * requires known scores refuses rather than imputing quota. Profile credential health is folded in
 * last, as on the shared switch path, so a member whose sign-in lapsed is never drawn.
 */
export function buildPerSessionGroupSwitchState(params: Readonly<{
  group: ConnectedServiceAuthGroupV1;
  accountUsageStore: AccountUsageStoreForAuthGroupSwitchState | null;
  runtimeQuotaSnapshots: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore | null;
  nowMs: number;
  /** Current member holds; every per-session eligibility check and draw excludes held members. */
  memberHolds: ConnectedServiceMemberHoldView;
  /** The profile list's credential health; every selection path reads the same view. */
  credentialHealth: ConnectedServiceProfileCredentialHealthView;
}>): ConnectedServiceAuthGroupSwitchState {
  const state = buildGroupQuotaStateForSelection(params);
  return {
    ...state,
    memberStatesByProfileId: applyProfileCredentialHealthToMemberStates({
      profileIds: state.members.map((member) => member.profileId),
      memberStatesByProfileId: state.memberStatesByProfileId,
      credentialHealth: params.credentialHealth,
    }),
  };
}

export function buildGroupQuotaStateForSelection(params: Readonly<{
  group: ConnectedServiceAuthGroupV1;
  accountUsageStore: AccountUsageStoreForAuthGroupSwitchState | null;
  runtimeQuotaSnapshots: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore | null;
  nowMs: number;
  memberHolds: ConnectedServiceMemberHoldView;
}>): ConnectedServiceAuthGroupSwitchState {
  const runtimeState = params.runtimeQuotaSnapshots
    ? buildConnectedServiceAuthGroupSwitchState({
      group: params.group,
      runtimeQuotaSnapshots: params.runtimeQuotaSnapshots,
      nowMs: params.nowMs,
      memberHolds: params.memberHolds,
    })
    : null;
  if (params.accountUsageStore) {
    const accountUsage = buildConnectedServiceAuthGroupSwitchStateFromAccountUsage({
      group: params.group,
      accountUsageStore: params.accountUsageStore,
      memberHolds: params.memberHolds,
    });
    if (accountUsage.kind === 'source_backed') {
      if (!runtimeState) return accountUsage.state;
      // Uniform draws must see the latest quota even when account usage predates a runtime probe.
      const memberStatesByProfileId = new Map(accountUsage.state.memberStatesByProfileId);
      for (const member of params.group.members) {
        const profileId = member.profileId.trim();
        if (!profileId) continue;
        if (accountUsage.sourceRefsByProfileId.has(profileId)) {
          if (params.group.policy.strategy !== 'per_session_uniform') continue;
          const usage = memberStatesByProfileId.get(profileId)?.quotaSnapshot;
          const runtime = runtimeState.memberStatesByProfileId.get(member.profileId)?.quotaSnapshot;
          if (!runtime || (usage && compareConnectedServiceQuotaObservationRecency({
            existingObservedAtMs: usage.capturedAtMs, incomingObservedAtMs: runtime.capturedAtMs, nowMs: params.nowMs,
          }) !== 'incoming_newer')) continue;
        }
        memberStatesByProfileId.set(
          profileId,
          runtimeState.memberStatesByProfileId.get(member.profileId)
            ?? mergePersistedMemberRuntimeState(null, member.state),
        );
      }
      return { ...accountUsage.state, memberStatesByProfileId };
    }
  }
  return runtimeState
    ?? buildConnectedServiceAuthGroupSwitchStateFromPersistedMemberState({ group: params.group, memberHolds: params.memberHolds });
}
