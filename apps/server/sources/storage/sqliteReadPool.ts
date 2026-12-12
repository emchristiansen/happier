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
 * How long a read connection that failed outside a query stays out of rotation before the pool first
 * tries to reopen it: 60 s, the floor Eric set on 2026-12-09 for any timeout we choose ("let's make the
 * timeout at least 60 seconds"). Each failed reopen doubles the wait, up to the ceiling below, so a
 * client that stays broken costs one reopen attempt per ceiling and never a burst of retries.
 */
export const SQLITE_READ_CONNECTION_REOPEN_FIRST_WAIT_MS = 60_000;
/** The longest wait between reopen attempts of a read connection: 16 minutes (60 s doubled four times). */
export const SQLITE_READ_CONNECTION_REOPEN_MAX_WAIT_MS = 16 * 60_000;

/** The wait before reopen attempt `failedAttempts` (0 for the first) of a read connection. */
export function sqliteReadConnectionReopenWaitMs(failedAttempts: number): number {
    return Math.min(SQLITE_READ_CONNECTION_REOPEN_FIRST_WAIT_MS * 2 ** failedAttempts, SQLITE_READ_CONNECTION_REOPEN_MAX_WAIT_MS);
}

/**
 * What the read pool needs from its owner beyond the clients.
 * - `open` sets a client's per-connection state (its `cache_size`) on the connection it opens; the pool
 *   runs it when it reopens a client, after `$disconnect`, so the new connection carries the PRAGMA.
 * - `isConnectionFailure` says whether a failed read failed in its client or connection rather than in its
 *   query; such a failure takes the client out of rotation until it reopens. A query error leaves it in.
 * - The three callbacks report those events.
 */
export type SqliteReadConnectionsOptions = Readonly<{
    open: (client: object) => Promise<void>;
    isConnectionFailure: (err: unknown) => boolean;
    onUnhealthy: (index: number, err: unknown) => void;
    onReopenFailed: (index: number, err: unknown, nextAttemptMs: number) => void;
    onReopened: (index: number) => void;
}>;

type ReadConnectionState =
    | Readonly<{ kind: "healthy" }>
    /** Out of rotation; `timer` starts the next reopen attempt, the `failedAttempts`-th. */
    | Readonly<{ kind: "unhealthy"; failedAttempts: number; timer: ReturnType<typeof setTimeout> }>
    /** Its reopen is due but a read still holds it (every client was unhealthy); it reopens on release. */
    | Readonly<{ kind: "reopen-due"; failedAttempts: number }>
    /** Held by its reopen. */
    | Readonly<{ kind: "reopening"; failedAttempts: number }>;

/**
 * The read client `db` routes allow-listed reads to: one client in front of the read connections, each
 * a client of one connection. Like a pool, it runs a read on a free connection (the lowest-numbered
 * free one) and otherwise queues it, first come first served, for the next connection to come free, so
 * a read never waits behind a slow one while another connection is idle. `$connect` and `$disconnect`
 * reach every connection; `$metrics` adds up their metrics.
 *
 * A read that fails in its connection (see `SqliteReadConnectionsOptions.isConnectionFailure`) marks its
 * connection unhealthy: reads skip it while any connection is healthy, and the pool reopens it in the
 * background (`$disconnect`, then `open`) after a back-off that starts at 60 s and doubles to 16 minutes.
 * Only a reopen makes it healthy again, since a client that reconnected by itself would have lost its
 * PRAGMA. While no connection is healthy, reads use the unhealthy ones rather than wait for a reopen.
 *
 * A read starts as soon as it has a connection and returns a plain promise, not Prisma's lazy one, as
 * `in-write-turn` statements do (`WriteConnectionAccess`). So, on an allow-listed read made through `db`
 * outside a transaction, the fluent relation API (`db.x.findUnique(...).relation()`) does not exist, and
 * the read cannot be an element of a batch `$transaction([...])`: use `include` or `select`, or read
 * inside an interactive transaction. apps/server had no such use when this was written (2026-12-11).
 */
export type SqliteReadConnections = Readonly<{ $connect: () => Promise<void>; $disconnect: () => Promise<void> }>;

export function createSqliteReadConnections(
    clients: readonly object[],
    options: SqliteReadConnectionsOptions,
): SqliteReadConnections {
    const first = clients[0];
    if (first === undefined) throw new Error("A SQLite read pool needs at least one read connection");
    const states: ReadConnectionState[] = clients.map(() => ({ kind: "healthy" }));
    // Free connections in ascending order, and reads waiting for one, oldest first.
    const free: number[] = clients.map((_client, index) => index);
    const waiting: Array<(index: number) => void> = [];
    let closed = false;

    // The lowest-numbered free healthy connection; while none is healthy, the lowest-numbered free one.
    function takeFree(): number | undefined {
        const healthyPosition = free.findIndex((index) => states[index]!.kind === "healthy");
        if (healthyPosition >= 0) return free.splice(healthyPosition, 1)[0];
        if (states.some((state) => state.kind === "healthy")) return undefined;
        return free.shift();
    }

    function dispatch(): void {
        while (waiting.length > 0) {
            const index = takeFree();
            if (index === undefined) return;
            waiting.shift()!(index);
        }
    }

    function putFree(index: number): void {
        free.push(index);
        free.sort((a, b) => a - b);
        dispatch();
    }

    function acquire(): Promise<number> {
        const index = waiting.length === 0 ? takeFree() : undefined;
        if (index !== undefined) return Promise.resolve(index);
        return new Promise((resolve) => waiting.push(resolve));
    }

    function release(index: number): void {
        const state = states[index]!;
        if (state.kind === "reopen-due" && !closed) {
            reopen(index, state.failedAttempts);
            return;
        }
        putFree(index);
    }

    // A reporting callback that throws must not change what the pool does.
    function report(callback: () => void): void {
        try {
            callback();
        } catch {
            // The report is lost; the pool's state is already decided.
        }
    }

    function scheduleReopen(index: number, failedAttempts: number): number {
        const waitMs = sqliteReadConnectionReopenWaitMs(failedAttempts);
        const timer = setTimeout(() => {
            if (closed) return;
            const position = free.indexOf(index);
            if (position < 0) {
                states[index] = { kind: "reopen-due", failedAttempts };
                return;
            }
            free.splice(position, 1);
            reopen(index, failedAttempts);
        }, waitMs);
        timer.unref?.();
        states[index] = { kind: "unhealthy", failedAttempts, timer };
        return waitMs;
    }

    function markUnhealthy(index: number, err: unknown): void {
        if (closed || states[index]!.kind !== "healthy") return;
        scheduleReopen(index, 0);
        report(() => options.onUnhealthy(index, err));
    }

    function reopen(index: number, failedAttempts: number): void {
        states[index] = { kind: "reopening", failedAttempts };
        const client = clients[index]!;
        void (async () => {
            try {
                await (Reflect.get(client, "$disconnect") as () => Promise<void>).call(client);
                await options.open(client);
                if (!closed) states[index] = { kind: "healthy" };
            } catch (err) {
                if (!closed) {
                    const nextAttemptMs = scheduleReopen(index, failedAttempts + 1);
                    report(() => options.onReopenFailed(index, err, nextAttemptMs));
                }
                return;
            } finally {
                // Back in the free list whatever happened, so no reopen ever loses a connection.
                if (!closed) putFree(index);
            }
            if (closed) {
                // The pool closed during the reopen, which may have connected the client again.
                await (Reflect.get(client, "$disconnect") as () => Promise<void>).call(client).catch(() => {});
                return;
            }
            report(() => options.onReopened(index));
        })();
    }

    async function runOnFreeConnection(statement: (client: object) => unknown): Promise<unknown> {
        const index = await acquire();
        try {
            return await statement(clients[index]!);
        } catch (err) {
            if (options.isConnectionFailure(err)) markUnhealthy(index, err);
            throw err;
        } finally {
            release(index);
        }
    }

    function stopReopening(): void {
        closed = true;
        for (const state of states) if (state.kind === "unhealthy") clearTimeout(state.timer);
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
            if (prop === "$connect") return async () => await runOnAll(clients, prop);
            if (prop === "$disconnect") {
                return async () => {
                    stopReopening();
                    await runOnAll(clients, prop);
                };
            }
            if (prop === "$metrics") return sumMetrics(clients.map((client) => Reflect.get(client, "$metrics") as PrismaMetricsApi));
            const value = Reflect.get(first, prop);
            if (isModelDelegateProperty(prop, value)) return modelDelegate(prop, value);
            return undefined;
        },
    });
}
