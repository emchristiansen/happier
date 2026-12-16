import { describe, expect, it, vi } from "vitest";
import { renderPrismaCompatibleSqliteDatabaseUrl } from "@happier-dev/cli-common/firstPartyRuntime";

import {
    createSqliteReadConnections,
    prefixSqliteReadPoolPrometheusMetrics,
    renderSqliteReadPoolDatabaseUrl,
    requireSingleSqliteWriteConnection,
    resolveSqliteReadPoolConfigFromEnv,
    routeSqliteDbProperty,
    SQLITE_READ_POOL_MODEL_OPERATIONS,
    SQLITE_READ_POOL_PROMETHEUS_PREFIX,
    sqliteReadConnectionReopenWaitMs,
    SQLITE_READ_CONNECTION_REOPEN_FIRST_WAIT_MS,
    sumPrometheusExpositions,
    WRITE_CLIENT_STATEMENT_METHODS,
    type SqliteReadConnectionsOptions,
    type WriteConnectionAccess,
} from "./sqliteReadPool";
import type { SqliteStatementName } from "./sqliteWriteTurns";

describe("resolveSqliteReadPoolConfigFromEnv", () => {
    it("is disabled when unset or blank", () => {
        expect(resolveSqliteReadPoolConfigFromEnv({})).toEqual({ kind: "disabled" });
        expect(resolveSqliteReadPoolConfigFromEnv({ HAPPIER_SQLITE_READ_POOL_SIZE: "" })).toEqual({ kind: "disabled" });
        expect(resolveSqliteReadPoolConfigFromEnv({ HAPPIER_SQLITE_READ_POOL_SIZE: "  " })).toEqual({ kind: "disabled" });
    });

    it("accepts a whole number of connections from 1 to 64", () => {
        expect(resolveSqliteReadPoolConfigFromEnv({ HAPPIER_SQLITE_READ_POOL_SIZE: "1" })).toEqual({ kind: "enabled", connectionLimit: 1 });
        expect(resolveSqliteReadPoolConfigFromEnv({ HAPPIER_SQLITE_READ_POOL_SIZE: " 3 " })).toEqual({ kind: "enabled", connectionLimit: 3 });
        expect(resolveSqliteReadPoolConfigFromEnv({ HAPPIER_SQLITE_READ_POOL_SIZE: "64" })).toEqual({ kind: "enabled", connectionLimit: 64 });
    });

    it.each(["0", "65", "-1", "1.5", "3abc", "abc", "0x3"])("rejects %s", (raw) => {
        expect(() => resolveSqliteReadPoolConfigFromEnv({ HAPPIER_SQLITE_READ_POOL_SIZE: raw })).toThrow(/HAPPIER_SQLITE_READ_POOL_SIZE/);
    });
});

describe("renderSqliteReadPoolDatabaseUrl", () => {
    it("replaces only connection_limit and keeps every other parameter", () => {
        expect(renderSqliteReadPoolDatabaseUrl("file:/data/happier-server-light.sqlite?socket_timeout=30&connection_limit=1", 3))
            .toBe("file:/data/happier-server-light.sqlite?socket_timeout=30&connection_limit=3");
        expect(renderSqliteReadPoolDatabaseUrl("file:/data/a b.sqlite?socket_timeout=7", 2))
            .toBe("file:/data/a b.sqlite?socket_timeout=7&connection_limit=2");
        expect(renderSqliteReadPoolDatabaseUrl("file:C:\\Users\\me\\data\\x.sqlite?connection_limit=1&socket_timeout=30", 4))
            .toBe("file:C:\\Users\\me\\data\\x.sqlite?connection_limit=4&socket_timeout=30");
    });
});

