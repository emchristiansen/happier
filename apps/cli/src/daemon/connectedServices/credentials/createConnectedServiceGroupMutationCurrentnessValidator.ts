import type {
  ConnectedServiceCredentialRevisionV1,
  ConnectedServiceId,
} from '@happier-dev/protocol';
import { isPerSessionConnectedServiceAuthGroupStrategy } from '@happier-dev/protocol';

import type { ApiClient } from '@/api/api';
import type { Credentials } from '@/persistence';

import { resolveConnectedServiceCredentialsWithRevisions } from '@/cloud/connectedServices/resolveConnectedServiceCredentials';
import type { ConnectedServiceSharedGenerationMutationCurrentness } from './lifecycleTypes';

export type ConnectedServiceGroupMutationTarget = Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string;
  profileId: string;
  generation: number;
  credentialRevision: ConnectedServiceCredentialRevisionV1 | null;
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
}>): (input: ConnectedServiceGroupMutationTarget) => Promise<ConnectedServiceSharedGenerationMutationCurrentness> {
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
      const stillMember = currentGroup.members.some((member) =>
        member.profileId === input.profileId && member.enabled !== false);
      if (!stillMember) return { current: false };
      const targetResolved = await readRevision(input.serviceId, input.profileId);
      if (!targetResolved) return { current: false };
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
