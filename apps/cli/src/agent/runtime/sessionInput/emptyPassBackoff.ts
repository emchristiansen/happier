import { waitForSessionMetadataRetryBackoff } from '@/agent/runtime/sessionMetadataWaitRetryBackoff';

/**
 * Consecutive woken passes that find no input before the consumer starts to pause.
 * Chosen on 2026-12-10 by the runtime engineer: an ordinary wake sequence (a reconnect, a
 * metadata update, a settled custody) ends within a few passes, while the Orchestrator's runner
 * made about 30 empty passes a second (3,822 in four minutes) while its input was held by
 * provider custody, each pass a server request. Below this count nothing changes.
 */
export const EMPTY_PASS_STORM_THRESHOLD = 8;

/**
 * The pause after the first empty pass past the threshold; it doubles from here.
 * 50 ms already holds a storm to about 20 requests a second on the first step.
 */
export const EMPTY_PASS_BACKOFF_BASE_MS = 50;

/**
 * The longest pause between consecutive empty passes. One second caps the extra latency a
 * real wake can meet during a storm and holds the storm to about one request a second.
 * Reconsider if input must reach a provider faster than that during a wake storm.
 */
export const EMPTY_PASS_BACKOFF_MAX_MS = 1_000;

/**
 * Paces an input consumer that is woken again and again without finding input.
 * It decides no outcome and drops no wake: after the pause the consumer makes its ordinary full
 * pass, which reads the current state. Delivered input or a real change resets it. Each pause is
 * jittered to between half and all of its step, so runners woken together do not poll together.
 */
export class EmptyPassBackoff {
  private consecutiveEmptyPasses = 0;

  constructor(private readonly random: () => number = Math.random) {}

  reset(): void {
    this.consecutiveEmptyPasses = 0;
  }

  /** The pause before the next pass, after one more empty pass; 0 below the threshold. */
  nextDelayMs(): number {
    this.consecutiveEmptyPasses += 1;
    const step = this.consecutiveEmptyPasses - EMPTY_PASS_STORM_THRESHOLD;
    if (step <= 0) return 0;
    const ceiling = Math.min(EMPTY_PASS_BACKOFF_MAX_MS, EMPTY_PASS_BACKOFF_BASE_MS * 2 ** Math.min(step - 1, 30));
    return Math.ceil(ceiling * (0.5 + 0.5 * this.random()));
  }

  async afterEmptyPass(abortSignal: AbortSignal): Promise<void> {
    const delayMs = this.nextDelayMs();
    if (delayMs === 0 || abortSignal.aborted) return;
    await waitForSessionMetadataRetryBackoff({ abortSignal, backoffMs: delayMs, minMs: 1 });
  }
}
