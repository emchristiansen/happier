import { ConnectedServiceBindingsV1Schema, type ConnectedServiceId } from '@happier-dev/protocol';

import { selectCurrentConnectedServicesBindingsRecord } from '@/agent/runtime/sessionConnectedServicesBindingsEnv';

import { readConnectedServiceMaterializationIdentityV1 } from '../../materialize/createConnectedServiceMaterializationIdentity';
import type { PerSessionLiveDecision, PerSessionProvedSharedConversion } from './PerSessionAssignmentRuntime';
import { readTrackedLauncherIdentity } from './readTrackedLauncherIdentity';

type TrackedSessionLike = Readonly<{
  pid?: number;
  sessionRunnerPid?: number;
  processInstanceFingerprint?: string;
  happySessionId?: string;
  happySessionMetadataFromLocalWebhook?: Readonly<Record<string, unknown>> | null;
  spawnOptions?: Readonly<{
    connectedServices?: unknown;
    connectedServicesUpdatedAt?: unknown;
    connectedServiceMaterializationIdentityV1?: unknown;
  }> | null;
}>;

/**
 * Per-session decisions carried by live runners: the applied member and any pending per-session
 * target (a group-home conversion target is not a member decision), read from the session's current
 * binding record (`selectCurrentConnectedServicesBindingsRecord`: the newer of its launch and stored
 * copies). The reservation subject is the session's materialization identity, the key its decision
 * was made under before a session id existed.
 */
function readSubjectId(session: TrackedSessionLike): string | null {
  const metadata = session.happySessionMetadataFromLocalWebhook ?? null;
  const identity = readConnectedServiceMaterializationIdentityV1(
    metadata?.connectedServiceMaterializationIdentityV1 ?? session.spawnOptions?.connectedServiceMaterializationIdentityV1,
  );
  return identity?.id ?? session.happySessionId ?? null;
}

/** Subjects (materialization identities) of every live runner, whatever its bindings. */
export function collectPerSessionLiveSubjectIds(tracked: Iterable<TrackedSessionLike>): ReadonlySet<string> {
  const subjects = new Set<string>();
  for (const session of tracked) {
    const subjectId = readSubjectId(session);
    if (subjectId) subjects.add(subjectId);
  }
  return subjects;
}

export function collectPerSessionLiveDecisions(tracked: Iterable<TrackedSessionLike>): PerSessionLiveDecision[] {
  const decisions = new Map<string, PerSessionLiveDecision>();
  for (const session of tracked) {
    const metadata = session.happySessionMetadataFromLocalWebhook ?? null;
    const subjectId = readSubjectId(session);
    if (!subjectId) continue;
    const parsed = ConnectedServiceBindingsV1Schema.safeParse(selectCurrentConnectedServicesBindingsRecord({
      launch: session.spawnOptions ?? null,
      stored: metadata,
    })?.connectedServices);
    if (!parsed.success) continue;
    const runner = readTrackedLauncherIdentity(session);
    for (const [serviceId, binding] of Object.entries(parsed.data.bindingsByServiceId)) {
      if (!binding || binding.source !== 'connected' || binding.selection !== 'group') continue;
      // Both decisions a runner carries are live: the applied member it still serves on and the
      // pending target it is moving to. The applied one is retired only by adoption of the target.
      const pending = binding.materializedAssignment;
      const applied = binding.member;
      const carried = [
        ...(applied ? [{ assignment: applied, isApplied: true }] : []),
        ...(pending && pending.home !== 'group' ? [{ assignment: pending, isApplied: false }] : []),
      ];
      for (const { assignment, isApplied } of carried) {
        // Every runner carrying the decision is kept, whatever the tracking order (R19-CONV-MULTIPLICITY-01).
        const carriers = [...(decisions.get(assignment.decisionId)?.carriers ?? []), runner];
        decisions.set(assignment.decisionId, {
          serviceId: serviceId as ConnectedServiceId,
          groupId: binding.groupId,
          decisionId: assignment.decisionId,
          profileId: assignment.profileId,
          subjectId,
          applied: isApplied,
          recordedAtMs: 'appliedAtMs' in assignment ? assignment.appliedAtMs : assignment.materializedAtMs,
          reason: assignment.reason,
          ...(assignment.fromProfileId ? { fromProfileId: assignment.fromProfileId } : {}),
          ...(assignment.temperature === undefined ? {} : { temperature: assignment.temperature }),
          ...(assignment.offsetPercent === undefined ? {} : { offsetPercent: assignment.offsetPercent }),
          ...(assignment.probability === undefined ? {} : { probability: assignment.probability }),
          ...(runner ? { runner } : {}),
          ...(session.happySessionId ? { sessionId: session.happySessionId } : {}),
          carriers,
        });
      }
    }
  }
  return [...decisions.values()];
}

