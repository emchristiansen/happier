import type { Prisma as PrismaNamespace, PrismaClient as PrismaClientInstance } from "@prisma/client";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, isAbsolute, join } from "node:path";
import { pathToFileURL } from "node:url";
import { readPrismaSqliteConnectionParams } from "@happier-dev/cli-common/firstPartyRuntime";
import { resolveLightDataDir, resolveLightDatabaseDir } from "@/flavors/light/env";
import { resolveLightSqliteBusyTimeoutMsFromEnv } from "@/flavors/light/sqliteConnectionConfig";
import { log, warn } from "@/utils/logging/log";
import { acquirePgliteDirLock } from "./locks/pgliteLock";
import {
    createSqliteReadConnections,
    renderSqliteReadPoolDatabaseUrl,
    requireSingleSqliteWriteConnection,
    resolveSqliteReadPoolConfigFromEnv,
    routeSqliteDbProperty,
    type SqliteReadConnections,
    type WriteConnectionAccess,
} from "./sqliteReadPool";
import { renderSqliteCacheSizePragma, resolveSqlitePageCacheConfigFromEnv } from "./sqlitePageCache";
// A cycle (sqliteWriteTurns reads the provider from here); both sides use the other only at call time.
import { runOnSqliteWriteConnection } from "./sqliteWriteTurns";
export type TransactionClient = PrismaNamespace.TransactionClient;
export type PrismaClientType = PrismaClientInstance;

export * from "./enums.generated";

export type DbProvider = "postgres" | "pglite" | "sqlite" | "mysql";

const requireFromHere = createRequire(import.meta.url);

export function resolvePackagedDefaultPrismaClientEntrypoint(executablePath: string = process.execPath): string {
    return join(dirname(executablePath), "node_modules", ".prisma", "client", "index.js");
}

export function loadPackagedPrismaClientModule(
    executablePath: string = process.execPath,
): typeof import("@prisma/client") | null {
    const packagedEntrypoint = resolvePackagedDefaultPrismaClientEntrypoint(executablePath);
    if (!existsSync(packagedEntrypoint)) {
        return null;
    }
    const requireFromPackagedEntrypoint = createRequire(pathToFileURL(packagedEntrypoint).href);
    return requireFromPackagedEntrypoint(packagedEntrypoint) as typeof import("@prisma/client");
}

function loadDefaultPrismaClientModule(): typeof import("@prisma/client") {
    const packaged = loadPackagedPrismaClientModule();
    if (packaged) {
        return packaged;
    }
    return requireFromHere("@prisma/client") as typeof import("@prisma/client");
}

/**
 * Canonical runtime Prisma namespace.
 *
 * Runtime callers must use this sidecar-aware CommonJS loader instead of a
 * named ESM import from `@prisma/client`; packaged server builds externalize
 * Prisma and cannot rely on named-import interop from its generated module.
 * Generated providers own their null sentinels, so initialization updates this
 * live binding together with the active client.
 */
const defaultPrismaRuntime = loadDefaultPrismaClientModule().Prisma;
export let prismaRuntime: typeof import("@prisma/client").Prisma = defaultPrismaRuntime;

function createDefaultPrismaClient(): PrismaClientType {
    const { PrismaClient } = loadDefaultPrismaClientModule();
    return new PrismaClient();
}

export function parseDbProvider(rawValue: unknown): DbProvider | null {
    const raw = rawValue?.toString().trim().toLowerCase();
    if (!raw) return null;
    if (raw === "postgresql" || raw === "postgres") return "postgres";
    if (raw === "pglite") return "pglite";
    if (raw === "sqlite") return "sqlite";
    if (raw === "mysql") return "mysql";
    return null;
}

export function getDbProviderFromEnv(env: NodeJS.ProcessEnv, fallback: DbProvider): DbProvider {
    const raw = env.HAPPIER_DB_PROVIDER ?? env.HAPPY_DB_PROVIDER;
    return parseDbProvider(raw) ?? fallback;
}

