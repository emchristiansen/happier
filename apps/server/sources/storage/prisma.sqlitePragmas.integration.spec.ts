import { mkdtemp, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { renderPrismaCompatibleSqliteDatabaseUrl } from "@happier-dev/cli-common/firstPartyRuntime";
import { afterEach, describe, expect, it } from "vitest";

import {
    db,
    prismaRuntime,
    readSqlitePageCacheSizes,
    requireSqliteConnectionsKeptOpen,
    resolveSqliteRuntimePragmasFromEnv,
    resolveSqliteStartupDiagnosticsFromEnv,
} from "@/storage/db";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";
import { resolveSqliteDatabaseFilePath } from "@/flavors/light/sqliteMigrations";
import { renderSqliteCacheSizePragma } from "./sqlitePageCache";

describe("storage/prisma sqlite pragmas", () => {
    let harness: LightSqliteHarness | null = null;

    afterEach(async () => {
        if (harness) {
            await harness.close();
            harness = null;
        }
    });

    it("uses the active generated client's JSON null values for writes and filters", async () => {
        harness = await createLightSqliteHarness({ tempDirPrefix: "happier-sqlite-json-null-" });
        const account = await db.account.create({ data: { publicKey: null, encryptionMode: "plain" } });
        const row = await db.providerAccountUsageRecord.create({ data: {
            accountId: account.id, recordId: "null-runtime-contract", providerId: "codex",
            accountSubjectId: "null-runtime-account", subjectKind: "account", quotaScope: "account", quotaScopeIdKey: "",
            recordKeyJson: {}, payloadMode: "plain_json_v1", status: "ok", metadata: { present: true },
        } });
        await db.providerAccountUsageRecord.update({ where: { id: row.id }, data: { metadata: prismaRuntime.DbNull } });
        expect(await db.providerAccountUsageRecord.count({ where: { id: row.id, metadata: { equals: prismaRuntime.DbNull } } })).toBe(1);
        expect(await db.$queryRawUnsafe<Array<{ metadata: unknown }>>('SELECT metadata FROM "ProviderAccountUsageRecord" WHERE id = ?', row.id))
            .toEqual([{ metadata: null }]);
    });

    it("configures WAL and URL busy_timeout for sqlite connections (stack stability)", async () => {
        harness = await createLightSqliteHarness({
            tempDirPrefix: "happier-sqlite-pragmas-",
            initAuth: false,
            initEncrypt: false,
            initFiles: false,
        });

        const [{ journal_mode: journalMode }] = await db.$queryRawUnsafe<Array<{ journal_mode: string }>>(
            "SELECT journal_mode FROM pragma_journal_mode;",
        );
        const [{ synchronous }] = await db.$queryRawUnsafe<Array<{ synchronous: number | bigint }>>(
            "SELECT synchronous FROM pragma_synchronous;",
        );
        const [{ timeout }] = await db.$queryRawUnsafe<Array<{ timeout: number | bigint }>>(
            "SELECT timeout FROM pragma_busy_timeout;",
        );
        const [{ journal_size_limit: journalSizeLimit }] = await db.$queryRawUnsafe<
            Array<{ journal_size_limit: number | bigint }>
        >("SELECT journal_size_limit FROM pragma_journal_size_limit;");
        const timeoutRows = await Promise.all(
            Array.from({ length: 16 }, () =>
                db.$queryRawUnsafe<Array<{ timeout: number | bigint }>>("SELECT timeout FROM pragma_busy_timeout;"),
            ),
        );

        expect(journalMode.toLowerCase()).toBe("wal");
        expect(Number(synchronous)).toBe(1); // NORMAL
        expect(Number(timeout)).toBe(60000);
        expect(Number(journalSizeLimit)).toBe(64 * 1024 * 1024);
        expect(timeoutRows.flat().map((row) => Number(row.timeout))).toEqual(Array.from({ length: 16 }, () => 60000));
    });

    it("sets cache_size on the write connection when there is no read pool (8 GiB by default)", async () => {
        harness = await createLightSqliteHarness({
            tempDirPrefix: "happier-sqlite-page-cache-default-",
            initAuth: false,
            initEncrypt: false,
            initFiles: false,
        });
        await expect(readSqlitePageCacheSizes()).resolves.toEqual({ write: -8 * 1024 * 1024, reads: [] });
        const [{ cache_size: cacheSize }] = await db.$queryRawUnsafe<Array<{ cache_size: number | bigint }>>(
            "SELECT cache_size FROM pragma_cache_size;",
        );
        expect(Number(cacheSize)).toBe(-8 * 1024 * 1024);
    });

    it("sets the configured cache_size on the write connection and on every read connection", async () => {
        harness = await createLightSqliteHarness({
            tempDirPrefix: "happier-sqlite-page-cache-read-pool-",
            initAuth: false,
            initEncrypt: false,
            initFiles: false,
            env: {
                HAPPIER_SQLITE_READ_POOL_SIZE: "3",
                HAPPIER_SQLITE_WRITE_CACHE_KIB: "65536",
                HAPPIER_SQLITE_READ_CACHE_KIB: "16384",
            },
        });
        // Reads spread over the read connections while others are in flight; none may lose its size.
        await Promise.all(Array.from({ length: 12 }, async () => await db.account.count()));
        await expect(readSqlitePageCacheSizes()).resolves.toEqual({ write: -65536, reads: [-16384, -16384, -16384] });
        expect(resolveSqliteStartupDiagnosticsFromEnv(process.env)).toMatchObject({ writeCacheKib: 65536, readCacheKib: 16384 });
    });

    describe("a connection keeps its PRAGMAs for the life of the server", () => {
        async function withClient(
            query: string,
            body: (client: { $queryRawUnsafe: <T>(sql: string) => Promise<T>; $disconnect: () => Promise<void> }) => Promise<void>,
        ): Promise<void> {
            const baseDir = await mkdtemp(join(tmpdir(), "happier-sqlite-connection-lifetime-"));
            try {
                const { PrismaClient } = await import("../../generated/sqlite-client/index.js");
                const client = new PrismaClient({ datasources: { db: { url: `file:${join(baseDir, "test.sqlite")}?${query}` } } });
                try {
                    await body(client);
                } finally {
                    await client.$disconnect();
                }
            } finally {
                await rm(baseDir, { recursive: true, force: true });
            }
        }

        async function cacheSize(client: { $queryRawUnsafe: <T>(sql: string) => Promise<T> }): Promise<number> {
            const [{ cache_size: size }] = await client.$queryRawUnsafe<Array<{ cache_size: number | bigint }>>(
                "SELECT cache_size FROM pragma_cache_size;",
            );
            return Number(size);
        }

        const idle = async (ms: number) => await new Promise((resolve) => setTimeout(resolve, ms));

        // Confirms the hazard: with an idle lifetime in the URL, Prisma replaces the idle connection and the
        // new one is back at SQLite's default cache_size (-2000, 2 MiB).
        it("loses cache_size when the URL lets the pool close an idle connection", async () => {
            await withClient("connection_limit=1&max_idle_connection_lifetime=1", async (client) => {
                await client.$queryRawUnsafe("PRAGMA cache_size=-16384;");
                expect(await cacheSize(client)).toBe(-16384);
                await idle(3_000);
                expect(await cacheSize(client)).toBe(-2000);
            });
        });

        it.each([
            ["the server's own URL, with no lifetime parameter", "socket_timeout=60&connection_limit=1"],
            ["lifetimes set to 0, meaning no limit", "connection_limit=1&max_idle_connection_lifetime=0&max_connection_lifetime=0"],
        ])("keeps cache_size on an idle connection with %s", async (_label, query) => {
            expect(() => requireSqliteConnectionsKeptOpen(`file:/tmp/x.sqlite?${query}`)).not.toThrow();
            await withClient(query, async (client) => {
                await client.$queryRawUnsafe("PRAGMA cache_size=-16384;");
                await idle(3_000);
                expect(await cacheSize(client)).toBe(-16384);
            });
        });

        it.each([
            "file:/tmp/x.sqlite?connection_limit=1&max_idle_connection_lifetime=300",
            "file:/tmp/x.sqlite?max_connection_lifetime=60&connection_limit=1",
            "file:/tmp/x.sqlite?max_idle_connection_lifetime=0&max_idle_connection_lifetime=5",
        ])("refuses a DATABASE_URL that would recycle connections: %s", (url) => {
            expect(() => requireSqliteConnectionsKeptOpen(url)).toThrow(/must stay open for the life of the server/);
        });

        // What the read pool does when it reopens a read connection: a client that reconnects by itself
        // after $disconnect comes back at the default, and `open` puts the configured size on the new one.
        it("puts cache_size back on a reconnected connection only through open", async () => {
            await withClient("connection_limit=1", async (client) => {
                await client.$queryRawUnsafe(renderSqliteCacheSizePragma(16384));
                await client.$disconnect();
                expect(await cacheSize(client)).toBe(-2000);
                await client.$disconnect();
                await client.$queryRawUnsafe(renderSqliteCacheSizePragma(16384));
                expect(await cacheSize(client)).toBe(-16384);
            });
        });
    });

    it("accepts negative journal_size_limit values as SQLite no-limit opt-out", () => {
        expect(resolveSqliteRuntimePragmasFromEnv({
            HAPPIER_SQLITE_JOURNAL_SIZE_LIMIT_BYTES: "-1",
        }).journalSizeLimitBytes).toBe(-1);
    });

    it("treats zero journal_size_limit as an explicit minimum-size limit", () => {
        expect(resolveSqliteRuntimePragmasFromEnv({
            HAPPIER_SQLITE_JOURNAL_SIZE_LIMIT_BYTES: "0",
        }).journalSizeLimitBytes).toBe(0);
    });

    it.each(["space here", "hash#here", "percent%20here"])("opens the same native database path for migration and Prisma (%s)", async (segment) => {
        const baseDir = await mkdtemp(join(tmpdir(), `happier-${segment}-single-connection-`));
        const originalDatabaseUrl = process.env.DATABASE_URL;
        try {
            const databaseUrl = renderPrismaCompatibleSqliteDatabaseUrl({
                dbPath: join(baseDir, "test.sqlite"),
                platform: process.platform,
                sqlite: { connectionLimit: 1 },
            });
            process.env.DATABASE_URL = databaseUrl;
            const { PrismaClient } = await import("../../generated/sqlite-client/index.js");
            const client = new PrismaClient();
            try {
                expect(resolveSqliteDatabaseFilePath(databaseUrl)).toBe(join(baseDir, "test.sqlite"));
                expect(resolveSqliteStartupDiagnosticsFromEnv({ DATABASE_URL: databaseUrl }).databaseUrlConnectionLimit).toBe(1);
                await client.$queryRawUnsafe("PRAGMA synchronous=NORMAL;");
                const synchronousRows = await Promise.all(
                    Array.from({ length: 16 }, () =>
                        client.$queryRawUnsafe<Array<{ synchronous: number | bigint }>>("SELECT synchronous FROM pragma_synchronous;"),
                    ),
                );

                expect(synchronousRows.flat().map((row) => Number(row.synchronous))).toEqual(Array.from({ length: 16 }, () => 1));
                expect((await stat(join(baseDir, "test.sqlite"))).isFile()).toBe(true);
            } finally {
                await client.$disconnect();
            }
        } finally {
            if (typeof originalDatabaseUrl === "string") {
                process.env.DATABASE_URL = originalDatabaseUrl;
            } else {
                delete process.env.DATABASE_URL;
            }
            await rm(baseDir, { recursive: true, force: true });
        }
    });

    it("reports sanitized sqlite startup diagnostics", () => {
        const diagnostics = resolveSqliteStartupDiagnosticsFromEnv({
            DATABASE_URL: "file:/tmp/happier-secret-path/test.sqlite?socket_timeout=45&connection_limit=1&pool_timeout=60",
            HAPPIER_SQLITE_BUSY_TIMEOUT_MS: "45000",
            HAPPIER_SQLITE_JOURNAL_MODE: "DELETE",
            HAPPIER_SQLITE_SYNCHRONOUS: "FULL",
        });

        expect(diagnostics).toEqual({
            provider: "sqlite",
            journalMode: "DELETE",
            synchronous: "FULL",
            busyTimeoutMs: 60000, // 45000 is raised to the 60 s floor
            journalSizeLimitBytes: 64 * 1024 * 1024,
            writeCacheKib: 8 * 1024 * 1024,
            readCacheKib: null,
            databaseUrlSocketTimeoutSeconds: 45,
            databaseUrlConnectionLimit: 1,
            databaseUrlConnectionLimitStatus: "configured",
            readPoolConnectionLimit: null,
            databaseUrlPoolAcquisitionTimeoutStatus: "unbounded",
            ignoredDatabaseUrlQueryParameters: ["pool_timeout"],
        });
        expect(JSON.stringify(diagnostics)).not.toContain("happier-secret-path");
    });

    it("flags explicit sqlite URLs without a connection limit in startup diagnostics", () => {
        expect(
            resolveSqliteStartupDiagnosticsFromEnv({
                DATABASE_URL: "file:/tmp/happier-secret-path/test.sqlite?socket_timeout=30",
            }),
        ).toEqual(
            expect.objectContaining({
                provider: "sqlite",
                databaseUrlSocketTimeoutSeconds: 30,
                databaseUrlConnectionLimit: null,
                databaseUrlConnectionLimitStatus: "missing",
            }),
        );
    });
});
