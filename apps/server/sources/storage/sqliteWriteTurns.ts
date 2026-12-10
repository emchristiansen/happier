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
 * - A turn ends when its writer settles, or when it has lasted `holdBoundMs`, whichever comes first.
 *   `holdBoundMs` is `inTx`'s `maxWait + timeout`: one acquisition window plus the longest Prisma
 *   lets a transaction live. Past it Prisma has already ended the transaction and freed the
 *   connection, so the next writer goes on even if the writer's own code never settles.
 * - A writer that starts while its own async context holds a turn that has not ended (an `inTx`
 *   started inside another's body) runs in that turn instead of queueing behind it, which would
 *   wait for itself. It meets the connection as it did before turns existed: Prisma ends the outer
 *   transaction at its timeout, and the inner one then goes on.
 */
export type SqliteWriteTurn = Readonly<{
    /** Whether this turn is still the current one. */
    isHeld: () => boolean;
    /** Takes a new turn at the back of the queue, after this one ended by its bound. */
    retake: () => Promise<void>;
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
        holdBoundMs: number;
        callSite: () => string | undefined;
        writer: (turn: SqliteWriteTurn) => Promise<T>;
    }>): Promise<T> => {
        const outer = context.getStore();
        if (outer?.isHeld()) return await params.writer(outer);

        let held = false;
        let bound: ReturnType<typeof setTimeout> | null = null;
        const end = (): void => {
            if (!held) return;
            held = false;
            if (bound) clearTimeout(bound);
            bound = null;
            passOn();
        };
        const begin = async (): Promise<void> => {
            await acquire();
            held = true;
            const startedAtMs = Date.now();
            bound = setTimeout(() => {
                if (!held) return;
                // Information only: the writer goes on; Prisma has already ended its transaction.
                warn(
                    {
                        module: "storage",
                        event: "sqlite-write-turn-bound-reached",
                        holdBoundMs: params.holdBoundMs,
                        heldForMs: Date.now() - startedAtMs,
                        holderCallSite: params.callSite(),
                    },
                    "A write turn lasted past the longest a transaction may hold the connection; the next writer goes on",
                );
                end();
            }, params.holdBoundMs);
            bound.unref?.();
        };
        const turn: SqliteWriteTurn = {
            isHeld: () => held,
            retake: async () => {
                if (held) return;
                await begin();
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
        holdBoundMs: readSqliteWriteTurnHoldBoundMs(readSqliteTransactionConfigFromEnv(process.env)),
        callSite: () => readCallSite(registration),
        writer: async () => await write(),
    });
}