export function requireDbProviderFromEnv(env: NodeJS.ProcessEnv, fallback: DbProvider): DbProvider {
    const raw = env.HAPPIER_DB_PROVIDER ?? env.HAPPY_DB_PROVIDER;
    if (raw === undefined || raw === null || !raw.toString().trim()) return fallback;
    const provider = parseDbProvider(raw);
    if (provider) return provider;
    throw new Error(
        `Unsupported HAPPIER_DB_PROVIDER/HAPPY_DB_PROVIDER: ${raw}. Supported: postgres|mysql|pglite|sqlite`,
    );
}

export function resolveGeneratedClientEntrypoint(modulePath: string): string {
    const trimmed = modulePath.trim();
    if (/\.(?:mjs|cjs|js)$/.test(trimmed)) return trimmed;
    return trimmed.endsWith("/") ? `${trimmed}index.js` : `${trimmed}/index.js`;
}

export function resolvePackagedGeneratedClientEntrypoint(
    provider: "mysql" | "sqlite",
    executablePath: string = process.execPath,
): string {
    return join(dirname(executablePath), "generated", `${provider}-client`, "index.js");
}

export function resolvePreferredGeneratedClientEntrypoint(
    provider: "mysql" | "sqlite",
    executablePath: string = process.execPath,
): string {
    const packaged = resolvePackagedGeneratedClientEntrypoint(provider, executablePath);
    // Compiled binaries (e.g. Bun --compile) may embed workspace paths into generated Prisma clients
    // (import.meta.url / __dirname). Prefer the on-disk packaged client next to the executable when present.
    if (existsSync(packaged)) {
        return packaged;
    }
    return provider === "mysql"
        ? resolveGeneratedClientEntrypoint("../../generated/mysql-client")
        : resolveGeneratedClientEntrypoint("../../generated/sqlite-client");
}

// SQLite has one write connection: every statement `db` sends to it takes a write turn (sqliteWriteTurns.ts).
const SQLITE_WRITE_CONNECTION_ACCESS: WriteConnectionAccess = {
    kind: "in-write-turn",
    run: (statement, registration, name) => runOnSqliteWriteConnection(statement, registration, name),
};
const DIRECT_WRITE_CONNECTION_ACCESS: WriteConnectionAccess = { kind: "direct" };

let _db: PrismaClientType | null = null;
// SQLite only, and only when HAPPIER_SQLITE_READ_POOL_SIZE is set: serves allow-listed model reads
// issued outside a transaction. `_db` stays the single write connection. See sqliteReadPool.ts.
let _readDb: SqliteReadConnections | null = null;
// The read connections behind `_readDb`, one client of one connection each; empty without a read pool.
let _readClients: readonly PrismaClientType[] = [];
let _sqliteReadinessClient: PrismaClientType | null = null;
let _pglite: PGlite | null = null;
let _pgliteServer: PGLiteSocketServer | null = null;
let _provider: DbProvider | null = null;
let _releasePgliteDirLock: (() => Promise<void>) | null = null;
let _initDbPgliteInFlight: Promise<void> | null = null;

export const db: PrismaClientType = new Proxy({} as PrismaClientType, {
    get(_target, prop) {
        if (!_db) {
            if (prop === Symbol.toStringTag) return "PrismaClient";
            // Avoid accidental `await db` treating it like a thenable.
            if (prop === "then") return undefined;
            throw new Error(
                "Database client is not initialized. Call initDbPostgres(), initDbMysql(), initDbSqlite(), or initDbPglite() before using db.",
            );
        }
        return routeSqliteDbProperty({
            write: _db,
            read: _readDb,
            writeAccess: _provider === "sqlite" ? SQLITE_WRITE_CONNECTION_ACCESS : DIRECT_WRITE_CONNECTION_ACCESS,
            prop,
        });
    },
    set(_target, prop, value) {
        if (!_db) {
            throw new Error(
                "Database client is not initialized. Call initDbPostgres(), initDbMysql(), initDbSqlite(), or initDbPglite() before using db.",
            );
        }
        (_db as any)[prop] = value;
        return true;
    },
}) as PrismaClientType;

/**
 * The dialect the process is actually running against, or null before init.
 *
 * Exposed for the few places that must emit dialect-specific SQL (identifier quoting and
 * parameter placeholders differ across Postgres, SQLite and MySQL). Everything else should keep
 * going through Prisma, which handles those differences itself.
 */