describe("native SQLite path and query composition", () => {
    it.each([
        "/data/hash#here/db.sqlite",
        "/data/literal%23#hash/db.sqlite",
        "C:\\Users\\hash#here\\db.sqlite",
    ])("validates and renders the canonical writer URL for %s", (dbPath) => {
        const writerUrl = renderPrismaCompatibleSqliteDatabaseUrl({
            dbPath, platform: process.platform, sqlite: { busyTimeoutMs: 30_000, connectionLimit: 1 },
        });
        expect(writerUrl).toBe(`file:${dbPath}?socket_timeout=30&connection_limit=1`);
        expect(() => requireSingleSqliteWriteConnection(writerUrl)).not.toThrow();
        expect(renderSqliteReadPoolDatabaseUrl(writerUrl, 2)).toBe(`file:${dbPath}?socket_timeout=30&connection_limit=2`);
    });

    it("preserves the literal hash path when replacing the read connection limit", () => {
        expect(renderSqliteReadPoolDatabaseUrl("file:/data/hash#here/db.sqlite?socket_timeout=30&connection_limit=1", 2))
            .toBe("file:/data/hash#here/db.sqlite?socket_timeout=30&connection_limit=2");
    });

    it.each([
        "file:/data/hash#here/db.sqlite?socket_timeout=30",
        "file:/data/hash#here/db.sqlite?connection_limit=2",
        "file:/data/hash#here/db.sqlite?connection_limit=1&connection_limit=1",
        "file:/data/hash#here/db.sqlite?connection_limit=1&connection_limit=4",
        "file:/data/hash#here/db.sqlite?connection_limit=4&connection_limit=1",
    ])("retains exactly-one writer enforcement for %s", (url) => {
        expect(() => requireSingleSqliteWriteConnection(url)).toThrow(/connection_limit=1/);
    });
});

describe("requireSingleSqliteWriteConnection", () => {
    it("accepts an explicit single write connection", () => {
        expect(() => requireSingleSqliteWriteConnection("file:/d/x.sqlite?socket_timeout=30&connection_limit=1")).not.toThrow();
    });

    it.each([
        "file:/d/x.sqlite?socket_timeout=30&connection_limit=4",
        "file:/d/x.sqlite?socket_timeout=30",
        "file:/d/x.sqlite",
        // Prisma honours the last of repeated parameters (measured: 1&4 opens 4 connections), so a
        // repeated connection_limit is refused whatever its values.
        "file:/d/x.sqlite?socket_timeout=30&connection_limit=1&connection_limit=4",
        "file:/d/x.sqlite?socket_timeout=30&connection_limit=4&connection_limit=1",
        "file:/d/x.sqlite?connection_limit=1&connection_limit=1",
    ])("refuses a read pool beside %s", (url) => {
        expect(() => requireSingleSqliteWriteConnection(url)).toThrow(/connection_limit=1/);
    });
});

function fakeClient(tag: "write" | "read") {
    const call = (name: string) => vi.fn(async () => `${tag}:${name}`);
    return {
        account: {
            findUnique: call("account.findUnique"),
            findUniqueOrThrow: call("account.findUniqueOrThrow"),
            findFirst: call("account.findFirst"),
            findFirstOrThrow: call("account.findFirstOrThrow"),
            findMany: call("account.findMany"),
            count: call("account.count"),
            aggregate: call("account.aggregate"),
            groupBy: call("account.groupBy"),
            create: call("account.create"),
            createMany: call("account.createMany"),
            update: call("account.update"),
            updateMany: call("account.updateMany"),
            upsert: call("account.upsert"),
            delete: call("account.delete"),
            deleteMany: call("account.deleteMany"),
            someFutureOperation: call("account.someFutureOperation"),
            fields: { id: `${tag}-field` },
        },
        $transaction: call("$transaction"),
        $queryRaw: call("$queryRaw"),
        $queryRawUnsafe: call("$queryRawUnsafe"),
        $executeRaw: call("$executeRaw"),
        $executeRawUnsafe: call("$executeRawUnsafe"),
        $connect: call("$connect"),
        $disconnect: call("$disconnect"),
        $metrics: {
            prometheus: vi.fn(async () => `# HELP prisma_pool_connections_open open\n# TYPE prisma_pool_connections_open gauge\nprisma_pool_connections_open ${tag === "write" ? 1 : 3}\n`),
            json: vi.fn(async () => ({
                counters: [{ key: "prisma_client_queries_total", labels: {}, value: tag === "write" ? 10 : 20, description: "" }],
                gauges: [{ key: "prisma_pool_connections_open", labels: {}, value: tag === "write" ? 1 : 3, description: "" }],
                histograms: [],
            })),
        },
    };
}

type FakeClient = ReturnType<typeof fakeClient>;

function callOperation(delegate: object, operation: string): Promise<unknown> {
    return (Reflect.get(delegate, operation) as () => Promise<unknown>)();
}

const DIRECT: WriteConnectionAccess = { kind: "direct" };

