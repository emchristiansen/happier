/**
 * Optional SQLite read pool beside the single write connection.
 *
 * With one Prisma connection (the server-light default), every statement shares that connection, so
 * a plain read waits behind any open interactive transaction. Raising the connection limit of the one
 * client does not fix that safely: Prisma opens SQLite interactive transactions with BEGIN IMMEDIATE,
 * so a second transaction then waits for the write lock inside SQLite's busy handler, where neither
 * `maxWait`, the transaction `timeout` nor an inTx deadline bounds the wait. Per-connection PRAGMAs
 * (`synchronous`, `journal_size_limit`) would also reach only one pooled connection.
 *
 * Instead, the write client keeps exactly one connection, and so keeps today's queueing, `maxWait`
 * / P2028 acquisition errors and deadline arithmetic for every write. A second client, created only
 * when HAPPIER_SQLITE_READ_POOL_SIZE is set, serves the allow-listed model read operations issued
 * outside a transaction. Anything not on the allow-list (writes, raw SQL, `$transaction`, and every
 * operation on a transaction client) stays on the write connection.
 *
 * The read connections are N clients of one connection each, not one client with a pool of N, so that
 * a per-connection PRAGMA set when a client opens reaches its one connection and stays on it: Prisma's
 * pool keeps idle connections in a stack and hands out the most recent, so a PRAGMA sent to a pooled
 * client reaches whichever connection is on top. `cache_size` is set this way (sqlitePageCache.ts).
 * Each read runs on a free read connection, or waits in order for the next to come free.
 */

import { readPrismaSqliteConnectionParams } from "@happier-dev/cli-common/firstPartyRuntime";

import type { SqliteStatementName } from "./sqliteWriteTurns";

export const SQLITE_READ_POOL_SIZE_ENV = "HAPPIER_SQLITE_READ_POOL_SIZE";
const SQLITE_READ_POOL_SIZE_MAX = 64;

export type SqliteReadPoolConfig =
    | Readonly<{ kind: "disabled" }>
    | Readonly<{ kind: "enabled"; connectionLimit: number }>;

export function resolveSqliteReadPoolConfigFromEnv(env: NodeJS.ProcessEnv): SqliteReadPoolConfig {
    const raw = String(env[SQLITE_READ_POOL_SIZE_ENV] ?? "").trim();
    if (!raw) return { kind: "disabled" };
    const parsed = /^\d+$/.test(raw) ? Number.parseInt(raw, 10) : Number.NaN;
    if (!Number.isSafeInteger(parsed) || parsed < 1 || parsed > SQLITE_READ_POOL_SIZE_MAX) {
        throw new Error(
            `Invalid ${SQLITE_READ_POOL_SIZE_ENV}: ${raw} (expected a whole number of read connections from 1 to ${SQLITE_READ_POOL_SIZE_MAX}, or unset for no read pool)`,
        );
    }
    return { kind: "enabled", connectionLimit: parsed };
}

type SplitDatabaseUrl = Readonly<{ base: string; searchParams: URLSearchParams }>;

function splitDatabaseUrl(databaseUrl: string): SplitDatabaseUrl {
    // Prisma consumes the file payload as a native path, including literal hashes.
    const queryIndex = databaseUrl.indexOf("?");
    return {
        base: queryIndex >= 0 ? databaseUrl.slice(0, queryIndex) : databaseUrl,
        searchParams: readPrismaSqliteConnectionParams(databaseUrl),
    };
}

/** A read client's URL: the write URL with only `connection_limit` replaced (1 for each read connection). */
export function renderSqliteReadPoolDatabaseUrl(databaseUrl: string, connectionLimit: number): string {
    const { base, searchParams } = splitDatabaseUrl(databaseUrl);
    searchParams.set("connection_limit", String(connectionLimit));
    return `${base}?${searchParams.toString()}`;
}