export function getActiveDbProvider(): DbProvider | null {
    return _provider;
}

export function initDbPostgres(): void {
    if (_db || _pglite || _pgliteServer) {
        throw new Error("Database client is already initialized.");
    }
    _provider = "postgres";
    _db = createDefaultPrismaClient();
}

async function importGeneratedClient(provider: "mysql" | "sqlite"): Promise<any> {
    const preferred = resolvePreferredGeneratedClientEntrypoint(provider);
    if (isAbsolute(preferred)) {
        try {
            return await import(pathToFileURL(preferred).href);
        } catch {
            // Fall back to workspace path below.
        }
    }
    try {
        if (provider === "mysql") {
            return await import("../../generated/mysql-client/index.js");
        }
        return await import("../../generated/sqlite-client/index.js");
    } catch (error) {
        const packagedEntrypoint = resolvePackagedGeneratedClientEntrypoint(provider);
        try {
            return await import(pathToFileURL(packagedEntrypoint).href);
        } catch {
            throw error;
        }
    }
}

async function initDbFromGeneratedClient(provider: "mysql" | "sqlite"): Promise<void> {
    if (_db || _pglite || _pgliteServer) {
        throw new Error("Database client is already initialized.");
    }
    _provider = provider;
    const mod = await loadGeneratedPrismaClientModule(provider);
    const client = new mod.PrismaClient();
    prismaRuntime = mod.Prisma;
    _db = client;
}

async function loadGeneratedPrismaClientModule(provider: "mysql" | "sqlite"): Promise<Pick<typeof import("@prisma/client"), "Prisma" | "PrismaClient">> {
    const entrypoint =
        provider === "mysql"
            ? resolveGeneratedClientEntrypoint("../../generated/mysql-client")
            : resolveGeneratedClientEntrypoint("../../generated/sqlite-client");
    let mod: any;
    try {
        mod = await importGeneratedClient(provider);
    } catch (err: any) {
        const code = err?.code ? String(err.code) : "";
        const hint =
            `This usually means the server was built without the ${provider} Prisma client. Rebuild with HAPPIER_BUILD_DB_PROVIDERS including ${provider} (or leave it unset to build all providers).`;
        if (code === "ERR_MODULE_NOT_FOUND" || /Cannot find module/i.test(String(err?.message ?? ""))) {
            throw new Error(
                `Missing generated Prisma client for provider ${provider} (${entrypoint}). ${hint}`.trim(),
            );
        }
        throw err;
    }
    if (!mod?.PrismaClient || !mod?.Prisma) {
        throw new Error(`Invalid generated Prisma client module: ${entrypoint}`);
    }
    return mod;
}

async function createGeneratedPrismaClient(
    provider: "mysql" | "sqlite",
    databaseUrl?: string,
): Promise<PrismaClientType> {
    const mod = await loadGeneratedPrismaClientModule(provider);
    return (databaseUrl === undefined
        ? new mod.PrismaClient()
        : new mod.PrismaClient({ datasources: { db: { url: databaseUrl } } })) as PrismaClientType;
}

export async function createDbSqliteMaintenanceClient(): Promise<PrismaClientType> {
    const mod = await loadGeneratedPrismaClientModule("sqlite");
    return new mod.PrismaClient();
}

export async function initDbMysql(): Promise<void> {
    await initDbFromGeneratedClient("mysql");
}