function routed(write: FakeClient, read: FakeClient | null, writeAccess: WriteConnectionAccess = DIRECT): FakeClient {
    return new Proxy({} as FakeClient, {
        get: (_target, prop) => routeSqliteDbProperty({ write, read, writeAccess, prop }),
    });
}

describe("routeSqliteDbProperty", () => {
    it("allow-lists exactly the model read operations", () => {
        expect([...SQLITE_READ_POOL_MODEL_OPERATIONS].sort()).toEqual([
            "aggregate",
            "count",
            "findFirst",
            "findFirstOrThrow",
            "findMany",
            "findUnique",
            "findUniqueOrThrow",
            "groupBy",
        ]);
    });

    it("sends allow-listed model reads to the read client", async () => {
        const db = routed(fakeClient("write"), fakeClient("read"));
        for (const op of SQLITE_READ_POOL_MODEL_OPERATIONS) {
            await expect(callOperation(db.account, op)).resolves.toBe(`read:account.${op}`);
        }
    });

    it.each([
        "create",
        "createMany",
        "update",
        "updateMany",
        "upsert",
        "delete",
        "deleteMany",
        "someFutureOperation",
    ] as const)("sends non-listed model operation %s to the write client", async (op) => {
        const db = routed(fakeClient("write"), fakeClient("read"));
        await expect(db.account[op]()).resolves.toBe(`write:account.${op}`);
    });

    it.each([
        "$transaction",
        "$queryRaw",
        "$queryRawUnsafe",
        "$executeRaw",
        "$executeRawUnsafe",
    ] as const)("sends client operation %s, raw SQL included, to the write client", async (op) => {
        const db = routed(fakeClient("write"), fakeClient("read"));
        await expect(db[op]()).resolves.toBe(`write:${op}`);
    });

    it("hands out the write client's non-function model properties", () => {
        const db = routed(fakeClient("write"), fakeClient("read"));
        expect(db.account.fields).toEqual({ id: "write-field" });
    });

    it("connects and disconnects both clients", async () => {
        const write = fakeClient("write");
        const read = fakeClient("read");
        const db = routed(write, read);
        await db.$connect();
        await db.$disconnect();
        expect(write.$connect).toHaveBeenCalledTimes(1);
        expect(read.$connect).toHaveBeenCalledTimes(1);
        expect(write.$disconnect).toHaveBeenCalledTimes(1);
        expect(read.$disconnect).toHaveBeenCalledTimes(1);
    });

    it("sends everything to the write client when there is no read client", async () => {
        const db = routed(fakeClient("write"), null);
        for (const op of SQLITE_READ_POOL_MODEL_OPERATIONS) {
            await expect(callOperation(db.account, op)).resolves.toBe(`write:account.${op}`);
        }
        await expect(db.$metrics.prometheus()).resolves.not.toContain(SQLITE_READ_POOL_PROMETHEUS_PREFIX);
    });

    it("lets a test double replace a model method on the write client", async () => {
        const write = fakeClient("write");
        const db = routed(write, fakeClient("read"));
        const replacement = vi.fn(async () => "replaced");
        (db.account as Record<string, unknown>).create = replacement;
        expect(write.account.create).toBe(replacement);
    });

    it("adds the read pool's metrics under a prefix", async () => {
        const db = routed(fakeClient("write"), fakeClient("read"));
        const text = await db.$metrics.prometheus();
        expect(text).toContain("\nprisma_pool_connections_open 1\n");
        expect(text).toContain(`\n${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_pool_connections_open 3\n`);
        const json = await db.$metrics.json();
        expect(json.gauges).toEqual([
            expect.objectContaining({ key: "prisma_pool_connections_open", value: 1 }),
            expect.objectContaining({ key: `${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_pool_connections_open`, value: 3 }),
        ]);
        expect(json.counters.map((c) => c.key)).toEqual([
            "prisma_client_queries_total",
            `${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_client_queries_total`,
        ]);
    });
});

