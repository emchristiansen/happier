import type { ConnectedServiceAuthGroupQuotaSnapshot } from '@/daemon/connectedServices/accountGroups/selection/selectConnectedServiceAuthGroupCandidate';

// About one busy session-hour of headroom, from the December 6 placement measurements.
const MIN_ROOM = 5;

function measure(snapshot: ConnectedServiceAuthGroupQuotaSnapshot, requiredModelIds: readonly string[]): ConnectedServiceAuthGroupQuotaSnapshot {
  const meters = snapshot.placementMeters ?? snapshot.meters ?? [];
  const usage = meters.filter(meter => meter.limitCategory === 'usage_limit');
  const weekly = usage.find(meter => meter.meterId === 'seven_day');
  // The fetcher represents an absent five-hour window with an unavailable empty meter.
  const fiveHour = usage.find(meter => meter.meterId === 'five_hour'
    && !(meter.reliable === false && meter.remainingPct === null && meter.resetAtMs === null));
  const applicable = [weekly];
  if (fiveHour) applicable.push(fiveHour);
  if (requiredModelIds.some(model => model.startsWith('claude-fable-'))) {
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

export const claudeGroupPlacement = { groupId: 'claude-all', minimumRoom: MIN_ROOM, measure } as const;
