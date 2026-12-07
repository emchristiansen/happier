import { parseIntEnv } from "@/config/env";
import { delay } from "@/utils/runtime/delay";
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

export type InTxOptions = Readonly<{
    deadlineAtMs?: number;
}>;

/**
 * Why `inTx` stopped waiting for a connection. On SQLite a caller with no deadline never stops
 * waiting for the write connection (it acquires it or its caller gives up), so this reason arises
 * only where a retry count or budget applies: a caller deadline on SQLite, or Postgres and MySQL.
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

export class TransactionDeadlineExceededError extends Error {
    readonly cause: unknown;

    constructor(cause: unknown) {
        super("Database transaction request deadline expired");
        this.name = "TransactionDeadlineExceededError";
        this.cause = cause;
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

function resolveBoundedTransactionOptions(params: Readonly<{
    deadlineAtMs: number;
    maxWaitMs: number;
    timeoutMs: number;
}>): Readonly<{ maxWait: number; timeout: number }> {
    const remainingMs = Math.floor(params.deadlineAtMs - Date.now());
    if (remainingMs < 2) throw new TransactionDeadlineExceededError(null);
    const maxWait = Math.max(1, Math.min(params.maxWaitMs, Math.floor(remainingMs / 3)));
    return {
        maxWait,
        timeout: Math.max(1, Math.min(params.timeoutMs, remainingMs - maxWait)),
    };
}

export function isTransactionDeadlineExceededError(error: unknown): error is TransactionDeadlineExceededError {
    return error instanceof TransactionDeadlineExceededError;
}

export async function inTx<T>(fn: (tx: Tx) => Promise<T>, options: InTxOptions = {}): Promise<T> {
    const provider = getDbProviderFromEnv(process.env, "postgres");
    const sqliteTransactionConfig = provider === "sqlite" ? readSqliteTransactionConfigFromEnv(process.env) : null;
    // Postgres serialization failures and deadlocks (P2034) clear on retry. The default of 3
    // is too few when many transactions contend on one Account row (markAccountChanged bumps
    // Account.seq), as when a server pod shuts down and drops every socket at once.
    const maxRetries = sqliteTransactionConfig?.maxRetries
        ?? readTransactionMaxRetriesFromEnv(process.env, DEFAULT_POSTGRES_TRANSACTION_MAX_RETRIES);
    const startedAtMs = Date.now();
    let counter = 0;
    let transactionCallbackEntered = false;
    // The SQLite write connection is one connection: record who waits for it and who holds it, so
    // that a waiter can tell a slow database (the connection keeps changing hands) from a stuck one,
    // and so that a long wait names its holder. V8 formats this stack only if it is ever read.
    const registration = sqliteTransactionConfig ? new Error("inTx call site") : null;
    if (registration) Error.captureStackTrace(registration, inTx);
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
        try {
            const bounded = options.deadlineAtMs === undefined
                ? null
                : resolveBoundedTransactionOptions({
                    deadlineAtMs: options.deadlineAtMs,
                    maxWaitMs: sqliteTransactionConfig?.maxWaitMs ?? 2_000,
                    timeoutMs: sqliteTransactionConfig?.timeoutMs ?? 10_000,
                });
            const txOpts = sqliteTransactionConfig
                ? {
                    timeout: bounded?.timeout ?? sqliteTransactionConfig.timeoutMs,
                    maxWait: bounded?.maxWait ?? sqliteTransactionConfig.maxWaitMs,
                }
                : {
                    isolationLevel: "Serializable" as const,
                    timeout: bounded?.timeout ?? 10_000,
                    ...(bounded ? { maxWait: bounded.maxWait } : {}),
                };
            // Registered only now, with nothing that can throw before the `try` that settles it, so
            // a call that never reaches the connection (an expired deadline) leaves no waiter behind.
            const attemptToken = registration ? writeConnectionActivity.beginWait(registration) : null;
            writeToken = attemptToken;
            const slowWaitLog = attemptToken ? setTimeout(() => {
                if (!writeConnectionActivity.isWaiting(attemptToken)) return;
                // Information only: the next stall names the transaction that holds the connection.
                warn(
                    {
                        module: "storage",
                        event: "sqlite-write-connection-slow-wait",
                        waitedMs: WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS,
                        waiterCallSite: writeConnectionActivity.callSiteOf(attemptToken),
                        holders: writeConnectionActivity.holders(),
                        quietForMs: writeConnectionActivity.quietForMs(),
                    },
                    "A transaction has waited for the SQLite write connection past the slow-wait threshold",
                );
            }, WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS) : null;
            slowWaitLog?.unref?.();
            let result: Awaited<ReturnType<typeof wrapped>>;
            try {
                result = await db.$transaction(wrapped, txOpts);
            } finally {
                if (slowWaitLog) clearTimeout(slowWaitLog);
                if (attemptToken) writeConnectionActivity.settled(attemptToken);
            }
            for (let scheduled of result.callbacks) {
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
            return result.result;
        } catch (e) {
            const acquisitionTimeout = isTransactionAcquisitionTimeout(e) && !transactionCallbackEntered;
            const retryable = acquisitionTimeout || isRetryableTransactionError({ provider, err: e });
            if (
                options.deadlineAtMs !== undefined
                && transactionCallbackEntered
                && (
                    Date.now() >= options.deadlineAtMs
                    || isPrismaErrorCode(e, "P2028")
                )
            ) {
                throw new TransactionDeadlineExceededError(e);
            }
            if (acquisitionTimeout && sqliteTransactionConfig) {
                writeConnectionActivity.recordAcquisitionTimeout();
            }
            if (acquisitionTimeout && sqliteTransactionConfig && options.deadlineAtMs === undefined) {
                // Waiting for the write connection is a wait, not a failure: nothing fails on elapsed time.
                // Ask again without spending a retry, until the connection is acquired or the caller gives
                // up. When the connection has not changed hands for longer than any `inTx` holder may keep
                // it, report that once for this call as a typed diagnostic, and keep waiting.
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
                    if (acquisitionTimeout) {
                        throw new TransactionAcquisitionUnavailableError(e, { kind: "retries-exhausted" });
                    }
                    throw e;
                }
                if (
                    options.deadlineAtMs !== undefined
                    && Date.now() + retryDelayMs >= options.deadlineAtMs
                ) {
                    throw new TransactionDeadlineExceededError(e);
                }
                counter = nextAttempt;
                await delay(retryDelayMs);
                continue;
            }
            if (acquisitionTimeout) {
                if (options.deadlineAtMs !== undefined) {
                    throw new TransactionDeadlineExceededError(e);
                }
                throw new TransactionAcquisitionUnavailableError(e, { kind: "retries-exhausted" });
            }
            throw e;
        }
    }
}
