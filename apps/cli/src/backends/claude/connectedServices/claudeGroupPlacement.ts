import { connectedServiceQuotaModelScopeAppliesToModels } from '@/daemon/connectedServices/accountGroups/quotas/modelScopedQuota';
import type { ConnectedServiceAuthGroupQuotaSnapshot } from '@/daemon/connectedServices/accountGroups/selection/selectConnectedServiceAuthGroupCandidate';

// About one busy session-hour of headroom, from the December 6 placement measurements.
const MIN_ROOM = 5;

function measure(snapshot: ConnectedServiceAuthGroupQuotaSnapshot, requiredModelIds: readonly string[]): ConnectedServiceAuthGroupQuotaSnapshot {
  // The fetcher represents an absent five-hour window with an unavailable empty meter.
  const meters = (snapshot.placementMeters ?? snapshot.meters ?? [])
    .filter(meter => !(meter.limitCategory === 'usage_limit' && meter.meterId === 'five_hour'
      && meter.reliable === false && meter.remainingPct === null && meter.resetAtMs === null))
    .map(meter => meter.limitCategory === 'usage_limit' && (meter.reliable === false || !Number.isFinite(meter.remainingPct))
      ? { ...meter, remainingPct: null }
      : meter);
  const usage = meters.filter(meter => meter.limitCategory === 'usage_limit');
  const weekly = usage.find(meter => meter.meterId === 'seven_day');
  const fiveHour = usage.find(meter => meter.meterId === 'five_hour');
  const applicable = [weekly];
  if (fiveHour) applicable.push(fiveHour);
  const fable = usage.find(meter => meter.meterId === 'seven_day_fable')
    ?? usage.find(meter => meter.meterId === 'seven_day_overage_included');
  if (connectedServiceQuotaModelScopeAppliesToModels('fable', requiredModelIds)
      && (fable || requiredModelIds.some(model => model && model !== 'default'))) {
    applicable.push(fable);
  }
  const knownRoom = applicable.map(meter => meter?.remainingPct).filter((value): value is number => value != null);
  return {
    ...snapshot,
    meters: meters.filter(meter => meter.limitCategory !== 'usage_limit' || applicable.includes(meter)),
    effectiveRemainingPercent: knownRoom.length > 0 ? Math.min(...knownRoom) : null,
    placementHasUnknownWindow: knownRoom.length < applicable.length,
    exhausted: applicable.some(meter => meter?.remainingPct != null && meter.remainingPct <= 0),
    effectiveMeterId: weekly?.meterId,
  };
}

export const claudeGroupPlacement = { groupId: 'claude-all', minimumRoom: MIN_ROOM, measure } as const;
