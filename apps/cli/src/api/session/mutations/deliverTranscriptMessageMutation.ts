import {
    SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_EVENT_V1,
    SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_V1,
    SESSION_TRANSCRIPT_OBSERVATION_EVENT_V1,
    SessionTranscriptObservationAckV1Schema,
    SessionTranscriptObservationCapabilityAckV1Schema,
    SessionTranscriptObservationProvenanceV1Schema,
    SessionTranscriptObservationV1Schema,
    type SessionTranscriptObservationV1,
    MessageAckResponseSchema,
} from '@happier-dev/protocol';

import { isAuthenticationError } from '@/api/client/httpStatusError';
import { extractClaudeJsonlMessageKeyFromLocalId } from '@/backends/claude/utils/claudeJsonlMessageKey';
import { emitSocketWithAck } from '@/session/transport/shared/socketAck';
import { logger } from '@/ui/logger';

import { findTranscriptEncryptedMessageByLocalId } from '../transcriptMessageLookup';
import type { PersistedTranscriptMessageAppendMutationV1 } from './sessionMutationTypes';

type TranscriptMessageMutationSocket = {
    connected?: boolean;
    emitWithAck: (event: string, ...args: unknown[]) => Promise<unknown>;
    timeout?: (ms: number) => TranscriptMessageMutationSocket;
};

export type TranscriptMessageMutationDeliveryResult =
    | Readonly<{ status: 'delivered'; path: 'socket'; committedTranscriptSequence?: number }>
    | Readonly<{
        status: 'permanent_invalid_payload';
        reason: 'transcript_observation_invalid';
    }>
    | Readonly<{
        status: 'retryable';
        reason: 'transcript_observation_transport_unavailable';
    }>
    | Readonly<{
        status: 'unsupported_capability';
        reason:
            | 'transcript_observation_provenance_missing_or_invalid'
            | 'transcript_observation_provenance_conflict'
            | 'transcript_observation_transport_unsupported';
    }>;

const positivelyNegotiatedSockets = new WeakSet<object>();

function resolveObservation(
    mutation: PersistedTranscriptMessageAppendMutationV1,
) {
    const provenance = SessionTranscriptObservationProvenanceV1Schema.safeParse(mutation.provenance);
    if (!provenance.success) {
        return { ok: false, reason: 'transcript_observation_provenance_missing_or_invalid' } as const;
    }
    const observation = SessionTranscriptObservationV1Schema.safeParse({
        v: 1,
        sessionId: mutation.sessionId,
        localId: mutation.localId,
        ...(mutation.sidechainId !== undefined ? { sidechainId: mutation.sidechainId } : {}),
        ...(mutation.messageRole ? { messageRole: mutation.messageRole } : {}),
        content: mutation.content,
        createdAt: mutation.createdAt,
        updatedAt: mutation.updatedAt,
        provenance: provenance.data,
        ...(mutation.sessionEventType ? { sessionEventType: mutation.sessionEventType } : {}),
    });
    if (!observation.success) {
        return { ok: false, reason: 'transcript_observation_provenance_conflict' } as const;
    }
    return { ok: true, observation: observation.data } as const;
}

async function negotiateObservationCapability(params: Readonly<{
    socket: TranscriptMessageMutationSocket;
    sessionId: string;
}>): Promise<boolean> {
    if (params.socket.connected !== true) return false;
    if (positivelyNegotiatedSockets.has(params.socket as object)) return true;
    const raw = await emitSocketWithAck({
        socket: params.socket,
        event: SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_EVENT_V1,
        payload: { v: 1, sessionId: params.sessionId },
    });
    const parsed = SessionTranscriptObservationCapabilityAckV1Schema.safeParse(raw);
    if (!parsed.success || !parsed.data.ok || parsed.data.capability !== SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_V1) {
        return false;
    }
    positivelyNegotiatedSockets.add(params.socket as object);
    return true;
}

// After a runner restart or cache eviction the first observation may only exist
// on the relay. Use its creation time and still require an acknowledgement
// for the current revision, which can have different content.
async function recoverClaudeCreationTime(token: string, row: SessionTranscriptObservationV1): Promise<number | null> {
    if (row.provenance.source !== (row.sidechainId ? 'sidechain' : 'external')
        || !extractClaudeJsonlMessageKeyFromLocalId(row.localId)) return null;
    const stored = await findTranscriptEncryptedMessageByLocalId({
        token, sessionId: row.sessionId, localId: row.localId,
    });
    if (stored?.localId !== row.localId || stored.sidechainId !== (row.sidechainId ?? null)) return null;
    const original = stored.observation;
    if (!original || original.messageRole !== row.messageRole
        || original.transcriptObservationProvenance.source !== row.provenance.source
        || original.sourceCreatedAt > original.sourceUpdatedAt
        || original.sourceCreatedAt > row.updatedAt
        || original.sourceCreatedAt === row.createdAt) return null;
    return original.sourceCreatedAt;
}

