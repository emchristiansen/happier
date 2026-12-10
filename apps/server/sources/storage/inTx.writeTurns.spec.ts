import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// The test sets short HAPPIER_DB_TX_* values; read them without the production 60 s floor.
vi.mock("@/storage/sqliteTransactionConfig", async (importOriginal) =>
    (await import("@/testkit/sqliteTransactionConfigTestFloor")).withTestTimeoutFloor(importOriginal));

import { applyEnvValues, restoreEnv, snapshotEnv } from "@/testkit/env";
import { installDbModuleMock } from "../app/api/testkit/dbMocks";

const transaction = vi.fn(async (fn: any, _opts?: any) => fn({} as any));

installDbModuleMock({ db: { $transaction: transaction } });

vi.mock("@/utils/runtime/delay", () => ({ delay: async () => {} }));

/**
 * One write connection, as Prisma's pool with `connection_limit=1` gives it, served in the order that
 * starved delivery on 2026-12-09: whoever asked last gets it next. Under load every caller's `maxWait`
 * window ended before the queue drained, so each one asked again at the back, and the most recent
 * askers were the ones that found the connection free. Serving the newest asker first is that order
 * at its sharpest: a caller that arrives before a flood is served after all of it.
 */
function createNewestFirstConnection() {
    let busy = false;
    const askers: Array<() => void> = [];
    let concurrentAskers = 0;
    let maxConcurrentAskers = 0;
    const release = () => {
        const next = askers.pop();
        if (next) next();
        else busy = false;
    };
    const run = async (fn: (tx: unknown) => Promise<unknown>) => {
        concurrentAskers += 1;
        maxConcurrentAskers = Math.max(maxConcurrentAskers, concurrentAskers);
        if (busy) await new Promise<void>((resolve) => askers.push(resolve));
        busy = true;
        concurrentAskers -= 1;
        try {
            return await fn({});
        } finally {
            release();
        }
    };
    return { run, maxConcurrentAskers: () => maxConcurrentAskers };
}

