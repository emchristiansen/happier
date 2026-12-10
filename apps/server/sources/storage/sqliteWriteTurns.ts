import { AsyncLocalStorage } from "node:async_hooks";

import { getDbProviderFromEnv } from "@/storage/prisma";
import { readSqliteTransactionConfigFromEnv, readSqliteWriteTurnHoldBoundMs } from "@/storage/sqliteTransactionConfig";
import { warn } from "@/utils/logging/log";

/**
 * A statement on the write connection that takes at least this long is listed among its turn's slow
 * statements, which the write-connection diagnostics show. Information only; nothing waits or fails on it.
 *
 * Chosen 2026-12-10 by the runtime engineer from Prisma's datasource histogram on the relay: in one
 * minute (08:25 PST) 3,243 statements summed to 60.0 s, 83% under 1 ms and 143 over 100 ms, and those
 * few made most of the time. 100 ms is a bucket edge of that histogram, so the two can be compared.
 * Before changing it, read the histogram again for a loaded minute.
 */
export const SLOW_SQLITE_STATEMENT_THRESHOLD_MS = 100;

/**
 * Turns on the SQLite server's one write connection: first come, first served.
 *
 * Rules:
 * - Everything this process sends to the write connection takes a turn: `inTx`, a direct
 *   `db.$transaction` (`inWriteTurn`), and every single statement sent through `db` to the write
 *   client (`runOnSqliteWriteConnection`). So only the holder of the turn ever asks Prisma's pool for
 *   the connection, and the turn's holder is the connection's user.
 * - A writer takes a turn on arrival and waits, keeping its place, until every writer that arrived
 *   before it has had its turn. No clock removes a waiter.
 * - A turn ends when its writer settles, or when Prisma has ended the writer's transaction, whichever
 *   comes first. Prisma ends an interactive transaction `timeout` after it starts and frees the
 *   connection, even while the writer's own code is still awaiting something, so the next writer goes
 *   on then.
 *   `inTx` sees its transaction start (its callback is entered), so its turn ends `timeout` after that
 *   (`TurnBound` "transaction-start"). A direct `db.$transaction` or a single statement does not show
 *   when it started, so its turn ends `maxWait + timeout` after the turn began, the latest Prisma can
 *   end it ("turn-start").
 * - A writer that starts while its own async context holds a turn that has not ended (an `inTx`
 *   started inside another's body, or the statements of a batch `$transaction`) runs in that turn
 *   instead of queueing behind it, which would wait for itself. It meets the connection as it did
 *   before turns existed: Prisma ends the outer transaction at its timeout, and the inner one then
 *   goes on.
 */
export type TurnBound =
    | Readonly<{ kind: "transaction-start"; timeoutMs: number }>
    | Readonly<{ kind: "turn-start"; holdBoundMs: number }>;

export type SqliteWriteTurn = Readonly<{
    /** Whether this turn is still the current one. */
    isHeld: () => boolean;
    /** Takes a new turn at the back of the queue, after this one ended by its bound. */
    retake: () => Promise<void>;
    /** The writer's transaction has started: with a "transaction-start" bound, the turn ends `timeoutMs` from now. */
    transactionStarted: () => void;
    /** The writer's transaction has settled: its bound no longer applies. */
    transactionSettled: () => void;
}>;

/**
 * Who has the turn now, for the write-connection diagnostics. Unlike the holders `inTx` records
 * (transactions whose callback has started), this names every kind of writer, including one still
 * waiting for Prisma to hand it the connection.
 */
export type SqliteWriteTurnHolder =
    | Readonly<{ kind: "none" }>
    | Readonly<{
        kind: "held";
        /** The stack frame that started the writer, as the runtime formats it (foreign text). */
        callSite: string | undefined;
        heldForMs: number;
        /** The statement the holder is running now, as `timeStatement` sees it. */
        statementInFlight: SqliteStatementInFlight;
        /** The holder's statements so far that took at least `SLOW_SQLITE_STATEMENT_THRESHOLD_MS`. */
        slowStatements: readonly SqliteSlowStatement[];
    }>;

/** Which statement: a model operation (`session.update`) or a client method (`$queryRawUnsafe`). */
export type SqliteStatementName =
    | Readonly<{ kind: "model"; model: string; operation: string }>
    | Readonly<{ kind: "client"; method: string }>;

