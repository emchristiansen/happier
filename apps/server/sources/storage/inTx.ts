import { parseIntEnv } from "@/config/env";
import { delay } from "@/utils/runtime/delay";
import { AsyncLock } from "@/utils/runtime/lock";
import { db } from "@/storage/db";
import { getDbProviderFromEnv, isPrismaErrorCode, type TransactionClient } from "@/storage/prisma";
import { isRetryableSqliteWriteError } from "@/storage/sqliteRetryClassifier";
import { warn } from "@/utils/logging/log";
import {
    WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS,
    writeConnectionActivity,
    type WriteConnectionStall,
    type WriteConnectionToken,
} from "@/storage/writeConnectionActivity";

export type Tx = TransactionClient;

/**
 * Why `inTx` stopped waiting for a connection. On SQLite a caller never stops waiting for the write
 * connection (it keeps its turn until it acquires it), so this reason arises only where a retry
 * count applies: Postgres and MySQL.
 */
export type TransactionAcquisitionUnavailableReason = Readonly<{ kind: "retries-exhausted" }>;

export class TransactionAcquisitionUnavailableError extends Error {
    readonly code = "P2028";
    readonly cause: unknown;
    readonly reason: TransactionAcquisitionUnavailableReason;

    constructor(cause: unknown, reason: TransactionAcquisitionUnavailableReason) {
        super("Database transaction acquisition is temporarily unavailable");
        this.name = "TransactionAcquisitionUnavailableError";
        this.cause = cause;
        this.reason = reason;
    }
}

const symbol = Symbol();

type SqliteTransactionConfig = Readonly<{
    maxRetries: number;
    maxWaitMs: number;
    retryBaseDelayMs: number;
    retryMaxDelayMs: number;
    timeoutMs: number;
    totalRetryBudgetMs: number;
}>;

const DEFAULT_SQLITE_TRANSACTION_MAX_RETRIES = 8;
const DEFAULT_SQLITE_TRANSACTION_MAX_WAIT_MS = 5_000;
const DEFAULT_SQLITE_TRANSACTION_RETRY_BASE_DELAY_MS = 100;
const DEFAULT_SQLITE_TRANSACTION_RETRY_MAX_DELAY_MS = 800;
const DEFAULT_SQLITE_TRANSACTION_TIMEOUT_MS = 10_000;
// Keep default inTx retry scheduling inside request/client timeout envelopes; raise via env only for known background paths.
const DEFAULT_SQLITE_TRANSACTION_TOTAL_RETRY_BUDGET_MS = 25_000;
const DEFAULT_POSTGRES_TRANSACTION_MAX_RETRIES = 3;
const POSTGRES_TRANSACTION_RETRY_BASE_DELAY_MS = 100;
const POSTGRES_TRANSACTION_RETRY_MAX_DELAY_MS = 1_600;
const POSTGRES_TRANSACTION_RETRY_JITTER_MIN = 0.5;
const POSTGRES_TRANSACTION_RETRY_JITTER_SPAN = 1;

function readTransactionMaxRetriesFromEnv(env: NodeJS.ProcessEnv, fallback: number): number {
    return parseIntEnv(
        env.HAPPIER_DB_TX_MAX_RETRIES ?? env.HAPPY_DB_TX_MAX_RETRIES,
        fallback,
        { min: 0, max: 100 },
    );
}

