/**
 * The shortest retry hint the server gives a client whose pending-message transaction could not get the
 * database (`transaction-unavailable`). It is a delay before the next attempt, not a timeout.
 */
export const PENDING_TRANSACTION_RETRY_AFTER_MIN_MS = 1_000;

/**
 * How far above the minimum a hint may be drawn. Before 2026-12-09 every client got exactly 1 s, so clients
 * refused together while the database was saturated retried together, each second. Eric, 2026-12-09, on what
 * he wants to avoid: "failure cascades or like things that, you know, like time out and then retry".
 * Drawing each hint from 1 s to 2 s spreads those retries; a hint that grows with repeated refusals needs the
 * client's own back-off, since the server keeps no count of a client's refusals.
 */
export const PENDING_TRANSACTION_RETRY_AFTER_SPREAD_MS = 1_000;

/** A retry hint from 1 s up to 2 s, drawn with `random` (a value in [0, 1)). */
export function resolvePendingTransactionRetryAfterMs(random: () => number): number {
    return PENDING_TRANSACTION_RETRY_AFTER_MIN_MS + Math.floor(random() * PENDING_TRANSACTION_RETRY_AFTER_SPREAD_MS);
}
