import type { ConnectedServiceAuthGroupCandidate, ConnectedServiceAuthGroupQuotaSnapshot } from './selectConnectedServiceAuthGroupCandidate';

export type ClaudePlacementGroup = Readonly<{ serviceId: string; groupId: string }>;

// About one busy session-hour of headroom, from the December 6 placement measurements.
export const MIN_ROOM = 5;

export function usesClaudePlacement(group: ClaudePlacementGroup | undefined): boolean {
  return group?.serviceId === 'claude-subscription' && group.groupId === 'claude-all';
}

/** Measure only the usage windows that apply to this draw; keep other kinds of provider blockers. */
export function selectionSnapshot(
  snapshot: ConnectedServiceAuthGroupQuotaSnapshot | null,
  context: Readonly<{ group?: ClaudePlacementGroup; requiredModelIds?: readonly string[] }>,
): ConnectedServiceAuthGroupQuotaSnapshot | null {
  if (!snapshot || !usesClaudePlacement(context.group)) return snapshot;
  const meters = snapshot.placementMeters ?? snapshot.meters ?? [];
  const usage = meters.filter(meter => meter.limitCategory === 'usage_limit');
  const weekly = usage.find(meter => meter.meterId === 'seven_day');
  // The fetcher represents an absent five-hour window with an unavailable empty meter.
  const fiveHour = usage.find(meter => meter.meterId === 'five_hour'
    && !(meter.reliable === false && meter.remainingPct === null && meter.resetAtMs === null));
  const applicable = [weekly];
  if (fiveHour) applicable.push(fiveHour);
  if (context.requiredModelIds?.some(model => model.startsWith('claude-fable-'))) {
    applicable.push(usage.find(meter => meter.meterId === 'seven_day_fable')
      ?? usage.find(meter => meter.meterId === 'seven_day_overage_included'));
  }
  const room = applicable.map(meter => meter?.reliable !== false && typeof meter?.remainingPct === 'number' && Number.isFinite(meter.remainingPct) ? meter.remainingPct : null);
  return {
    ...snapshot,
    meters: meters.filter(meter => meter.limitCategory !== 'usage_limit' || applicable.includes(meter)),
    effectiveRemainingPercent: room.every((n): n is number => n !== null) ? Math.min(...room) : null,
    exhausted: applicable.some(meter => meter?.remainingPct != null && meter.remainingPct <= 0),
    effectiveMeterId: weekly?.meterId,
  };
}

export function comparePlacement(left: ConnectedServiceAuthGroupCandidate, right: ConnectedServiceAuthGroupCandidate): number {
  // A fresh, measured member always precedes an unread member, even without a reset date.
  if (left.leastLimitedScore === null) return right.leastLimitedScore === null ? 0 : 1;
  if (right.leastLimitedScore === null) return -1;
  const a = left.preferenceDeadlineMs ?? Infinity;
  const b = right.preferenceDeadlineMs ?? Infinity;
  return a === b ? right.leastLimitedScore - left.leastLimitedScore : a < b ? -1 : 1;
}
