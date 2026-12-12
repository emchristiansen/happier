import { randomUUID } from 'node:crypto';

import {
  ConnectedServiceBindingsV1Schema,
  type ConnectedServiceBindingsV1,
  type ConnectedServiceGroupMaterializedAssignmentV1,
  type ConnectedServiceGroupMemberAssignmentV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';

/**
 * Provenance of provider-observed evidence: which home the current runner's launch materialized, and
 * whether a per-session decision was launched in that runner. Null when the evidence is not tied to
 * the session's current runner and its launch (an old runner, a shared application).
 */
export type ProviderObservedAccountProvenance = Readonly<{
  launchHome: 'group' | 'member';
  isDecisionLaunchedInRunner: (decisionId: string) => boolean;
}>;

/** A pending member-home target promoted to the session's applied member. */
function promoteToMember(pending: ConnectedServiceGroupMaterializedAssignmentV1, appliedAtMs: number): ConnectedServiceGroupMemberAssignmentV1 {
  return {
    assignment: 'per_session',
    profileId: pending.profileId,
    decisionId: pending.decisionId,
    reason: pending.reason,
    ...(pending.fromProfileId ? { fromProfileId: pending.fromProfileId } : {}),
    appliedAtMs,
    ...(pending.temperature === undefined ? {} : { temperature: pending.temperature }),
    ...(pending.offsetPercent === undefined ? {} : { offsetPercent: pending.offsetPercent }),
    ...(pending.probability === undefined ? {} : { probability: pending.probability }),
  };
}

function readGroupBinding(metadata: Record<string, unknown>, serviceId: ConnectedServiceId, groupId: string) {
  const parsed = ConnectedServiceBindingsV1Schema.safeParse(metadata.connectedServices);
  if (!parsed.success) return null;
  const binding = parsed.data.bindingsByServiceId[serviceId];
  if (binding?.source !== 'connected' || binding.selection !== 'group' || binding.groupId !== groupId) return null;
  return { bindings: parsed.data, binding };
}

/**
 * Records the adoption of a per-session decision on the session's stored binding. The one adoption
 * rule, for every backend: a decision is adopted when the daemon has launched a runner on its member
 * (the ledger's launch record). The pending member-home target `decisionId` becomes the applied
 * `member`; `appliedProfileId` (provider evidence) is left as it is. Unchanged when the binding does
 * not name that decision as its pending target (already adopted, replaced or converted).
 */
export function projectLaunchedPerSessionAdoption(
  metadata: Record<string, unknown>,
  adoption: Readonly<{ serviceId: ConnectedServiceId; groupId: string; decisionId: string; adoptedAtMs: number }>,
): Record<string, unknown> {
  const read = readGroupBinding(metadata, adoption.serviceId, adoption.groupId);
  const pending = read?.binding.materializedAssignment;
  if (!read || !pending || pending.home === 'group' || pending.decisionId !== adoption.decisionId) return metadata;
  const { materializedAssignment: _adopted, ...rest } = read.binding;
  return withBinding(metadata, read.bindings, adoption.serviceId, { ...rest, member: promoteToMember(pending, adoption.adoptedAtMs) });
}

/**
 * Publishes provider-observed account evidence on a group binding. A provider identity report is a
 * correction, not the adoption (the daemon adopts a decision when it launches its runner):
 * - it names the pending target's member, from the runner that applies it (spec A.5 C3′–C4, A.4
 *   Migration, T18/T19): a member-home target becomes the applied `member` if the launch has not
 *   recorded that already; a group-home conversion target ends per-session ownership;
 * - it names another account than the applied `member` and the pending target, from the runner
 *   launched for that member:
 *   the member is replaced by the observed account under a new decision (`provider_observed`), and
 *   the renewal tick moves the reservation with it (it rebuilds the new member's decision and
 *   releases the one it replaced). No hold or capacity admission applies: the provider already
 *   runs on that account, and the reservation records where it runs;
 * - anything else (a member-home runner while a conversion is pending, an earlier launch, a delayed
 *   report of a replaced runner, a shared application) records `appliedProfileId` only.
 */
export function projectProviderObservedAccountMetadata(
  metadata: Record<string, unknown>,
  observation: Readonly<{
    serviceId: ConnectedServiceId;
    groupId: string;
    profileId: string;
    observedAtMs?: number;
    provenance: ProviderObservedAccountProvenance | null;
  }>,
): Record<string, unknown> {
  const read = readGroupBinding(metadata, observation.serviceId, observation.groupId);
  if (!read) return metadata;
  const { binding } = read;
  const pending = binding.materializedAssignment;
  const provenance = observation.provenance;
  const observedAtMs = observation.observedAtMs ?? Date.now();
  const adoptsPending = pending !== undefined
    && pending.profileId === observation.profileId
    && provenance !== null
    && (pending.home === 'group'
      ? provenance.launchHome === 'group'
      : provenance.launchHome === 'member' && provenance.isDecisionLaunchedInRunner(pending.decisionId));
  // An account the pending target names is that target's to adopt (or not), never a second decision.
  // Trade-off: until that target is adopted by its launch, the reservation stays on the old member, and
  // if the target is then replaced before adoption, nothing here moves it; recovery's next draw does.
  const correctsMember = !adoptsPending
    && binding.member !== undefined
    && binding.member.profileId !== observation.profileId
    && pending?.profileId !== observation.profileId
    && provenance?.launchHome === 'member'
    && provenance.isDecisionLaunchedInRunner(binding.member.decisionId);
  if (binding.appliedProfileId === observation.profileId && !adoptsPending && !correctsMember) return metadata;
  const { materializedAssignment: _adopted, ...rest } = binding;
  if (adoptsPending && pending.home === 'group') {
    // Proved conversion to the group home (spec A.4 Migration): per-session ownership ends here.
    const { member: _member, initialProfileId: _initial, ...shared } = rest;
    return withBinding(metadata, read.bindings, observation.serviceId, { ...shared, appliedProfileId: observation.profileId });
  }
  if (adoptsPending) {
    return withBinding(metadata, read.bindings, observation.serviceId, {
      ...rest, appliedProfileId: observation.profileId, member: promoteToMember(pending, observedAtMs),
    });
  }
  if (correctsMember) {
    const member: ConnectedServiceGroupMemberAssignmentV1 = {
      assignment: 'per_session',
      profileId: observation.profileId,
      decisionId: randomUUID(),
      reason: 'provider_observed',
      fromProfileId: binding.member!.profileId,
      appliedAtMs: observedAtMs,
    };
    return withBinding(metadata, read.bindings, observation.serviceId, { ...binding, appliedProfileId: observation.profileId, member });
  }
  return withBinding(metadata, read.bindings, observation.serviceId, { ...binding, appliedProfileId: observation.profileId });
}

function withBinding(
  metadata: Record<string, unknown>,
  bindings: ConnectedServiceBindingsV1,
  serviceId: ConnectedServiceId,
  nextBinding: unknown,
): Record<string, unknown> {
  return {
    ...metadata,
    connectedServices: {
      ...bindings,
      bindingsByServiceId: {
        ...bindings.bindingsByServiceId,
        [serviceId]: nextBinding,
      },
    },
  };
}

/** The pending per-session decision a projection adopted, if any (for reservation/ledger settlement). */
export function resolveAdoptedPerSessionDecisionId(
  before: Record<string, unknown>,
  after: Record<string, unknown>,
  serviceId: ConnectedServiceId,
): string | null {
  const read = (metadata: Record<string, unknown>) => {
    const parsed = ConnectedServiceBindingsV1Schema.safeParse(metadata.connectedServices);
    const binding = parsed.success ? parsed.data.bindingsByServiceId[serviceId] : undefined;
    return binding?.source === 'connected' && binding.selection === 'group' ? binding : null;
  };
  const previous = read(before)?.materializedAssignment;
  const next = read(after);
  return previous && !next?.materializedAssignment && next?.member?.decisionId === previous.decisionId
    ? previous.decisionId
    : null;
}

/**
 * When a projection proved the session's pending conversion to the group's shared home, the
 * ownership it retires: every per-session decision made at or before that conversion target was
 * materialized. Null when the projection proved no conversion.
 */
export function resolveProvedSharedConversion(
  before: Record<string, unknown>,
  after: Record<string, unknown>,
  serviceId: ConnectedServiceId,
): Readonly<{ retiresDecisionsDecidedAtOrBeforeMs: number }> | null {
  const read = (metadata: Record<string, unknown>) => {
    const parsed = ConnectedServiceBindingsV1Schema.safeParse(metadata.connectedServices);
    const binding = parsed.success ? parsed.data.bindingsByServiceId[serviceId] : undefined;
    return binding?.source === 'connected' && binding.selection === 'group' ? binding : null;
  };
  const previous = read(before)?.materializedAssignment;
  const next = read(after);
  return previous?.home === 'group' && next !== null && !next.member && !next.materializedAssignment
    && next.appliedProfileId === previous.profileId
    ? { retiresDecisionsDecidedAtOrBeforeMs: previous.materializedAtMs }
    : null;
}
