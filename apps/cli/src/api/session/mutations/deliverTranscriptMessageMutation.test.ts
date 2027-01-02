import axios from 'axios';
import fastify from 'fastify';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
    SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_EVENT_V1,
    SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_V1,
    SESSION_TRANSCRIPT_OBSERVATION_EVENT_V1,
    SessionTranscriptObservationV1Schema,
} from '@happier-dev/protocol';

import { resolveServerHttpBaseUrl } from '@/session/transport/http/serverHttpBaseUrl';
import { installAxiosFastifyAdapter } from '@/testkit/http/axiosAdapter';
import { deliverTranscriptMessageMutation } from './deliverTranscriptMessageMutation';
import { createTranscriptMessageAppendMutation } from './sessionMutationTypes';

const mutation = createTranscriptMessageAppendMutation({
    sessionId: 'session-1',
    localId: 'claude-jsonl:main:assistant:message-1',
    messageRole: 'agent',
    content: { t: 'plain', v: { role: 'agent', content: { type: 'text', text: 'Hello' } } },
    createdAt: 1_000,
    updatedAt: 1_000,
    provenance: { kind: 'non_dependent', source: 'history' },
});

function socketReturningObservationAck(ack: unknown) {
    return {
        connected: true,
        emitWithAck: vi.fn(async (event: string) => {
            if (event === SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_EVENT_V1) {
                return { ok: true, capability: SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_V1 };
            }
            if (event === SESSION_TRANSCRIPT_OBSERVATION_EVENT_V1) return ack;
            throw new Error(`Unexpected event: ${event}`);
        }),
    };
}

