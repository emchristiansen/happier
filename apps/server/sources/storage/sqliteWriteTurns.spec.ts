import { afterEach, describe, expect, it, vi } from "vitest";

const { warnMock } = vi.hoisted(() => ({ warnMock: vi.fn() }));
vi.mock("@/utils/logging/log", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@/utils/logging/log")>()),
    warn: warnMock,
}));

import {
    createSqliteWriteTurns,
    runOnSqliteWriteConnection,
    SLOW_SQLITE_STATEMENT_THRESHOLD_MS,
    sqliteWriteTurns,
} from "./sqliteWriteTurns";

const HOLD_BOUND_MS = 15_000;

describe("SQLite write turns", () => {
    afterEach(() => {
        vi.useRealTimers();
        warnMock.mockReset();
    });

    it("gives turns in arrival order, one at a time", async () => {
        const turns = createSqliteWriteTurns();
        const order: number[] = [];
        let running = 0;
        let maxRunning = 0;
        let releaseFirst!: () => void;
        const firstGate = new Promise<void>((resolve) => { releaseFirst = resolve; });
        const writer = (id: number, gate?: Promise<void>) => turns.run({
            bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS },
            callSite: () => undefined,
            writer: async () => {
                running += 1;
                maxRunning = Math.max(maxRunning, running);
                order.push(id);
                if (gate) await gate;
                await Promise.resolve();
                running -= 1;
            },
        });
        const all = [writer(0, firstGate), writer(1), writer(2), writer(3)];
        releaseFirst();
        await Promise.all(all);
        expect(order).toEqual([0, 1, 2, 3]);
        expect(maxRunning).toBe(1);
    });

    it("passes the turn on at its bound when the writer never settles, and says so", async () => {
        vi.useFakeTimers();
        const turns = createSqliteWriteTurns();
        void turns.run({
            bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS },
            callSite: () => "stuck writer",
            writer: async () => await new Promise<never>(() => {}),
        });
        const next = turns.run({ bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS }, callSite: () => undefined, writer: async () => "next" });
        let settled = false;
        void next.then(() => { settled = true; });

        await vi.advanceTimersByTimeAsync(HOLD_BOUND_MS - 1);
        expect(settled).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        await expect(next).resolves.toBe("next");
        expect(warnMock).toHaveBeenCalledWith(
            expect.objectContaining({ event: "sqlite-write-turn-bound-reached", holderCallSite: "stuck writer" }),
            expect.any(String),
        );
    });

    it("runs a writer started inside a held turn in that turn instead of queueing behind it", async () => {
        const turns = createSqliteWriteTurns();
        const order: string[] = [];
        await turns.run({
            bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS },
            callSite: () => undefined,
            writer: async () => {
                order.push("outer");
                await turns.run({
                    bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS },
                    callSite: () => undefined,
                    writer: async () => { order.push("inner"); },
                });
                order.push("outer done");
            },
        });
        expect(order).toEqual(["outer", "inner", "outer done"]);
    });

    it("queues a writer started inside a turn that already ended, and lets a bound turn be taken again at the back", async () => {
        vi.useFakeTimers();
        const turns = createSqliteWriteTurns();
        const order: string[] = [];
        let releaseLate!: () => void;
        const late = new Promise<void>((resolve) => { releaseLate = resolve; });
        const first = turns.run({
            bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS },
            callSite: () => undefined,
            writer: async (turn) => {
                await late;
                expect(turn.isHeld()).toBe(false);
                await turn.retake();
                order.push("first again");
            },
        });
        const second = turns.run({
            bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS },
            callSite: () => undefined,
            writer: async () => { order.push("second"); },
        });
        await vi.advanceTimersByTimeAsync(HOLD_BOUND_MS);
        await second;
        releaseLate();
        await first;
        expect(order).toEqual(["second", "first again"]);
    });

    it("ends a transaction-start turn its timeout after the transaction started, not before, and passes it on then", async () => {
        vi.useFakeTimers();
        const turns = createSqliteWriteTurns();
        const TIMEOUT_MS = 10_000;
        let startTransaction!: () => void;
        const started = new Promise<void>((resolve) => { startTransaction = resolve; });
        // A writer that waits a long time before its transaction starts, then never settles: an
        // expired transaction whose callback is still outstanding.
        void turns.run({
            bound: { kind: "transaction-start", timeoutMs: TIMEOUT_MS },
            callSite: () => "expired writer",
            writer: async (turn) => {
                await started;
                turn.transactionStarted();
                await new Promise<never>(() => {});
            },
        });
        const next = turns.run({
            bound: { kind: "transaction-start", timeoutMs: TIMEOUT_MS },
            callSite: () => undefined,
            writer: async () => "next",
        });
        let settled = false;
        void next.then(() => { settled = true; });

        // Waiting for its transaction to start is not bounded: a waiter keeps its turn.
        await vi.advanceTimersByTimeAsync(5 * TIMEOUT_MS);
        expect(settled).toBe(false);
        startTransaction();
        await vi.advanceTimersByTimeAsync(TIMEOUT_MS - 1);
        expect(settled).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        await expect(next).resolves.toBe("next");
    });

    it("keeps a transaction-start turn past its timeout once the transaction settled, until the writer settles", async () => {
        vi.useFakeTimers();
        const turns = createSqliteWriteTurns();
        const TIMEOUT_MS = 10_000;
        let finishWriter!: () => void;
        const finished = new Promise<void>((resolve) => { finishWriter = resolve; });
        const order: string[] = [];
        const first = turns.run({
            bound: { kind: "transaction-start", timeoutMs: TIMEOUT_MS },
            callSite: () => undefined,
            writer: async (turn) => {
                turn.transactionStarted();
                turn.transactionSettled();
                await finished;
                order.push("first");
            },
        });
        const second = turns.run({
            bound: { kind: "transaction-start", timeoutMs: TIMEOUT_MS },
            callSite: () => undefined,
            writer: async () => { order.push("second"); },
        });
        await vi.advanceTimersByTimeAsync(2 * TIMEOUT_MS);
        expect(order).toEqual([]);
        finishWriter();
        await Promise.all([first, second]);
        expect(order).toEqual(["first", "second"]);
    });

    it("bounds a nested writer's transaction after it retook the turn the outer one lost, so the next writer goes on", async () => {
        vi.useFakeTimers();
        const turns = createSqliteWriteTurns();
        const TIMEOUT_MS = 10_000;
        const bound = { kind: "transaction-start" as const, timeoutMs: TIMEOUT_MS };
        let releaseInner!: () => void;
        const innerGate = new Promise<void>((resolve) => { releaseInner = resolve; });
        let innerStarted = false;
        // The outer transaction starts and its body waits for a nested writer, which joins the outer turn.
        void turns.run({
            bound,
            callSite: () => "outer",
            writer: async (outer) => {
                outer.transactionStarted();
                await turns.run({
                    bound,
                    callSite: () => "inner",
                    writer: async (inner) => {
                        await innerGate;
                        // The outer turn ended at its bound meanwhile: the nested writer takes it again
                        // at the back, starts its transaction, and never settles.
                        expect(inner.isHeld()).toBe(false);
                        await inner.retake();
                        inner.transactionStarted();
                        innerStarted = true;
                        await new Promise<never>(() => {});
                    },
                });
            },
        });
        await vi.advanceTimersByTimeAsync(TIMEOUT_MS);
        releaseInner();
        await vi.advanceTimersByTimeAsync(0);
        expect(innerStarted).toBe(true);

        const next = turns.run({ bound, callSite: () => undefined, writer: async () => "next" });
        let settled = false;
        void next.then(() => { settled = true; });
        await vi.advanceTimersByTimeAsync(TIMEOUT_MS - 1);
        expect(settled).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        await expect(next).resolves.toBe("next");
    });
});