export async function deliverTranscriptMessageMutation(params: Readonly<{
    token: string;
    socket: TranscriptMessageMutationSocket;
    mutation: PersistedTranscriptMessageAppendMutationV1;
}>): Promise<TranscriptMessageMutationDeliveryResult> {
    const resolved = resolveObservation(params.mutation);
    if (!resolved.ok) {
        return { status: 'unsupported_capability', reason: resolved.reason };
    }

    try {
        const supported = await negotiateObservationCapability({
            socket: params.socket,
            sessionId: params.mutation.sessionId,
        });
        if (!supported) {
            return { status: 'unsupported_capability', reason: 'transcript_observation_transport_unsupported' };
        }
        const send = async (payload: SessionTranscriptObservationV1) => {
            const raw = await emitSocketWithAck({
                socket: params.socket,
                event: SESSION_TRANSCRIPT_OBSERVATION_EVENT_V1,
                payload,
            });
            return SessionTranscriptObservationAckV1Schema.safeParse(raw);
        };
        let parsed = await send(resolved.observation);
        if (parsed.success && !parsed.data.ok && parsed.data.error === 'invalid_observation') {
            const createdAt = await recoverClaudeCreationTime(params.token, resolved.observation);
            if (createdAt !== null) {
                logger.infoFile('[API] Retrying Claude transcript revision with relay creation time', {
                    sessionId: params.mutation.sessionId, localId: params.mutation.localId,
                });
                parsed = await send({ ...resolved.observation, createdAt });
            }
        }
        if (!parsed.success) {
            return { status: 'retryable', reason: 'transcript_observation_transport_unavailable' };
        }
        if (!parsed.data.ok) {
            if (parsed.data.error === 'forbidden') {
                return { status: 'unsupported_capability', reason: 'transcript_observation_transport_unsupported' };
            }
            if (parsed.data.error === 'invalid_observation') {
                return { status: 'permanent_invalid_payload', reason: 'transcript_observation_invalid' };
            }
            return { status: 'retryable', reason: 'transcript_observation_transport_unavailable' };
        }
        if (parsed.data.localId !== params.mutation.localId) {
            return { status: 'retryable', reason: 'transcript_observation_transport_unavailable' };
        }
        return { status: 'delivered', path: 'socket', committedTranscriptSequence: parsed.data.seq };
    } catch (error) {
        if (isAuthenticationError(error)) throw error;
        return { status: 'retryable', reason: 'transcript_observation_transport_unavailable' };
    }
}

/**
 * Exact cli-v0.2.1/server-v0.2.1 transcript transport. The adapter only translates
 * the durable mutation to the released `message` event; persistence and idempotency
 * remain owned by the server's canonical session-message writer.
 */
export async function deliverTranscriptMessageMutationToReleasedServerV021(params: Readonly<{
    socket: TranscriptMessageMutationSocket;
    mutation: PersistedTranscriptMessageAppendMutationV1;
}>): Promise<TranscriptMessageMutationDeliveryResult> {
    if (params.socket.connected !== true) {
        return { status: 'retryable', reason: 'transcript_observation_transport_unavailable' };
    }
    try {
        const raw = await emitSocketWithAck({
            socket: params.socket,
            event: 'message',
            payload: {
                sid: params.mutation.sessionId,
                message: params.mutation.content,
                localId: params.mutation.localId,
                echoToSender: true,
                ...(params.mutation.sidechainId !== undefined
                    ? { sidechainId: params.mutation.sidechainId }
                    : {}),
                ...(params.mutation.messageRole
                    ? { messageRole: params.mutation.messageRole }
                    : {}),
                ...(params.mutation.sessionEventType ? { sessionEventType: params.mutation.sessionEventType } : {}),
            },
        });
        const parsed = MessageAckResponseSchema.safeParse(raw);
        return parsed.success && parsed.data.ok
            && (parsed.data.localId === null || parsed.data.localId === params.mutation.localId)
            ? {
                status: 'delivered', path: 'socket',
                ...(parsed.data.localId === null ? {} : { committedTranscriptSequence: parsed.data.seq }),
            }
            : { status: 'retryable', reason: 'transcript_observation_transport_unavailable' };
    } catch (error) {
        if (isAuthenticationError(error)) throw error;
        return { status: 'retryable', reason: 'transcript_observation_transport_unavailable' };
    }
}
