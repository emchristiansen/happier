import type {
  ConnectedServiceAuthGroupMemberRoomGain,
  ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore,
} from '../accountGroups/quotas/ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore';
import type { ConnectedServiceRuntimeRegistry } from '../runtimeRegistry/registry';
import type { RuntimeAuthRecoveryScheduler } from './RuntimeAuthRecoveryScheduler';

export type RuntimeAuthRecoveryWakeFailure =
  | Readonly<{ kind: 'member_room_gain'; gain: ConnectedServiceAuthGroupMemberRoomGain; cause: unknown }>
  | Readonly<{ kind: 'session_moved_to_member'; sessionId: string; serviceId: string; groupId: string; profileId: string; cause: unknown }>;

/**
 * Wakes waiting group recoveries on the two events that can end their wait early:
 * - a member of the group gains room (a quota snapshot showing room, or its persisted blockers
 *   cleared by positive evidence): every recovery of the group waiting for a member draws again;
 * - a session's runner registers on another member of the group its recovery waits in (a restart or
 *   respawn moved it): that recovery draws again, adopts the live member, settles and resumes the turn.
 * Wakes are not awaited by the announcer; a failed wake is reported and the recovery keeps its
 * durable timer. Returns the disconnect.
 */
export function connectRuntimeAuthRecoveryWakes(input: Readonly<{
  scheduler: Pick<RuntimeAuthRecoveryScheduler, 'wakeGroupWaiters' | 'listGroupIdsWaitingForMemberRoom' | 'wakeAfterSessionMovedToMember'>;
  runtimeQuotaSnapshots: Pick<ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore, 'onMemberRoomGain'>;
  runtimeRegistry: Pick<ConnectedServiceRuntimeRegistry, 'onTargetRegistration'>;
  onWakeFailure: (failure: RuntimeAuthRecoveryWakeFailure) => void;
}>): () => void {
  const wakeForGain = async (gain: ConnectedServiceAuthGroupMemberRoomGain): Promise<void> => {
    const groupIds = gain.evidence === 'member_blockers_cleared'
      ? [gain.groupId]
      : input.scheduler.listGroupIdsWaitingForMemberRoom({ serviceId: gain.serviceId });
    for (const groupId of groupIds) {
      await input.scheduler.wakeGroupWaiters({ serviceId: gain.serviceId, groupId });
    }
  };
  const disconnectRoom = input.runtimeQuotaSnapshots.onMemberRoomGain((gain) => {
    void wakeForGain(gain).catch((cause: unknown) => {
      input.onWakeFailure({ kind: 'member_room_gain', gain, cause });
    });
  });
  const disconnectRegistration = input.runtimeRegistry.onTargetRegistration(({ target }) => {
    const sessionId = target.sessionId;
    if (!sessionId) return;
    for (const binding of target.activeBindings) {
      if (!binding.groupId) continue;
      const moved = { sessionId, serviceId: binding.serviceId, groupId: binding.groupId, profileId: binding.profileId };
      void input.scheduler.wakeAfterSessionMovedToMember(moved).catch((cause: unknown) => {
        input.onWakeFailure({ kind: 'session_moved_to_member', ...moved, cause });
      });
    }
  });
  return () => {
    disconnectRoom();
    disconnectRegistration();
  };
}
