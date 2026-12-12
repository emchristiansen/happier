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
