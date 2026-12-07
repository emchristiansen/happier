import type { Tx } from '@/storage/inTx';

// For the December 2026 relay backlog, 500 IDs bound index updates and fit even SQLite builds with a 999-variable limit.
// Revisit using observed writer hold times if row sizes or indexes change.
export const SESSION_HISTORY_BATCH_SIZE = 500;

type HistoryTable = {
    findMany(args: {
        where: { sessionId: string };
        orderBy: { sessionId: 'asc' };
        select: { id: true };
        take: number;
    }): Promise<Array<{ id: string }>>;
    deleteMany(args: { where: { id: { in: string[] } } }): Promise<{ count: number }>;
};

export type HistoryBatch = { messages: number; reports: number };

type IdRow = { id: string };

async function deleteFullBatch(
    table: Pick<HistoryTable, 'deleteMany'>,
    rows: IdRow[],
): Promise<number | null> {
    if (rows.length < SESSION_HISTORY_BATCH_SIZE) return null;
    const { count } = await table.deleteMany({ where: { id: { in: rows.map(row => row.id) } } });
    return count;
}

// Ordering by the constrained key permits any matching rows from the session index.
// Each delete uses primary keys, so a retry starts from the rows that remain.
export async function deleteSessionHistoryBatch(tx: Tx, sessionId: string): Promise<HistoryBatch | null> {
    const history = {
        messages: tx.sessionMessage,
        reports: tx.usageReport,
        turns: tx.sessionTurn,
        mutations: tx.sessionTurnMutationReceipt,
        pending: tx.sessionPendingMessage,
        systemRecords: tx.sessionSystemRecord,
    } satisfies Record<string, HistoryTable>;

    for (const [kind, delegate] of Object.entries(history)) {
        const table: HistoryTable = delegate;
        const rows = await table.findMany({
            where: { sessionId }, orderBy: { sessionId: 'asc' }, select: { id: true }, take: SESSION_HISTORY_BATCH_SIZE,
        });
        const count = await deleteFullBatch(table, rows);
        if (count === null) continue;
        return { messages: kind === 'messages' ? count : 0, reports: kind === 'reports' ? count : 0 };
    }
    // Access logs grow per visit and cascade through their share when the session is removed.
    const page = { select: { id: true }, take: SESSION_HISTORY_BATCH_SIZE } as const;
    const privateLogs = await tx.sessionShareAccessLog.findMany({
        where: { sessionShare: { sessionId } }, orderBy: { sessionShareId: 'asc' }, ...page,
    });
    if (await deleteFullBatch(tx.sessionShareAccessLog, privateLogs) !== null) return { messages: 0, reports: 0 };
    const publicLogs = await tx.publicShareAccessLog.findMany({
        where: { publicShare: { sessionId } }, orderBy: { publicShareId: 'asc' }, ...page,
    });
    if (await deleteFullBatch(tx.publicShareAccessLog, publicLogs) !== null) return { messages: 0, reports: 0 };
    return null;
}