describe("SQLite write turn holder", () => {
    it("names the writer that has the turn, and no one once the last turn ends", async () => {
        const turns = createSqliteWriteTurns();
        expect(turns.holder()).toEqual({ kind: "none" });
        let releaseFirst!: () => void;
        const firstGate = new Promise<void>((resolve) => { releaseFirst = resolve; });
        let firstEntered!: () => void;
        const firstIn = new Promise<void>((resolve) => { firstEntered = resolve; });
        let seenBySecond: ReturnType<typeof turns.holder> | null = null;
        const first = turns.run({
            bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS },
            callSite: () => "first writer",
            writer: async () => {
                firstEntered();
                await firstGate;
            },
        });
        const second = turns.run({
            bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS },
            callSite: () => "second writer",
            writer: async () => { seenBySecond = turns.holder(); },
        });
        await firstIn;
        expect(turns.holder()).toMatchObject({ kind: "held", callSite: "first writer" });
        releaseFirst();
        await Promise.all([first, second]);
        expect(seenBySecond).toMatchObject({ kind: "held", callSite: "second writer" });
        expect(turns.holder()).toEqual({ kind: "none" });
    });
});

describe("runOnSqliteWriteConnection", () => {
    // Stands for a statement Prisma built and has not started (a PrismaPromise).
    const unstarted = Object.freeze({ statement: "unstarted" });

    it("runs a statement made outside any turn in a turn of its own", async () => {
        let ranInTurn = false;
        const result = runOnSqliteWriteConnection(() => {
            ranInTurn = sqliteWriteTurns.holdsTurnHere();
            return unstarted;
        }, new Error("test call site"), { kind: "model", model: "account", operation: "update" });
        expect(result).toBeInstanceOf(Promise);
        await expect(result).resolves.toBe(unstarted);
        expect(ranInTurn).toBe(true);
    });

    it("hands back a statement made inside the caller's own turn as built, for a batch transaction", async () => {
        const inside = await sqliteWriteTurns.run({
            bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS },
            callSite: () => "batch writer",
            writer: async () => [runOnSqliteWriteConnection(() => unstarted, new Error("test call site"), { kind: "client", method: "$transaction" })],
        });
        expect(inside[0]).toBe(unstarted);
    });
});