function readSqliteTransactionConfigFromEnv(env: NodeJS.ProcessEnv): SqliteTransactionConfig {
    const retryBaseDelayMs = parseIntEnv(
        env.HAPPIER_DB_TX_RETRY_BASE_DELAY_MS ?? env.HAPPY_DB_TX_RETRY_BASE_DELAY_MS,
        DEFAULT_SQLITE_TRANSACTION_RETRY_BASE_DELAY_MS,
        { min: 0, max: 60_000 },
    );

    return {
        maxRetries: readTransactionMaxRetriesFromEnv(env, DEFAULT_SQLITE_TRANSACTION_MAX_RETRIES),
        maxWaitMs: parseIntEnv(
            env.HAPPIER_DB_TX_MAX_WAIT_MS ?? env.HAPPY_DB_TX_MAX_WAIT_MS,
            DEFAULT_SQLITE_TRANSACTION_MAX_WAIT_MS,
            { min: 1_000, max: 600_000 },
        ),
        retryBaseDelayMs,
        retryMaxDelayMs: parseIntEnv(
            env.HAPPIER_DB_TX_RETRY_MAX_DELAY_MS ?? env.HAPPY_DB_TX_RETRY_MAX_DELAY_MS,
            DEFAULT_SQLITE_TRANSACTION_RETRY_MAX_DELAY_MS,
            { min: retryBaseDelayMs, max: 600_000 },
        ),
        timeoutMs: parseIntEnv(
            env.HAPPIER_DB_TX_TIMEOUT_MS ?? env.HAPPY_DB_TX_TIMEOUT_MS,
            DEFAULT_SQLITE_TRANSACTION_TIMEOUT_MS,
            { min: 1_000, max: 600_000 },
        ),
        totalRetryBudgetMs: parseIntEnv(
            env.HAPPIER_DB_TX_TOTAL_RETRY_BUDGET_MS ?? env.HAPPY_DB_TX_TOTAL_RETRY_BUDGET_MS,
            DEFAULT_SQLITE_TRANSACTION_TOTAL_RETRY_BUDGET_MS,
            { min: 1, max: 600_000 },
        ),
    };
}

function resolvePostgresTransactionRetryDelayMs(attempt: number): number {
    const exponentialDelayMs = Math.min(
        POSTGRES_TRANSACTION_RETRY_MAX_DELAY_MS,
        POSTGRES_TRANSACTION_RETRY_BASE_DELAY_MS * 2 ** (attempt - 1),
    );
    return Math.round(exponentialDelayMs * (
        POSTGRES_TRANSACTION_RETRY_JITTER_MIN
        + POSTGRES_TRANSACTION_RETRY_JITTER_SPAN * Math.random()
    ));
}

function resolveSqliteTransactionRetryDelayMs(
    attempt: number,
    config: Pick<SqliteTransactionConfig, "retryBaseDelayMs" | "retryMaxDelayMs">,
): number {
    return Math.min(config.retryMaxDelayMs, attempt * config.retryBaseDelayMs);
}

function canStartAnotherSqliteTransactionAttempt(params: Readonly<{
    config: SqliteTransactionConfig;
    retryDelayMs: number;
    startedAtMs: number;
}>): boolean {
    const elapsedMs = Math.max(0, Date.now() - params.startedAtMs);
    const nextAttemptBudgetMs = params.config.maxWaitMs + params.config.timeoutMs;
    return elapsedMs + params.retryDelayMs + nextAttemptBudgetMs <= params.config.totalRetryBudgetMs;
}

export function isRetryableTransactionError(params: Readonly<{ provider: string; err: unknown }>): boolean {
    // Acquisition-shaped P2028 requires callback-entry context, which only inTx owns.
    if (isTransactionAcquisitionTimeout(params.err)) return false;
    if (isPrismaErrorCode(params.err, "P2034")) return true;

    if (params.provider === "sqlite") {
        if (isRetryableSqliteWriteError(params.err)) return true;
    }

    return false;
}

function readTransactionErrorMessage(error: unknown): string {
    if (error && typeof error === "object" && "meta" in error) {
        const metaError = (error as { meta?: { error?: unknown } }).meta?.error;
        if (typeof metaError === "string") return metaError;
    }
    return error instanceof Error ? error.message : "";
}

export function isTransactionAcquisitionTimeout(error: unknown): boolean {
    return isPrismaErrorCode(error, "P2028")
        && readTransactionErrorMessage(error).toLowerCase().includes("unable to start a transaction");
}

