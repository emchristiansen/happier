import { attachTransactionState, readTransactionState } from "@/storage/transactionState";
import { TIMEOUT_FLOOR_MS } from "@happier-dev/protocol";

import { delay } from "@/utils/runtime/delay";
import { sqliteWriteTurns, type SqliteWriteTurn } from "@/storage/sqliteWriteTurns";
import { timeTransactionStatements } from "@/storage/timedTransactionClient";
import {
    readSqliteTransactionConfigFromEnv,
    readTransactionMaxRetriesFromEnv,
    type SqliteTransactionConfig,
} from "@/storage/sqliteTransactionConfig";
import { db } from "@/storage/db";
import { getActiveDbProvider, prismaRuntime, getDbProviderFromEnv, isPrismaErrorCode, type TransactionClient } from "@/storage/prisma";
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

export type InTxOptions = Readonly<{
    deadlineAtMs?: number;
    postgresIsolationLevel?: "ReadCommitted";
}>;

export class TransactionDeadlineExceededError extends Error {
    readonly cause: unknown;

    constructor(cause: unknown) {
        super("Database transaction request deadline expired");
        this.name = "TransactionDeadlineExceededError";
        this.cause = cause;
    }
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

async function applyPostgresStatementBudget(tx: Tx, timeoutMs: number): Promise<void> {
    const expiresAt = Date.now() + timeoutMs;
    // Utility statements leave the caller in charge of the first Serializable snapshot.
    const [setting] = await tx.$queryRaw<{ statement_timeout: string }[]>`SHOW statement_timeout`;
    const configured = /^(\d+)(ms|s|min|h|d)?$/.exec(setting.statement_timeout);
    if (!configured) throw new Error("Invalid PostgreSQL statement_timeout setting");
    const units = { ms: 1, s: 1_000, min: 60_000, h: 3_600_000, d: 86_400_000 } as const;
    const unit = configured[2] as keyof typeof units | undefined;
    const configuredMs = Number(configured[1]) * units[unit ?? "ms"];
    const remainingMs = Math.floor(expiresAt - Date.now());
    if (remainingMs < 1) throw new TransactionDeadlineExceededError(null);
    const budgetMs = configuredMs === 0 ? remainingMs : Math.min(configuredMs, remainingMs);
    // PostgreSQL SET does not take bind parameters. The value is an integer from the attempt budget or database.
    await tx.$executeRawUnsafe(`SET LOCAL statement_timeout = ${budgetMs}`);
}



const DEFAULT_POSTGRES_TRANSACTION_MAX_RETRIES = 3;
const POSTGRES_TRANSACTION_RETRY_BASE_DELAY_MS = 100;
const POSTGRES_TRANSACTION_RETRY_MAX_DELAY_MS = 1_600;
const POSTGRES_TRANSACTION_RETRY_JITTER_MIN = 0.5;
const POSTGRES_TRANSACTION_RETRY_JITTER_SPAN = 1;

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

export class PostgresWriteReplayRequiredError extends Error {
    constructor(message: string, cause?: unknown) {
        super(message, { cause });
        this.name = "PostgresWriteReplayRequiredError";
    }
}

/** Retry the transaction when an explicit NOWAIT row lock must yield to another writer. */
export async function tryPostgresWriteLockInTx<T>(lock: () => Promise<T>): Promise<T> {
    try {
        return await lock();
    } catch (error) {
        if (readPostgresQueryError(error)?.code === "55P03") {
            throw new PostgresWriteReplayRequiredError("PostgreSQL write lock unavailable", error);
        }
        throw error;
    }
}

export function isRetryableTransactionError(params: Readonly<{ provider: string; err: unknown }>): boolean {
    // Acquisition-shaped P2028 requires callback-entry context, which only inTx owns.
    if (isTransactionAcquisitionTimeout(params.err)) return false;
    if (isPrismaErrorCode(params.err, "P2034")) return true;
    if (params.provider === "postgres") {
        if (params.err instanceof PostgresWriteReplayRequiredError) return true;
        const sqlState = readPostgresQueryError(params.err)?.code;
        if (sqlState === "40001" || sqlState === "40P01") return true;
    }

    if (params.provider === "sqlite") {
        if (isRetryableSqliteWriteError(params.err)) return true;
    }

    return false;
}

function readPostgresQueryError(error: unknown): { code: string; message?: string } | undefined {
    if (isPrismaErrorCode(error, "P2010")) {
        const meta = (error as { meta?: { code?: unknown; message?: unknown } }).meta;
        if (typeof meta?.code === "string") {
            return { code: meta.code, message: typeof meta.message === "string" ? meta.message : undefined };
        }
    }
    // Prisma 6 exposes the PostgreSQL diagnostic from some model queries in an opaque connector error.
    if (error instanceof prismaRuntime.PrismaClientUnknownRequestError) {
        const match = /kind: QueryError\(PostgresError \{ code: "([0-9A-Z]{5})", message: "([^"]*)"/.exec(error.message);
        if (match?.[1]) return { code: match[1], message: match[2] };
    }
    return undefined;
}

function isPostgresStatementTimeout(error: unknown): boolean {
    const queryError = readPostgresQueryError(error);
    return queryError?.code === "57014" && queryError.message?.includes("canceling statement due to statement timeout") === true;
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

export type ScheduledAfterTxCallback = Readonly<{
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
    const callbacks = readTransactionState(tx)?.afterCommit;
    if (!callbacks) {
        throw new Error('afterTx(tx, ...) called outside inTx() transaction');
    }
    const registration = new Error("afterTx callback registered");
    Error.captureStackTrace(registration, afterTx);
    callbacks.push({ callback, registration });
}

type WriteRequest = Readonly<{ sessionId: string | string[]; requestKind: string; queuedAtMs?: number }>;

type CommittedTransaction<T> = Readonly<{ result: T; callbacks: ScheduledAfterTxCallback[] }>;

/**
 * Every SQLite `inTx` call takes a write turn (`sqliteWriteTurns`, which states the rules) on arrival
 * and keeps it until its transaction has committed or failed, retries included; then the next caller
 * in arrival order goes.
 *
 * Without turns, each caller asked Prisma's pool for the connection in windows of `maxWait`, and a
 * caller whose window ended went to the back and asked again. Under load the queue took longer to
 * drain than one window, so who got the connection was decided by who asked last, not who asked
 * first, and the pending-delivery claim, then the only caller with a short deadline, almost never
 * won (2026-12-09, 14:10 to 15:31 PST: no message delivered to any session).
 *
 * Holding the turn across a retry costs nothing: a retryable error means the database refused this
 * process's writer, so no other caller in this process could have written meanwhile.
 */

export async function inTx<T>(fn: (tx: Tx) => Promise<T>, options: InTxOptions & Partial<WriteRequest> = {}): Promise<T> {
    const request = options.sessionId !== undefined && options.requestKind !== undefined ? options as WriteRequest : undefined;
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
        const firstWait = beginWriteConnectionWait(registration, request);
        committed = await sqliteWriteTurns.run({
            bound: { kind: "transaction-start", timeoutMs: sqliteTransactionConfig.timeoutMs },
            callSite: () => writeConnectionActivity.callSiteOf(firstWait.token) ?? readAfterTxCallSite(registration),
            writer: async (turn) => await attemptUntilCommitted({
                fn,
                provider,
                sqliteTransactionConfig,
                registration,
                firstWait,
                request,
                turn,
            }),
        });
    } else {
        committed = await attemptUntilCommitted({
            fn,
            provider,
            sqliteTransactionConfig: null,
            options,
            registration: null,
            firstWait: null,
            turn: null,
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
    startedAtMs: number;
    slowWaitLog: ReturnType<typeof setTimeout>;
}>;

function beginWriteConnectionWait(registration: Error, request?: WriteRequest): WriteConnectionWait {
    const startedAtMs = request?.queuedAtMs ?? Date.now();
    const token = writeConnectionActivity.beginWait(registration);
    const slowWaitLog = setTimeout(() => {
        if (!writeConnectionActivity.isWaiting(token)) return;
        // Information only: the next stall names the transaction that holds the connection.
        warn(
            {
                module: "storage",
                event: "sqlite-write-connection-slow-wait",
                ...request,
                waitedMs: Date.now() - startedAtMs,
                waiterCallSite: writeConnectionActivity.callSiteOf(token),
                holders: writeConnectionActivity.holders(),
                turnHolder: sqliteWriteTurns.holder(),
                quietForMs: writeConnectionActivity.quietForMs(),
            },
            "A transaction has waited for the SQLite write connection past the slow-wait threshold",
        );
    }, Math.max(0, WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS - (Date.now() - startedAtMs)));
    slowWaitLog.unref?.();
    return { token, slowWaitLog, startedAtMs };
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
    request?: WriteRequest;
    options?: InTxOptions;
    turn: SqliteWriteTurn | null;
}>): Promise<CommittedTransaction<T>> {
    const { fn, provider, sqliteTransactionConfig, registration } = params;
    // Postgres serialization failures and deadlocks (P2034) clear on retry. The default of 3
    // is too few when many transactions contend on one Account row (markAccountChanged bumps
    // Account.seq), as when a server pod shuts down and drops every socket at once.
    const maxRetries = sqliteTransactionConfig?.maxRetries
        ?? readTransactionMaxRetriesFromEnv(process.env, DEFAULT_POSTGRES_TRANSACTION_MAX_RETRIES);
    // On SQLite this is when the caller's turn began: the time spent waiting for a turn spends no retry budget.
    const startedAtMs = Date.now();
    const options = params.options ?? {};
    const postgresReadCommitted = provider === "postgres" && options.postgresIsolationLevel === "ReadCommitted";
    const usePostgresStatementBudget = options.deadlineAtMs !== undefined && getActiveDbProvider() === "postgres";
    const waitStartedAtMs = params.firstWait?.startedAtMs ?? startedAtMs;
    let counter = 0;
    let transactionCallbackEntered = false;
    let pendingFirstWait = params.firstWait;
    let writeToken: WriteConnectionToken | null = null;
    let reportedWait = false;
    let noProgressReported = false;
    let wrapped = async (tx: Tx) => {
        transactionCallbackEntered = true;
        params.turn?.transactionStarted();
        if (writeToken) writeConnectionActivity.acquired(writeToken);
        if (!reportedWait && registration) {
            reportedWait = true;
            const waitedMs = Date.now() - waitStartedAtMs;
            if (waitedMs >= WRITE_CONNECTION_SLOW_WAIT_THRESHOLD_MS) {
                warn({
                    module: "storage", event: "sqlite-write-connection-acquired", ...params.request, waitedMs,
                    waiterCallSite: readAfterTxCallSite(registration),
                }, "SQLite write connection acquired after a slow wait");
            }
        }
        const client = sqliteTransactionConfig ? timeTransactionStatements(tx, sqliteWriteTurns) : tx;
        const callbacks: ScheduledAfterTxCallback[] = [];
        attachTransactionState(client, { afterCommit: callbacks, postgresReadCommitted });
        const result = await fn(client);
        return { result, callbacks };
    }
    while (true) {
        transactionCallbackEntered = false;
        const attemptWait = pendingFirstWait ?? (registration ? beginWriteConnectionWait(registration, params.request) : null);
        pendingFirstWait = null;
        writeToken = attemptWait?.token ?? null;
        try {
            // A turn that reached its bound (a body that outlived Prisma's transaction) is taken again at the back.
            if (params.turn) await params.turn.retake();
            const txOpts = sqliteTransactionConfig
                ? {
                    timeout: sqliteTransactionConfig.timeoutMs,
                    maxWait: sqliteTransactionConfig.maxWaitMs,
                }
                : {
                    isolationLevel: postgresReadCommitted ? "ReadCommitted" as const : "Serializable" as const,
                    // Eric, 2026-12-09: timeouts are at least 60 s. The timeout was 10 s and the acquisition wait
                    // was Prisma's default of 2 s; both now wait the floor before failing.
                    timeout: TIMEOUT_FLOOR_MS,
                    maxWait: TIMEOUT_FLOOR_MS,
                };
            try {
                if (options.deadlineAtMs !== undefined) {
                    Object.assign(txOpts, resolveBoundedTransactionOptions({
                        deadlineAtMs: options.deadlineAtMs,
                        timeoutMs: txOpts.timeout,
                        maxWaitMs: txOpts.maxWait,
                    }));
                }
                return await db.$transaction(async tx => {
                    transactionCallbackEntered = true;
                    if (usePostgresStatementBudget) await applyPostgresStatementBudget(tx, txOpts.timeout);
                    return await wrapped(tx);
                }, txOpts);
            } finally {
                if (attemptWait) endWriteConnectionWait(attemptWait);
                params.turn?.transactionSettled();
            }
        } catch (e) {
            const acquisitionTimeout = isTransactionAcquisitionTimeout(e) && !transactionCallbackEntered;
            const retryable = acquisitionTimeout || isRetryableTransactionError({ provider, err: e });
            if (options.deadlineAtMs !== undefined && transactionCallbackEntered && (
                Date.now() >= options.deadlineAtMs || isPrismaErrorCode(e, "P2028")
                || (usePostgresStatementBudget && isPostgresStatementTimeout(e))
            )) throw new TransactionDeadlineExceededError(e);
            if (acquisitionTimeout && sqliteTransactionConfig) {
                writeConnectionActivity.recordAcquisitionTimeout();
                // Waiting for the write connection is a wait, not a failure: nothing fails on elapsed time.
                // The caller holds its turn, and every statement `db` sends to the write client takes a turn too,
                // so only a statement a timed-out transaction left running can hold the connection now.
                // Ask again without spending a retry, until the connection is acquired. When the connection
                // has not changed hands for longer than any `inTx` holder may keep it, report that once for
                // this call as a typed diagnostic, and keep waiting.
                const holdBoundMs = sqliteTransactionConfig.timeoutMs + sqliteTransactionConfig.maxWaitMs;
                const quietForMs = writeConnectionActivity.quietForMs();
                if (quietForMs >= holdBoundMs && !noProgressReported) {
                    noProgressReported = true;
                    const stall: WriteConnectionStall = {
                        kind: "no-progress",
                        quietForMs,
                        holdBoundMs,
                        holders: writeConnectionActivity.holders(),
                        turnHolder: sqliteWriteTurns.holder(),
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
