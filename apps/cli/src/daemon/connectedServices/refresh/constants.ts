// On 2026-12-11 between 15:33 and 16:30, subscription rotation interrupted roles' live background jobs.
const CLAUDE_SUBSCRIPTION_REFRESH_LEAD_MS = 60 * 60_000;

// Dec 13 restart rule. Report prolonged waits every half hour without authorizing a signal.
export const CLAUDE_REFRESH_WAIT_LOG_INTERVAL_MS = 30 * 60_000;

// 2026-12-11: a short-lived replacement must spend time outside the new refresh window,
// otherwise every scheduler tick would rotate it again. Keep the existing configured minimum.
const MAX_EARLY_REFRESH_FRACTION = 0.5;
export function scheduledClaudeSubscriptionRefreshLead(configuredMs: number, lifetimeMs: number): number {
  return Math.max(configuredMs, Math.min(CLAUDE_SUBSCRIPTION_REFRESH_LEAD_MS, lifetimeMs * MAX_EARLY_REFRESH_FRACTION));
}