describe("SQLite write turn statement timing", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it("shows the holder's statement in flight, and lists the statements that took at least the threshold", async () => {
        vi.useFakeTimers();
        const turns = createSqliteWriteTurns();
        const slowUpdate = { kind: "model", model: "session", operation: "update" } as const;
        const quickCreate = { kind: "model", model: "sessionMessage", operation: "create" } as const;
        let seenWhileRunning: ReturnType<typeof turns.holder> | null = null;
        let seenAtEnd: ReturnType<typeof turns.holder> | null = null;
        const writer = turns.run({
            bound: { kind: "turn-start", holdBoundMs: HOLD_BOUND_MS },
            callSite: () => "message writer",
            writer: async () => {
                await turns.timeStatement(slowUpdate, async () => {
                    await new Promise((resolve) => setTimeout(resolve, SLOW_SQLITE_STATEMENT_THRESHOLD_MS));
                    seenWhileRunning = turns.holder();
                });
                await turns.timeStatement(quickCreate, async () => {
                    await new Promise((resolve) => setTimeout(resolve, SLOW_SQLITE_STATEMENT_THRESHOLD_MS - 1));
                });
                seenAtEnd = turns.holder();
            },
        });
        await vi.advanceTimersByTimeAsync(2 * SLOW_SQLITE_STATEMENT_THRESHOLD_MS);
        await writer;

        expect(seenWhileRunning).toMatchObject({
            kind: "held",
            statementInFlight: { kind: "running", statement: slowUpdate, runningForMs: SLOW_SQLITE_STATEMENT_THRESHOLD_MS },
            slowStatements: [],
        });
        expect(seenAtEnd).toMatchObject({
            kind: "held",
            callSite: "message writer",
            statementInFlight: { kind: "none" },
            slowStatements: [{ statement: slowUpdate, durationMs: SLOW_SQLITE_STATEMENT_THRESHOLD_MS }],
        });
        expect(turns.holder()).toEqual({ kind: "none" });
    });

    it("runs a statement and returns its result when no turn is held", async () => {
        const turns = createSqliteWriteTurns();
        await expect(turns.timeStatement({ kind: "client", method: "$queryRaw" }, async () => "rows")).resolves.toBe("rows");
    });
});