describe("routeSqliteDbProperty with write turns", () => {
    // Records each statement the router hands to the write turns, and runs it as the turns would.
    function turnRecorder() {
        const sent: Array<Readonly<{ result: unknown; registration: Error; name: SqliteStatementName }>> = [];
        const access: WriteConnectionAccess = {
            kind: "in-write-turn",
            run: (statement, registration, name) => {
                const result = statement();
                sent.push({ result, registration, name });
                return result;
            },
        };
        return { sent, access };
    }

    it.each([true, false])("sends every write-client statement through a turn (read client: %s)", async (withReadClient) => {
        const { sent, access } = turnRecorder();
        const db = routed(fakeClient("write"), withReadClient ? fakeClient("read") : null, access);
        const writeOperations = ["create", "update", "updateMany", "upsert", "delete", "deleteMany", "someFutureOperation"] as const;
        for (const op of writeOperations) await db.account[op]();
        for (const op of WRITE_CLIENT_STATEMENT_METHODS) await (Reflect.get(db, op) as () => Promise<unknown>)();
        const readsOnWriteClient = withReadClient ? [] : [...SQLITE_READ_POOL_MODEL_OPERATIONS];
        for (const op of readsOnWriteClient) await callOperation(db.account, op);

        expect(await Promise.all(sent.map((entry) => entry.result))).toEqual([
            ...writeOperations.map((op) => `write:account.${op}`),
            ...[...WRITE_CLIENT_STATEMENT_METHODS].map((op) => `write:${op}`),
            ...readsOnWriteClient.map((op) => `write:account.${op}`),
        ]);
        expect(sent.map((entry) => entry.name)).toEqual([
            ...writeOperations.map((operation) => ({ kind: "model", model: "account", operation })),
            ...[...WRITE_CLIENT_STATEMENT_METHODS].map((method) => ({ kind: "client", method })),
            ...readsOnWriteClient.map((operation) => ({ kind: "model", model: "account", operation })),
        ]);
    });

    it("leaves read-pool reads out of the turns", async () => {
        const { sent, access } = turnRecorder();
        const db = routed(fakeClient("write"), fakeClient("read"), access);
        for (const op of SQLITE_READ_POOL_MODEL_OPERATIONS) {
            await expect(callOperation(db.account, op)).resolves.toBe(`read:account.${op}`);
        }
        expect(sent).toEqual([]);
    });

    it("names the caller of the statement, not the router", async () => {
        const { sent, access } = turnRecorder();
        const db = routed(fakeClient("write"), fakeClient("read"), access);
        async function publisherHeartbeat(): Promise<unknown> {
            return await db.account.updateMany();
        }
        await publisherHeartbeat();
        const firstFrame = sent[0]!.registration.stack?.split("\n").find((line) => line.trimStart().startsWith("at "));
        expect(firstFrame).toContain("publisherHeartbeat");
    });
});


describe("prefixSqliteReadPoolPrometheusMetrics", () => {
    it("prefixes sample, HELP and TYPE lines and leaves blank lines alone", () => {
        expect(prefixSqliteReadPoolPrometheusMetrics([
            "# HELP prisma_client_queries_wait Number of queries waiting",
            "# TYPE prisma_client_queries_wait gauge",
            "prisma_client_queries_wait 2",
            "prisma_client_queries_wait_histogram_ms_bucket{le=\"0\"} 0",
            "",
        ].join("\n"))).toBe([
            `# HELP ${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_client_queries_wait Number of queries waiting`,
            `# TYPE ${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_client_queries_wait gauge`,
            `${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_client_queries_wait 2`,
            `${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_client_queries_wait_histogram_ms_bucket{le="0"} 0`,
            "",
        ].join("\n"));
    });
});