export function isTransactionAcquisitionUnavailableError(
    error: unknown,
): error is TransactionAcquisitionUnavailableError {
    return error instanceof TransactionAcquisitionUnavailableError;
}

/**
 * A callback scheduled by `afterTx`. It may be async: `inTx` starts it after commit but does not await it,
 * and a returned promise that rejects is handled like a synchronous throw (see `reportAfterCommitCallbackFailure`).
 */
export type AfterTxCallback = () => void | Promise<void>;

type ScheduledAfterTxCallback = Readonly<{
    callback: AfterTxCallback;
    // Captured where `afterTx` was called, so a failure log names the call site without a label at each caller.
    // V8 formats `stack` only when it is first read, which is only when the callback fails.
    registration: Error;
}>;

type AfterCommitCallbackFailure = "threw" | "rejected";

// The first stack frame below `afterTx`: the function and file position that scheduled the callback.
function readAfterTxCallSite(registration: Error): string | undefined {
    const frame = registration.stack?.split("\n").find((line) => line.trimStart().startsWith("at "));
    return frame?.trim().slice("at ".length);
}

// The transactional result is already committed when after-commit callbacks run, so a callback failure is
// logged and never rethrown. Synchronous throws and rejected promises both end here.
function reportAfterCommitCallbackFailure(
    scheduled: ScheduledAfterTxCallback,
    failure: AfterCommitCallbackFailure,
    err: unknown,
): void {
    try {
        warn(
            {
                module: "storage",
                event: "after-tx-callback-failed",
                failure,
                callSite: readAfterTxCallSite(scheduled.registration),
                callbackName: scheduled.callback.name || undefined,
                err,
            },
            "afterTx callback failed after commit; the committed transaction is unaffected",
        );
    } catch {
        // Logging must not turn a committed transaction into a failure or an unhandled rejection.
    }
}

function isThenable(value: unknown): value is PromiseLike<unknown> {
    return (typeof value === "object" || typeof value === "function")
        && value !== null
        && typeof (value as { then?: unknown }).then === "function";
}

export function afterTx(tx: Tx, callback: AfterTxCallback) {
    // Golden rule:
    // - Do NOT emit socket updates inside a DB transaction.
    // - Instead, schedule them with afterTx so they only fire after commit.
    //
    // `afterTx` is only valid for transactions created via `inTx()`.
    const callbacks = (tx as any)[symbol] as ScheduledAfterTxCallback[] | undefined;
    if (!callbacks) {
        throw new Error('afterTx(tx, ...) called outside inTx() transaction');
    }
    const registration = new Error("afterTx callback registered");
    Error.captureStackTrace(registration, afterTx);
    callbacks.push({ callback, registration });
}

/**
 * The order in which `inTx` transactions use the SQLite server's one write connection: first come,
 * first served. Every SQLite `inTx` call takes its place here on arrival and keeps it until its
 * transaction has committed or failed, retries included; then the next caller in arrival order goes.
 *
 * Without it, each caller asked Prisma's pool for the connection in windows of `maxWait`, and a
 * caller whose window ended went to the back and asked again. Under load the queue took longer to
 * drain than one window, so who got the connection was decided by who asked last, not who asked
 * first, and the pending-delivery claim, then the only caller with a short deadline, almost never
 * won (2026-12-09, 14:10 to 15:31 PST: no message delivered to any session).
 *
 * Holding the turn across a retry costs nothing: a retryable error means the database refused this
 * process's writer, so no other caller in this process could have written meanwhile. Writes made
 * outside `inTx` (single statements on the write client) do not take a turn; they are short, and the
 * turn's holder keeps its turn while it waits for them.
 */
const sqliteWriteTurns = new AsyncLock();

type CommittedTransaction<T> = Readonly<{ result: T; callbacks: ScheduledAfterTxCallback[] }>;