/**
 * A read pool is only sound beside exactly one write connection; refuse anything else at startup.
 * Prisma honours the last of repeated URL parameters while URLSearchParams.get returns the first, so
 * the URL must carry exactly one connection_limit, and it must be 1.
 */
export function requireSingleSqliteWriteConnection(databaseUrl: string): void {
    const found = splitDatabaseUrl(databaseUrl).searchParams.getAll("connection_limit");
    if (found.length !== 1 || found[0]!.trim() !== "1") {
        const described = found.length === 0
            ? "no connection_limit"
            : found.map((value) => `connection_limit=${value}`).join(" and ");
        throw new Error(
            `${SQLITE_READ_POOL_SIZE_ENV} requires DATABASE_URL to set exactly one connection_limit=1 for the write connection (found: ${described})`,
        );
    }
}

/** Model operations that only read. Everything else goes to the write connection. */
export const SQLITE_READ_POOL_MODEL_OPERATIONS: ReadonlySet<string> = new Set([
    "findUnique",
    "findUniqueOrThrow",
    "findFirst",
    "findFirstOrThrow",
    "findMany",
    "count",
    "aggregate",
    "groupBy",
]);

export const SQLITE_READ_POOL_PROMETHEUS_PREFIX = "happier_sqlite_read_pool_";

/** Renames every series in a Prometheus text exposition so read-pool metrics cannot collide. */
export function prefixSqliteReadPoolPrometheusMetrics(text: string): string {
    return text
        .split("\n")
        .map((line) => {
            const comment = /^# (HELP|TYPE) /.exec(line);
            if (comment) return `${comment[0]}${SQLITE_READ_POOL_PROMETHEUS_PREFIX}${line.slice(comment[0].length)}`;
            if (line.trim() === "" || line.startsWith("#")) return line;
            return `${SQLITE_READ_POOL_PROMETHEUS_PREFIX}${line}`;
        })
        .join("\n");
}

type PrismaMetric = Readonly<{ key: string }>;
type PrismaMetricsJson = Readonly<{
    counters: readonly PrismaMetric[];
    gauges: readonly PrismaMetric[];
    histograms: readonly PrismaMetric[];
}>;
type PrismaMetricsApi = Readonly<{
    json: (options?: unknown) => Promise<PrismaMetricsJson>;
    prometheus: (options?: unknown) => Promise<string>;
}>;

function prefixMetricKeys<T extends PrismaMetric>(metrics: readonly T[]): T[] {
    return metrics.map((metric) => ({ ...metric, key: `${SQLITE_READ_POOL_PROMETHEUS_PREFIX}${metric.key}` }));
}

function combineMetrics(write: PrismaMetricsApi, read: PrismaMetricsApi): PrismaMetricsApi {
    return {
        json: async (options?: unknown) => {
            const [writeMetrics, readMetrics] = await Promise.all([write.json(options), read.json(options)]);
            return {
                counters: [...writeMetrics.counters, ...prefixMetricKeys(readMetrics.counters)],
                gauges: [...writeMetrics.gauges, ...prefixMetricKeys(readMetrics.gauges)],
                histograms: [...writeMetrics.histograms, ...prefixMetricKeys(readMetrics.histograms)],
            };
        },
        prometheus: async (options?: unknown) => {
            const [writeText, readText] = await Promise.all([write.prometheus(options), read.prometheus(options)]);
            const separator = writeText === "" || writeText.endsWith("\n") ? "" : "\n";
            return `${writeText}${separator}${prefixSqliteReadPoolPrometheusMetrics(readText)}`;
        },
    };
}

function bindIfFunction(value: unknown, owner: object): unknown {
    return typeof value === "function" ? value.bind(owner) : value;
}

function isModelDelegateProperty(prop: string | symbol, value: unknown): prop is string {
    return typeof prop === "string"
        && !prop.startsWith("$")
        && !prop.startsWith("_")
        && value !== null
        && typeof value === "object";
}

