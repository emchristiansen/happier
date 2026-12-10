import type * as SqliteTransactionConfigModule from "@/storage/sqliteTransactionConfig";

/**
 * The floor tests read the SQLite transaction configuration with, in place of the production 60 s floor
 * (Eric, 2026-12-09: timeouts are at least 60 s).
 * A test that must see an acquisition window, timeout or retry budget end within its own run sets a short
 * `HAPPIER_DB_TX_*` value; with this floor of 1 ms the value it sets is the value in force.
 */
export const TEST_SQLITE_TRANSACTION_TIMEOUT_FLOOR_MS = 1;

/**
 * A `vi.mock` factory for `@/storage/sqliteTransactionConfig` that keeps the module and reads the
 * configuration with `TEST_SQLITE_TRANSACTION_TIMEOUT_FLOOR_MS`:
 *
 *     vi.mock("@/storage/sqliteTransactionConfig", async (importOriginal) =>
 *         (await import("@/testkit/sqliteTransactionConfigTestFloor")).withTestTimeoutFloor(importOriginal));
 */
export async function withTestTimeoutFloor(
    importOriginal: () => Promise<unknown>,
): Promise<typeof SqliteTransactionConfigModule> {
    const actual = (await importOriginal()) as typeof SqliteTransactionConfigModule;
    return {
        ...actual,
        readSqliteTransactionConfigFromEnv: (env: NodeJS.ProcessEnv) =>
            actual.readSqliteTransactionConfigWithFloor(env, { timeoutFloorMs: TEST_SQLITE_TRANSACTION_TIMEOUT_FLOOR_MS }),
    };
}
