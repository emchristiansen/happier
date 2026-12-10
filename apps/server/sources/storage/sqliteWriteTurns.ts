import { AsyncLocalStorage } from "node:async_hooks";

import { getDbProviderFromEnv } from "@/storage/prisma";
import { readSqliteTransactionConfigFromEnv, readSqliteWriteTurnHoldBoundMs } from "@/storage/sqliteTransactionConfig";
import { warn } from "@/utils/logging/log";

/**
 * Turns on the SQLite server's one write connection: first come, first served.
 *
 * Rules:
 * - A writer takes a turn on arrival and waits, keeping its place, until every writer that arrived
 *   before it has had its turn. No clock removes a waiter.
 * - A turn ends when its writer settles, or when Prisma has ended the writer's transaction, whichever
 *   comes first. Prisma ends an interactive transaction `timeout` after it starts and frees the
 *   connection, even while the writer's own code is still awaiting something, so the next writer goes
 *   on then.
 *   `inTx` sees its transaction start (its callback is entered), so its turn ends `timeout` after that
 *   (`TurnBound` "transaction-start"). A direct `db.$transaction` does not show when it started, so
 *   its turn ends `maxWait + timeout` after the turn began, the latest Prisma can end it
 *   ("turn-start").
 * - A writer that starts while its own async context holds a turn that has not ended (an `inTx`
 *   started inside another's body) runs in that turn instead of queueing behind it, which would
 *   wait for itself. It meets the connection as it did before turns existed: Prisma ends the outer
 *   transaction at its timeout, and the inner one then goes on.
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

type Waiter = () => void;

export function createSqliteWriteTurns() {
    const waiters: Waiter[] = [];
    let busy = false;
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
        const disarm = (): void => {
            if (timer) clearTimeout(timer);
            timer = null;
        };
        const end = (): void => {
            if (!held) return;
            held = false;
            disarm();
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

    return { run };
}

export type SqliteWriteTurns = ReturnType<typeof createSqliteWriteTurns>;

/** The process's turns: one write connection per server process. */
export const sqliteWriteTurns: SqliteWriteTurns = createSqliteWriteTurns();

// The first stack frame below `inWriteTurn`: the caller that started the write.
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
