import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

/**
 * How `launchctl kickstart` is retried while launchd has not yet registered a service just bootstrapped
 * ("Could not find service", status 113). It was 15 tries 200 ms apart, about 3 s in all.
 * Eric, 2026-12-09: timeouts are at least 60 s, and a retry loop backs off so that retries never multiply load.
 * So the retries continue for up to the 60 s floor, with a delay that doubles from 200 ms to 5 s.
 */
export const LAUNCHCTL_KICKSTART_RETRY_BUDGET_MS = TIMEOUT_FLOOR_MS;
// The first delay: launchd usually registers a bootstrapped service within a few hundred milliseconds.
export const LAUNCHCTL_KICKSTART_RETRY_INITIAL_DELAY_MS = 200;
// The longest delay: about twelve tries a minute at worst, so a service that never registers costs little.
export const LAUNCHCTL_KICKSTART_RETRY_MAX_DELAY_MS = 5_000;

/** The delay before retry `retryIndex` (counted from 0): doubling from the initial delay, capped at the maximum. */
export function launchctlKickstartRetryDelayMs(retryIndex: number): number {
  return Math.min(
    LAUNCHCTL_KICKSTART_RETRY_MAX_DELAY_MS,
    LAUNCHCTL_KICKSTART_RETRY_INITIAL_DELAY_MS * 2 ** Math.max(0, retryIndex),
  );
}
