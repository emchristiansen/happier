import { TIMEOUT_FLOOR_MS } from "@happier-dev/protocol";

import { parseIntEnv } from "@/config/env";

/** How SQLite `inTx` transactions wait, hold and retry: read from the environment on each call. */
export type SqliteTransactionConfig = Readonly<{
    maxRetries: number;
    maxWaitMs: number;
    retryBaseDelayMs: number;
    retryMaxDelayMs: number;
    timeoutMs: number;
    totalRetryBudgetMs: number;
}>;

const DEFAULT_SQLITE_TRANSACTION_MAX_RETRIES = 8;
// Eric, 2026-12-09: timeouts are at least 60 s. Was 5 s; a P2028 every 5 s under load was churn, and on
// SQLite this window is only how often Prisma's pool is asked again (the caller keeps its turn).
const DEFAULT_SQLITE_TRANSACTION_MAX_WAIT_MS = TIMEOUT_FLOOR_MS;
const DEFAULT_SQLITE_TRANSACTION_RETRY_BASE_DELAY_MS = 100;
const DEFAULT_SQLITE_TRANSACTION_RETRY_MAX_DELAY_MS = 800;
// Eric, 2026-12-09: timeouts are at least 60 s. Was 10 s, which rolled back slow transactions under load
// and retried them, multiplying the load that made them slow.
const DEFAULT_SQLITE_TRANSACTION_TIMEOUT_MS = TIMEOUT_FLOOR_MS;
// Room for three attempts that each use their whole acquisition window and timeout.
const DEFAULT_SQLITE_TRANSACTION_TOTAL_RETRY_ATTEMPTS = 3;
// Eric, 2026-12-09: timeouts are at least 60 s. Was 25 s, kept under the released client's 10 s socket ACK
// envelope; with 60 s attempts a retry must fit, so it is three whole attempts (360 s). The client's
// ACK timeout (apps/cli/src/session/transport/shared/sessionTimeouts.ts) is raised beside it.
const DEFAULT_SQLITE_TRANSACTION_TOTAL_RETRY_BUDGET_MS =
    DEFAULT_SQLITE_TRANSACTION_TOTAL_RETRY_ATTEMPTS * (DEFAULT_SQLITE_TRANSACTION_MAX_WAIT_MS + DEFAULT_SQLITE_TRANSACTION_TIMEOUT_MS);

export function readTransactionMaxRetriesFromEnv(env: NodeJS.ProcessEnv, fallback: number): number {
    return parseIntEnv(
        env.HAPPIER_DB_TX_MAX_RETRIES ?? env.HAPPY_DB_TX_MAX_RETRIES,
        fallback,
        { min: 0, max: 100 },
    );
}

/** Reads the configuration with Eric's floor: no override sets a wait, timeout or budget under 60 s. */
export function readSqliteTransactionConfigFromEnv(env: NodeJS.ProcessEnv): SqliteTransactionConfig {
    return readSqliteTransactionConfigWithFloor(env, { timeoutFloorMs: TIMEOUT_FLOOR_MS });
}

/**
 * Reads the configuration with an explicit floor for the wait, timeout and budget overrides.
 * Production reads through `readSqliteTransactionConfigFromEnv`; a test that must see a window end on a
 * real database within its own run mocks that reader to call this one with a short floor.
 */
export function readSqliteTransactionConfigWithFloor(
    env: NodeJS.ProcessEnv,
    floor: Readonly<{ timeoutFloorMs: number }>,
): SqliteTransactionConfig {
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
            { min: floor.timeoutFloorMs, max: 600_000 },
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
            { min: floor.timeoutFloorMs, max: 600_000 },
        ),
        totalRetryBudgetMs: parseIntEnv(
            env.HAPPIER_DB_TX_TOTAL_RETRY_BUDGET_MS ?? env.HAPPY_DB_TX_TOTAL_RETRY_BUDGET_MS,
            DEFAULT_SQLITE_TRANSACTION_TOTAL_RETRY_BUDGET_MS,
            { min: floor.timeoutFloorMs, max: 600_000 },
        ),
    };
}


/**
 * The longest a write turn lasts (`sqliteWriteTurns`): one acquisition window plus the longest Prisma
 * lets a transaction live. Past it Prisma has already ended the transaction and freed the connection.
 */
export function readSqliteWriteTurnHoldBoundMs(config: SqliteTransactionConfig): number {
    return config.maxWaitMs + config.timeoutMs;
}