export async function initDbSqlite(): Promise<void> {
    // Validate before creating any client, so a bad setting fails startup with nothing to clean up.
    const readPool = resolveSqliteReadPoolConfigFromEnv(process.env);
    const databaseUrl = String(process.env.DATABASE_URL ?? "");
    if (readPool.kind === "enabled") requireSingleSqliteWriteConnection(databaseUrl);
    requireSqliteConnectionsKeptOpen(databaseUrl);
    const pageCache = resolveSqlitePageCacheConfigFromEnv(process.env);
    await initDbFromGeneratedClient("sqlite");
    if (!_db) {
        throw new Error("Database client is not initialized after initDbFromGeneratedClient(sqlite).");
    }
    await applySqliteRuntimePragmas(_db, process.env);
    // Like the PRAGMAs above, this reaches one connection: the only one with the default
    // connection_limit=1, which a read pool requires. A larger write pool leaves its other connections
    // at SQLite's default cache size.
    await _db.$queryRawUnsafe(renderSqliteCacheSizePragma(pageCache.writeCacheKib));
    if (readPool.kind === "enabled") {
        // Read connections take busy_timeout from the URL's socket_timeout; they never commit, so the
        // commit-time PRAGMAs above (synchronous, journal_size_limit) matter only on the write connection.
        // Each read connection is its own client of one connection, so its cache_size reaches it.
        const readClients: PrismaClientType[] = [];
        try {
            for (let index = 0; index < readPool.connectionLimit; index += 1) {
                const client = await createGeneratedPrismaClient("sqlite", renderSqliteReadPoolDatabaseUrl(databaseUrl, 1));
                readClients.push(client);
                await client.$queryRawUnsafe(renderSqliteCacheSizePragma(pageCache.readCacheKib));
            }
        } catch (err) {
            await Promise.allSettled(readClients.map(async (client) => await client.$disconnect()));
            throw err;
        }
        _readClients = readClients;
        _readDb = createSqliteReadConnections(readClients, {
            open: async (client) => {
                await (client as PrismaClientType).$queryRawUnsafe(renderSqliteCacheSizePragma(pageCache.readCacheKib));
            },
            isConnectionFailure: isPrismaConnectionFailure,
            onUnhealthy: (index, err) =>
                warn(
                    { module: "storage", event: "sqlite-read-connection-unhealthy", index, err },
                    "SQLite read connection failed outside a query; it is out of rotation until it reopens",
                ),
            onReopenFailed: (index, err, nextAttemptMs) =>
                warn(
                    { module: "storage", event: "sqlite-read-connection-reopen-failed", index, err, nextAttemptMs },
                    "SQLite read connection did not reopen; trying again after the next back-off",
                ),
            onReopened: (index) =>
                log({ module: "storage", event: "sqlite-read-connection-reopened", index }, "SQLite read connection reopened"),
        });
    }
    _sqliteReadinessClient = await createDbSqliteMaintenanceClient();
    const diagnostics = resolveSqliteStartupDiagnosticsFromEnv(process.env);
    log(
        { module: "storage", event: "sqlite-startup-diagnostics", sqlite: diagnostics },
        "SQLite startup diagnostics",
    );
    try {
        log(
            { module: "storage", event: "sqlite-page-cache", cacheSize: await readSqlitePageCacheSizes() },
            "SQLite page cache sizes read back from each connection (negative values are KiB)",
        );
    } catch (err) {
        // Only the report failed; the sizes were set above, so startup goes on.
        warn({ module: "storage", event: "sqlite-page-cache-read-back-failed", err }, "Could not read SQLite page cache sizes back");
    }
    if (diagnostics.ignoredDatabaseUrlQueryParameters.length > 0) {
        warn(
            {
                module: "storage",
                event: "sqlite-unsupported-url-query-parameters",
                ignoredDatabaseUrlQueryParameters: diagnostics.ignoredDatabaseUrlQueryParameters,
                databaseUrlPoolAcquisitionTimeoutStatus: diagnostics.databaseUrlPoolAcquisitionTimeoutStatus,
            },
            "SQLite ignores unsupported database URL query parameters; pool acquisition remains unbounded",
        );
    }
}

function resolveLightPgliteDirFromEnv(env: NodeJS.ProcessEnv): string {
    return resolveLightDatabaseDir(env, resolveLightDataDir(env));
}

function withConnectionLimit(rawUrl: string, limit: number): string {
    const url = (() => {
        try {
            return new URL(rawUrl);
        } catch {
            // `PGLiteSocketServer#getServerConn()` returns `host:port` (no scheme). Prisma expects a full Postgres URL.
            // Disable SSL: pglite-socket does not support TLS negotiation.
            return new URL(`postgresql://postgres@${rawUrl}/postgres?sslmode=disable`);
        }
    })();
    url.searchParams.set("connection_limit", String(limit));
    return url.toString();
}