/**
 * How `db` sends a statement to the write client. `direct` hands out the client's own methods
 * (Postgres, MySQL and PGlite, whose pools hold more than one connection). `in-write-turn` runs each
 * statement through the SQLite write turns, so it waits for its place like every other writer
 * (`runOnSqliteWriteConnection` in sqliteWriteTurns.ts).
 *
 * With `in-write-turn`, a statement made outside any turn starts at once and is a plain promise, not
 * Prisma's lazy one: build the statements of a batch `$transaction([...])` inside the turn that runs
 * it, and do not create a statement you will not await.
 */
export type WriteConnectionAccess =
    | Readonly<{ kind: "direct" }>
    | Readonly<{
        kind: "in-write-turn";
        run: (statement: () => unknown, registration: Error, name: SqliteStatementName) => unknown;
    }>;

/** The client methods, beside the model delegates, that send statements to the connection. */
export const WRITE_CLIENT_STATEMENT_METHODS: ReadonlySet<string> = new Set([
    "$executeRaw",
    "$executeRawUnsafe",
    "$queryRaw",
    "$queryRawUnsafe",
    "$transaction",
]);

function onWriteConnection(
    value: unknown,
    owner: object,
    access: WriteConnectionAccess,
    name: SqliteStatementName,
): unknown {
    if (typeof value !== "function") return value;
    const bound = (value as (...args: unknown[]) => unknown).bind(owner);
    if (access.kind === "direct") return bound;
    const run = access.run;
    const inWriteTurn = (...args: unknown[]): unknown => {
        // Names the caller in the write-connection diagnostics; the runtime formats it only if read.
        const registration = new Error("write connection statement");
        Error.captureStackTrace(registration, inWriteTurn);
        return run(() => bound(...args), registration, name);
    };
    return inWriteTurn;
}

function routeModelDelegate(
    model: string,
    writeDelegate: object,
    readDelegate: object | null,
    access: WriteConnectionAccess,
): object {
    // A plain target, so the traps below decide every lookup; assignments (test doubles) land on the
    // write client's delegate, exactly as they did before the read pool existed.
    return new Proxy({}, {
        get: (_target, operation) => {
            if (readDelegate !== null && typeof operation === "string" && SQLITE_READ_POOL_MODEL_OPERATIONS.has(operation)) {
                return bindIfFunction(Reflect.get(readDelegate, operation), readDelegate);
            }
            const name: SqliteStatementName = { kind: "model", model, operation: String(operation) };
            return onWriteConnection(Reflect.get(writeDelegate, operation), writeDelegate, access, name);
        },
        set: (_target, operation, value) => Reflect.set(writeDelegate, operation, value),
    });
}

type RoutedDelegate = Readonly<{ readDelegate: object | null; access: WriteConnectionAccess; routed: object }>;

const routedDelegateCache = new WeakMap<object, RoutedDelegate>();

async function runOnBoth(write: object, read: object, method: "$connect" | "$disconnect"): Promise<void> {
    const results = await Promise.allSettled([
        (Reflect.get(write, method) as () => Promise<void>).call(write),
        (Reflect.get(read, method) as () => Promise<void>).call(read),
    ]);
    const failure = results.find((result): result is PromiseRejectedResult => result.status === "rejected");
    if (failure) throw failure.reason;
}

/**
 * What the `db` proxy hands out for `prop`. With no read client and `direct` write access this is
 * the write client's own property (functions bound), which is the behaviour before the read pool
 * and the statement turns existed.
 */
