import { describe, expect, it, vi } from "vitest";

import type { SqliteStatementName } from "./sqliteWriteTurns";
import { timeTransactionStatements } from "./timedTransactionClient";

function recordingTurns() {
    const timed: SqliteStatementName[] = [];
    return {
        timed,
        turns: {
            timeStatement: async <T>(statement: SqliteStatementName, run: () => PromiseLike<T> | T): Promise<T> => {
                timed.push(statement);
                return await run();
            },
        },
    };
}

function fakeTransactionClient() {
    return {
        session: {
            update: vi.fn(async (args: unknown) => ({ updated: args })),
            fields: { id: "field" },
        },
        $queryRawUnsafe: vi.fn(async (sql: string) => [sql]),
        $on: vi.fn(() => "not a statement"),
    };
}

describe("timeTransactionStatements", () => {
    it("times model operations and raw statements by name, with their own arguments and results", async () => {
        const { timed, turns } = recordingTurns();
        const tx = fakeTransactionClient();
        const timedTx = timeTransactionStatements(tx, turns);

        await expect(timedTx.session.update({ where: { id: "s1" } })).resolves.toEqual({ updated: { where: { id: "s1" } } });
        await expect(timedTx.$queryRawUnsafe("SELECT 1")).resolves.toEqual(["SELECT 1"]);

        expect(timed).toEqual([
            { kind: "model", model: "session", operation: "update" },
            { kind: "client", method: "$queryRawUnsafe" },
        ]);
    });

    it("leaves other properties alone and writes assignments through to the client", () => {
        const { timed, turns } = recordingTurns();
        const tx = fakeTransactionClient();
        const timedTx = timeTransactionStatements(tx, turns);
        const marker = Symbol("after-commit callbacks");

        expect(timedTx.session.fields).toEqual({ id: "field" });
        expect(timedTx.$on()).toBe("not a statement");
        (timedTx as Record<symbol, unknown>)[marker] = ["callback"];
        expect((tx as Record<symbol, unknown>)[marker]).toEqual(["callback"]);
        expect((timedTx as Record<symbol, unknown>)[marker]).toEqual(["callback"]);
        expect(timed).toEqual([]);
    });
});