export type SqliteSlowStatement = Readonly<{ statement: SqliteStatementName; durationMs: number }>;

export type SqliteStatementInFlight =
    | Readonly<{ kind: "none" }>
    | Readonly<{ kind: "running"; statement: SqliteStatementName; runningForMs: number }>;

type Waiter = () => void;

type StatementStart = Readonly<{ statement: SqliteStatementName; startedAtMs: number }>;

type CurrentTurn = {
    readonly callSite: () => string | undefined;
    readonly startedAtMs: number;
    inFlight: StatementStart | null;
    readonly slow: SqliteSlowStatement[];
};

export function createSqliteWriteTurns() {
    const waiters: Waiter[] = [];
    let busy = false;
    let current: CurrentTurn | null = null;
    const context = new AsyncLocalStorage<SqliteWriteTurn>();

    const acquire = async (): Promise<void> => {
        if (!busy) {
            busy = true;
            return;
        }
        await new Promise<void>((resolve) => waiters.push(resolve));
    };

    const passOn = (): void => {
        const next = waiters.shift();
        // The turn passes straight to the oldest waiter, so a newcomer can never take it first.
        if (next) next();
        else busy = false;
    };

    const run = async <T>(params: Readonly<{
        bound: TurnBound;
        callSite: () => string | undefined;
        writer: (turn: SqliteWriteTurn) => Promise<T>;
    }>): Promise<T> => {
        const outer = context.getStore();
        if (outer?.isHeld()) {
            // The inner writer shares the outer turn. Its transaction starting arms the turn's bound (it can
            // start only after Prisma ended the outer one), so an inner body that never settles still ends
            // the turn; its settling leaves the bound to the outer writer, whose own settling decides the rest.
            return await params.writer({
                isHeld: outer.isHeld,
                retake: outer.retake,
                transactionStarted: outer.transactionStarted,
                transactionSettled: () => {},
            });
        }

        let held = false;
        let timer: ReturnType<typeof setTimeout> | null = null;
        let mine: CurrentTurn | null = null;
        const disarm = (): void => {
            if (timer) clearTimeout(timer);
            timer = null;
        };
        const end = (): void => {
            if (!held) return;
            held = false;
            disarm();
            if (current === mine) current = null;
            passOn();
        };
        const arm = (boundMs: number): void => {
            disarm();
            const armedAtMs = Date.now();
            timer = setTimeout(() => {
                if (!held) return;
                // Information only: the writer goes on; Prisma has already ended its transaction.
                warn(
                    {
                        module: "storage",
                        event: "sqlite-write-turn-bound-reached",
                        bound: params.bound,
                        heldForMs: Date.now() - armedAtMs,
                        holderCallSite: params.callSite(),
                    },
                    "A write turn outlived its transaction; the next writer goes on",
                );
                end();
            }, boundMs);
            timer.unref?.();
        };
        const begin = async (): Promise<void> => {
            await acquire();
            held = true;
            mine = { callSite: params.callSite, startedAtMs: Date.now(), inFlight: null, slow: [] };
            current = mine;
            if (params.bound.kind === "turn-start") arm(params.bound.holdBoundMs);
        };
        const turn: SqliteWriteTurn = {
            isHeld: () => held,
            retake: async () => {
                if (held) return;
                await begin();
            },
            transactionStarted: () => {
                if (held && params.bound.kind === "transaction-start") arm(params.bound.timeoutMs);
            },
            transactionSettled: () => {
                if (params.bound.kind === "transaction-start") disarm();
            },
        };

        await begin();
        try {
            return await context.run(turn, async () => await params.writer(turn));
        } finally {
            end();
        }
    };

    /** Whether the caller's own async context holds a turn that has not ended. */
    const holdsTurnHere = (): boolean => context.getStore()?.isHeld() === true;

    const holder = (): SqliteWriteTurnHolder => {
        const now = current;
        if (now === null) return { kind: "none" };
        const nowMs = Date.now();
        return {
            kind: "held",
            callSite: now.callSite(),
            heldForMs: Math.max(0, nowMs - now.startedAtMs),
            statementInFlight: now.inFlight === null
                ? { kind: "none" }
                : { kind: "running", statement: now.inFlight.statement, runningForMs: Math.max(0, nowMs - now.inFlight.startedAtMs) },
            slowStatements: [...now.slow],
        };
    };

    /**
     * Runs one statement and records it against the turn that holds the connection when it starts:
     * as in flight while it runs, and among the turn's slow statements if it took at least
     * `SLOW_SQLITE_STATEMENT_THRESHOLD_MS`. The time is from the call to its settling, so it includes
     * the event loop's delay in seeing the answer. Without a current turn (Postgres, MySQL) it only runs.
     * Statements run side by side in one turn (a Promise.all in a transaction body) share one in-flight
     * slot: the later start replaces the earlier, so `statementInFlight` names at most one of them. Their
     * durations are each measured from their own call, so each still overlaps the others' time.
     */
    const timeStatement = async <T>(statement: SqliteStatementName, run: () => PromiseLike<T> | T): Promise<T> => {
        const turn = current;
        const start: StatementStart = { statement, startedAtMs: Date.now() };
        if (turn !== null) turn.inFlight = start;
        try {
            return await run();
        } finally {
            if (turn !== null) {
                if (turn.inFlight === start) turn.inFlight = null;
                const durationMs = Math.max(0, Date.now() - start.startedAtMs);
                if (durationMs >= SLOW_SQLITE_STATEMENT_THRESHOLD_MS) turn.slow.push({ statement, durationMs });
            }
        }
    };

    return { run, holdsTurnHere, holder, timeStatement };
}