describe('deliverTranscriptMessageMutation', () => {
    afterEach(() => vi.restoreAllMocks());

    const sidechainId = `workflow-agent-${'a'.repeat(64)}`;
    const replay = createTranscriptMessageAppendMutation({
        sessionId: 'session-1',
        localId: `claude-jsonl:${sidechainId}:user:result-1`,
        sidechainId,
        messageRole: 'event',
        content: { t: 'encrypted', c: 'revised' },
        createdAt: 2_000,
        provenance: { kind: 'non_dependent', source: 'sidechain' },
    });
    const stored = {
        id: 'row-1', seq: 42, localId: replay.localId, sidechainId: replay.sidechainId,
        messageRole: replay.messageRole, transcriptObservationProvenance: replay.provenance,
        content: { t: 'encrypted', c: 'original' }, createdAt: 1_050, updatedAt: 1_050,
        sourceCreatedAt: 1_000, sourceUpdatedAt: 1_000,
    };

    it('recovers a long workflow-agent ID on an older page after a runner restart', async () => {
        expect(replay.localId.length).toBeGreaterThan(100);
        const app = fastify();
        app.get('/v2/sessions/:sid/messages/by-local-id/:localId', async () => ({ message: stored }));
        app.get('/v1/sessions/:sid/messages', async (request) => {
            const query = new URL(request.url, 'http://relay').searchParams;
            if (query.get('scope') !== 'sidechain' || query.get('sidechainId') !== sidechainId) {
                return { messages: [], hasMore: false };
            }
            return query.get('beforeSeq') === '43'
                ? { messages: [stored], hasMore: false }
                : { messages: [{ ...stored, seq: 43, localId: 'other' }], hasMore: true, nextBeforeSeq: 43 };
        });
        const restore = installAxiosFastifyAdapter({ app, origin: new URL(resolveServerHttpBaseUrl()).origin });
        const socket = {
            connected: true,
            emitWithAck: vi.fn(async (event: string, payload: unknown) => {
                if (event === SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_EVENT_V1) {
                    return { ok: true, capability: SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_V1 };
                }
                const row = SessionTranscriptObservationV1Schema.parse(payload);
                if (row.createdAt !== stored.sourceCreatedAt) return { ok: false, error: 'invalid_observation' };
                return {
                    ok: true, status: 'observed', id: stored.id, localId: row.localId, seq: stored.seq,
                    didWrite: false, didUpdate: true, ingestedAt: 2_100,
                };
            }),
        };
        try {
            await expect(deliverTranscriptMessageMutation({ token: 'token', socket, mutation: replay }))
                .resolves.toEqual({ status: 'delivered', path: 'socket', committedTranscriptSequence: stored.seq });
        } finally {
            restore();
            await app.close();
        }
        expect(socket.emitWithAck).toHaveBeenLastCalledWith(SESSION_TRANSCRIPT_OBSERVATION_EVENT_V1,
            expect.objectContaining({ createdAt: 1_000, updatedAt: 2_000, content: replay.content, localId: replay.localId }));
    });

    it.each([
        { localId: 'another-row' },
        { sidechainId: 'toolu_2' },
        { messageRole: 'user' },
        { transcriptObservationProvenance: { kind: 'non_dependent', source: 'history' } },
        { sourceCreatedAt: undefined },
    ])('keeps conflicting relay rows visible as failures (%o)', async (conflict) => {
        vi.spyOn(axios, 'get').mockResolvedValue({ status: 200, data: { messages: [{ ...stored, ...conflict }], hasMore: false } });
        const socket = socketReturningObservationAck({ ok: false, error: 'invalid_observation' });
        await expect(deliverTranscriptMessageMutation({ token: 'token', socket, mutation: replay }))
            .resolves.toMatchObject({ status: 'permanent_invalid_payload' });
        expect(socket.emitWithAck.mock.calls.filter(([event]) => event === SESSION_TRANSCRIPT_OBSERVATION_EVENT_V1))
            .toHaveLength(1);
    });

    it('keeps the revision retryable while the lookup is unavailable', async () => {
        vi.spyOn(axios, 'get').mockRejectedValue({ isAxiosError: true, code: 'ECONNRESET' });
        const socket = socketReturningObservationAck({ ok: false, error: 'invalid_observation' });
        await expect(deliverTranscriptMessageMutation({ token: 'token', socket, mutation: replay }))
            .resolves.toMatchObject({ status: 'retryable' });
    });

    it.each([
        [200, 'permanent_invalid_payload'], // Malformed page.
        [401, 'permanent_invalid_payload'],
        [403, 'permanent_invalid_payload'],
        [425, 'permanent_invalid_payload'],
        [408, 'retryable'],
        [429, 'retryable'],
        [503, 'retryable'],
    ] as const)('handles HTTP %i during recovery of a rejected revision', async (status, expected) => {
        vi.spyOn(axios, 'get').mockResolvedValue({ status, data: {} });
        const socket = socketReturningObservationAck({ ok: false, error: 'invalid_observation' });
        await expect(deliverTranscriptMessageMutation({ token: 'token', socket, mutation: replay }))
            .resolves.toMatchObject({ status: expected });
    });

    it('does not acknowledge the old row if the relay still rejects the revision', async () => {
        vi.spyOn(axios, 'get').mockResolvedValue({ status: 200, data: { messages: [stored], hasMore: false } });
        const socket = socketReturningObservationAck({ ok: false, error: 'invalid_observation' });
        await expect(deliverTranscriptMessageMutation({ token: 'token', socket, mutation: replay }))
            .resolves.toMatchObject({ status: 'permanent_invalid_payload' });
        expect(socket.emitWithAck.mock.calls.filter(([event]) => event === SESSION_TRANSCRIPT_OBSERVATION_EVENT_V1))
            .toHaveLength(2);
    });

    it('classifies an invalid observation as permanent instead of retryable transport failure', async () => {
        await expect(deliverTranscriptMessageMutation({
            token: 'token',
            socket: socketReturningObservationAck({ ok: false, error: 'invalid_observation' }),
            mutation,
        })).resolves.toEqual({
            status: 'permanent_invalid_payload',
            reason: 'transcript_observation_invalid',
        });
    });

    it('keeps an internal observation failure retryable', async () => {
        await expect(deliverTranscriptMessageMutation({
            token: 'token',
            socket: socketReturningObservationAck({ ok: false, error: 'internal' }),
            mutation,
        })).resolves.toEqual({
            status: 'retryable',
            reason: 'transcript_observation_transport_unavailable',
        });
    });
});
