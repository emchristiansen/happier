import { describe, expect, it } from "vitest";

import {
    DEFAULT_SQLITE_READ_CACHE_KIB,
    DEFAULT_SQLITE_WRITE_CACHE_KIB,
    renderSqliteCacheSizePragma,
    resolveSqlitePageCacheConfigFromEnv,
} from "./sqlitePageCache";

describe("resolveSqlitePageCacheConfigFromEnv", () => {
    it("defaults to 8 GiB for the write connection and 2 GiB for each read connection", () => {
        expect(DEFAULT_SQLITE_WRITE_CACHE_KIB).toBe(8 * 1024 * 1024);
        expect(DEFAULT_SQLITE_READ_CACHE_KIB).toBe(2 * 1024 * 1024);
        expect(resolveSqlitePageCacheConfigFromEnv({})).toEqual({
            writeCacheKib: DEFAULT_SQLITE_WRITE_CACHE_KIB,
            readCacheKib: DEFAULT_SQLITE_READ_CACHE_KIB,
        });
        expect(resolveSqlitePageCacheConfigFromEnv({ HAPPIER_SQLITE_WRITE_CACHE_KIB: " ", HAPPIER_SQLITE_READ_CACHE_KIB: "" }))
            .toEqual({ writeCacheKib: DEFAULT_SQLITE_WRITE_CACHE_KIB, readCacheKib: DEFAULT_SQLITE_READ_CACHE_KIB });
    });

    it("takes each size from its variable", () => {
        expect(resolveSqlitePageCacheConfigFromEnv({ HAPPIER_SQLITE_WRITE_CACHE_KIB: "4096", HAPPIER_SQLITE_READ_CACHE_KIB: " 1024 " }))
            .toEqual({ writeCacheKib: 4096, readCacheKib: 1024 });
        expect(resolveSqlitePageCacheConfigFromEnv({ HAPPIER_SQLITE_WRITE_CACHE_KIB: "2147483647" }).writeCacheKib).toBe(2147483647);
    });

    it.each(["0", "-1", "1.5", "8G", "abc", "2147483648"])("rejects %s", (raw) => {
        expect(() => resolveSqlitePageCacheConfigFromEnv({ HAPPIER_SQLITE_WRITE_CACHE_KIB: raw })).toThrow(/HAPPIER_SQLITE_WRITE_CACHE_KIB/);
        expect(() => resolveSqlitePageCacheConfigFromEnv({ HAPPIER_SQLITE_READ_CACHE_KIB: raw })).toThrow(/HAPPIER_SQLITE_READ_CACHE_KIB/);
    });
});

describe("renderSqliteCacheSizePragma", () => {
    it("writes the size as a negative cache_size, which SQLite reads as KiB", () => {
        expect(renderSqliteCacheSizePragma(8 * 1024 * 1024)).toBe("PRAGMA cache_size=-8388608;");
    });

    it.each([0, -5, 1.5, Number.NaN, 2147483648])("refuses %s", (kib) => {
        expect(() => renderSqliteCacheSizePragma(kib)).toThrow(/page cache size/);
    });
});
