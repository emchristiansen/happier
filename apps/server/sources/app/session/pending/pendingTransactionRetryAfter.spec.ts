import { describe, expect, it } from "vitest";

import {
    PENDING_TRANSACTION_RETRY_AFTER_MIN_MS,
    PENDING_TRANSACTION_RETRY_AFTER_SPREAD_MS,
    resolvePendingTransactionRetryAfterMs,
} from "./pendingTransactionRetryAfter";

describe("resolvePendingTransactionRetryAfterMs", () => {
    it("draws each hint from 1 s up to, but not including, 2 s", () => {
        expect(resolvePendingTransactionRetryAfterMs(() => 0)).toBe(1_000);
        expect(resolvePendingTransactionRetryAfterMs(() => 0.5)).toBe(1_500);
        expect(resolvePendingTransactionRetryAfterMs(() => 0.999_999)).toBe(1_999);
        expect(PENDING_TRANSACTION_RETRY_AFTER_MIN_MS + PENDING_TRANSACTION_RETRY_AFTER_SPREAD_MS).toBe(2_000);
    });

    it("gives clients refused together different hints", () => {
        const hints = new Set(Array.from({ length: 50 }, () => resolvePendingTransactionRetryAfterMs(Math.random)));
        expect(hints.size).toBeGreaterThan(1);
        for (const hint of hints) {
            expect(hint).toBeGreaterThanOrEqual(1_000);
            expect(hint).toBeLessThan(2_000);
        }
    });
});
