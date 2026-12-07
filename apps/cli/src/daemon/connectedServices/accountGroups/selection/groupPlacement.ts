import { resolveGroupPlacement, type PlacementGroup } from '../../descriptors/connectedAccountDescriptors';
import type { ConnectedServiceAuthGroupCandidate, ConnectedServiceAuthGroupQuotaSnapshot } from './selectConnectedServiceAuthGroupCandidate';

export function selectionSnapshot(
  snapshot: ConnectedServiceAuthGroupQuotaSnapshot | null,
  context: Readonly<{ group?: PlacementGroup; requiredModelIds?: readonly string[] }>,
): ConnectedServiceAuthGroupQuotaSnapshot | null {
  const placement = resolveGroupPlacement(context.group);
  return snapshot && placement ? placement.measure(snapshot, context.requiredModelIds ?? []) : snapshot;
}

export function comparePlacement(left: ConnectedServiceAuthGroupCandidate, right: ConnectedServiceAuthGroupCandidate): number {
  // A fresh, measured member always precedes an unread member, even without a reset date.
  if (left.leastLimitedScore === null) return right.leastLimitedScore === null ? 0 : 1;
  if (right.leastLimitedScore === null) return -1;
  if (Boolean(left.placementHasUnknownWindow) !== Boolean(right.placementHasUnknownWindow)) {
    return left.placementHasUnknownWindow ? 1 : -1;
  }
  const a = left.preferenceDeadlineMs ?? Infinity;
  const b = right.preferenceDeadlineMs ?? Infinity;
  return a === b ? right.leastLimitedScore - left.leastLimitedScore : a < b ? -1 : 1;
}
