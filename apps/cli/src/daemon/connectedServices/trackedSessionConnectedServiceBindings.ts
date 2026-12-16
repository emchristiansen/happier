import {
  ConnectedServiceBindingsV1Schema,
  type ConnectedServiceBindingSelectionV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';

import {
  selectCurrentConnectedServicesBindingsRecord,
  type ConnectedServicesBindingsRecord,
} from '@/agent/runtime/sessionConnectedServicesBindingsEnv';
import type { TrackedSession } from '@/daemon/types';

import { parseConnectedServiceBindingSelections } from './parseConnectedServicesBindings';

type TrackedConnectedServiceBindingSource = Pick<
  TrackedSession,
  'happySessionMetadataFromLocalWebhook' | 'spawnOptions'
>;

/**
 * The session's current binding record, by the one rule the runner's startup merge also uses
 * (`selectCurrentConnectedServicesBindingsRecord`): the launch copy or the stored metadata copy,
 * whichever holds the latest stamped write. A launch copy a later adoption or correction has
 * superseded is never current (the 12-12 08:10 restart onto a released member).
 */
function selectCurrentTrackedBindingsRecord(
  tracked: Readonly<{
    happySessionMetadataFromLocalWebhook?: ConnectedServicesBindingsRecord | null;
    spawnOptions?: ConnectedServicesBindingsRecord | null;
  }>,
): ConnectedServicesBindingsRecord | null {
  return selectCurrentConnectedServicesBindingsRecord({
    launch: tracked.spawnOptions ?? null,
    stored: tracked.happySessionMetadataFromLocalWebhook ?? null,
  });
}

export function resolveTrackedConnectedServiceBindingsRaw(
  tracked: TrackedConnectedServiceBindingSource,
): unknown {
  return selectCurrentTrackedBindingsRecord(tracked)?.connectedServices;
}

/** The current record's binding for one service (an unparseable current record yields none). */
export function readLiveConnectedServiceBinding(
  tracked: Readonly<{
    happySessionMetadataFromLocalWebhook?: Readonly<{ connectedServices?: unknown; connectedServicesUpdatedAt?: unknown }> | null;
    spawnOptions?: Readonly<{ connectedServices?: unknown; connectedServicesUpdatedAt?: unknown }> | null;
  }>,
  serviceId: ConnectedServiceId,
) {
  const current = ConnectedServiceBindingsV1Schema.safeParse(selectCurrentTrackedBindingsRecord(tracked)?.connectedServices);
  return current.success ? current.data.bindingsByServiceId[serviceId] : undefined;
}

export function readAppliedGroupProfileId(
  binding: Extract<ConnectedServiceBindingSelectionV1, { selection: 'group' }>,
  launchedProfileId: string | null = null,
): string | null {
  if (binding.member) return binding.member.profileId;
  if (binding.materializedAssignment) return null;
  return binding.appliedProfileId ?? launchedProfileId;
}

export function hasTrackedConnectedServiceGroupBinding(input: Readonly<{
  tracked: TrackedConnectedServiceBindingSource;
  serviceId: ConnectedServiceId;
  groupId: string;
}>): boolean {
  return parseConnectedServiceBindingSelections(resolveTrackedConnectedServiceBindingsRaw(input.tracked))
    .some((selection) => (
      selection.kind === 'group'
      && selection.serviceId === input.serviceId
      && selection.groupId === input.groupId
    ));
}

/**
 * What a binding record chooses, per service: the binding kind, the pool or account, and the
 * session's own per-session decisions (applied member and pending target, by decision id). Evidence
 * and request fields a spawn's canonical bindings do not carry (`appliedProfileId`, a pool binding's
 * requested `profileId`) are not a choice.
 */
function readConnectedServiceChoices(bindings: unknown): string {
  const parsed = ConnectedServiceBindingsV1Schema.safeParse(bindings);
  if (!parsed.success) return JSON.stringify(bindings ?? null);
  const choices = Object.entries(parsed.data.bindingsByServiceId)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([serviceId, binding]) => {
      if (!binding || binding.source !== 'connected') return [serviceId, binding?.source ?? null];
      if (binding.selection !== 'group') return [serviceId, 'profile', binding.profileId];
      return [serviceId, 'group', binding.groupId, binding.initialProfileId ?? null,
        binding.member?.decisionId ?? null, binding.member?.profileId ?? null,
        binding.materializedAssignment?.decisionId ?? null, binding.materializedAssignment?.profileId ?? null,
        binding.materializedAssignment?.home ?? null];
    });
  return JSON.stringify(choices);
}

function readStamp(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

/**
 * The stamp a launch copy carries. Bindings that only re-resolve the record the launch read (a
 * respawn, a restart, a resume of unchanged choices: `readConnectedServiceChoices`) keep that record's stamp, so a stored write
 * made after that record was read (an adoption, a provider correction) stays newer. A real new
 * choice (resolution drew, rebound or otherwise changed the bindings) is a binding write: stamped
 * after every stamp it was chosen over, never behind a stored stamp from a clock ahead of this one.
 * Null when there is nothing to stamp.
 */
export function resolveLaunchConnectedServicesStamp(input: Readonly<{
  /** The record the launch read: its bindings and stamp. */
  read: Readonly<{ connectedServices?: unknown; connectedServicesUpdatedAt?: unknown }>;
  /** The bindings the launch carries after resolution. */
  launched: unknown;
  /** The session's stored record, when the launch resumes one. */
  stored: Readonly<{ connectedServicesUpdatedAt?: unknown }> | null;
  nowMs: number;
}>): number | null {
  const readAt = readStamp(input.read.connectedServicesUpdatedAt);
  if (input.launched === undefined) return readAt;
  if (readConnectedServiceChoices(input.launched) === readConnectedServiceChoices(input.read.connectedServices)) return readAt;
  const storedAt = readStamp(input.stored?.connectedServicesUpdatedAt);
  return Math.max(input.nowMs, (readAt ?? -1) + 1, (storedAt ?? -1) + 1);
}

/**
 * The tracked copy of a session's stored record after a runner report: the report, except that its
 * bindings give way to the copy the daemon already holds when that copy is newer by the one rule (a
 * report built from a snapshot taken before a daemon write must not revert the write).
 */
export function mergeReportedSessionMetadata<T extends ConnectedServicesBindingsRecord>(
  existing: T | null | undefined,
  reported: T,
): T {
  if (!existing) return reported;
  const current = selectCurrentConnectedServicesBindingsRecord({ launch: reported, stored: existing });
  if (current !== existing || current === reported) return reported;
  return { ...reported, connectedServices: existing.connectedServices, connectedServicesUpdatedAt: existing.connectedServicesUpdatedAt };
}
