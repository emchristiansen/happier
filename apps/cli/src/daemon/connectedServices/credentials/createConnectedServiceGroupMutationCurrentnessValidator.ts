import type {
  ConnectedServiceCredentialRevisionV1,
  ConnectedServiceId,
} from '@happier-dev/protocol';
import { isPerSessionConnectedServiceAuthGroupStrategy } from '@happier-dev/protocol';

import type { ApiClient } from '@/api/api';
import type { Credentials } from '@/persistence';

import { resolveConnectedServiceCredentialsWithRevisions } from '@/cloud/connectedServices/resolveConnectedServiceCredentials';
import type { ConnectedServiceSharedGenerationMutationCurrentness } from './lifecycleTypes';

/** A write to a home of the pool or one of its members (group home, refresh distribution, shared generation). */
export type ConnectedServiceGroupMutationTarget = Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string;
  profileId: string;
  generation: number;
  credentialRevision: ConnectedServiceCredentialRevisionV1 | null;
}>;

/**
 * A write for one session's own per-session member. `readAssignedProfileId` reads that session's
 * committed target (or applied member) at the moment of the check; null when it has none.
 */
export type ConnectedServiceSessionMemberMutationTarget = ConnectedServiceGroupMutationTarget & Readonly<{
  session: Readonly<{ readAssignedProfileId: () => string | null }>;
}>;

/**
 * One authoritative currentness reader for every revisioned group-home mutation. Providers invoke
 * it inside their existing destination lock immediately before writing bytes; callers do not
 * maintain a parallel projection or compare spawn-time identity.
 *
 * What a target is compared against depends on the group's strategy, read from the server at the
 * moment of the check:
 * - shared strategies: the group's shared `activeProfileId`, `generation` and that member's
 *   credential revision. Every session of the group runs on the shared member.
 * - per_session_* strategies: the group's shared pointer never moves and says nothing about any
 *   one session (PerSessionFailoverCoordinator). The target is the session's own assigned member
 *   (its committed decision, carried by the caller as `profileId`), so it is current when that
 *   member is still an enabled member of the group and its credential revision is the one the
 *   caller holds. Comparing a per-session target with the shared pointer refused every move to any
 *   member but the shared one, retried every minute without end (diagnosis of 2026-12-08:
 *   120 of 120 codex-all switches failed with credential_revision_superseded).
 */
export function createConnectedServiceGroupMutationCurrentnessValidator(deps: Readonly<{
  api: ApiClient;
  credentials: Credentials;
}>): (input: ConnectedServiceGroupMutationTarget | ConnectedServiceSessionMemberMutationTarget) => Promise<ConnectedServiceSharedGenerationMutationCurrentness> {
  const readRevision = async (serviceId: ConnectedServiceId, profileId: string) =>
    await resolveConnectedServiceCredentialsWithRevisions({
      credentials: deps.credentials,
      api: deps.api,
      bindings: [{ serviceId, profileId }],
    }).then((byServiceId) => byServiceId.get(serviceId) ?? null).catch(() => null);

  return async (input) => {
    const currentGroup = await deps.api.getConnectedServiceAuthGroup({
      serviceId: input.serviceId,
      groupId: input.groupId,
    }).catch(() => null);
    if (!currentGroup) return { current: false };

    if (isPerSessionConnectedServiceAuthGroupStrategy(currentGroup.policy?.strategy)) {
      // A session's write is current only while the target is still that session's own member.
      if ('session' in input && input.session.readAssignedProfileId() !== input.profileId) {
        return { current: false };
      }
      const stillMember = currentGroup.members.some((member) =>
        member.profileId === input.profileId && member.enabled !== false);
      if (!stillMember) return { current: false };
      // A revision nobody can name proves nothing: fail closed rather than match null to null.
      if (input.credentialRevision === null) return { current: false };
      const targetResolved = await readRevision(input.serviceId, input.profileId);
      if (!targetResolved || targetResolved.credentialRevision === null) return { current: false };
      return targetResolved.credentialRevision === input.credentialRevision
        ? { current: true }
        : {
            current: false,
            // The same member at its newer revision: the session's own assignment is unchanged.
            authoritativeTarget: {
              profileId: input.profileId,
              generation: currentGroup.generation,
              credentialRevision: targetResolved.credentialRevision,
            },
          };
    }

    if (!currentGroup.activeProfileId) return { current: false };
    const currentResolved = await readRevision(input.serviceId, currentGroup.activeProfileId);
    const authoritativeTarget = currentResolved
      ? {
          profileId: currentGroup.activeProfileId,
          generation: currentGroup.generation,
          credentialRevision: currentResolved.credentialRevision,
        }
      : undefined;
    return currentGroup.activeProfileId === input.profileId
      && currentGroup.generation === input.generation
      && currentResolved?.credentialRevision === input.credentialRevision
      ? { current: true }
      : {
          current: false,
          ...(authoritativeTarget ? { authoritativeTarget } : {}),
        };
  };
}

/**
 * The currentness check of a switch that moves a session to its own per-session member. That
 * member's home is written as a profile home (as at spawn), which the providers' group-home writers
 * do not check, so the switch checks it here, immediately before materializing: the target must
 * still be the session's own target, an enabled member of the pool, at the credential revision the
 * switch read. The switch holds the session's switch lock, so the target it applies is the
 * session's committed assignment for as long as it runs.
 */
export async function isPerSessionSwitchTargetCurrent(input: Readonly<{
  validate: (target: ConnectedServiceSessionMemberMutationTarget) => Promise<ConnectedServiceSharedGenerationMutationCurrentness>;
  serviceId: ConnectedServiceId;
  groupId: string;
  generation: number;
  profileId: string;
  credentialRevision: ConnectedServiceCredentialRevisionV1 | null;
  readAssignedProfileId: () => string | null;
}>): Promise<boolean> {
  const currentness = await input.validate({
    serviceId: input.serviceId,
    groupId: input.groupId,
    profileId: input.profileId,
    generation: input.generation,
    credentialRevision: input.credentialRevision,
    session: { readAssignedProfileId: input.readAssignedProfileId },
  });
  return currentness.current;
}
