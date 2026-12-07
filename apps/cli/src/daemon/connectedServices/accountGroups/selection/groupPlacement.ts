import { resolveGroupPlacement, type PlacementGroup } from '../../descriptors/connectedAccountDescriptors';
import { connectedServiceQuotaModelScopeAppliesToModels, scopeConnectedServiceAuthGroupQuotaSnapshotToModels } from '../quotas/modelScopedQuota';
import type { ConnectedServiceAuthGroupCandidate, ConnectedServiceAuthGroupQuotaSnapshot } from './selectConnectedServiceAuthGroupCandidate';

export function selectionSnapshot(
  snapshot: ConnectedServiceAuthGroupQuotaSnapshot | null,
  context: Readonly<{ group?: PlacementGroup; requiredModelIds?: readonly string[] }>,
): ConnectedServiceAuthGroupQuotaSnapshot | null {
  const placement = resolveGroupPlacement(context.group);
  if (!snapshot) return null;
  const models = context.requiredModelIds ?? [];
  const scoped = scopeConnectedServiceAuthGroupQuotaSnapshotToModels(snapshot, models);
  if (!placement || scoped.placementHasUnknownWindow !== undefined) return scoped;
  const measured = placement.measure(scoped, models);
  // A scoped allowance outside the placement score can still forbid delivery to this model.
  const measuredIds = new Set(measured.meters?.map(meter => meter.meterId));
  const otherLimits = snapshot.modelScopedMeters?.filter(({ modelScope, meter }) =>
    connectedServiceQuotaModelScopeAppliesToModels(modelScope, models) && !measuredIds.has(meter.meterId));
  return otherLimits?.length
    ? { ...measured, meters: [...(measured.meters ?? []), ...otherLimits.map(({ meter }) => meter)] }
    : measured;
}

function comparePlacement(left: ConnectedServiceAuthGroupCandidate, right: ConnectedServiceAuthGroupCandidate): number {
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

export function retainBestPlacement(candidates: ConnectedServiceAuthGroupCandidate[]): void {
  if (candidates.length < 2) return;
  candidates.sort(comparePlacement);
  const lowerTier = candidates.findIndex(candidate => comparePlacement(candidate, candidates[0]!) !== 0);
  if (lowerTier !== -1) candidates.splice(lowerTier);
}
