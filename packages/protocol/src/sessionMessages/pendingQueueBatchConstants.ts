/**
 * Limits on one batch of claimed Pending rows delivered to a provider as a single input.
 *
 * A batch takes everything waiting, oldest first, up to both limits. What is over a limit stays
 * queued for the next delivery. The first message of a batch is always taken, so one message
 * larger than the byte cap is delivered alone and whole.
 */

/**
 * The most claimed Pending rows one provider input may carry.
 *
 * Eric chose it on 2026-12-09 at 10:23 PST: "there probably should be some limits on like how
 * large the batch is. Let's say 16 messages at a time for now."
 * It is a starting value, not a measurement.
 * Before changing it, re-check the repeat window after a crash: a runner that dies after the
 * provider accepted a batch and before every row settled re-offers each unsettled row, so up to
 * this many messages can be delivered twice.
 */
export const PENDING_QUEUE_BATCH_MAX_MESSAGES = 16;

/**
 * The most UTF-8 bytes one batch's rendered text may hold, counted over the whole text handed to
 * the provider for the batch: the envelope, every header and every message (the runtime engineer's
 * decision, 2026-12-09). A replay seed the prompt finalizer may add later is not counted.
 *
 * Eric asked on 2026-12-09 at 10:23 PST for one cap for every session, set from the smallest
 * per-input limit among the models we run: "figure out for all the models we're using what the
 * minimum size is, and then use that as the cap", counting bytes when no tokenizer is easy.
 * The smallest hard per-input limit found (Orchestrator feasibility study, 2026-12-09) is
 * Codex's 1,048,576 characters (openai/codex PR 12823, `MAX_USER_INPUT_TEXT_CHARS`); Claude
 * Code and Antigravity document none. A UTF-8 byte count is never smaller than the character
 * count, so a byte cap is at least as strict.
 * 65,536 bytes (about 16,384 tokens at 4 bytes per token, a common rule of thumb, not our
 * measurement) is 1/16 of that limit, leaving room for a replay seed of up to 120,000
 * characters, and gives a Claude
 * terminal paste a 64-second write budget, under the 300-second ceiling.
 * Before changing it, re-check Codex's current input cap and the replay seed's maximum.
 */
export const PENDING_QUEUE_BATCH_MAX_TEXT_BYTES = 65_536;

export type PendingQueueBatchLimits = Readonly<{
  maxMessages: number;
  maxTextBytes: number;
}>;

export const PENDING_QUEUE_BATCH_LIMITS: PendingQueueBatchLimits = {
  maxMessages: PENDING_QUEUE_BATCH_MAX_MESSAGES,
  maxTextBytes: PENDING_QUEUE_BATCH_MAX_TEXT_BYTES,
};

export function measurePendingQueueBatchTextBytes(text: string): number {
  return new TextEncoder().encode(text).byteLength;
}

/**
 * How late a queued message may reach the provider before its text carries a late-delivery line.
 *
 * Eric asked on 2026-12-09 (09:50 and 10:33 PST) that a message delivered long after it was sent
 * say so, and remind the recipient to push back on senders and to detach long tool calls or use
 * subagents.
 * The threshold is his three-minute rule of 2026-12-09 ("THE LIMIT IS THREE MINUTES": from the
 * moment a message is sent to the moment it is read, anything above three minutes is not
 * acceptable). It was 5 minutes until the Orchestrator's queue-length measurement of 2026-12-10
 * found the line missing from deliveries 3 to 5 minutes late; the runtime engineer set it to 3.
 * Lateness is measured on the server's clock, from the row's send time to its claim for delivery.
 * Change it only when that rule changes.
 */
export const PENDING_QUEUE_LATE_DELIVERY_AFTER_MS = 3 * 60_000;
