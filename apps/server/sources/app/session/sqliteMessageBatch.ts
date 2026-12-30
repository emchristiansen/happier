import type { Prisma } from "@prisma/client";

import { markAccountChanged, reserveAccountCursors } from "@/app/changes/markAccountChanged";
import { participantIds } from "@/app/share/sessionParticipants";
import { inTx, type Tx } from "@/storage/inTx";
import { isPrismaErrorCode } from "@/storage/prisma";
import type { SessionParticipantCursor } from "./changeTracking/markSessionParticipantsChanged";
import type { CreateSessionMessageResult } from "./sessionWriteService";

// Cap the work a claim can wait behind even if every request targets a different session.
// One event-loop tick coalesces a burst without a timer or a minimum batch size.
const MAX_MESSAGES_PER_TURN = 16;
const MAX_BATCH_BYTES = 1024 * 1024; // Avoid combining large transcripts. A larger single message runs alone.

type Projection = {
    updatedAt: Date;
    seq: number;
    unreadSince?: Date | null;
    lastViewedSessionSeq?: number | null;
    latestReadyEventSeq?: number;
    latestReadyEventAt?: Date;
    meaningfulActivityAt?: Date;
    cloudCopyLeftAt: null;
};
type SessionState = {
    guards: Prisma.SessionWhereInput[];
    projection?: Projection;
};
type Change = { changedAt: Date; sessionId: string; hint: unknown; cursors: SessionParticipantCursor[] };
class StaleSnapshot extends Error {}

function createMessageBatch() {
    const sessions = new Map<string, SessionState>();
    const changes: Change[] = [];

    function guard(sessionId: string, where: Prisma.SessionWhereInput): SessionState {
        let state = sessions.get(sessionId);
        if (!state) {
            state = { guards: [] };
            sessions.set(sessionId, state);
        }
        state.guards.push(where);
        return state;
    }

    // Only appends update Session.updatedAt. Replays and corrections still need guards,
    // but must not move a previous append past another session.
    function project(sessionId: string, projection: Omit<Projection, "updatedAt">, updatedAt: Date) {
        const state = sessions.get(sessionId)!;
        state.projection = { ...projection, updatedAt };
        sessions.delete(sessionId);
        sessions.set(sessionId, state);
    }

    function changed(sessionId: string, hint: unknown, changedAt: Date): SessionParticipantCursor[] {
        const cursors: SessionParticipantCursor[] = [];
        changes.push({ sessionId, hint, cursors, changedAt });
        return cursors;
    }

    async function flush(tx: Tx) {
        const participants = new Map<string, string[]>();
        const select = { accountId: true, shares: { select: { sharedWithUserId: true } } } as const;
        for (const [id, state] of sessions) {
            const where = { id, AND: state.guards };
            // Validate every publisher and badge input at the write boundary. Replays and
            // corrections may have no Session update, but still require the same authority.
            try {
                const row = state.projection
                    ? await tx.session.update({ where, data: state.projection, select })
                    : await tx.session.findFirstOrThrow({ where, select });
                participants.set(id, participantIds(row));
            } catch (error) {
                if (isPrismaErrorCode(error, "P2025")) throw new StaleSnapshot();
                throw error;
            }
        }

        const accounts = new Map<string, { slots: SessionParticipantCursor[]; updatedAt: Date }>();
        const lastChanges = new Map<string, Change>();
        for (const change of changes) {
            // Each session has one participant snapshot for the entire transaction.
            lastChanges.delete(change.sessionId);
            lastChanges.set(change.sessionId, change);
            for (const accountId of participants.get(change.sessionId)!) {
                const slots = accounts.get(accountId)?.slots ?? [];
                const slot = { accountId, cursor: 0 };
                change.cursors.push(slot);
                slots.push(slot);
                // Reserving cursors timestamps the account at its final logical write.
                accounts.delete(accountId);
                accounts.set(accountId, { slots, updatedAt: change.changedAt });
            }
        }
        for (const [accountId, { slots, updatedAt }] of accounts) {
            let cursor = await reserveAccountCursors(tx, accountId, slots.length, updatedAt) - slots.length;
            for (const slot of slots) slot.cursor = ++cursor;
        }
        // Grouping by account would reorder changes from interleaved sessions.
        for (const { sessionId, hint, cursors, changedAt } of lastChanges.values()) {
            for (const { accountId, cursor } of cursors) {
                await markAccountChanged(tx, { accountId, kind: "session", entityId: sessionId, hint, reservedCursor: cursor, changedAt });
            }
        }
    }
    function forMessage(timestamp: Date) {
        return {
            timestamp,
            guard,
            project: (id: string, projection: Omit<Projection, "updatedAt">) => project(id, projection, timestamp),
            changed: (id: string, hint: unknown) => changed(id, hint, timestamp),
        };
    }
    return { forMessage, flush };
}

