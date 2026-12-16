import { describe, expect, it } from 'vitest';

import {
  STREAMED_TRANSCRIPT_CHECKPOINT_MAX_CONSECUTIVE_FAILURES,
  resolveStreamedTranscriptCheckpointFailureRetry,
} from './durableCommitFailureBackoff';

describe('resolveStreamedTranscriptCheckpointFailureRetry', () => {
  it('doubles from 2 s to a 60 s cap at the top of the jitter range', () => {
    const delays = [1, 2, 3, 4, 5, 6, 7].map((failures) => resolveStreamedTranscriptCheckpointFailureRetry(failures, () => 1));
    expect(delays).toEqual([2_000, 4_000, 8_000, 16_000, 32_000, 60_000, 60_000].map((delayMs) => ({ kind: 'retry_after', delayMs })));
  });

  it('jitters into the upper half of the capped delay', () => {
    expect(resolveStreamedTranscriptCheckpointFailureRetry(1, () => 0)).toEqual({ kind: 'retry_after', delayMs: 1_000 });
    expect(resolveStreamedTranscriptCheckpointFailureRetry(9, () => 0)).toEqual({ kind: 'retry_after', delayMs: 30_000 });
  });

  it('gives up on streaming checkpoints after the consecutive-failure bound', () => {
    expect(resolveStreamedTranscriptCheckpointFailureRetry(STREAMED_TRANSCRIPT_CHECKPOINT_MAX_CONSECUTIVE_FAILURES - 1, () => 1).kind).toBe('retry_after');
    expect(resolveStreamedTranscriptCheckpointFailureRetry(STREAMED_TRANSCRIPT_CHECKPOINT_MAX_CONSECUTIVE_FAILURES, () => 1)).toEqual({ kind: 'give_up_until_terminal' });
  });
});
