import { claudeFableWeek } from './claudeWeeklyMeters';
import { connectedServiceQuotaModelScopeAppliesToModels } from '@/daemon/connectedServices/accountGroups/quotas/modelScopedQuota';
import type { ConnectedServiceAuthGroupQuotaSnapshot } from '@/daemon/connectedServices/accountGroups/selection/selectConnectedServiceAuthGroupCandidate';

// The December 6 placement measurements estimated five percentage points for one busy session-hour.
const MINIMUM_ROOM_PERCENT = 5;

function rank(snapshot: ConnectedServiceAuthGroupQuotaSnapshot, models: readonly string[], nowMs: number) {
  const meters = snapshot.placementMeters ?? [...(snapshot.meters ?? []), ...(snapshot.modelScopedMeters ?? []).map(({ meter }) => meter)];
  const usage = (id: string) => meters.find(meter => meter.limitCategory === 'usage_limit' && meter.meterId === id);
  const weekly = usage('seven_day');
  const weeks = [weekly];
  const fable = usage(claudeFableWeek.usageId) ?? usage(claudeFableWeek.providerLimitId);
  if (connectedServiceQuotaModelScopeAppliesToModels(claudeFableWeek.family, models) && (fable || models.some(id => id && id !== 'default'))) {
    weeks.push(fable);
  }
  const windows = [...weeks];
  const fiveHour = usage('five_hour');
  // The fetcher emits an unavailable, empty five-hour meter for subscriptions without that allowance.
  if (fiveHour && !(fiveHour.reliable === false && fiveHour.remainingPct === null && fiveHour.resetAtMs === null)) {
    windows.push(fiveHour);
  }
  const room = windows.flatMap(meter =>
    meter && meter.reliable !== false && meter.remainingPct !== null && Number.isFinite(meter.remainingPct)
      && (meter.resetAtMs === null || meter.resetAtMs > nowMs) ? [meter.remainingPct] : []);
  const remaining = room.length ? Math.min(...room) : null;
  const resets = weeks.flatMap(meter => meter?.resetAtMs != null && meter.resetAtMs > nowMs ? [meter.resetAtMs] : []);
  const qualified = room.length === windows.length && remaining !== null && remaining >= MINIMUM_ROOM_PERCENT;
  return { qualified, deadline: qualified && resets.length === weeks.length ? Math.min(...resets) : Infinity, remaining };
}

export const claudeGroupPlacement = {
  groupId: 'claude-all',
  requiredWindow: (id: string, scope: string | null) => id === 'five_hour' || id === 'seven_day' || scope !== null,
  rank,
} as const;