export async function initDbPglite(): Promise<void> {
    if (_db || _pglite || _pgliteServer) {
        throw new Error("Database client is already initialized.");
    }
    if (_initDbPgliteInFlight) {
        throw new Error("PGlite initialization is already in progress.");
    }

    const initPromise = (async () => {
        const dbDir = resolveLightPgliteDirFromEnv(process.env);
        await mkdir(dbDir, { recursive: true });

        const releaseLock = await acquirePgliteDirLock(dbDir, { purpose: "server:initDbPglite" });

        let pglite: PGlite | null = null;
        let server: PGLiteSocketServer | null = null;
        try {
            pglite = new PGlite(dbDir);
            // `PGlite` initializes asynchronously. Ensure it's ready before starting the socket server.
            await pglite.waitReady;
            server = new PGLiteSocketServer({
                db: pglite,
                host: "127.0.0.1",
                port: 0,
            });
            await server.start();

            // The Socket server returns a Postgres connection string. Ensure Prisma uses a single connection
            // because pglite is single-connection.
            process.env.DATABASE_URL = withConnectionLimit(server.getServerConn(), 1);

            const prismaClient = createDefaultPrismaClient();
            _pglite = pglite;
            _pgliteServer = server;
            _provider = "pglite";
            _db = prismaClient;
            _releasePgliteDirLock = releaseLock;
        } catch (e) {
            if (server) {
                await server.stop().catch(() => {});
            }
            if (pglite) {
                await pglite.close().catch(() => {});
            }
            await releaseLock().catch(() => {});
            throw e;
        }
    })();

    _initDbPgliteInFlight = initPromise;
    try {
        await initPromise;
    } finally {
        _initDbPgliteInFlight = null;
    }
}

export function isPrismaErrorCode(err: unknown, code: string): boolean {
    if (!err || typeof err !== "object") {
        return false;
    }
    return (err as any).code === code;
}

type SqliteJournalMode = "WAL" | "DELETE";
type SqliteSynchronousMode = "OFF" | "NORMAL" | "FULL" | "EXTRA";

export type SqliteRuntimePragmas = Readonly<{
    journalMode: SqliteJournalMode;
    synchronous: SqliteSynchronousMode;
    busyTimeoutMs: number;
    journalSizeLimitBytes: number;
}>;

export type SqliteDatabaseUrlConnectionLimitStatus = "configured" | "missing" | "invalid";

export type SqliteStartupDiagnostics = Readonly<{
    provider: "sqlite";
    journalMode: SqliteJournalMode;
    synchronous: SqliteSynchronousMode;
    busyTimeoutMs: number;
    journalSizeLimitBytes: number;
    databaseUrlSocketTimeoutSeconds: number | null;
    databaseUrlConnectionLimit: number | null;
    databaseUrlConnectionLimitStatus: SqliteDatabaseUrlConnectionLimitStatus;
    /** The write connection's page cache ceiling in KiB (sqlitePageCache.ts). */
    writeCacheKib: number;
    /** Each read connection's page cache ceiling in KiB, or null when there is no read pool. */
    readCacheKib: number | null;
    /** Connections in the optional read pool, or null when there is none (the default). */
    readPoolConnectionLimit: number | null;
    databaseUrlPoolAcquisitionTimeoutStatus: "unbounded";
    ignoredDatabaseUrlQueryParameters: readonly string[];
}>;

// Cap the WAL file retained after a checkpoint. SQLite's default (-1) means "no limit",
// which is what allows the WAL to grow without bound between checkpoints. This bounds
// retained WAL size as a safety net alongside the active checkpoint worker.
const DEFAULT_SQLITE_JOURNAL_SIZE_LIMIT_BYTES = 64 * 1024 * 1024;

function resolveSqliteJournalModeFromEnv(env: NodeJS.ProcessEnv): SqliteJournalMode {
    const raw = String(env.HAPPIER_SQLITE_JOURNAL_MODE ?? env.HAPPY_SQLITE_JOURNAL_MODE ?? "").trim();
    if (!raw) return "WAL";
    const normalized = raw.toUpperCase();
    if (normalized === "WAL") return "WAL";
    if (normalized === "DELETE") return "DELETE";
    throw new Error(`Invalid HAPPIER_SQLITE_JOURNAL_MODE/HAPPY_SQLITE_JOURNAL_MODE: ${raw}`);
}

