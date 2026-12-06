import type { ConnectedServiceCredentialHealthStatusV1, ConnectedServiceId } from '@happier-dev/protocol';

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
export type ConnectedServiceProfileCredentialHealthView =
  | Readonly<{
      status: 'readable';
      statusByProfileId: ReadonlyMap<string, ConnectedServiceCredentialHealthStatusV1>;
    }>
  | Readonly<{ status: 'unreadable'; cause: unknown }>;

export type ConnectedServiceProfileListReader = (input: Readonly<{ serviceId: ConnectedServiceId }>) => Promise<Readonly<{
  profiles: ReadonlyArray<Readonly<{
    profileId: string;
    status: ConnectedServiceCredentialHealthStatusV1;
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
      statusByProfileId: new Map(listed.profiles.map((profile) => [profile.profileId, profile.status])),
    };
  } catch (cause) {
    return { status: 'unreadable', cause };
  }
}

/**
 * The profile list is the canonical owner of credential health: where it names a member, its
 * status replaces whatever member state carried; a member it does not name keeps its own.
 */
export function applyProfileCredentialHealthToMemberStates(input: Readonly<{
  profileIds: ReadonlyArray<string>;
  memberStatesByProfileId: ReadonlyMap<string, ConnectedServiceAuthGroupMemberRuntimeState>;
  credentialHealth: ConnectedServiceProfileCredentialHealthView;
}>): Map<string, ConnectedServiceAuthGroupMemberRuntimeState> {
  const memberStatesByProfileId = new Map(input.memberStatesByProfileId);
  if (input.credentialHealth.status === 'unreadable') return memberStatesByProfileId;
  for (const profileId of input.profileIds) {
    const status = input.credentialHealth.statusByProfileId.get(profileId);
    if (!status) continue;
    memberStatesByProfileId.set(profileId, {
      ...(memberStatesByProfileId.get(profileId) ?? {}),
      credentialHealthStatus: status,
    });
  }
  return memberStatesByProfileId;
}
