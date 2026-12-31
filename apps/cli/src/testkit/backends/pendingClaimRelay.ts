import { resolve } from 'node:path';
import { vi } from 'vitest';

// Run the relay transaction and serializer in the consumer test. Only the storage boundary
// is in memory. Keep the server source graph outside the CLI typecheck's rootDir.
export async function createPendingClaimRelay(ids: readonly string[]) {
    const sources = resolve('../server/sources');
    vi.stubEnv('HAPPIER_FEATURE_ENCRYPTION__STORAGE_POLICY', 'optional');
    vi.doMock(resolve(sources, 'storage/db.ts'), () => ({ db: {} }));
    vi.doMock(resolve(sources, 'storage/prisma.ts'), () => ({ Prisma: {} }));
    vi.doMock(resolve(sources, 'storage/inTx.ts'), () => ({ afterTx: () => {} }));
    const pending = resolve(sources, 'app/session/pending');
    const { materializeNextPendingMessageForCurrentPublisherInTx } = await import(`${pending}/materializeNextPendingMessage.ts`);
    const { serializePendingMaterializedMessage } = await import(`${pending}/serializePendingMaterializedMessage.ts`);
    const now = new Date();
    const fence = { accountId: 'u1', sessionId: 's1', machineId: 'machine-1', publisherGeneration: 1n };
    const session = {
        accountId: fence.accountId, publisherGeneration: fence.publisherGeneration, publisherGenerationLastActiveAt: now, active: true, archivedAt: null, lastActiveAt: now, updatedAt: now,
        encryptionMode: 'plain', pendingCount: ids.length, pendingVersion: 1, pendingBlockedCount: 0,
    };
    const rows = ids.map(localId => ({
        localId, messageRole: 'user', status: 'queued', createdAt: now, updatedAt: now, sentAt: null, claimedAt: null as Date | null,
        requestedAction: { v: 1, kind: 'enqueue' }, providerAction: null, deliveryState: null,
        content: { t: 'plain', v: { role: 'user', localId, content: { type: 'text', text: localId }, meta: { source: 'ui' } } },
    }));
    type Filter = { deliveryState?: string | object | null; claimedAt?: Date; localId?: string | { notIn?: string[]; in?: string[] } };
    const select = ({ where }: { where: Filter }) => rows.filter(row =>
        (where.deliveryState === undefined || row.deliveryState === where.deliveryState)
        && (!where.claimedAt || row.claimedAt?.getTime() === where.claimedAt.getTime())
        && (typeof where.localId === 'string' ? row.localId === where.localId
            : !where.localId?.notIn?.includes(row.localId) && (!where.localId?.in || where.localId.in.includes(row.localId))));
    const tx = {
        accessKey: { findUnique: () => ({ machine: { revokedAt: null, replacedByMachineId: null }, session }) },
        session: {
            findUnique: ({ select }: { select: { shares?: unknown } }) => select.shares ? null : session,
            findUniqueOrThrow: () => session,
            update: () => session,
            updateMany: () => { session.pendingVersion++; return { count: 1 }; },
        },
        sessionMessage: { findFirst: () => null, findMany: () => [] },
        sessionPendingMessage: {
            findFirst: (query: { where: Filter }) => select(query)[0] ?? null,
            findMany: select,
            count: (query: { where: Filter }) => select(query).length,
            update: ({ where, data }: { where: { sessionId_localId: { localId: string } }; data: object }) => {
                const row = rows.find(row => row.localId === where.sessionId_localId.localId);
                if (!row) throw new Error('Missing pending row');
                return Object.assign(row, data);
            },
            updateMany: ({ where, data }: { where: Filter; data: object }) => {
                const claimed = select({ where });
                for (const row of claimed) Object.assign(row, data);
                return { count: claimed.length };
            },
        },
    };
    return async (request: object) => {
        const result = await materializeNextPendingMessageForCurrentPublisherInTx({
            ...request, tx, actorUserId: fence.accountId, sessionId: fence.sessionId, trustedPublisherFence: fence,
        });
        if (!result.didMaterialize) return result;
        return {
            ...result, didWrite: result.didWriteMessage,
            message: serializePendingMaterializedMessage(result.message),
            ...(result.riders ? { riders: result.riders.map(serializePendingMaterializedMessage) } : {}),
        };
    };
}