function readGroupBindings(value: unknown) {
  const parsed = ConnectedServiceBindingsV1Schema.safeParse(value);
  if (!parsed.success) return null;
  const groups = new Map<string, Extract<(typeof parsed.data.bindingsByServiceId)[string], { selection: 'group' }>>();
  for (const [serviceId, binding] of Object.entries(parsed.data.bindingsByServiceId)) {
    if (binding?.source === 'connected' && binding.selection === 'group') groups.set(serviceId, binding);
  }
  return groups;
}

/**
 * Proved conversions of one runner to the group's shared home (spec A.4 Migration), from its launch
 * bindings and committed metadata. Proof needs both:
 * - the runner was launched for the group home: its launch binding's pending target is
 *   `home:'group'`, and that conversion is what it retires: decisions made at or before the target
 *   was materialized. A runner launched shared or for a per-session member proves nothing, and a
 *   decision made after the conversion (a new per-session draw) is never retired by it;
 * - the committed binding for that group carries no per-session field and records the conversion
 *   target as the provider-observed `appliedProfileId`.
 * Used by the renewal tick (webhook metadata) and by the provider-observation updater (the metadata
 * it just committed), so a settlement interrupted after the commit is completed by either.
 */
export function resolveLaunchedSharedConversions(
  session: TrackedSessionLike,
  committedConnectedServices: unknown,
): PerSessionProvedSharedConversion[] {
  const subjectId = readSubjectId(session);
  const committed = readGroupBindings(committedConnectedServices);
  const launched = readGroupBindings(session.spawnOptions?.connectedServices);
  if (!subjectId || !committed || !launched) return [];
  const conversions: PerSessionProvedSharedConversion[] = [];
  const convertedRunner = readTrackedLauncherIdentity(session);
  for (const [serviceId, binding] of committed) {
    if (binding.member || binding.materializedAssignment || !binding.appliedProfileId) continue;
    const conversion = launched.get(serviceId)?.materializedAssignment;
    if (!conversion || conversion.home !== 'group' || conversion.profileId !== binding.appliedProfileId) continue;
    if (launched.get(serviceId)!.groupId !== binding.groupId) continue;
    conversions.push({
      subjectId,
      serviceId: serviceId as ConnectedServiceId,
      groupId: binding.groupId,
      retiresDecisionsDecidedAtOrBeforeMs: conversion.materializedAtMs,
      ...(convertedRunner ? { convertedRunner } : {}),
    });
  }
  return conversions;
}

/** Live runners whose committed metadata proves their conversion to the group's shared home. */
export function collectPerSessionProvedSharedConversions(tracked: Iterable<TrackedSessionLike>): PerSessionProvedSharedConversion[] {
  const conversions: PerSessionProvedSharedConversion[] = [];
  for (const session of tracked) {
    conversions.push(...resolveLaunchedSharedConversions(session, session.happySessionMetadataFromLocalWebhook?.connectedServices));
  }
  return conversions;
}