describe("createSqliteReadConnections", () => {
    // A client of one connection whose reads stay in flight until released.
    function heldClient(tag: string) {
        const pending: Array<() => void> = [];
        const findMany = vi.fn(async () => {
            await new Promise<void>((resolve) => pending.push(resolve));
            return `${tag}:findMany`;
        });
        return {
            account: { findMany, fields: { id: "field" } },
            $connect: vi.fn(async () => {}),
            $disconnect: vi.fn(async () => {}),
            $metrics: {
                prometheus: vi.fn(async () => [
                    "# HELP prisma_pool_connections_open open",
                    "# TYPE prisma_pool_connections_open gauge",
                    "prisma_pool_connections_open 1",
                    "# HELP prisma_client_queries_duration_histogram_ms duration",
                    "# TYPE prisma_client_queries_duration_histogram_ms histogram",
                    `prisma_client_queries_duration_histogram_ms_bucket{le="1"} ${tag === "r0" ? 2 : 3}`,
                    `prisma_client_queries_duration_histogram_ms_sum ${tag === "r0" ? 0.5 : 1.5}`,
                    "",
                ].join("\n")),
                json: vi.fn(async () => ({
                    counters: [{ key: "prisma_client_queries_total", labels: {}, value: tag === "r0" ? 5 : 7, description: "" }],
                    gauges: [{ key: "prisma_pool_connections_open", labels: {}, value: 1, description: "" }],
                    histograms: [{
                        key: "prisma_client_queries_duration_histogram_ms",
                        labels: {},
                        value: { buckets: [[1, tag === "r0" ? 2 : 3], [5, 1]] as Array<[number, number]>, sum: 1, count: 3 },
                        description: "",
                    }],
                })),
            },
            releaseOne: () => pending.shift()?.(),
            findMany,
        };
    }

    function poolOptions(overrides: Partial<SqliteReadConnectionsOptions> = {}): SqliteReadConnectionsOptions {
        return {
            open: async () => {},
            isConnectionFailure: () => false,
            onUnhealthy: () => {},
            onReopenFailed: () => {},
            onReopened: () => {},
            ...overrides,
        };
    }

    async function flush(): Promise<void> {
        for (let i = 0; i < 5; i += 1) await Promise.resolve();
    }

    it("runs a read on a free connection, and queues it in order for the next to come free", async () => {
        const clients = [heldClient("r0"), heldClient("r1"), heldClient("r2")];
        const read = createSqliteReadConnections(clients, poolOptions()) as unknown as { account: { findMany: () => Promise<string>; fields: unknown } };
        const calls = () => clients.map((client) => client.findMany.mock.calls.length);
        const first = read.account.findMany();
        const second = read.account.findMany();
        const third = read.account.findMany();
        await flush();
        expect(calls()).toEqual([1, 1, 1]);
        const fourth = read.account.findMany();
        const fifth = read.account.findMany();
        await flush();
        expect(calls()).toEqual([1, 1, 1]);
        // Connection 2 comes free first: the oldest waiting read takes it, not busy connection 0.
        clients[2]!.releaseOne();
        await expect(third).resolves.toBe("r2:findMany");
        await flush();
        expect(calls()).toEqual([1, 1, 2]);
        clients[0]!.releaseOne();
        await expect(first).resolves.toBe("r0:findMany");
        await flush();
        expect(calls()).toEqual([2, 1, 2]);
        clients[2]!.releaseOne();
        clients[0]!.releaseOne();
        clients[1]!.releaseOne();
        await expect(fourth).resolves.toBe("r2:findMany");
        await expect(fifth).resolves.toBe("r0:findMany");
        await expect(second).resolves.toBe("r1:findMany");
        // With every connection free again, a read takes the lowest-numbered one.
        const sixth = read.account.findMany();
        await flush();
        expect(calls()).toEqual([3, 1, 2]);
        clients[0]!.releaseOne();
        await expect(sixth).resolves.toBe("r0:findMany");
        expect(read.account.fields).toEqual({ id: "field" });
    });

    it("frees a connection whose read fails", async () => {
        const clients = [heldClient("r0"), heldClient("r1")];
        clients[0]!.account.findMany = vi.fn(async () => { throw new Error("boom"); });
        const read = createSqliteReadConnections(clients, poolOptions()) as unknown as { account: { findMany: () => Promise<string> } };
        await expect(read.account.findMany()).rejects.toThrow("boom");
        const next = read.account.findMany();
        await flush();
        expect(clients[0]!.account.findMany).toHaveBeenCalledTimes(2);
        await expect(next).rejects.toThrow("boom");
    });

    it("takes a connection that fails outside a query out of rotation and reopens it after at least 60 s", async () => {
        vi.useFakeTimers();
        try {
            const clients = [heldClient("r0"), heldClient("r1")];
            const broken = vi.fn(async () => { throw new Error("engine gone"); });
            clients[0]!.account.findMany = broken;
            const opened: object[] = [];
            const events: string[] = [];
            const read = createSqliteReadConnections(clients, poolOptions({
                isConnectionFailure: () => true,
                open: async (client) => { opened.push(client); },
                onUnhealthy: (index) => events.push(`unhealthy ${index}`),
                onReopened: (index) => events.push(`reopened ${index}`),
            })) as unknown as { account: { findMany: () => Promise<string> } };
            await expect(read.account.findMany()).rejects.toThrow("engine gone");
            expect(events).toEqual(["unhealthy 0"]);
            // Connection 0 is skipped while connection 1 is healthy, even though 0 is the lowest-numbered.
            const second = read.account.findMany();
            await flush();
            expect(broken).toHaveBeenCalledTimes(1);
            clients[1]!.releaseOne();
            await expect(second).resolves.toBe("r1:findMany");
            // A read waits for healthy connection 1 rather than take unhealthy connection 0.
            const held = read.account.findMany();
            const queued = read.account.findMany();
            await flush();
            expect(broken).toHaveBeenCalledTimes(1);
            clients[1]!.releaseOne();
            await expect(held).resolves.toBe("r1:findMany");
            await flush();
            clients[1]!.releaseOne();
            await expect(queued).resolves.toBe("r1:findMany");
            await vi.advanceTimersByTimeAsync(SQLITE_READ_CONNECTION_REOPEN_FIRST_WAIT_MS - 1);
            expect(clients[0]!.$disconnect).not.toHaveBeenCalled();
            clients[0]!.account.findMany = clients[0]!.findMany;
            await vi.advanceTimersByTimeAsync(1);
            await flush();
            // The reopen disconnects the client, then opens it again with its PRAGMA.
            expect(clients[0]!.$disconnect).toHaveBeenCalledTimes(1);
            expect(opened).toEqual([clients[0]]);
            expect(events).toEqual(["unhealthy 0", "reopened 0"]);
            const afterReopen = read.account.findMany();
            await flush();
            clients[0]!.releaseOne();
            await expect(afterReopen).resolves.toBe("r0:findMany");
        } finally {
            vi.useRealTimers();
        }
    });

    it("keeps a connection whose read fails in its query", async () => {
        const clients = [heldClient("r0"), heldClient("r1")];
        clients[0]!.account.findMany = vi.fn(async () => { throw new Error("no such row"); });
        const onUnhealthy = vi.fn();
        const read = createSqliteReadConnections(clients, poolOptions({ isConnectionFailure: () => false, onUnhealthy })) as unknown as {
            account: { findMany: () => Promise<string> };
        };
        await expect(read.account.findMany()).rejects.toThrow("no such row");
        await expect(read.account.findMany()).rejects.toThrow("no such row");
        expect(onUnhealthy).not.toHaveBeenCalled();
    });

    it("uses unhealthy connections while none is healthy, and backs off each failed reopen", async () => {
        vi.useFakeTimers();
        try {
            const clients = [heldClient("r0")];
            clients[0]!.account.findMany = vi.fn(async () => { throw new Error("engine gone"); });
            const nextAttempts: number[] = [];
            const read = createSqliteReadConnections(clients, poolOptions({
                isConnectionFailure: () => true,
                open: async () => { throw new Error("still gone"); },
                onReopenFailed: (_index, _err, nextAttemptMs) => nextAttempts.push(nextAttemptMs),
            })) as unknown as { account: { findMany: () => Promise<string> }; $disconnect: () => Promise<void> };
            await expect(read.account.findMany()).rejects.toThrow("engine gone");
            // No healthy connection: the read runs on the unhealthy one rather than wait for its reopen.
            await expect(read.account.findMany()).rejects.toThrow("engine gone");
            await vi.advanceTimersByTimeAsync(60_000);
            await vi.advanceTimersByTimeAsync(120_000);
            await vi.advanceTimersByTimeAsync(240_000);
            await vi.advanceTimersByTimeAsync(480_000);
            await vi.advanceTimersByTimeAsync(960_000);
            await vi.advanceTimersByTimeAsync(960_000);
            expect(nextAttempts).toEqual([120_000, 240_000, 480_000, 960_000, 960_000, 960_000]);
            await read.$disconnect();
            const disconnects = clients[0]!.$disconnect.mock.calls.length;
            await vi.advanceTimersByTimeAsync(10 * 960_000);
            // After $disconnect, nothing reopens.
            expect(clients[0]!.$disconnect.mock.calls.length).toBe(disconnects);
        } finally {
            vi.useRealTimers();
        }
    });

    it("reopens a connection that a read holds when its reopen comes due, once the read releases it", async () => {
        vi.useFakeTimers();
        try {
            const clients = [heldClient("r0")];
            clients[0]!.account.findMany = vi.fn(async () => { throw new Error("engine gone"); });
            const read = createSqliteReadConnections(clients, poolOptions({ isConnectionFailure: () => true })) as unknown as {
                account: { findMany: () => Promise<string> };
            };
            await expect(read.account.findMany()).rejects.toThrow("engine gone");
            // The only connection is unhealthy, so the next read runs on it and holds it past the 60 s.
            clients[0]!.account.findMany = clients[0]!.findMany;
            const holding = read.account.findMany();
            await vi.advanceTimersByTimeAsync(SQLITE_READ_CONNECTION_REOPEN_FIRST_WAIT_MS);
            expect(clients[0]!.$disconnect).not.toHaveBeenCalled();
            clients[0]!.releaseOne();
            await expect(holding).resolves.toBe("r0:findMany");
            await vi.advanceTimersByTimeAsync(0);
            expect(clients[0]!.$disconnect).toHaveBeenCalledTimes(1);
        } finally {
            vi.useRealTimers();
        }
    });

    it("waits from 60 s and doubles to 16 minutes", () => {
        expect([0, 1, 2, 3, 4, 5, 9].map(sqliteReadConnectionReopenWaitMs))
            .toEqual([60_000, 120_000, 240_000, 480_000, 960_000, 960_000, 960_000]);
    });

    it("connects and disconnects every read connection", async () => {
        const clients = [heldClient("r0"), heldClient("r1"), heldClient("r2")];
        const read = createSqliteReadConnections(clients, poolOptions());
        await read.$connect();
        await read.$disconnect();
        for (const client of clients) {
            expect(client.$connect).toHaveBeenCalledTimes(1);
            expect(client.$disconnect).toHaveBeenCalledTimes(1);
        }
    });

    it("adds up the read connections' metrics, and db prefixes them once", async () => {
        const read = createSqliteReadConnections([heldClient("r0"), heldClient("r1"), heldClient("r0")], poolOptions());
        const db = routed(fakeClient("write"), read as unknown as FakeClient);
        const text = await db.$metrics.prometheus();
        expect(text).toContain(`\n${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_pool_connections_open 3\n`);
        expect(text).toContain(`\n${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_client_queries_duration_histogram_ms_bucket{le="1"} 7\n`);
        expect(text).toContain(`\n${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_client_queries_duration_histogram_ms_sum 2.5\n`);
        expect(text.match(new RegExp(`# TYPE ${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_pool_connections_open`, "g"))).toHaveLength(1);
        const json = await db.$metrics.json();
        expect(json.gauges).toEqual([
            expect.objectContaining({ key: "prisma_pool_connections_open", value: 1 }),
            expect.objectContaining({ key: `${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_pool_connections_open`, value: 3 }),
        ]);
        expect(json.counters).toEqual([
            expect.objectContaining({ key: "prisma_client_queries_total", value: 10 }),
            expect.objectContaining({ key: `${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_client_queries_total`, value: 17 }),
        ]);
        expect(json.histograms).toEqual([
            expect.objectContaining({
                key: `${SQLITE_READ_POOL_PROMETHEUS_PREFIX}prisma_client_queries_duration_histogram_ms`,
                value: { buckets: [[1, 7], [5, 3]], sum: 3, count: 9 },
            }),
        ]);
    });

    it("refuses an empty set of read connections", () => {
        expect(() => createSqliteReadConnections([], poolOptions())).toThrow(/at least one read connection/);
    });
});

describe("sumPrometheusExpositions", () => {
    it("keeps each family together with its HELP and TYPE once", () => {
        expect(sumPrometheusExpositions([
            "# HELP a A\n# TYPE a counter\na 1\n# HELP b B\n# TYPE b gauge\nb{x=\"1\"} 2\n",
            "# HELP a A\n# TYPE a counter\na 3\n# HELP b B\n# TYPE b gauge\nb{x=\"1\"} 4\nb{x=\"2\"} 5\n",
        ])).toBe("# HELP a A\n# TYPE a counter\na 4\n# HELP b B\n# TYPE b gauge\nb{x=\"1\"} 6\nb{x=\"2\"} 5\n");
        expect(sumPrometheusExpositions(["", ""])).toBe("");
    });
});
