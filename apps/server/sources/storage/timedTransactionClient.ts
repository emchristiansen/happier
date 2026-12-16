import type { SqliteStatementName, SqliteWriteTurns } from "@/storage/sqliteWriteTurns";

/** The transaction-client methods, beside the model delegates, that send statements. */
const TRANSACTION_STATEMENT_METHODS: ReadonlySet<string> = new Set([
    "$executeRaw",
    "$executeRawUnsafe",
    "$queryRaw",
    "$queryRawUnsafe",
]);

function isModelDelegate(prop: string | symbol, value: unknown): prop is string {
    return typeof prop === "string"
        && !prop.startsWith("$")
        && !prop.startsWith("_")
        && value !== null
        && typeof value === "object";
}

function timed(
    value: unknown,
    owner: object,
    name: SqliteStatementName,
    turns: Pick<SqliteWriteTurns, "timeStatement">,
): unknown {
    if (typeof value !== "function") return value;
    const statement = value as (...args: unknown[]) => unknown;
    return (...args: unknown[]) => turns.timeStatement(name, () => statement.apply(owner, args) as PromiseLike<unknown>);
}

/**
 * The transaction client an `inTx` body receives on SQLite: the same client, with each statement
 * timed against the write turn (`SqliteWriteTurns.timeStatement`), so the write-connection
 * diagnostics can name a slow statement by model and operation. Everything else, assignments
 * included (`afterTx` keeps its callbacks on the client), reaches the client unchanged.
 *
 * A timed statement starts when it is called and is a plain promise, not Prisma's lazy one; inside an
 * interactive transaction every statement is awaited where it is made, so nothing relies on the laziness.
 */
export function timeTransactionStatements<Tx extends object>(
    tx: Tx,
    turns: Pick<SqliteWriteTurns, "timeStatement">,
): Tx {
    // Plain targets, so the traps decide every lookup whatever Prisma's own client declares.
    return new Proxy({} as Tx, {
        get: (_target, prop) => {
            const target = tx;
            const value = Reflect.get(target, prop);
            if (isModelDelegate(prop, value)) {
                const delegate = value as object;
                return new Proxy({}, {
                    get: (_delegateTarget, operation) => timed(
                        Reflect.get(delegate, operation),
                        delegate,
                        { kind: "model", model: prop, operation: String(operation) },
                        turns,
                    ),
                });
            }
            if (typeof prop === "string" && TRANSACTION_STATEMENT_METHODS.has(prop)) {
                return timed(value, target, { kind: "client", method: prop }, turns);
            }
            return typeof value === "function" ? (value as (...args: unknown[]) => unknown).bind(target) : value;
        },
        set: (_target, prop, value) => Reflect.set(tx, prop, value),
    });
}
