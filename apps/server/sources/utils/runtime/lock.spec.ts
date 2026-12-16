import { describe, expect, it } from "vitest";

import { AsyncLock } from "./lock";

describe("AsyncLock admission order", () => {
    it("admits waiters in arrival order, one at a time, and a newcomer never passes a waiter", async () => {
        const lock = new AsyncLock();
        const order: number[] = [];
        let releaseFirst!: () => void;
        const firstHeld = new Promise<void>((resolve) => { releaseFirst = resolve; });
        let running = 0;
        let maxRunning = 0;
        const run = (id: number, hold?: Promise<void>) => lock.inLock(async () => {
            running += 1;
            maxRunning = Math.max(maxRunning, running);
            order.push(id);
            if (hold) await hold;
            await Promise.resolve();
            running -= 1;
        });

        const first = run(0, firstHeld);
        const waiters = [1, 2, 3, 4].map((id) => run(id));
        releaseFirst();
        // Arrives after the permit was handed on, while waiters 2 to 4 still wait.
        await Promise.resolve();
        const late = run(5);
        await Promise.all([first, ...waiters, late]);

        expect(order).toEqual([0, 1, 2, 3, 4, 5]);
        expect(maxRunning).toBe(1);
    });

    it("passes the permit on when an operation throws", async () => {
        const lock = new AsyncLock();
        const failed = lock.inLock(async () => { throw new Error("boom"); });
        const next = lock.inLock(async () => "next");
        await expect(failed).rejects.toThrow("boom");
        await expect(next).resolves.toBe("next");
    });
});
