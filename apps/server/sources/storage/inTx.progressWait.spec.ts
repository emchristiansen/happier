import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { applyEnvValues, restoreEnv, snapshotEnv } from "@/testkit/env";
import { installDbModuleMock } from "../app/api/testkit/dbMocks";

const transaction = vi.fn(async (fn: any, _opts?: any) => fn({} as any));
const delayMock = vi.fn(async () => {});
const { warnMock } = vi.hoisted(() => ({ warnMock: vi.fn() }));

installDbModuleMock({ db: { $transaction: transaction } });

vi.mock("@/utils/runtime/delay", () => ({ delay: delayMock }));
vi.mock("@/utils/logging/log", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@/utils/logging/log")>()),
    warn: warnMock,
}));

const MAX_WAIT_MS = 5_000;
const TIMEOUT_MS = 10_000;

function acquisitionTimeout(): Error {
    return Object.assign(
        new Error("Transaction API error: Unable to start a transaction in the given time."),
        { code: "P2028", meta: { error: "Unable to start a transaction in the given time." } },
    );
}

describe("inTx waits for the SQLite write connection by progress, not by a clock", () => {
    const envSnapshot = snapshotEnv();
    let clockMs = 0;

    beforeEach(() => {
        applyEnvValues({
            HAPPY_DB_PROVIDER: "sqlite",
            HAPPIER_DB_TX_MAX_WAIT_MS: String(MAX_WAIT_MS),
            HAPPIER_DB_TX_TIMEOUT_MS: String(TIMEOUT_MS),
            HAPPIER_DB_TX_TOTAL_RETRY_BUDGET_MS: "25000",
        });
        // Far from any earlier test's clock, so this test's progress events are the only ones that count.
        clockMs += 10_000_000;
        vi.spyOn(Date, "now").mockImplementation(() => clockMs);
    });

    afterEach(() => {
        restoreEnv(envSnapshot);
        vi.restoreAllMocks();
        vi.useRealTimers();
        transaction.mockReset();
        transaction.mockImplementation(async (fn: any, _opts?: any) => fn({} as any));
        delayMock.mockClear();
        warnMock.mockReset();
    });

    it("keeps waiting past the old 25 s budget while other transactions keep committing", async () => {
        const { inTx } = await import("./inTx");
        const { writeConnectionActivity } = await import("./writeConnectionActivity");
        const slowAttempts = 8;
        let attempts = 0;
        transaction.mockImplementation(async (fn: any) => {
            attempts += 1;
            if (attempts <= slowAttempts) {
                // A full acquisition window passes; meanwhile another transaction takes the
                // connection and commits, slowly, so the database is making progress.
                clockMs += MAX_WAIT_MS;
                const other = writeConnectionActivity.beginWait(new Error("another writer"));
                writeConnectionActivity.acquired(other);
                writeConnectionActivity.settled(other);
                throw acquisitionTimeout();
            }
            return await fn({} as any);
        });

        await expect(inTx(async () => "committed")).resolves.toBe("committed");
        expect(attempts).toBe(slowAttempts + 1);
        // 40 s of waiting: the old budget would have failed it after two windows.
        expect(slowAttempts * MAX_WAIT_MS).toBeGreaterThan(25_000);
    });

    it("never fails a deadline-free waiter on quiet time: after a long idle and repeated windows with no hand-over it reports no progress once, keeps waiting, and commits once", async () => {
        const { inTx } = await import("./inTx");
        const { writeConnectionActivity } = await import("./writeConnectionActivity");
        // A holder takes the connection, then nothing changes hands for an hour.
        const stuck = writeConnectionActivity.beginWait(new Error("stuck writer"));
        writeConnectionActivity.acquired(stuck);
        const stuckSinceMs = clockMs;
        clockMs += 60 * 60 * 1000;
        const windowsWithoutHandOver = 6;
        let attempts = 0;
        let callbackEntries = 0;
        transaction.mockImplementation(async (fn: any) => {
            attempts += 1;
            if (attempts <= windowsWithoutHandOver) {
                clockMs += MAX_WAIT_MS;
                throw acquisitionTimeout();
            }
            return await fn({} as any);
        });

        try {
            await expect(inTx(async () => {
                callbackEntries += 1;
                return "committed";
            })).resolves.toBe("committed");
            expect(attempts).toBe(windowsWithoutHandOver + 1);
            expect(callbackEntries).toBe(1);
            const noProgress = warnMock.mock.calls.filter(([fields]) => fields?.event === "sqlite-write-connection-no-progress");
            expect(noProgress).toHaveLength(1);
            expect(noProgress[0]![0]).toMatchObject({
                stall: {
                    kind: "no-progress",
                    quietForMs: 60 * 60 * 1000 + MAX_WAIT_MS,
                    holdBoundMs: TIMEOUT_MS + MAX_WAIT_MS,
                    holders: [expect.objectContaining({ startedAtMs: stuckSinceMs })],
                },
            });
        } finally {
            writeConnectionActivity.settled(stuck);
        }
    });

    it("leaves no waiter behind for a call whose deadline had already expired", async () => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
        const { inTx, TransactionDeadlineExceededError } = await import("./inTx");
        const { writeConnectionActivity, WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS } = await import("./writeConnectionActivity");
        writeConnectionActivity.readPressure();

        await expect(inTx(async () => "never", { deadlineAtMs: clockMs - 1 }))
            .rejects.toBeInstanceOf(TransactionDeadlineExceededError);
        expect(transaction).not.toHaveBeenCalled();

        clockMs += WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS;
        await vi.advanceTimersByTimeAsync(WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS);
        expect(warnMock).not.toHaveBeenCalled();
        expect(writeConnectionActivity.readPressure()).toEqual({ kind: "calm" });
    });

    it("removes a waiter whose deadline ends its wait, so it is neither counted nor named", async () => {
        const { inTx, TransactionDeadlineExceededError } = await import("./inTx");
        const { writeConnectionActivity, WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS } = await import("./writeConnectionActivity");
        transaction.mockImplementation(async () => {
            clockMs += 7_000;
            throw acquisitionTimeout();
        });

        await expect(inTx(async () => "never", { deadlineAtMs: clockMs + 6_000 }))
            .rejects.toBeInstanceOf(TransactionDeadlineExceededError);
        writeConnectionActivity.readPressure();
        clockMs += WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS * 10;
        expect(writeConnectionActivity.readPressure()).toEqual({ kind: "calm" });
    });

    it("keeps a caller's own deadline", async () => {
        const { inTx, TransactionDeadlineExceededError } = await import("./inTx");
        transaction.mockImplementation(async () => {
            clockMs += 7_000;
            throw acquisitionTimeout();
        });

        await expect(inTx(async () => "never", { deadlineAtMs: clockMs + 6_000 }))
            .rejects.toBeInstanceOf(TransactionDeadlineExceededError);
    });

    it("logs who holds the connection once a wait passes the slow-wait threshold, and nothing fails on it", async () => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
        const { inTx } = await import("./inTx");
        const { writeConnectionActivity, WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS } = await import("./writeConnectionActivity");
        const holder = writeConnectionActivity.beginWait(new Error("long holder"));
        writeConnectionActivity.acquired(holder);
        const holderSinceMs = clockMs;
        let grant!: () => void;
        const granted = new Promise<void>((resolve) => { grant = resolve; });
        transaction.mockImplementation(async (fn: any) => {
            await granted;
            return await fn({} as any);
        });

        const waiting = inTx(async () => "eventually");
        clockMs += WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS;
        await vi.advanceTimersByTimeAsync(WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS);

        expect(warnMock).toHaveBeenCalledTimes(1);
        expect(warnMock).toHaveBeenCalledWith(
            expect.objectContaining({
                event: "sqlite-write-connection-slow-wait",
                waitedMs: WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS,
                holders: [expect.objectContaining({
                    startedAtMs: holderSinceMs,
                    heldForMs: WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS,
                })],
            }),
            expect.any(String),
        );
        const logged = warnMock.mock.calls[0]![0] as { holders: Array<{ callSite: string | undefined }>; waiterCallSite: string | undefined };
        expect(logged.holders[0]!.callSite).toEqual(expect.stringContaining("inTx.progressWait.spec.ts"));
        expect(logged.waiterCallSite).toEqual(expect.stringContaining("inTx.progressWait.spec.ts"));

        writeConnectionActivity.settled(holder);
        grant();
        await expect(waiting).resolves.toBe("eventually");
        await vi.advanceTimersByTimeAsync(WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS);
        expect(warnMock).toHaveBeenCalledTimes(1);
    });
});

describe("write connection pressure for WAL maintenance", () => {
    it("is calm with no contention, contended after an acquisition timeout or a long wait, and resets on reading", async () => {
        const { createWriteConnectionActivity, WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS } = await import("./writeConnectionActivity");
        let nowMs = 1_000;
        const activity = createWriteConnectionActivity({ nowMs: () => nowMs });
        expect(activity.readPressure()).toEqual({ kind: "calm" });

        activity.recordAcquisitionTimeout();
        expect(activity.readPressure()).toEqual({
            kind: "contended",
            acquisitionTimeoutsSinceLastReading: 1,
            longestCurrentWaitMs: 0,
        });
        expect(activity.readPressure()).toEqual({ kind: "calm" });

        const waiter = activity.beginWait(new Error("waiter"));
        nowMs += WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS;
        expect(activity.readPressure()).toEqual({
            kind: "contended",
            acquisitionTimeoutsSinceLastReading: 0,
            longestCurrentWaitMs: WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS,
        });
        activity.acquired(waiter);
        activity.settled(waiter);
        expect(activity.readPressure()).toEqual({ kind: "calm" });
        expect(activity.quietForMs()).toBe(0);
    });
});
