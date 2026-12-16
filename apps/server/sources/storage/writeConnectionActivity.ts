import type { SqliteWriteTurnHolder } from "@/storage/sqliteWriteTurns";

/**
 * What the SQLite server's single write connection is doing, as `inTx` sees it: which transactions
 * hold it, which wait for it, and when it last changed hands.
 *
 * Progress is the connection changing hands: a transaction entering its callback (it acquired the
 * connection) or settling (commit or rollback released it). A slow database still makes progress;
 * a stuck one makes none. Prisma ends any interactive transaction at its `timeout`, so no holder
 * that `inTx` started can keep the connection longer than `timeout`, and a waiter that has seen no
 * hand-over for longer than `timeout + maxWait` reports it (`WriteConnectionStall`) as a diagnostic.
 * It keeps waiting: elapsed time alone never fails a wait.
 *
 * Writers other than `inTx` (single statements `db` sends to the write client, and `inWriteTurn`)
 * are not recorded here. They take the same write turns (sqliteWriteTurns.ts), and the turn's
 * holder, whatever kind of writer it is, is named beside these holders in the diagnostics.
 */

/**
 * How long a transaction may wait for the write connection before the server logs who holds it,
 * and the wait at which the WAL maintenance treats writes as contended.
 *
 * Chosen 2026-12-03 by the Inference engineer from the relay's own request log: in a healthy
 * minute (16:51) the average response was 27 ms and the slowest 2.6 s, while in the stalls of
 * 16:53 and 20:30 waits ran into the 5 s acquisition window and beyond. 2 s is above healthy
 * waits and well before the acquisition window ends, so the holder is named while it still holds.
 * The log is information only; nothing fails on it. Before changing it, re-read the relay's
 * response-time distribution for a healthy hour and for a stall.
 */
export const WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS = 2_000;

export type WriteConnectionHolder = Readonly<{
    /** The stack frame that called `inTx`, as V8 formats it (foreign text from the runtime). */
    callSite: string | undefined;
    startedAtMs: number;
    heldForMs: number;
}>;

/**
 * The diagnostic a waiting transaction reports, once, when the write connection has not changed
 * hands for longer than any `inTx` holder may keep it. It keeps waiting; nothing fails on it.
 */
export type WriteConnectionStall = Readonly<{
    kind: "no-progress";
    /** Since the connection last changed hands. */
    quietForMs: number;
    /** `timeout + maxWait`: the longest an `inTx` holder can keep the connection, plus one acquisition window. */
    holdBoundMs: number;
    holders: readonly WriteConnectionHolder[];
    /** Who has the write turn: the writer whose use of the connection the others wait behind. */
    turnHolder: SqliteWriteTurnHolder;
}>;

/** Whether writes are contended, as the WAL maintenance reads it before a blocking checkpoint. */
export type WriteConnectionPressure =
    | Readonly<{ kind: "calm" }>
    | Readonly<{
        kind: "contended";
        /** Acquisition windows that ended without the connection since the previous reading. */
        acquisitionTimeoutsSinceLastReading: number;
        /** The longest wait still in progress. */
        longestCurrentWaitMs: number;
    }>;

export type WriteConnectionToken = Readonly<{ id: number }>;

type Participant = Readonly<{ registration: Error; startedAtMs: number }>;

// The first stack frame below `inTx`: the caller that started the transaction.
function readCallSite(registration: Error): string | undefined {
    const frame = registration.stack?.split("\n").find((line) => line.trimStart().startsWith("at "));
    return frame?.trim().slice("at ".length);
}

export function createWriteConnectionActivity(params: Readonly<{ nowMs: () => number }>) {
    let nextId = 0;
    let lastProgressAtMs = params.nowMs();
    let acquisitionTimeoutsSinceLastReading = 0;
    const waiters = new Map<number, Participant>();
    const holders = new Map<number, Participant>();

    const progressed = (): void => {
        lastProgressAtMs = params.nowMs();
    };

    return {
        /** A transaction starts waiting for the connection; `registration` captures its call site. */
        beginWait(registration: Error): WriteConnectionToken {
            nextId += 1;
            waiters.set(nextId, { registration, startedAtMs: params.nowMs() });
            return { id: nextId };
        },
        /** The transaction's callback started: it holds the connection. */
        acquired(token: WriteConnectionToken): void {
            const waiter = waiters.get(token.id);
            waiters.delete(token.id);
            if (waiter) holders.set(token.id, { registration: waiter.registration, startedAtMs: params.nowMs() });
            progressed();
        },
        /** The attempt settled. If it held the connection, the connection changed hands. */
        settled(token: WriteConnectionToken): void {
            waiters.delete(token.id);
            if (holders.delete(token.id)) progressed();
        },
        recordAcquisitionTimeout(): void {
            acquisitionTimeoutsSinceLastReading += 1;
        },
        isWaiting(token: WriteConnectionToken): boolean {
            return waiters.has(token.id);
        },
        quietForMs(): number {
            return Math.max(0, params.nowMs() - lastProgressAtMs);
        },
        holders(): WriteConnectionHolder[] {
            const nowMs = params.nowMs();
            return [...holders.values()].map((holder) => ({
                callSite: readCallSite(holder.registration),
                startedAtMs: holder.startedAtMs,
                heldForMs: Math.max(0, nowMs - holder.startedAtMs),
            }));
        },
        callSiteOf(token: WriteConnectionToken): string | undefined {
            const participant = waiters.get(token.id) ?? holders.get(token.id);
            return participant ? readCallSite(participant.registration) : undefined;
        },
        /** Reads and resets the contention seen since the previous reading. */
        readPressure(): WriteConnectionPressure {
            const nowMs = params.nowMs();
            const longestCurrentWaitMs = Math.max(0, ...[...waiters.values()].map((waiter) => nowMs - waiter.startedAtMs));
            const timeouts = acquisitionTimeoutsSinceLastReading;
            acquisitionTimeoutsSinceLastReading = 0;
            if (timeouts === 0 && longestCurrentWaitMs < WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS) return { kind: "calm" };
            return { kind: "contended", acquisitionTimeoutsSinceLastReading: timeouts, longestCurrentWaitMs };
        },
    };
}

export type WriteConnectionActivity = ReturnType<typeof createWriteConnectionActivity>;

/** The process's write connection: one per server process, shared by `inTx` and the WAL maintenance. */
export const writeConnectionActivity: WriteConnectionActivity = createWriteConnectionActivity({ nowMs: () => Date.now() });