function resolveSqliteSynchronousModeFromEnv(env: NodeJS.ProcessEnv): SqliteSynchronousMode {
    const raw = String(env.HAPPIER_SQLITE_SYNCHRONOUS ?? env.HAPPY_SQLITE_SYNCHRONOUS ?? "").trim();
    if (!raw) return "NORMAL";
    const normalized = raw.toUpperCase();
    if (normalized === "OFF") return "OFF";
    if (normalized === "NORMAL") return "NORMAL";
    if (normalized === "FULL") return "FULL";
    if (normalized === "EXTRA") return "EXTRA";
    throw new Error(`Invalid HAPPIER_SQLITE_SYNCHRONOUS/HAPPY_SQLITE_SYNCHRONOUS: ${raw}`);
}

function resolveSqliteBusyTimeoutMsFromEnv(env: NodeJS.ProcessEnv): number {
    return resolveLightSqliteBusyTimeoutMsFromEnv(env);
}

function resolveSqliteJournalSizeLimitBytesFromEnv(env: NodeJS.ProcessEnv): number {
    const raw = String(
        env.HAPPIER_SQLITE_JOURNAL_SIZE_LIMIT_BYTES ?? env.HAPPY_SQLITE_JOURNAL_SIZE_LIMIT_BYTES ?? "",
    ).trim();
    if (!raw) return DEFAULT_SQLITE_JOURNAL_SIZE_LIMIT_BYTES;
    if (!/^-?\d+$/.test(raw)) {
        throw new Error(
            `Invalid HAPPIER_SQLITE_JOURNAL_SIZE_LIMIT_BYTES/HAPPY_SQLITE_JOURNAL_SIZE_LIMIT_BYTES: ${raw}`,
        );
    }
    const parsed = Number(raw);
    if (!Number.isSafeInteger(parsed)) {
        throw new Error(
            `Invalid HAPPIER_SQLITE_JOURNAL_SIZE_LIMIT_BYTES/HAPPY_SQLITE_JOURNAL_SIZE_LIMIT_BYTES: ${raw}`,
        );
    }
    // SQLite treats negative values as "no limit"; 0 is an explicit minimum-size limit.
    return parsed;
}

export function resolveSqliteRuntimePragmasFromEnv(env: NodeJS.ProcessEnv): SqliteRuntimePragmas {
    return {
        journalMode: resolveSqliteJournalModeFromEnv(env),
        synchronous: resolveSqliteSynchronousModeFromEnv(env),
        busyTimeoutMs: resolveSqliteBusyTimeoutMsFromEnv(env),
        journalSizeLimitBytes: resolveSqliteJournalSizeLimitBytesFromEnv(env),
    };
}

