import { claudeFableWeek } from './claudeWeeklyMeters';
import { connectedServiceQuotaModelScopeAppliesToModels, resolveKnownModelFamily } from '@/daemon/connectedServices/accountGroups/quotas/modelScopedQuota';
import type { ConnectedServiceAuthGroupQuotaSnapshot } from '@/daemon/connectedServices/accountGroups/selection/selectConnectedServiceAuthGroupCandidate';

// The December 6 placement measurements estimated five percentage points for one busy session-hour.
const MINIMUM_ROOM_PERCENT = 5;

/**
 * Prefer the earliest account or requested-model week with a busy session-hour left
 * across all applicable windows. If five-hour room binds, take the earlier of its
 * reset and the weekly resets. Keep the model week alone as the headroom tie-break.
 * Below the floor a member still competes on headroom when no deadline qualifies.
 */
function modelHeadroom(snapshot: ConnectedServiceAuthGroupQuotaSnapshot, models: readonly string[], nowMs: number) {
  const families = new Set(models.map(resolveKnownModelFamily).filter(family => family !== null));
  if (!families.size) return null;
  let remaining = Infinity;
  let deadline = Infinity;
  for (const family of families) {
    const weeks = snapshot.meters?.filter(row => row.limitCategory === 'usage_limit'
      && row.meterId.startsWith('seven_day_') && !row.meterId.includes('overage')
      && resolveKnownModelFamily(row.meterId) === family);
    if (!weeks?.length) return null;
    for (const meter of weeks) {
      if (meter.reliable === false || meter.remainingPct === null || !Number.isFinite(meter.remainingPct)
        || (meter.resetAtMs !== null && meter.resetAtMs <= nowMs)) return null;
      remaining = Math.min(remaining, meter.remainingPct);
      deadline = Math.min(deadline, meter.resetAtMs ?? Infinity);
    }
  }
  const activeWindow = (id: string) => snapshot.meters?.find(meter => meter.meterId === id
    && meter.limitCategory === 'usage_limit' && meter.reliable !== false && Number.isFinite(meter.remainingPct)
    && (meter.resetAtMs === null || meter.resetAtMs > nowMs));
  const weekly = activeWindow('seven_day');
  let usable = Math.min(remaining, weekly?.remainingPct ?? Infinity);
  deadline = Math.min(deadline, weekly?.resetAtMs ?? Infinity);
  const short = activeWindow('five_hour');
  if (short && short.remainingPct !== null && short.remainingPct <= usable) {
    usable = short.remainingPct;
    deadline = Math.min(deadline, short.resetAtMs ?? Infinity);
  }
  return { remaining, deadline: usable >= MINIMUM_ROOM_PERCENT ? deadline : Infinity };
}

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
  modelHeadroom,
  rank,
} as const;
