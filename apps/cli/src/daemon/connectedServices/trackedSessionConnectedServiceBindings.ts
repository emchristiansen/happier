import {
  ConnectedServiceBindingsV1Schema,
  type ConnectedServiceBindingSelectionV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';

import type { TrackedSession } from '@/daemon/types';

import { parseConnectedServiceBindingSelections } from './parseConnectedServicesBindings';

type TrackedConnectedServiceBindingSource = Pick<
  TrackedSession,
  'happySessionMetadataFromLocalWebhook' | 'spawnOptions'
>;

export function resolveTrackedConnectedServiceBindingsRaw(
  tracked: TrackedConnectedServiceBindingSource,
): unknown {
  return tracked.spawnOptions?.connectedServices ?? tracked.happySessionMetadataFromLocalWebhook?.connectedServices;
}

/** The webhook records the adopted binding; recovery falls back to the launch copy when metadata is unavailable or invalid. */
export function readLiveConnectedServiceBinding(
  tracked: Readonly<{
    happySessionMetadataFromLocalWebhook?: Readonly<{ connectedServices?: unknown }> | null;
    spawnOptions?: Readonly<{ connectedServices?: unknown }> | null;
  }>,
  serviceId: ConnectedServiceId,
) {
  const webhook = ConnectedServiceBindingsV1Schema.safeParse(tracked.happySessionMetadataFromLocalWebhook?.connectedServices);
  const current = webhook.success ? webhook : ConnectedServiceBindingsV1Schema.safeParse(tracked.spawnOptions?.connectedServices);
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
