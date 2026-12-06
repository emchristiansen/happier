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
    return { status: 'unreadable', cause };
  }
}

/**
 * A credential is fresh since a moment when it is usable now and nothing failed on it after a
 * success that came later than that moment: either it has no stored health at all (a new sign-in
 * writes none) or its last refresh succeeded after the moment.
 */
function isCredentialFreshSince(entry: ConnectedServiceProfileCredentialHealthEntry, sinceMs: number | null): boolean {
  if (!isConnectedServiceCredentialHealthStatusUsable(entry.status)) return false;
  if (entry.health === null) return true;
  const lastSuccessAt = entry.health.lastRefreshSuccessAt;
  return lastSuccessAt !== undefined && (sinceMs === null || lastSuccessAt > sinceMs);
}

/**
 * The profile list is the canonical owner of credential health. Where it names a member, its status
 * replaces whatever member state carried, and a credential fresh since the member's last observed
 * failure (a re-sign-in, a later successful refresh) clears the member's authentication-failure
 * state: on 2026-12-05 a member kept its `auth_invalid` block after it was signed in again. A member
 * the list does not name keeps its own state.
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
    const current = isCredentialFreshSince(entry, existing.lastObservedAtMs ?? null)
      ? clearConnectedServiceAuthGroupMemberAuthenticationFailure(existing)
      : existing;
    memberStatesByProfileId.set(profileId, { ...current, credentialHealthStatus: entry.status });
  }
  return memberStatesByProfileId;
}