export function routeSqliteDbProperty(params: Readonly<{
    write: object;
    read: object | null;
    writeAccess: WriteConnectionAccess;
    prop: string | symbol;
}>): unknown {
    const { write, read, writeAccess, prop } = params;
    const value = Reflect.get(write, prop);

    if (read !== null && (prop === "$connect" || prop === "$disconnect")) {
        return async () => await runOnBoth(write, read, prop);
    }
    if (read !== null && prop === "$metrics") {
        return combineMetrics(value as PrismaMetricsApi, Reflect.get(read, prop) as PrismaMetricsApi);
    }
    if (isModelDelegateProperty(prop, value)) {
        const candidate = read === null ? null : Reflect.get(read, prop);
        const readDelegate = candidate !== null && typeof candidate === "object" ? candidate : null;
        if (readDelegate === null && writeAccess.kind === "direct") return value;
        const cached = routedDelegateCache.get(value);
        if (cached !== undefined && cached.readDelegate === readDelegate && cached.access === writeAccess) return cached.routed;
        const routed = routeModelDelegate(prop, value, readDelegate, writeAccess);
        routedDelegateCache.set(value, { readDelegate, access: writeAccess, routed });
        return routed;
    }
    if (typeof prop === "string" && WRITE_CLIENT_STATEMENT_METHODS.has(prop)) {
        return onWriteConnection(value, write, writeAccess, { kind: "client", method: prop });
    }
    return bindIfFunction(value, write);
}

type PrismaMetricValue = number | Readonly<{ buckets: ReadonlyArray<readonly [number, number]>; sum: number; count: number }>;
type PrismaMetricEntry = Readonly<{ key: string; labels?: Readonly<Record<string, string>>; value?: PrismaMetricValue }>;

function seriesKey(metric: PrismaMetricEntry): string {
    const labels = Object.entries(metric.labels ?? {}).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return JSON.stringify([metric.key, labels]);
}

function addMetricValues(a: PrismaMetricValue | undefined, b: PrismaMetricValue | undefined): PrismaMetricValue | undefined {
    if (typeof a === "number" && typeof b === "number") return a + b;
    if (a === undefined || typeof a === "number" || b === undefined || typeof b === "number") return a ?? b;
    const counts = new Map<number, number>();
    for (const [le, count] of [...a.buckets, ...b.buckets]) counts.set(le, (counts.get(le) ?? 0) + count);
    return {
        buckets: [...counts.entries()].sort(([x], [y]) => x - y).map(([le, count]) => [le, count] as const),
        sum: a.sum + b.sum,
        count: a.count + b.count,
    };
}

/** Adds up the same series across clients, in first-seen order. */
function sumMetricEntries<T extends PrismaMetricEntry>(lists: readonly (readonly T[])[]): T[] {
    const summed = new Map<string, T>();
    for (const list of lists) {
        for (const metric of list) {
            const key = seriesKey(metric);
            const seen = summed.get(key);
            summed.set(key, seen === undefined ? metric : ({ ...seen, value: addMetricValues(seen.value, metric.value) } as T));
        }
    }
    return [...summed.values()];
}

/**
 * Adds up Prometheus text expositions from several clients: each sample is the sum of the same series
 * across them, and each metric family keeps its HELP and TYPE lines once, followed by all its samples.
 */
