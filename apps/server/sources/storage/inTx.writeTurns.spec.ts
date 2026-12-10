import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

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
});