export async function inTx<T>(fn: (tx: Tx) => Promise<T>): Promise<T> {
    const provider = getDbProviderFromEnv(process.env, "postgres");
    const sqliteTransactionConfig = provider === "sqlite" ? readSqliteTransactionConfigFromEnv(process.env) : null;
    // The SQLite write connection is one connection: record who waits for it and who holds it, so
    // that a waiter can tell a slow database (the connection keeps changing hands) from a stuck one,
    // and so that a long wait names its holder. V8 formats this stack only if it is ever read.
    const registration = sqliteTransactionConfig ? new Error("inTx call site") : null;
    if (registration) Error.captureStackTrace(registration, inTx);

    let committed: CommittedTransaction<T>;
    if (sqliteTransactionConfig && registration) {
        // The wait for the first attempt starts on arrival, so the slow-wait log covers the wait for a turn.
        const firstWait = beginWriteConnectionWait(registration);
        committed = await sqliteWriteTurns.inLock(async () => await attemptUntilCommitted({
            fn,
            provider,
            sqliteTransactionConfig,
            registration,
            firstWait,
        }));
    } else {
        committed = await attemptUntilCommitted({
            fn,
            provider,
            sqliteTransactionConfig: null,
            registration: null,
            firstWait: null,
        });
    }

    // After the turn is released: a callback that starts another `inTx` must not wait behind its own caller.
    for (let scheduled of committed.callbacks) {
        try {
            const returned = scheduled.callback();
            if (isThenable(returned)) {
                // Not awaited, so after-commit callbacks keep their timing and order relative to the caller.
                void returned.then(undefined, (error: unknown) => {
                    reportAfterCommitCallbackFailure(scheduled, "rejected", error);
                });
            }
        } catch (error) {
            reportAfterCommitCallbackFailure(scheduled, "threw", error);
        }
    }
    return committed.result;
}

type WriteConnectionWait = Readonly<{
    token: WriteConnectionToken;
    slowWaitLog: ReturnType<typeof setTimeout>;
}>;

function beginWriteConnectionWait(registration: Error): WriteConnectionWait {
    const token = writeConnectionActivity.beginWait(registration);
    const slowWaitLog = setTimeout(() => {
        if (!writeConnectionActivity.isWaiting(token)) return;
        // Information only: the next stall names the transaction that holds the connection.
        warn(
            {
                module: "storage",
                event: "sqlite-write-connection-slow-wait",
                waitedMs: WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS,
                waiterCallSite: writeConnectionActivity.callSiteOf(token),
                holders: writeConnectionActivity.holders(),
                quietForMs: writeConnectionActivity.quietForMs(),
            },
            "A transaction has waited for the SQLite write connection past the slow-wait threshold",
        );
    }, WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS);
    slowWaitLog.unref?.();
    return { token, slowWaitLog };
}

function endWriteConnectionWait(wait: WriteConnectionWait): void {
    clearTimeout(wait.slowWaitLog);
    writeConnectionActivity.settled(wait.token);
}

