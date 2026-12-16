import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

// Eric, 2026-12-09: a retry loop is bounded and backs off, so retries never multiply load.
// A failed streaming checkpoint used to be retried every 2_000 ms, for as long as the segment streamed.
// The delay now starts at 2_000 ms (the old fixed value), doubles with each consecutive failure up to the 60 s floor,
// and is equally jittered so concurrent segments and sessions do not retry in step.
// After STREAMED_TRANSCRIPT_CHECKPOINT_MAX_CONSECUTIVE_FAILURES failures in a row (about 5 minutes of back-off),
// streaming checkpoints stop for that segment; its terminal snapshot is still committed when the segment ends.
// Ten was chosen so the delay reaches the cap and then retries a few times at it; re-measure the server's typical
// recovery time before changing it.
export const STREAMED_TRANSCRIPT_CHECKPOINT_FAILURE_RETRY_BASE_DELAY_MS = 2_000;
export const STREAMED_TRANSCRIPT_CHECKPOINT_FAILURE_RETRY_MAX_DELAY_MS = TIMEOUT_FLOOR_MS;
export const STREAMED_TRANSCRIPT_CHECKPOINT_MAX_CONSECUTIVE_FAILURES = 10;

export type StreamedTranscriptCheckpointFailureRetry =
  | Readonly<{ kind: 'retry_after'; delayMs: number }>
  | Readonly<{ kind: 'give_up_until_terminal' }>;

/**
 * Decides when to retry a streaming checkpoint after `consecutiveFailures` failures in a row (1 for the first).
 * `random` returns a value in [0, 1); the delay lies in the upper half of the capped exponential value.
 */
export function resolveStreamedTranscriptCheckpointFailureRetry(
  consecutiveFailures: number,
  random: () => number,
): StreamedTranscriptCheckpointFailureRetry {
  if (consecutiveFailures >= STREAMED_TRANSCRIPT_CHECKPOINT_MAX_CONSECUTIVE_FAILURES) {
    return { kind: 'give_up_until_terminal' };
  }
  const exponent = Math.max(0, Math.min(20, consecutiveFailures - 1));
  const cappedDelayMs = Math.min(
    STREAMED_TRANSCRIPT_CHECKPOINT_FAILURE_RETRY_MAX_DELAY_MS,
    STREAMED_TRANSCRIPT_CHECKPOINT_FAILURE_RETRY_BASE_DELAY_MS * (2 ** exponent),
  );
  return { kind: 'retry_after', delayMs: Math.trunc((cappedDelayMs / 2) + (random() * (cappedDelayMs / 2))) };
}
