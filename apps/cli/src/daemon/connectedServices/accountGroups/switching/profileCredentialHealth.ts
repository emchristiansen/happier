import {
  isConnectedServiceCredentialHealthStatusUsable,
  type ConnectedServiceCredentialHealthStatusV1,
  type ConnectedServiceCredentialHealthV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';

import { clearConnectedServiceAuthGroupMemberAuthenticationFailure } from '../memberRuntimeState';
import type { ConnectedServiceAuthGroupMemberRuntimeState } from '../selection/selectConnectedServiceAuthGroupCandidate';

/**
 * Credential health of one service's profiles, as the server's profile list reports it.
 *
 * Every group selection path (the shared switch coordinator, the per-session spawn draw and the
 * per-session failover draw) folds this view into member state before it selects, so the one
 * eligibility rule in the selector (`credentialHealthAllowsSelection`) sees the same health on
 * every path. Before this view existed only the shared switch read it; per-session draws never
 * saw a lapsed sign-in (`needs_reauth`) and kept choosing that member (2026-12-05, a 5-hour limit
 * failed over twice onto a member whose refresh answered invalid_grant).
 *
 * `unreadable` leaves member state as it is: selection then knows no more than before, and the
 * spawn preflight still refuses a reconnect-required credential.
 */
export type ConnectedServiceProfileCredentialHealthEntry = Readonly<{
  status: ConnectedServiceCredentialHealthStatusV1;
  /** The stored health record; null when the credential has none (a fresh sign-in writes none). */
  health: ConnectedServiceCredentialHealthV1 | null;
}>;

export type ConnectedServiceProfileCredentialHealthView =
  | Readonly<{
      status: 'readable';
      entriesByProfileId: ReadonlyMap<string, ConnectedServiceProfileCredentialHealthEntry>;
    }>
  | Readonly<{ status: 'unreadable'; cause: unknown }>;

export type ConnectedServiceProfileListReader = (input: Readonly<{ serviceId: ConnectedServiceId }>) => Promise<Readonly<{
  profiles: ReadonlyArray<Readonly<{
    profileId: string;
    status: ConnectedServiceCredentialHealthStatusV1;
    health?: ConnectedServiceCredentialHealthV1 | null;
  }>>;
}>>;

export async function readConnectedServiceProfileCredentialHealth(input: Readonly<{
  serviceId: ConnectedServiceId;
  listConnectedServiceProfiles: ConnectedServiceProfileListReader;
  /** Called with the cause when the list cannot be read; selection then proceeds without it. */
  logUnreadable: (cause: unknown) => void;
}>): Promise<ConnectedServiceProfileCredentialHealthView> {
  try {
    const listed = await input.listConnectedServiceProfiles({ serviceId: input.serviceId });
    return {
      status: 'readable',
      entriesByProfileId: new Map(listed.profiles.map((profile) => [
        profile.profileId,
        { status: profile.status, health: profile.health ?? null },
      ])),
    };
  } catch (cause) {
    input.logUnreadable(cause);
    return { status: 'unreadable', cause };
  }
}

/**
 * Whether the profile list proves the member's recorded authentication failure is over: the
 * credential is usable now and its last successful refresh came after the failure was observed.
 *
 * Only evidence newer than the failure counts (#130 read, follow-up 0). A credential with no stored
 * health proves nothing: health is written only by refresh and quota-probe code, so a failure seen
 * only at runtime (a 401/403 on a token that never needed refreshing) leaves the profile "usable, no
 * health", and clearing on that would lift the block at every draw. The profile list carries no
 * sign-in time, so a re-sign-in clears the block at the credential's next successful refresh or at
 * the policy's retry time, whichever comes first. A disabled account is never cleared by a refresh:
 * a refresh proves the credential works, not that the account is enabled.
 */
function profileListProvesAuthFailureOver(
  entry: ConnectedServiceProfileCredentialHealthEntry,
  state: ConnectedServiceAuthGroupMemberRuntimeState,
): boolean {
  if (!isConnectedServiceCredentialHealthStatusUsable(entry.status)) return false;
  if (state.lastFailureKind === 'account_disabled') return false;
  const failureObservedAtMs = state.lastObservedAtMs;
  const lastSuccessAt = entry.health?.lastRefreshSuccessAt;
  return typeof failureObservedAtMs === 'number' && lastSuccessAt !== undefined && lastSuccessAt > failureObservedAtMs;
}

/**
 * The profile list is the canonical owner of credential health. Where it names a member, its status
 * replaces whatever member state carried, and a refresh that succeeded after the member's observed
 * failure clears the member's authentication-failure state (on 2026-12-05 a member kept its
 * `auth_invalid` block after it was signed in again). A member the list does not name keeps its own
 * state.
 */
export function applyProfileCredentialHealthToMemberStates(input: Readonly<{
  profileIds: ReadonlyArray<string>;
  memberStatesByProfileId: ReadonlyMap<string, ConnectedServiceAuthGroupMemberRuntimeState>;
  credentialHealth: ConnectedServiceProfileCredentialHealthView;
}>): Map<string, ConnectedServiceAuthGroupMemberRuntimeState> {
  const memberStatesByProfileId = new Map(input.memberStatesByProfileId);
  if (input.credentialHealth.status === 'unreadable') return memberStatesByProfileId;
  for (const profileId of input.profileIds) {
    const entry = input.credentialHealth.entriesByProfileId.get(profileId);
    if (!entry) continue;
    const existing = memberStatesByProfileId.get(profileId) ?? {};
    const current = profileListProvesAuthFailureOver(entry, existing)
      ? clearConnectedServiceAuthGroupMemberAuthenticationFailure(existing)
      : existing;
    memberStatesByProfileId.set(profileId, { ...current, credentialHealthStatus: entry.status });
  }
  return memberStatesByProfileId;
}
