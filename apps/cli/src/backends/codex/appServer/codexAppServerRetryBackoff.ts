import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

import { computeRestartDelayMs } from '@/subprocess/supervision/backoff';

/**
 * Retry schedule for attaching while Codex's shared SQLite state runtime is held by another Codex process.
 *
 * Eric, 2026-12-09: retries are bounded and back off, so that they never multiply load.
 * The loop used to retry forever, doubling from 250 ms to a 10 s cap.
 * It now doubles from 250 ms to a 60 s cap (TIMEOUT_FLOOR_MS), adds up to half the delay as jitter so that
 * concurrent sessions do not retry in step, and gives up after CODEX_STATE_RUNTIME_ATTACH_MAX_ATTEMPTS attempts.
 */
export const CODEX_STATE_RUNTIME_ATTACH_RETRY_BASE_DELAY_MS = 250;
export const CODEX_STATE_RUNTIME_ATTACH_RETRY_MAX_DELAY_MS = TIMEOUT_FLOOR_MS;
/**
 * Attempts, the first included, before the attach failure is returned to the caller.
 * Twelve attempts wait about 4 to 6 minutes in total (250 ms doubling to 60 s, then 60 s, plus jitter):
 * long enough for another Codex process's startup migration to finish, short enough that a lock held by a
 * long-running process surfaces as an error rather than a session that never opens.
 */
export const CODEX_STATE_RUNTIME_ATTACH_MAX_ATTEMPTS = 12;

/**
 * The delay before the next attempt after `failedAttempts` failed ones (counted from 1), or null when the
 * attempts are spent and the last failure should be thrown.
 */
export function resolveCodexStateRuntimeAttachRetryDelayMs(
  failedAttempts: number,
  random: () => number = Math.random,
): number | null {
  if (failedAttempts >= CODEX_STATE_RUNTIME_ATTACH_MAX_ATTEMPTS) return null;
  const baseDelayMs = Math.min(
    CODEX_STATE_RUNTIME_ATTACH_RETRY_MAX_DELAY_MS,
    CODEX_STATE_RUNTIME_ATTACH_RETRY_BASE_DELAY_MS * 2 ** Math.max(0, failedAttempts - 1),
  );
  return computeRestartDelayMs({
    attempt: failedAttempts,
    baseDelayMs: CODEX_STATE_RUNTIME_ATTACH_RETRY_BASE_DELAY_MS,
    maxDelayMs: CODEX_STATE_RUNTIME_ATTACH_RETRY_MAX_DELAY_MS,
    jitterMs: Math.floor(baseDelayMs / 2),
    random,
  });
}

/**
 * Retry schedule for `turn/interrupt` while Codex answers "no active turn to interrupt" because the turn is still starting.
 *
 * Eric, 2026-12-09: timeouts are at least 60 s, and retries are bounded and back off.
 * The window was 1 s with a fixed 50 ms pause, so a turn that took longer than a second to start kept running
 * after the user cancelled it.
 * The window is now 60 s (TIMEOUT_FLOOR_MS); the pause, which is also how long each round waits for the turn
 * to end on its own, doubles from 50 ms to a 2 s cap with up to half again as jitter, so a slow start costs
 * a few dozen requests rather than one every 50 ms.
 * The 2 s cap keeps a cancel prompt once the turn does start.
 */
export const CODEX_CANCEL_STARTUP_RETRY_WINDOW_MS = TIMEOUT_FLOOR_MS;
export const CODEX_CANCEL_STARTUP_RETRY_BASE_DELAY_MS = 50;
export const CODEX_CANCEL_STARTUP_RETRY_MAX_DELAY_MS = 2_000;

/** The pause after `failedAttempts` startup-gap answers (counted from 1). */
export function resolveCodexCancelStartupRetryDelayMs(
  failedAttempts: number,
  random: () => number = Math.random,
): number {
  const baseDelayMs = Math.min(
    CODEX_CANCEL_STARTUP_RETRY_MAX_DELAY_MS,
    CODEX_CANCEL_STARTUP_RETRY_BASE_DELAY_MS * 2 ** Math.max(0, failedAttempts - 1),
  );
  return computeRestartDelayMs({
    attempt: failedAttempts,
    baseDelayMs: CODEX_CANCEL_STARTUP_RETRY_BASE_DELAY_MS,
    maxDelayMs: CODEX_CANCEL_STARTUP_RETRY_MAX_DELAY_MS,
    jitterMs: Math.floor(baseDelayMs / 2),
    random,
  });
}