export function sumPrometheusExpositions(texts: readonly string[]): string {
    type Family = { comments: string[]; samples: Map<string, number> };
    const families = new Map<string, Family>();
    const familyOf = (name: string): Family => {
        const found = families.get(name);
        if (found) return found;
        const created: Family = { comments: [], samples: new Map() };
        families.set(name, created);
        return created;
    };
    for (const text of texts) {
        let current: Family | null = null;
        for (const line of text.split("\n")) {
            if (line.trim() === "") continue;
            const comment = /^# (?:HELP|TYPE) (\S+)/.exec(line);
            if (comment) {
                current = familyOf(comment[1]!);
                if (!current.comments.includes(line)) current.comments.push(line);
                continue;
            }
            if (line.startsWith("#")) continue;
            const separator = line.lastIndexOf(" ");
            const series = line.slice(0, separator);
            const value = Number(line.slice(separator + 1));
            const family = current ?? familyOf(series.replace(/\{.*$/, ""));
            family.samples.set(series, (family.samples.get(series) ?? 0) + value);
        }
    }
    const lines: string[] = [];
    for (const family of families.values()) {
        lines.push(...family.comments);
        for (const [series, value] of family.samples) lines.push(`${series} ${value}`);
    }
    return lines.length === 0 ? "" : `${lines.join("\n")}\n`;
}

function sumMetrics(apis: readonly PrismaMetricsApi[]): PrismaMetricsApi {
    return {
        json: async (options?: unknown) => {
            const all = await Promise.all(apis.map(async (api) => await api.json(options)));
            return {
                counters: sumMetricEntries(all.map((metrics) => metrics.counters)),
                gauges: sumMetricEntries(all.map((metrics) => metrics.gauges)),
                histograms: sumMetricEntries(all.map((metrics) => metrics.histograms)),
            };
        },
        prometheus: async (options?: unknown) =>
            sumPrometheusExpositions(await Promise.all(apis.map(async (api) => await api.prometheus(options)))),
    };
}

async function runOnAll(clients: readonly object[], method: "$connect" | "$disconnect"): Promise<void> {
    const results = await Promise.allSettled(
        clients.map(async (client) => await (Reflect.get(client, method) as () => Promise<void>).call(client)),
    );
    const failure = results.find((result): result is PromiseRejectedResult => result.status === "rejected");
    if (failure) throw failure.reason;
}

/**
 * The read client `db` routes allow-listed reads to: one client in front of the read connections, each
 * a client of one connection. Like a pool, it runs a read on a free connection (the lowest-numbered
 * free one) and otherwise queues it, first come first served, for the next connection to come free, so
 * a read never waits behind a slow one while another connection is idle. A read starts as soon as it
 * has a connection, as a plain promise. `$connect` and `$disconnect` reach every connection; `$metrics`
 * adds up their metrics.
 */
export type SqliteReadConnections = Readonly<{ $connect: () => Promise<void>; $disconnect: () => Promise<void> }>;

export function createSqliteReadConnections(clients: readonly object[]): SqliteReadConnections {
    const first = clients[0];
    if (first === undefined) throw new Error("A SQLite read pool needs at least one read connection");
    // Free connections in ascending order, and reads waiting for one, oldest first.
    const free: number[] = clients.map((_client, index) => index);
    const waiting: Array<(index: number) => void> = [];

    function acquire(): Promise<number> {
        const index = free.shift();
        if (index !== undefined) return Promise.resolve(index);
        return new Promise((resolve) => waiting.push(resolve));
    }

    function release(index: number): void {
        const next = waiting.shift();
        if (next) {
            next(index);
            return;
        }
        free.push(index);
        free.sort((a, b) => a - b);
    }

    async function runOnFreeConnection(statement: (client: object) => unknown): Promise<unknown> {
        const index = await acquire();
        try {
            return await statement(clients[index]!);
        } finally {
            release(index);
        }
    }

    const delegates = new Map<string, object>();
    function modelDelegate(model: string, template: object): object {
        const cached = delegates.get(model);
        if (cached) return cached;
        const delegate = new Proxy({}, {
            get: (_target, operation) => {
                const value = Reflect.get(template, operation);
                if (typeof value !== "function") return value;
                return async (...args: unknown[]) => await runOnFreeConnection((client) => {
                    const target = Reflect.get(client, model) as object;
                    return Reflect.apply(Reflect.get(target, operation) as (...a: unknown[]) => unknown, target, args);
                });
            },
        });
        delegates.set(model, delegate);
        return delegate;
    }

    return new Proxy({} as SqliteReadConnections, {
        get: (_target, prop) => {
            if (prop === "$connect" || prop === "$disconnect") return async () => await runOnAll(clients, prop);
            if (prop === "$metrics") return sumMetrics(clients.map((client) => Reflect.get(client, "$metrics") as PrismaMetricsApi));
            const value = Reflect.get(first, prop);
            if (isModelDelegateProperty(prop, value)) return modelDelegate(prop, value);
            return undefined;
        },
    });
}
