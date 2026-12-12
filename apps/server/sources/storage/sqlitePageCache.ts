/**
 * SQLite's own page cache for the server's connections.
 *
 * SQLite keeps a page cache in each connection, 2 MiB by default (`PRAGMA cache_size=-2000`). Every
 * page a statement needs that is not in that cache is read from the file, so a server whose database is
 * far larger than 2 MiB depends on the operating system's file cache for its hot pages. On the relay
 * (a 206 GB database on ZFS, 2026-12-11) that cache is ZFS's ARC, which host build memory squeezes; the
 * hot pages fell out of it and every write transaction's reads went to disk.
 *
 * A larger `cache_size` keeps the hot pages in the server process's own memory, where the host's file
 * cache cannot evict them. SQLite allocates cache pages as they are used, so the size is a ceiling: a
 * small database never grows the process to it. A large one grows it to the ceiling and keeps it until
 * the connection closes, memory the host cannot reclaim under pressure, so the total of the write and
 * read ceilings must fit the host.
 *
 * `mmap_size` is deliberately not used: on ZFS, memory-mapped pages are served from the ARC as well, so
 * they would be cached twice and would not escape the squeeze.
 *
 * `cache_size` belongs to one connection, so it is set on each connection when that connection opens
 * (prisma.ts): the single write connection, and each read connection beside it (sqliteReadPool.ts).
 */

export const SQLITE_WRITE_CACHE_KIB_ENV = "HAPPIER_SQLITE_WRITE_CACHE_KIB";
export const SQLITE_READ_CACHE_KIB_ENV = "HAPPIER_SQLITE_READ_CACHE_KIB";

/**
 * The write connection's page cache ceiling: 8 GiB.
 *
 * Chosen by the runtime engineer on 2026-12-11 for the relay, whose slow write waits had reached 340 a
 * minute with the hot pages served from a squeezed ZFS ARC. The hot set without old archived sessions
 * was estimated at about 48 GB (a prune of those sessions was under way); 8 GiB holds the indexes and
 * recent rows every write transaction reads. The host had 754 GiB, about 46 GiB of it available, and the
 * relay container had no memory limit. Reconsider when the hot set is measured after the prune, or if
 * the host's available memory falls toward the total of the write and read ceilings.
 */
export const DEFAULT_SQLITE_WRITE_CACHE_KIB = 8 * 1024 * 1024;

/**
 * Each read connection's page cache ceiling: 2 GiB.
 *
 * Chosen with the write ceiling above (2026-12-11): the relay runs a read pool of 3, so the write and
 * read connections together may hold up to 14 GiB. Read connections serve the allow-listed model reads
 * (sqliteReadPool.ts), whose working set is the same recent rows and indexes, so a smaller ceiling per
 * connection is enough. Reconsider with the write ceiling.
 */
export const DEFAULT_SQLITE_READ_CACHE_KIB = 2 * 1024 * 1024;

/** SQLite stores `cache_size` as a signed 32-bit integer, so -2147483647 KiB is the largest it accepts. */
const SQLITE_CACHE_KIB_MAX = 2_147_483_647;

export type SqlitePageCacheConfig = Readonly<{
    /** The write connection's page cache ceiling, in KiB. */
    writeCacheKib: number;
    /** Each read connection's page cache ceiling, in KiB. */
    readCacheKib: number;
}>;

function resolveCacheKibFromEnv(env: NodeJS.ProcessEnv, name: string, fallback: number): number {
    const raw = String(env[name] ?? "").trim();
    if (!raw) return fallback;
    const parsed = /^\d+$/.test(raw) ? Number.parseInt(raw, 10) : Number.NaN;
    if (!Number.isSafeInteger(parsed) || parsed < 1 || parsed > SQLITE_CACHE_KIB_MAX) {
        throw new Error(
            `Invalid ${name}: ${raw} (expected a whole number of KiB from 1 to ${SQLITE_CACHE_KIB_MAX}, or unset for ${fallback})`,
        );
    }
    return parsed;
}

export function resolveSqlitePageCacheConfigFromEnv(env: NodeJS.ProcessEnv): SqlitePageCacheConfig {
    return {
        writeCacheKib: resolveCacheKibFromEnv(env, SQLITE_WRITE_CACHE_KIB_ENV, DEFAULT_SQLITE_WRITE_CACHE_KIB),
        readCacheKib: resolveCacheKibFromEnv(env, SQLITE_READ_CACHE_KIB_ENV, DEFAULT_SQLITE_READ_CACHE_KIB),
    };
}

/** The statement that sets one connection's page cache ceiling; a negative `cache_size` is in KiB. */
export function renderSqliteCacheSizePragma(cacheKib: number): string {
    if (!Number.isSafeInteger(cacheKib) || cacheKib < 1 || cacheKib > SQLITE_CACHE_KIB_MAX) {
        throw new Error(`Invalid SQLite page cache size: ${cacheKib} KiB`);
    }
    return `PRAGMA cache_size=-${cacheKib};`;
}
