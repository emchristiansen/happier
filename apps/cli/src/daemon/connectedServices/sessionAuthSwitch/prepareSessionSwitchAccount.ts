import type { TrackedSession } from '@/daemon/types';
import { resolveTrackedSessionRequiredModelIds } from '../runtimeAuth/resolveConnectedServiceAuthGroupRequiredModelIds';
import { readLiveConnectedServiceBinding } from '../trackedSessionConnectedServiceBindings';
import type { ConnectedServiceBindingsV1, ConnectedServiceId } from '@happier-dev/protocol';
import { ConnectedServiceGroupMemberHeldForSpawnError, resolveConnectedServiceMemberHoldExclusion } from '../accountGroups/holds/connectedServiceMemberHolds';
import { ConnectedServicePerSessionSpawnError } from '../accountGroups/perSession/resolvePerSessionGroupMemberForSpawn';
import { parseConnectedServiceBindingSelections } from '../parseConnectedServicesBindings';
import { ConnectedServiceSpawnAuthGroupAuthorityError, resolveSessionAccountSwitchBinding } from '../resolveConnectedServiceAuthForSpawn';

export async function prepareSessionSwitchAccount(input: Readonly<{
  serviceId: ConnectedServiceId;
  bindings: ConnectedServiceBindingsV1;
  tracked: TrackedSession;
  spawn: Omit<Parameters<typeof resolveSessionAccountSwitchBinding>[0], 'selections' | 'perSessionRequiredModelIds'>;
}>) {
  const selections = parseConnectedServiceBindingSelections(input.bindings);
  const binding = selections[0];
  if (selections.length !== 1 || binding?.serviceId !== input.serviceId) {
    return { ok: false as const, errorCode: 'unsupported_service' as const };
  }
  const requiredModelIds = resolveTrackedSessionRequiredModelIds(input.tracked, input.serviceId === 'claude-subscription' ? 'claude' : null);
  if (binding.kind === 'profile' && resolveConnectedServiceMemberHoldExclusion(
    await input.spawn.readMemberHolds(input.serviceId), binding.profileId, input.spawn.clock(), requiredModelIds,
  )) return { ok: false as const, errorCode: 'no_eligible_member' as const };
  try {
    // Pass the daemon's own assignment through spawn admission under the switch lock.
    // A usable member keeps its decision and an unusable one triggers a new draw.
    const live = readLiveConnectedServiceBinding(input.tracked, input.serviceId);
    const selection = binding.kind === 'group' && live?.source === 'connected'
      && live.selection === 'group' && live.groupId === binding.groupId
      ? { ...binding, member: live.member, materializedAssignment: live.materializedAssignment }
      : binding;
    const resolved = await resolveSessionAccountSwitchBinding({
      ...input.spawn, selections: [selection],
      perSessionRequiredModelIds: requiredModelIds,
    });
    const selected = resolved.targets[0];
    if (!selected || selected.serviceId !== input.serviceId) return { ok: false as const, errorCode: 'no_eligible_member' as const };
    return {
      ok: true as const,
      bindings: resolved.bindings,
      ownedDecisions: resolved.ownedDecisions,
      confirmAdmission: async (normalized: ConnectedServiceBindingsV1) => {
        const applied = normalized.bindingsByServiceId[input.serviceId];
        if (applied?.source !== 'connected' || applied.profileId !== selected.profileId) return 'group_generation_conflict' as const;
        const view = await input.spawn.readMemberHolds(input.serviceId);
        return resolveConnectedServiceMemberHoldExclusion(view, selected.profileId, input.spawn.clock(), requiredModelIds) ? 'no_eligible_member' as const : null;
      },
    };
  } catch (error) {
    if (error instanceof ConnectedServiceGroupMemberHeldForSpawnError ||
      (error instanceof ConnectedServicePerSessionSpawnError && error.code === 'no_eligible_member')) {
      return { ok: false as const, errorCode: 'no_eligible_member' as const };
    }
    if (error instanceof ConnectedServiceSpawnAuthGroupAuthorityError && error.kind === 'group_missing') {
      return { ok: false as const, errorCode: 'group_missing' as const };
    }
    throw error;
  }
}