describe("inTx gives the SQLite write connection to callers in arrival order", () => {
    const envSnapshot = snapshotEnv();

    beforeEach(() => {
        applyEnvValues({ HAPPY_DB_PROVIDER: "sqlite" });
    });

    afterEach(() => {
        restoreEnv(envSnapshot);
        transaction.mockReset();
        transaction.mockImplementation(async (fn: any, _opts?: any) => fn({} as any));
    });

    it("commits a delivery claim that arrives before a flood of background writes in its arrival position, not after the flood", async () => {
        const { inTx } = await import("./inTx");
        const connection = createNewestFirstConnection();
        transaction.mockImplementation(async (fn: any) => await connection.run(fn));

        const committed: string[] = [];
        let releaseHolder!: () => void;
        const holderGate = new Promise<void>((resolve) => { releaseHolder = resolve; });
        const holder = inTx(async () => {
            await holderGate;
            committed.push("holder");
        });
        const backgroundBefore = 200;
        const backgroundAfter = 200;
        const writes: Promise<void>[] = [holder];
        for (let index = 0; index < backgroundBefore; index += 1) {
            writes.push(inTx(async () => { committed.push(`before-${index}`); }));
        }
        writes.push(inTx(async () => { committed.push("claim"); }));
        for (let index = 0; index < backgroundAfter; index += 1) {
            writes.push(inTx(async () => { committed.push(`after-${index}`); }));
        }

        releaseHolder();
        await Promise.all(writes);

        // Arrival order: the holder, the writes that arrived before the claim, the claim, the rest.
        expect(committed.indexOf("claim")).toBe(1 + backgroundBefore);
        expect(committed).toEqual([
            "holder",
            ...Array.from({ length: backgroundBefore }, (_, index) => `before-${index}`),
            "claim",
            ...Array.from({ length: backgroundAfter }, (_, index) => `after-${index}`),
        ]);
        // Only the caller whose turn it is asks for the connection, so the pool's own order never decides.
        expect(connection.maxConcurrentAskers()).toBe(1);
    });

    it("keeps a caller's turn across acquisition windows that end without the connection", async () => {
        const { inTx } = await import("./inTx");
        const acquisitionTimeout = () => Object.assign(
            new Error("Transaction API error: Unable to start a transaction in the given time."),
            { code: "P2028", meta: { error: "Unable to start a transaction in the given time." } },
        );
        // The first caller's first three windows end without the connection, as when a write made
        // outside `inTx` holds it. The second caller must not ask for the connection in between.
        const windowsMissed = 3;
        let asks = 0;
        const committed: string[] = [];
        transaction.mockImplementation(async (fn: any) => {
            asks += 1;
            if (asks <= windowsMissed) throw acquisitionTimeout();
            return await fn({});
        });

        const first = inTx(async () => { committed.push("first"); });
        const second = inTx(async () => { committed.push("second"); });
        await Promise.all([first, second]);

        expect(asks).toBe(windowsMissed + 2);
        expect(committed).toEqual(["first", "second"]);
    });

    it("runs after-commit callbacks after releasing the turn, so a callback's own inTx is not stuck behind its caller", async () => {
        const { inTx, afterTx } = await import("./inTx");
        const order: string[] = [];
        let nested: Promise<void> | null = null;
        await inTx(async (tx) => {
            afterTx(tx, () => {
                nested = inTx(async () => { order.push("nested"); });
            });
            order.push("outer");
        });
        expect(nested).not.toBeNull();
        await nested;
        expect(order).toEqual(["outer", "nested"]);
    });

    it("ends a turn its transaction timeout after inTx entered the callback when the body never settles", async () => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
        try {
            applyEnvValues({ HAPPY_DB_PROVIDER: "sqlite", HAPPIER_DB_TX_TIMEOUT_MS: "1000" });
            const { inTx } = await import("./inTx");
            // The mocked boundary awaits the callback, as Prisma does, so a body that never settles keeps
            // its `$transaction` pending.
            void inTx(async () => await new Promise<never>(() => {}));
            const next = inTx(async () => "next");
            let settled = false;
            void next.then(() => { settled = true; });

            await vi.advanceTimersByTimeAsync(999);
            expect(settled).toBe(false);
            await vi.advanceTimersByTimeAsync(1);
            await expect(next).resolves.toBe("next");
        } finally {
            vi.useRealTimers();
        }
    });

    it("does not end a turn by its bound once the transaction settled, while the writer retries", async () => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
        try {
            applyEnvValues({ HAPPY_DB_PROVIDER: "sqlite", HAPPIER_DB_TX_TIMEOUT_MS: "1000", HAPPIER_DB_TX_MAX_WAIT_MS: "1000" });
            const { inTx } = await import("./inTx");
            const committed: string[] = [];
            let attempts = 0;
            transaction.mockImplementation(async (fn: any) => {
                attempts += 1;
                if (attempts === 1) {
                    // The first attempt enters its callback, then fails with a retryable conflict.
                    await fn({});
                    throw Object.assign(new Error("Transaction failed due to a write conflict"), { code: "P2034" });
                }
                if (attempts <= 4) {
                    // Three full acquisition windows, longer than the timeout, before the retry starts.
                    await new Promise((resolve) => setTimeout(resolve, 1_000));
                    throw Object.assign(
                        new Error("Transaction API error: Unable to start a transaction in the given time."),
                        { code: "P2028", meta: { error: "Unable to start a transaction in the given time." } },
                    );
                }
                return await fn({});
            });
            const first = inTx(async () => { if (attempts > 1) committed.push("first"); });
            const second = inTx(async () => { committed.push("second"); });

            await vi.advanceTimersByTimeAsync(5_000);
            await Promise.all([first, second]);
            expect(committed).toEqual(["first", "second"]);
        } finally {
            vi.useRealTimers();
        }
    });
});