export type MessageBatch = ReturnType<ReturnType<typeof createMessageBatch>["forMessage"]>;
type Write = (tx: Tx, batch: MessageBatch) => Promise<CreateSessionMessageResult>;
type Request = {
    sessionId: string;
    bytes: number;
    prepare: () => Promise<Write>;
};
type Entry = Request & {
    queuedAtMs: number;
    timestamp: Date;
    resolve: (result: CreateSessionMessageResult) => void;
    reject: (error: unknown) => void;
};

const queue: Entry[] = [];
let draining = false;
// A drained queue can still have a batch preparing or committing.
let lastAssignedMs = Number.NEGATIVE_INFINITY;

export function enqueueMessage(request: Request): Promise<CreateSessionMessageResult> {
    return new Promise((resolve, reject) => {
        // Keep the arrival clock for wait metrics and the logical clock for writes, including retries.
        const queuedAtMs = Date.now();
        lastAssignedMs = Math.max(queuedAtMs, lastAssignedMs + 1);
        const timestamp = new Date(lastAssignedMs);
        queue.push({ ...request, queuedAtMs, timestamp, resolve, reject });
        if (!draining) {
            draining = true;
            setImmediate(() => void drain());
        }
    });
}

async function drain() {
    // Never put a second batch in sqliteWriteTurns. Any other writer already waiting
    // gets the connection first, including when we have to refresh stale reads.
    let isolated = 0;
    while (queue.length) {
        let size = 1;
        let bytes = queue[0].bytes;
        while (!isolated && size < queue.length && size < MAX_MESSAGES_PER_TURN && bytes + queue[size].bytes <= MAX_BATCH_BYTES) {
            bytes += queue[size++].bytes;
        }
        const entries = queue.splice(0, size);
        try {
            const writes = await Promise.all(entries.map(entry => entry.prepare()));
            const results = await inTx(async tx => {
                // inTx may replay its body. Nothing mutable survives a rolled back attempt.
                const batch = createMessageBatch();
                const results = [];
                for (const [index, write] of writes.entries()) {
                    results.push(await write(tx, batch.forMessage(entries[index].timestamp)));
                }
                await batch.flush(tx);
                return results;
            }, {
                sessionId: [...new Set(entries.map(entry => entry.sessionId))],
                requestKind: "message-create",
                queuedAtMs: entries[0].queuedAtMs,
            });
            entries.forEach((entry, index) => entry.resolve(results[index]));
            if (isolated) isolated--;
        } catch (error) {
            if (entries.length > 1) {
                // The transaction rolled back. Retry this prefix one at a time with fresh
                // snapshots so a failed write cannot reject its neighbors or reorder them.
                isolated = entries.length;
                queue.unshift(...entries);
            } else if (error instanceof StaleSnapshot) {
                queue.unshift(...entries);
            } else {
                entries[0].reject(error);
                if (isolated) isolated--;
            }
        }
    }
    draining = false;
}