export type SqliteWriteTurns = ReturnType<typeof createSqliteWriteTurns>;

/** The process's turns: one write connection per server process. */
export const sqliteWriteTurns: SqliteWriteTurns = createSqliteWriteTurns();

// The first stack frame below the function that captured `registration`: the caller that started the write.
function readCallSite(registration: Error): string | undefined {
    const frame = registration.stack?.split("\n").find((line) => line.trimStart().startsWith("at "));
    return frame?.trim().slice("at ".length);
}

/**
 * Runs a write that does not go through `inTx` (a direct `db.$transaction`) in a write turn, so it
 * waits for its place like every other writer instead of asking the pool beside the turn's holder.
 * On Postgres and MySQL it runs at once: their pools have more than one connection.
 */
export async function inWriteTurn<T>(write: () => Promise<T>): Promise<T> {
    if (getDbProviderFromEnv(process.env, "postgres") !== "sqlite") return await write();
    const registration = new Error("inWriteTurn call site");
    Error.captureStackTrace(registration, inWriteTurn);
    return await sqliteWriteTurns.run({
        bound: { kind: "turn-start", holdBoundMs: readSqliteWriteTurnHoldBoundMs(readSqliteTransactionConfigFromEnv(process.env)) },
        callSite: () => readCallSite(registration),
        writer: async () => await write(),
    });
}

/**
 * Runs one statement that `db` sends to the SQLite write client outside any transaction: a model
 * write, a model read the read pool does not serve, or raw SQL. It takes a write turn like every
 * other writer, so it queues in arrival order instead of asking Prisma's pool beside the turn's
 * holder.
 *
 * Before this, such statements asked the pool directly. Prisma's pool queues askers, and an `inTx`
 * whose acquisition window (`maxWait`) ended rejoined that queue at the back, behind every statement
 * that had arrived meanwhile. On the relay (2026-12-10, 14:20 to 16:11 PST) the turn's holder found
 * the connection busy through three whole windows a dozen times (`sqlite-write-connection-no-progress`
 * with no `inTx` holder) while every other `inTx` waited behind it.
 *
 * Inside a turn its own context holds (the statements of a batch `$transaction`, or a `db` call in a
 * writer's body), the statement is part of that writer's use of the connection: it is returned as
 * Prisma built it, unstarted, so a batch transaction still receives Prisma's own promises. Whether
 * the caller holds a turn is read when the statement is made, so such a statement belongs to the
 * turn it was made in and is awaited inside it.
 */
export function runOnSqliteWriteConnection(
    statement: () => unknown,
    registration: Error,
    name: SqliteStatementName,
): unknown {
    if (sqliteWriteTurns.holdsTurnHere()) return statement();
    return sqliteWriteTurns.run({
        bound: { kind: "turn-start", holdBoundMs: readSqliteWriteTurnHoldBoundMs(readSqliteTransactionConfigFromEnv(process.env)) },
        callSite: () => readCallSite(registration),
        writer: async () => await sqliteWriteTurns.timeStatement(name, statement),
    });
}