function parsePositiveInteger(value: string | null): number | null {
    if (value === null) return null;
    const trimmed = value.trim();
    if (!/^\d+$/.test(trimmed)) return null;
    const parsed = Number(trimmed);
    return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

function readSqliteDatabaseUrlSearchParam(env: NodeJS.ProcessEnv, key: string): string | null {
    const rawUrl = String(env.DATABASE_URL ?? "").trim();
    if (!rawUrl) return null;
    return readPrismaSqliteConnectionParams(rawUrl).get(key);
}

export function resolveSqliteStartupDiagnosticsFromEnv(env: NodeJS.ProcessEnv): SqliteStartupDiagnostics {
    const pragmas = resolveSqliteRuntimePragmasFromEnv(env);
    const readPool = resolveSqliteReadPoolConfigFromEnv(env);
    const pageCache = resolveSqlitePageCacheConfigFromEnv(env);
    const rawConnectionLimit = readSqliteDatabaseUrlSearchParam(env, "connection_limit");
    const databaseUrlConnectionLimit = parsePositiveInteger(rawConnectionLimit);
    const databaseUrlConnectionLimitStatus: SqliteDatabaseUrlConnectionLimitStatus =
        rawConnectionLimit === null ? "missing" : databaseUrlConnectionLimit === null ? "invalid" : "configured";
    const ignoredDatabaseUrlQueryParameters = [
        ...(readSqliteDatabaseUrlSearchParam(env, "pool_timeout") !== null ? ["pool_timeout"] : []),
    ];

    return {
        provider: "sqlite",
        journalMode: pragmas.journalMode,
        synchronous: pragmas.synchronous,
        busyTimeoutMs: pragmas.busyTimeoutMs,
        journalSizeLimitBytes: pragmas.journalSizeLimitBytes,
        writeCacheKib: pageCache.writeCacheKib,
        readCacheKib: readPool.kind === "enabled" ? pageCache.readCacheKib : null,
        databaseUrlSocketTimeoutSeconds: parsePositiveInteger(readSqliteDatabaseUrlSearchParam(env, "socket_timeout")),
        databaseUrlConnectionLimit,
        databaseUrlConnectionLimitStatus,
        readPoolConnectionLimit: readPool.kind === "enabled" ? readPool.connectionLimit : null,
        databaseUrlPoolAcquisitionTimeoutStatus: "unbounded",
        ignoredDatabaseUrlQueryParameters,
    };
}

export async function applySqliteRuntimePragmas(client: PrismaClientType, env: NodeJS.ProcessEnv): Promise<void> {
    const pragmas = resolveSqliteRuntimePragmasFromEnv(env);
    // These PRAGMA values come from strict allow-list / numeric-range resolvers above.
    // Keep the resolution step as the SQL safety boundary for these raw statements.
    await client.$queryRawUnsafe(`PRAGMA journal_mode=${pragmas.journalMode};`);
    await client.$queryRawUnsafe(`PRAGMA synchronous=${pragmas.synchronous};`);
    await client.$queryRawUnsafe(`PRAGMA busy_timeout=${pragmas.busyTimeoutMs};`);
    await client.$queryRawUnsafe(`PRAGMA journal_size_limit=${pragmas.journalSizeLimitBytes};`);
}

/**
 * The URL parameters with which Prisma's SQLite pool would close a connection while the server runs and
 * later open a fresh one in its place. A fresh connection starts at SQLite's defaults, without the
 * per-connection PRAGMAs set at startup (busy_timeout, synchronous, journal_size_limit, cache_size).
 */
export const SQLITE_CONNECTION_RECYCLING_PARAMS = ["max_idle_connection_lifetime", "max_connection_lifetime"] as const;

/**
 * Refuses a DATABASE_URL that would let Prisma's pool replace a connection while the server runs.
 *
 * The PRAGMAs above are set once per connection at startup, so each connection must stay open for the
 * life of the process. Prisma's SQLite pool (quaint, prisma-engines 6.19) never closes an idle or old
 * connection unless the URL sets `max_idle_connection_lifetime` or `max_connection_lifetime` to a
 * positive number of seconds: for SQLite both default to no limit, unlike Postgres and MySQL, whose
 * idle lifetime defaults to 300 s, and `0` also means no limit. The pool replaces a SQLite connection
 * otherwise only when the connection is already broken: its `validate` always passes, and the check
 * the engine runs at check-out after 15 s idle (`SELECT 1`) fails only on a broken connection. A
 * replacement write connection would still take busy_timeout from the URL's socket_timeout, which
 * quaint sets on every connection it opens, but not the other PRAGMAs. A read connection whose client
 * fails is reopened, PRAGMA included, by the read pool (sqliteReadPool.ts).
 */
export function requireSqliteConnectionsKeptOpen(databaseUrl: string): void {
    const params = readPrismaSqliteConnectionParams(databaseUrl);
    for (const name of SQLITE_CONNECTION_RECYCLING_PARAMS) {
        // Prisma honours the last of repeated parameters, so every occurrence must say "no limit".
        const recycling = params.getAll(name).filter((value) => Number(value.trim()) !== 0 || value.trim() === "");
        if (recycling.length > 0) {
            throw new Error(
                `DATABASE_URL sets ${recycling.map((value) => `${name}=${value}`).join(" and ")}; SQLite connections must stay open for the life of the server because their PRAGMAs are set once at startup (leave it unset or set it to 0)`,
            );
        }
    }
}

/**
 * Whether a failed read failed in its client or connection rather than in its query: the engine
 * panicked or could not start, or a known error in Prisma's P1 range (connection and database
 * availability) other than P1008, a timed-out operation, which a busy database causes without anything
 * being broken. Every other error, including an unmapped database error from one query, leaves the
 * connection in rotation.
 */
function isPrismaConnectionFailure(err: unknown): boolean {
    if (err instanceof prismaRuntime.PrismaClientRustPanicError) return true;
    if (err instanceof prismaRuntime.PrismaClientInitializationError) return true;
    return err instanceof prismaRuntime.PrismaClientKnownRequestError && err.code.startsWith("P1") && err.code !== "P1008";
}

export type SqlitePageCacheSizes = Readonly<{
    /** The write connection's `PRAGMA cache_size`, as SQLite reports it (negative: KiB; positive: pages). */
    write: number;
    /** Each read connection's `PRAGMA cache_size`, in read-connection order; empty without a read pool. */
    reads: readonly number[];
}>;

async function readCacheSize(client: PrismaClientType): Promise<number> {
    const rows = await client.$queryRawUnsafe<Array<{ cache_size: number | bigint }>>("SELECT cache_size FROM pragma_cache_size;");
    const row = rows[0];
    if (row === undefined) throw new Error("SQLite returned no row for pragma_cache_size");
    return Number(row.cache_size);
}

/**
 * Reads `PRAGMA cache_size` back from the write connection and from each read connection.
 *
 * For the startup report and tests only: it reaches each read client directly, outside the read pool's
 * turns (sqliteReadPool.ts), and the write client outside the write turns (sqliteWriteTurns.ts).
 */
export async function readSqlitePageCacheSizes(): Promise<SqlitePageCacheSizes> {
    if (_provider !== "sqlite" || !_db) {
        throw new Error(`readSqlitePageCacheSizes() needs an initialized SQLite database (provider: ${_provider ?? "unset"})`);
    }
    const write = await readCacheSize(_db);
    const reads = await Promise.all(_readClients.map(async (client) => await readCacheSize(client)));
    return { write, reads };
}

// Readiness checks the database on its own SQLite connection. The server-light app pool
// is deliberately a single connection, so one slow application read would otherwise queue
// the probe behind it (#832). Reading `sqlite_master` opens a read transaction on the file,
// so an unreadable or non-database file fails the probe; SQLite answers `SELECT 1` without
// touching the file. Other providers keep `SELECT 1` on the app pool.
export async function probeDbReadiness(): Promise<void> {
    if (_sqliteReadinessClient) {
        await _sqliteReadinessClient.$queryRawUnsafe("SELECT count(*) FROM sqlite_master;");
        return;
    }
    await db.$queryRaw`SELECT 1`;
}

export async function disconnectDbReadinessProbe(): Promise<void> {
    const readinessClient = _sqliteReadinessClient;
    _sqliteReadinessClient = null;
    await readinessClient?.$disconnect();
}

export async function shutdownDbClient(): Promise<void> {
    if (_pglite || _pgliteServer || _provider === "pglite") {
        throw new Error("shutdownDbClient() cannot shut down PGlite; call shutdownDbPglite() instead");
    }
    await disconnectDbReadinessProbe();
    const client = _db;
    const readClient = _readDb;
    _db = null;
    _readDb = null;
    _readClients = [];
    _provider = null;
    prismaRuntime = defaultPrismaRuntime;
    try {
        if (readClient) {
            await readClient.$disconnect();
        }
    } finally {
        if (client) {
            await client.$disconnect();
        }
    }
}

export async function shutdownDbPglite(): Promise<void> {
    if (_provider !== "pglite") {
        throw new Error(`shutdownDbPglite() called when provider is ${_provider ?? "unset"}`);
    }
    const client = _db;
    _db = null;
    _provider = null;
    prismaRuntime = defaultPrismaRuntime;
    if (client) {
        await client.$disconnect();
    }

    const server = _pgliteServer;
    _pgliteServer = null;
    if (server) {
        await server.stop();
    }

    const pglite = _pglite;
    _pglite = null;
    if (pglite) {
        await pglite.close();
    }

    const release = _releasePgliteDirLock;
    _releasePgliteDirLock = null;
    if (release) {
        await release().catch(() => {});
    }
}