async function attemptUntilCommitted<T>(params: Readonly<{
    fn: (tx: Tx) => Promise<T>;
    provider: string;
    sqliteTransactionConfig: SqliteTransactionConfig | null;
    registration: Error | null;
    firstWait: WriteConnectionWait | null;
}>): Promise<CommittedTransaction<T>> {
    const { fn, provider, sqliteTransactionConfig, registration } = params;
    // Postgres serialization failures and deadlocks (P2034) clear on retry. The default of 3
    // is too few when many transactions contend on one Account row (markAccountChanged bumps
    // Account.seq), as when a server pod shuts down and drops every socket at once.
    const maxRetries = sqliteTransactionConfig?.maxRetries
        ?? readTransactionMaxRetriesFromEnv(process.env, DEFAULT_POSTGRES_TRANSACTION_MAX_RETRIES);
    // On SQLite this is when the caller's turn began: the time spent waiting for a turn spends no retry budget.
    const startedAtMs = Date.now();
    let counter = 0;
    let transactionCallbackEntered = false;
    let pendingFirstWait = params.firstWait;
    let writeToken: WriteConnectionToken | null = null;
    let noProgressReported = false;
    let wrapped = async (tx: Tx) => {
        transactionCallbackEntered = true;
        if (writeToken) writeConnectionActivity.acquired(writeToken);
        (tx as any)[symbol] = [];
        let result = await fn(tx);
        let callbacks = (tx as any)[symbol] as ScheduledAfterTxCallback[];
        return { result, callbacks };
    }
    while (true) {
        transactionCallbackEntered = false;
        const attemptWait = pendingFirstWait ?? (registration ? beginWriteConnectionWait(registration) : null);
        pendingFirstWait = null;
        writeToken = attemptWait?.token ?? null;
        try {
            const txOpts = sqliteTransactionConfig
                ? {
                    timeout: sqliteTransactionConfig.timeoutMs,
                    maxWait: sqliteTransactionConfig.maxWaitMs,
                }
                : {
                    isolationLevel: "Serializable" as const,
                    timeout: 10_000,
                };
            try {
                return await db.$transaction(wrapped, txOpts);
            } finally {
                if (attemptWait) endWriteConnectionWait(attemptWait);
            }
        } catch (e) {
            const acquisitionTimeout = isTransactionAcquisitionTimeout(e) && !transactionCallbackEntered;
            const retryable = acquisitionTimeout || isRetryableTransactionError({ provider, err: e });
            if (acquisitionTimeout && sqliteTransactionConfig) {
                writeConnectionActivity.recordAcquisitionTimeout();
                // Waiting for the write connection is a wait, not a failure: nothing fails on elapsed time.
                // The caller holds its turn, so only a write made outside `inTx`, or a statement a timed-out
                // transaction left running, can hold the connection now. Ask again without spending a retry,
                // until the connection is acquired. When the connection has not changed hands for longer than
                // any `inTx` holder may keep it, report that once for this call as a typed diagnostic, and
                // keep waiting.
                const holdBoundMs = sqliteTransactionConfig.timeoutMs + sqliteTransactionConfig.maxWaitMs;
                const quietForMs = writeConnectionActivity.quietForMs();
                if (quietForMs >= holdBoundMs && !noProgressReported) {
                    noProgressReported = true;
                    const stall: WriteConnectionStall = {
                        kind: "no-progress",
                        quietForMs,
                        holdBoundMs,
                        holders: writeConnectionActivity.holders(),
                    };
                    warn(
                        { module: "storage", event: "sqlite-write-connection-no-progress", stall, waitedMs: Date.now() - startedAtMs },
                        "The SQLite write connection has not changed hands for longer than any transaction may hold it; still waiting",
                    );
                }
                // Prisma answers P2028 only after a full `maxWait`; the short pause keeps an engine that
                // answered early from turning this into a hot loop.
                await delay(sqliteTransactionConfig.retryBaseDelayMs);
                continue;
            }
            if (retryable && counter < maxRetries) {
                const nextAttempt = counter + 1;
                const retryDelayMs = sqliteTransactionConfig
                    ? resolveSqliteTransactionRetryDelayMs(nextAttempt, sqliteTransactionConfig)
                    // Exponential with jitter, so transactions that collided do not collide again
                    // in lockstep: 100ms, 200ms, 400ms ... capped at 1.6s, each scaled by 0.5-1.5x.
                    : resolvePostgresTransactionRetryDelayMs(nextAttempt);
                if (
                    sqliteTransactionConfig &&
                    !canStartAnotherSqliteTransactionAttempt({
                        config: sqliteTransactionConfig,
                        retryDelayMs,
                        startedAtMs,
                    })
                ) {
                    throw e;
                }
                counter = nextAttempt;
                await delay(retryDelayMs);
                continue;
            }
            if (acquisitionTimeout) {
                throw new TransactionAcquisitionUnavailableError(e, { kind: "retries-exhausted" });
            }
            throw e;
        }
    }
}
