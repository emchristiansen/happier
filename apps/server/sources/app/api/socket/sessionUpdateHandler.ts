import { PendingMaterializeHeldLocalIdsSchema, TIMEOUT_FLOOR_MS } from "@happier-dev/protocol";
import { socketMessageAckCounter, websocketEventsCounter } from "@/app/monitoring/metrics2";
import {
    buildMessageUpdatedUpdate,
    buildNewMessageUpdate,
    buildPendingChangedUpdate,
    buildUpdateSessionUpdate,
    ClientConnection,
    eventRouter,
} from "@/app/events/eventRouter";
import { AsyncLock } from "@/utils/runtime/lock";
import { error as logError, log, warn } from "@/utils/logging/log";
import { randomKeyNaked } from "@/utils/keys/randomKeyNaked";
import { Socket } from "socket.io";
import {
    applySessionReadCursorOperation,
    applySessionTurnMutation,
    createSessionMessage,
    updateSessionAgentState,
    updateSessionMetadata,
} from "@/app/session/sessionWriteService";
import {
    mapPendingMaterializationError,
    materializeNextPendingMessageForCurrentPublisherInTx,
    readPendingCustodyDeliveryStatusesInTx,
} from "@/app/session/pending/pendingMessageService";
import {
    resolvePendingMaterializeDeliveryStateOptIn,
    parsePendingMaterializeDeliveryTiming,
} from "@/app/session/pending/pendingMaterializationRequest";
import { serializePendingMaterializedMessage } from "@/app/session/pending/serializePendingMaterializedMessage";
import { normalizeIncomingSessionMessageContent } from "@/app/session/messageContent/normalizeIncomingSessionMessageContent";
import { parseSessionMessageSidechainId } from "@/app/session/parseSessionMessageSidechainId";
import {
    ACCEPTED_PENDING_SETTLEMENT_EVENT_V1,
    AcceptedPendingSettlementRequestSchema,
    AcceptedPendingSettlementResponseV1Schema,
    AcceptedPendingSettlementResponseV2Schema,
    PendingClaimCustodySchema,
    readPendingLocalId,
    ExecutionRunPublicStateSchema,
    SESSION_MESSAGE_NO_USER_ATTENTION_IMPACT,
    SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_EVENT_V1,
    SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_V1,
    SESSION_TRANSCRIPT_OBSERVATION_EVENT_V1,
    isPendingForegroundState,
    isRecoveredHistoryTranscriptObservationProvenance,
    isSessionAgentTransitionDividerLocalId,
    SessionTranscriptObservationV1Schema,
    SessionTurnMutationV1Schema,
} from "@happier-dev/protocol";
import {
    TranscriptStreamSegmentDeltaEphemeralMessageSchema,
    TranscriptStreamSegmentEphemeralMessageSchema,
} from "@happier-dev/protocol/updates";
import { refreshSessionParticipantBadgePushes } from "@/app/activity/refreshAccountActivityBadgePushes";
import { didSessionActivityBadgeContributionChange } from "@/app/activity/accountActivityBadge";
import { authorizeSessionRelayPublish } from "./sessionRelayAuthCache";
import { publishSessionReadCursorUpdate } from "@/app/session/readCursor/publishSessionReadCursorUpdate";
import { publishSessionTurnUpdate } from "@/app/session/turns/publishSessionTurnUpdate";
import { publishSessionReadyProjectionUpdate } from "@/app/session/ready/publishSessionReadyProjectionUpdate";
import { db } from "@/storage/db";
import type { createSessionPublisherPresence, CurrentPublisherResult } from "@/app/presence/sessionPublisherPresence";
import { coordinateAcceptedPendingSettlement } from "@/app/session/pending/acceptedPendingSettlementCoordinator";
import { isTransactionAcquisitionUnavailableError } from "@/storage/inTx";
import { resolvePendingTransactionRetryAfterMs } from "@/app/session/pending/pendingTransactionRetryAfter";

const RELEASED_UI_V0_2_0_DIRECT_USER_MESSAGE_SENT_FROM = new Set(["web", "ios", "android", "mac", "pending_send_now", "retry"]);

// Hoisted stripped-schema instances: `.strip()` builds a new Zod schema object on every call, and
// these run on the 25Hz relay hot path.
const StrippedExecutionRunPublicStateSchema = ExecutionRunPublicStateSchema.strip();
const StrippedTranscriptStreamSegmentSchema = TranscriptStreamSegmentEphemeralMessageSchema.strip();
const StrippedTranscriptStreamSegmentDeltaSchema = TranscriptStreamSegmentDeltaEphemeralMessageSchema.strip();

function shouldLogSocketMessageDiagnostics(): boolean {
    return process.env.HAPPIER_SOCKET_MESSAGE_DIAGNOSTIC_LOGS === "1"
        || process.env.HAPPY_SOCKET_MESSAGE_DIAGNOSTIC_LOGS === "1";
}

function isReleasedUiV020DirectUserMessagePayload(data: unknown): boolean {
    if (!data || typeof data !== "object" || Array.isArray(data)) return false;
    const record = data as Record<string, unknown>;
    if ("messageRole" in record) return false;
    if (readPendingLocalId(record.localId) === null) return false;
    const sentFrom = typeof record.sentFrom === "string" ? record.sentFrom : "";
    if (!RELEASED_UI_V0_2_0_DIRECT_USER_MESSAGE_SENT_FROM.has(sentFrom)) return false;
    if (typeof record.permissionMode !== "string" || record.permissionMode.trim().length === 0) return false;
    if (typeof record.sessionEventType === "string" && record.sessionEventType.trim().length > 0) return false;
    if (typeof record.sidechainId === "string" && record.sidechainId.trim().length > 0) return false;
    return true;
}

function resolveSocketSuppliedMessageRole(data: unknown): unknown {
    if (!data || typeof data !== "object" || Array.isArray(data)) return undefined;
    if ("messageRole" in data) return (data as { messageRole?: unknown }).messageRole;
    return undefined;
}

/**
 * Identifies a pending materialization request by its event and its whole payload, with object keys in a
 * fixed order: two requests are the same exactly when a runner sent the same thing twice. A payload that
 * cannot be serialized has no key and joins nothing.
 */
type OutstandingMaterializationKey =
    | Readonly<{ kind: "payload"; key: string }>
    | Readonly<{ kind: "unserializable" }>;

function readOutstandingMaterializationKey(event: string, data: unknown): OutstandingMaterializationKey {
    try {
        return {
            kind: "payload",
            key: `${event}:${JSON.stringify(data ?? null, (_key, value: unknown) => (
                value && typeof value === "object" && !Array.isArray(value)
                    ? Object.fromEntries(Object.entries(value as Record<string, unknown>).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)))
                    : value
            ))}`,
        };
    } catch {
        return { kind: "unserializable" };
    }
}

function canMutateSocketSession(connection: ClientConnection, sessionId: string): boolean {
    return connection.connectionType !== "session-scoped" || connection.sessionId === sessionId;
}

function scheduleSessionParticipantBadgeRefresh(params: Parameters<typeof refreshSessionParticipantBadgePushes>[0]): void {
    void refreshSessionParticipantBadgePushes(params).catch((error) => {
        log({ module: "websocket", level: "warn" }, `Error scheduling badge push refresh: ${error}`);
    });
}

type TrustedTranscriptObservationPublisher = Readonly<{
    presence: Pick<ReturnType<typeof createSessionPublisherPresence>, "resolveCurrentPublisher">
        & Partial<Pick<ReturnType<typeof createSessionPublisherPresence>, "runAsCurrentPublisher" | "runAsCurrentPublisherInTx" | "awaitRegistration" | "isPublisherClaimHeld">>;
    binding: Readonly<{ accountId: string; machineId: string; sessionId: string }>;
}>;

/** Why a pending settlement or materialization was answered `forbidden`. */
type PendingPublisherAuthorityRefusal =
    | Readonly<{ kind: "delivery_state_opt_in_absent" }>
    | Readonly<{ kind: "connection_not_session_scoped" }>
    | Readonly<{ kind: "publisher_binding_absent" }>
    | Readonly<{ kind: "publisher_binding_mismatch"; field: "accountId" | "sessionId" }>
    | Readonly<{ kind: "relay_publish_unauthorized" }>
    | Readonly<{ kind: "publisher_not_current"; status: "unregistered" | "superseded" }>
    | Readonly<{
        kind: "publisher_not_current";
        status: "rejected";
        reason: Extract<CurrentPublisherResult, { status: "rejected" }>["reason"];
    }>
    // The socket was the current publisher, but the service then refused in its own transaction:
    // owner access, or a publisher fence that moved before that transaction took it.
    | Readonly<{ kind: "service_forbidden" }>
    // Materialization's publisher fence moved inside its transaction (PublisherAuthorityLostError).
    | Readonly<{ kind: "publisher_fence_lost" }>;

/**
 * The first binding check a refused settlement or materialization failed, read after its guard
 * already answered `forbidden`. When every binding check passes, the guard failed on relay publish
 * authorization, the only check it makes beyond these (materialization makes none).
 */
function readPendingPublisherBindingRefusal(params: Readonly<{
    connection: ClientConnection;
    trusted: TrustedTranscriptObservationPublisher | undefined;
    hasPublisherOperation: boolean;
    userId: string;
    sessionId: string;
}>): PendingPublisherAuthorityRefusal {
    if (params.connection.connectionType !== "session-scoped") return { kind: "connection_not_session_scoped" };
    if (!params.trusted || !params.hasPublisherOperation) return { kind: "publisher_binding_absent" };
    if (params.trusted.binding.accountId !== params.userId) return { kind: "publisher_binding_mismatch", field: "accountId" };
    if (params.trusted.binding.sessionId !== params.sessionId) return { kind: "publisher_binding_mismatch", field: "sessionId" };
    return { kind: "relay_publish_unauthorized" };
}

function readPendingPublisherNotCurrentRefusal(
    result: Exclude<CurrentPublisherResult, { status: "current" }>,
): PendingPublisherAuthorityRefusal {
    return result.status === "rejected"
        ? { kind: "publisher_not_current", status: result.status, reason: result.reason }
        : { kind: "publisher_not_current", status: result.status };
}

/**
 * One line per `forbidden` answer to a pending settlement or materialization, so a runner refused
 * publisher authority shows which check refused it. A runner treats `forbidden` as a lost publisher.
 */
function warnPendingPublisherAuthorityRefused(params: Readonly<{
    event: string;
    socket: Socket;
    connection: ClientConnection;
    trusted: TrustedTranscriptObservationPublisher | undefined;
    refusal: PendingPublisherAuthorityRefusal;
}>): void {
    warn(
        {
            module: "websocket",
            event: params.event,
            connectionType: params.connection.connectionType,
            // Only an established identity: a session-scoped socket's own session. Any other
            // connection's request names a session the server has not verified.
            sessionId: params.connection.connectionType === "session-scoped" ? params.connection.sessionId : null,
            socketId: params.socket.id,
            machineId: params.trusted?.binding.machineId ?? null,
            refusal: params.refusal,
        },
        "Pending publisher authority refused; answered forbidden",
    );
}

/** This socket's publisher status for `sessionId`, or null when it may not publish there at all. */
async function resolveAuthorizedTranscriptPublisher(params: Readonly<{
    socket: Socket;
    connection: ClientConnection;
    userId: string;
    sessionId: string;
    trusted?: TrustedTranscriptObservationPublisher;
}>): Promise<CurrentPublisherResult | null> {
    const trusted = params.trusted;
    if (!trusted || trusted.binding.sessionId !== params.sessionId) return null;
    if (!await authorizeSessionRelayPublish({
        socket: params.socket,
        connection: params.connection,
        userId: params.userId,
        sessionId: params.sessionId,
    })) return null;
    return await trusted.presence.resolveCurrentPublisher({
        socket: params.socket,
        binding: trusted.binding,
    });
}

async function resolveAuthorizedCurrentTranscriptPublisher(
    params: Parameters<typeof resolveAuthorizedTranscriptPublisher>[0],
): Promise<Extract<CurrentPublisherResult, { status: "current" }> | null> {
    const publisher = await resolveAuthorizedTranscriptPublisher(params);
    return publisher?.status === "current" ? publisher : null;
}

/**
 * Bounded wait for a freshly connected machine-bound socket to register itself before its first
 * released `message` write. Released runners (0.2.x) emit agent output as soon as the socket
 * connects and register on their first heartbeat / Runtime Activity snapshot; an in-memory
 * registration does not survive a relay restart or reconnect. The budget runs from the message's
 * receipt, so time queued behind earlier messages on the same socket is part of it.
 *
 * Eric, 2026-12-09: timeouts are at least 60 s. Was 5 s, chosen to answer inside the released client's 10 s socket
 * ACK timeout; on expiry the runner is told `transaction-unavailable` and retries the same intent. The client's ACK
 * timeout (`DEFAULT_SOCKET_ACK_TIMEOUT_MS`, apps/cli/src/session/transport/shared/sessionTimeouts.ts) is now 90 s,
 * so the answer still arrives while the client waits.
 */
const UNREGISTERED_PUBLISHER_MESSAGE_GRACE_MS = TIMEOUT_FLOOR_MS;

async function resolveMessageTranscriptPublisher(params: Readonly<{
    socket: Socket;
    connection: ClientConnection;
    userId: string;
    sessionId: string;
    trusted: TrustedTranscriptObservationPublisher;
    registrationDeadlineAtMs: number;
}>): Promise<
    | Readonly<{ ok: true; publisher: Extract<CurrentPublisherResult, { status: "current" }> }>
    | Readonly<{ ok: false; error: "forbidden" | "transaction-unavailable" }>
> {
    let publisher = await resolveAuthorizedTranscriptPublisher(params);
    const awaitRegistration = params.trusted.presence.awaitRegistration;
    if (publisher?.status === "unregistered" && awaitRegistration) {
        // Waiting grants nothing: only this socket's own canonical registration can make it current,
        // and the whole authorization is re-resolved afterwards.
        const registered = await awaitRegistration({
            socket: params.socket,
            deadlineAtMs: params.registrationDeadlineAtMs,
        });
        if (registered) publisher = await resolveAuthorizedTranscriptPublisher(params);
    }
    if (publisher?.status === "current") return { ok: true, publisher };
    // Still unregistered: a typed retryable refusal (released runners retry the same intent).
    // Unauthorized, superseded and rejected sockets keep the permanent `forbidden`.
    return { ok: false, error: publisher?.status === "unregistered" ? "transaction-unavailable" : "forbidden" };
}

export function sessionUpdateHandler(
    userId: string,
    socket: Socket,
    connection: ClientConnection,
    trustedTranscriptObservationPublisher?: TrustedTranscriptObservationPublisher,
) {
    socket.on(SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_EVENT_V1, async (data: unknown, callback?: (response: unknown) => void) => {
        try {
        const parsed = data && typeof data === "object" && !Array.isArray(data)
            ? data as Record<string, unknown>
            : null;
        const sessionId = parsed?.v === 1 && typeof parsed.sessionId === "string"
            ? parsed.sessionId
            : null;
        if (!sessionId || !canMutateSocketSession(connection, sessionId)) {
            callback?.({ ok: false, error: "invalid_session" });
            return;
        }
        const publisher = await resolveAuthorizedCurrentTranscriptPublisher({
            socket,
            connection,
            userId,
            sessionId,
            trusted: trustedTranscriptObservationPublisher,
        });
        if (!publisher) {
            callback?.({ ok: false, error: "forbidden" });
            return;
        }
        callback?.({ ok: true, capability: SESSION_TRANSCRIPT_OBSERVATION_CAPABILITY_V1 });
        } catch (error) {
            log({ module: "websocket", level: "warn" }, `Transcript observation capability negotiation failed: ${error}`);
            callback?.({ ok: false, error: "internal" });
        }
    });

    socket.on(SESSION_TRANSCRIPT_OBSERVATION_EVENT_V1, async (data: unknown, callback?: (response: unknown) => void) => {
        try {
        const parsed = SessionTranscriptObservationV1Schema.safeParse(data);
        if (!parsed.success) {
            callback?.({ ok: false, error: "invalid_observation" });
            return;
        }
        const observation = parsed.data;
        // Reserved Agent-transition divider namespace. Even the current session publisher
        // may not mint or overwrite a divider row: the owner-only transition cutover is its
        // sole writer, and the message owner reconciles a same-localId write by overwriting
        // differing content in place.
        if (isSessionAgentTransitionDividerLocalId(observation.localId)) {
            callback?.({ ok: false, error: "invalid_observation" });
            return;
        }
        const isRecoveredHistory = isRecoveredHistoryTranscriptObservationProvenance(observation.provenance);
        if (!canMutateSocketSession(connection, observation.sessionId)) {
            callback?.({ ok: false, error: "forbidden" });
            return;
        }
        const publisher = await resolveAuthorizedCurrentTranscriptPublisher({
            socket,
            connection,
            userId,
            sessionId: observation.sessionId,
            trusted: trustedTranscriptObservationPublisher,
        });
        if (!publisher) {
            callback?.({ ok: false, error: "forbidden" });
            return;
        }

        const result = typeof observation.content === "string"
            ? await createSessionMessage({
                actorUserId: userId,
                sessionId: observation.sessionId,
                ciphertext: observation.content,
                localId: observation.localId,
                sidechainId: observation.sidechainId,
                messageRole: observation.messageRole,
                trustedPublisherFence: {
                    ...trustedTranscriptObservationPublisher!.binding,
                    publisherGeneration: publisher.publisherGeneration,
                },
                trustedSourceTimestamps: { createdAt: observation.createdAt, updatedAt: observation.updatedAt },
                trustedTranscriptObservationProvenance: observation.provenance,
                ...(isRecoveredHistory
                    ? { trustedAttentionImpact: SESSION_MESSAGE_NO_USER_ATTENTION_IMPACT }
                    : {}),
                ...(observation.sessionEventType && !isRecoveredHistory
                    ? { trustedSessionEventType: observation.sessionEventType }
                    : {}),
            })
            : await createSessionMessage({
                actorUserId: userId,
                sessionId: observation.sessionId,
                content: observation.content,
                localId: observation.localId,
                sidechainId: observation.sidechainId,
                messageRole: observation.messageRole,
                trustedPublisherFence: {
                    ...trustedTranscriptObservationPublisher!.binding,
                    publisherGeneration: publisher.publisherGeneration,
                },
                trustedSourceTimestamps: { createdAt: observation.createdAt, updatedAt: observation.updatedAt },
                trustedTranscriptObservationProvenance: observation.provenance,
                ...(isRecoveredHistory
                    ? { trustedAttentionImpact: SESSION_MESSAGE_NO_USER_ATTENTION_IMPACT }
                    : {}),
                ...(observation.sessionEventType && !isRecoveredHistory
                    ? { trustedSessionEventType: observation.sessionEventType }
                    : {}),
            });
        if (!result.ok) {
            // Observation clients already retry internal failures. Preserve their
            // released ACK shape without turning admission failure into invalid input.
            callback?.({
                ok: false,
                error: result.error === "forbidden" ? "forbidden"
                    : result.error === "internal" || result.error === "transaction-unavailable" ? "internal"
                    : "invalid_observation",
            });
            return;
        }

        callback?.({
            ok: true,
            status: "observed",
            id: result.message.id,
            seq: result.message.seq,
            localId: result.message.localId,
            didWrite: result.didWrite,
            ...(result.didUpdate ? { didUpdate: true } : {}),
            ingestedAt: Date.now(),
        });

        if (!result.didWrite && !result.didUpdate) return;
        await Promise.all(result.participantCursors.map(async ({ accountId: participantUserId, cursor }) => {
            const options = result.attentionImpact ? { attentionImpact: result.attentionImpact } : undefined;
            const payload = result.didWrite
                ? (options
                    ? buildNewMessageUpdate(result.message, observation.sessionId, cursor, randomKeyNaked(12), options)
                    : buildNewMessageUpdate(result.message, observation.sessionId, cursor, randomKeyNaked(12)))
                : (options
                    ? buildMessageUpdatedUpdate(result.message, observation.sessionId, cursor, randomKeyNaked(12), options)
                    : buildMessageUpdatedUpdate(result.message, observation.sessionId, cursor, randomKeyNaked(12)));
            eventRouter.emitUpdate({
                userId: participantUserId,
                payload,
                recipientFilter: { type: "all-interested-in-session", sessionId: observation.sessionId },
            });
        }));
        if (result.didWrite) {
            await publishSessionReadyProjectionUpdate({
                sessionId: observation.sessionId,
                readyProjection: result.readyProjection,
            });
        }
        scheduleSessionParticipantBadgeRefresh({
            badgeAttentionChanged: result.badgeAttentionChanged,
            participantCursors: result.participantCursors,
        });
        } catch (error) {
            log({ module: "websocket", level: "warn" }, `Transcript observation failed: ${error}`);
            callback?.({ ok: false, error: "internal" });
        }
    });

    socket.on('update-metadata', async (data: any, callback: (response: any) => void) => {
        try {
            const { sid, metadata, expectedVersion } = data;
            const dataRecord = data && typeof data === "object" ? data as Record<string, unknown> : null;
            const readCursorHintV1Raw = dataRecord?.readCursorHintV1;
            const readCursorHintV1 = readCursorHintV1Raw && typeof readCursorHintV1Raw === "object"
                ? readCursorHintV1Raw as Record<string, unknown>
                : null;
            const lastViewedSessionSeqHint =
                typeof readCursorHintV1?.lastViewedSessionSeq === "number" && Number.isFinite(readCursorHintV1.lastViewedSessionSeq)
                    ? Math.max(0, Math.floor(readCursorHintV1.lastViewedSessionSeq))
                    : null;

            // Validate input
            if (!sid || typeof metadata !== 'string' || typeof expectedVersion !== 'number') {
                if (callback) {
                    callback({ result: 'error' });
                }
                return;
            }

            if (!canMutateSocketSession(connection, sid)) {
                callback?.({ result: 'forbidden' });
                return;
            }

            const result = await updateSessionMetadata({
                actorUserId: userId,
                sessionId: sid,
                expectedVersion,
                metadataCiphertext: metadata,
                ...(typeof lastViewedSessionSeqHint === "number"
                    ? { readCursorHintV1: { lastViewedSessionSeq: lastViewedSessionSeqHint } }
                    : {}),
            });

            if (!result.ok) {
                if (result.error === 'forbidden') {
                    callback?.({ result: 'forbidden' });
                    return;
                }
                if (result.error === 'version-mismatch') {
                    if (!result.current) {
                        log({ module: 'websocket', level: 'error' }, `update-metadata version-mismatch without current state (sid=${sid})`);
                        callback?.({ result: 'error' });
                        return;
                    }
                    callback?.({ result: 'version-mismatch', version: result.current.version, metadata: result.current.metadata });
                    return;
                }
                callback?.({ result: 'error' });
                return;
            }

            const metadataUpdate = { value: result.metadata, version: result.version };
            await Promise.all(result.participantCursors.map(async ({ accountId, cursor }) => {
                const payload = buildUpdateSessionUpdate(
                    sid,
                    cursor,
                    randomKeyNaked(12),
                    metadataUpdate,
                    undefined,
                    typeof result.lastViewedSessionSeq === 'number'
                        ? { lastViewedSessionSeq: result.lastViewedSessionSeq }
                        : undefined,
                );
                eventRouter.emitUpdate({
                    userId: accountId,
                    payload,
                    recipientFilter: { type: 'all-interested-in-session', sessionId: sid },
                    skipSenderConnection: accountId === userId ? connection : undefined,
                });
            }));
            scheduleSessionParticipantBadgeRefresh({
                badgeAttentionChanged: result.badgeAttentionChanged,
                participantCursors: result.participantCursors,
            });

            callback?.({ result: 'success', version: result.version, metadata: result.metadata });
        } catch (error) {
            log({ module: 'websocket', level: 'error' }, `Error in update-metadata: ${error}`);
            if (callback) {
                callback({ result: 'error' });
            }
        }
    });

    socket.on('update-state', async (data: any, callback: (response: any) => void) => {
        try {
            const { sid, agentState, expectedVersion } = data;
            const dataRecord = data && typeof data === "object" ? data as Record<string, unknown> : null;
            const activitySummaryV1Raw = dataRecord?.activitySummaryV1;
            const activitySummaryV1 = activitySummaryV1Raw && typeof activitySummaryV1Raw === "object"
                ? activitySummaryV1Raw as Record<string, unknown>
                : null;
            const pendingPermissionRequestCount =
                typeof activitySummaryV1?.pendingPermissionRequestCount === "number" && Number.isFinite(activitySummaryV1.pendingPermissionRequestCount)
                    ? Math.max(0, Math.floor(activitySummaryV1.pendingPermissionRequestCount))
                    : undefined;
            const pendingUserActionRequestCount =
                typeof activitySummaryV1?.pendingUserActionRequestCount === "number" && Number.isFinite(activitySummaryV1.pendingUserActionRequestCount)
                    ? Math.max(0, Math.floor(activitySummaryV1.pendingUserActionRequestCount))
                    : undefined;
            // Validate input
            if (!sid || (typeof agentState !== 'string' && agentState !== null) || typeof expectedVersion !== 'number') {
                if (callback) {
                    callback({ result: 'error' });
                }
                return;
            }

            if (!canMutateSocketSession(connection, sid)) {
                callback?.({ result: 'forbidden' });
                return;
            }

            const result = await updateSessionAgentState({
                actorUserId: userId,
                sessionId: sid,
                expectedVersion,
                agentStateCiphertext: agentState,
                ...(typeof pendingPermissionRequestCount === "number" ? { pendingPermissionRequestCount } : {}),
                ...(typeof pendingUserActionRequestCount === "number" ? { pendingUserActionRequestCount } : {}),
            });

            if (!result.ok) {
                if (result.error === 'forbidden') {
                    callback?.({ result: 'forbidden' });
                    return;
                }
                if (result.error === 'version-mismatch') {
                    if (!result.current) {
                        log({ module: 'websocket', level: 'error' }, `update-state version-mismatch without current state (sid=${sid})`);
                        callback?.({ result: 'error' });
                        return;
                    }
                    callback?.({ result: 'version-mismatch', version: result.current.version, agentState: result.current.agentState });
                    return;
                }
                callback?.({ result: 'error' });
                return;
            }

            const agentStateUpdate = { value: result.agentState, version: result.version };
            await Promise.all(result.participantCursors.map(async ({ accountId, cursor }) => {
                const payload = buildUpdateSessionUpdate(
                    sid,
                    cursor,
                    randomKeyNaked(12),
                    undefined,
                    agentStateUpdate,
                    (
                        typeof result.pendingPermissionRequestCount === 'number'
                        || typeof result.pendingUserActionRequestCount === 'number'
                        || result.pendingRequestObservedAt !== undefined
                    )
                        ? {
                            ...(typeof result.pendingPermissionRequestCount === 'number'
                                ? { pendingPermissionRequestCount: result.pendingPermissionRequestCount }
                                : {}),
                            ...(typeof result.pendingUserActionRequestCount === 'number'
                                ? { pendingUserActionRequestCount: result.pendingUserActionRequestCount }
                                : {}),
                            ...(result.pendingRequestObservedAt !== undefined
                                ? { pendingRequestObservedAt: result.pendingRequestObservedAt }
                                : {}),
                        }
                        : undefined,
                );
                eventRouter.emitUpdate({
                    userId: accountId,
                    payload,
                    recipientFilter: { type: 'all-interested-in-session', sessionId: sid },
                    skipSenderConnection: accountId === userId ? connection : undefined,
                });
            }));
            scheduleSessionParticipantBadgeRefresh({
                badgeAttentionChanged: result.badgeAttentionChanged,
                participantCursors: result.participantCursors,
            });

            callback?.({ result: 'success', version: result.version, agentState: result.agentState });
        } catch (error) {
            log({ module: 'websocket', level: 'error' }, `Error in update-state: ${error}`);
            if (callback) {
                callback({ result: 'error' });
            }
        }
    });

    socket.on("session-turn-mutation", async (data: unknown, callback: (response: any) => void) => {
        try {
            const parsed = SessionTurnMutationV1Schema.safeParse(data);
            if (!parsed.success) {
                callback?.({ result: "error" });
                return;
            }

            if (!canMutateSocketSession(connection, parsed.data.sessionId)) {
                callback?.({ result: "forbidden" });
                return;
            }

            const result = await applySessionTurnMutation({
                actorUserId: userId,
                mutation: parsed.data,
            });

            if (!result.ok) {
                if (result.error === "forbidden") {
                    callback?.({ result: "forbidden" });
                    return;
                }
                if (result.error === "session-not-found") {
                    callback?.({ result: "not-found" });
                    return;
                }
                callback?.({ result: "error" });
                return;
            }

            await publishSessionTurnUpdate({
                sessionId: parsed.data.sessionId,
                actorUserId: userId,
                connection,
                result,
            });
            callback?.({
                result: "success",
                applied: result.didApply,
                ...(result.reason ? { reason: result.reason } : {}),
                receipt: result.receipt,
            });
        } catch (error) {
            log({ module: "websocket", level: "error" }, `Error in session-turn-mutation: ${error}`);
            callback?.({ result: "error" });
        }
    });
    socket.on('update-read-cursor', async (data: any, callback: (response: any) => void) => {
        try {
            const sid = typeof data?.sid === 'string' ? data.sid : '';
            const operationRaw = data?.operation;
            const hasOperation = operationRaw !== undefined;
            const manualOperation =
                operationRaw === "mark-read" || operationRaw === "mark-unread"
                    ? { kind: operationRaw }
                    : null;
            const lastViewedSessionSeq =
                !hasOperation && typeof data?.lastViewedSessionSeq === 'number' && Number.isFinite(data.lastViewedSessionSeq)
                    ? Math.max(0, Math.floor(data.lastViewedSessionSeq))
                    : null;

            if (!sid || (hasOperation && !manualOperation) || (!manualOperation && typeof lastViewedSessionSeq !== "number")) {
                callback?.({ result: 'error' });
                return;
            }

            if (!canMutateSocketSession(connection, sid)) {
                callback?.({ result: 'forbidden' });
                return;
            }

            const operation = (() => {
                if (manualOperation) {
                    return manualOperation;
                }
                if (typeof lastViewedSessionSeq !== "number") {
                    return null;
                }
                return { kind: "advance" as const, lastViewedSessionSeq };
            })();
            if (!operation) {
                callback?.({ result: 'error' });
                return;
            }
            const result = await applySessionReadCursorOperation({
                actorUserId: userId,
                sessionId: sid,
                operation,
            });

            if (!result.ok) {
                if (result.error === 'forbidden') {
                    callback?.({ result: 'forbidden' });
                    return;
                }
                callback?.({ result: 'error' });
                return;
            }

            await publishSessionReadCursorUpdate({
                sessionId: sid,
                lastViewedSessionSeq: result.lastViewedSessionSeq,
                badgeAttentionChanged: result.badgeAttentionChanged,
                participantCursors: result.participantCursors,
                skipSenderConnection: connection,
                skipSenderAccountId: userId,
            });

            callback?.({
                result: 'success',
                ...(typeof result.lastViewedSessionSeq === "number" ? { lastViewedSessionSeq: result.lastViewedSessionSeq } : {}),
                ...(manualOperation ? { didChange: result.didChange, readState: result.readState } : {}),
            });
        } catch (error) {
            log({ module: 'websocket', level: 'error' }, `Error in update-read-cursor: ${error}`);
            callback?.({ result: 'error' });
        }
    });
    socket.on('execution-run-updated', async (data: any) => {
        try {
            websocketEventsCounter.inc({ event_type: 'execution-run-updated' });

            const sid = typeof data?.sid === 'string' ? String(data.sid).trim() : '';
            const runRaw = data?.run;
            if (!sid) return;

            const participantUserIds = await authorizeSessionRelayPublish({
                socket,
                connection,
                userId,
                sessionId: sid,
            });
            if (!participantUserIds) return;

            // Strip unknown fields before rebroadcasting (clients treat this as a hint; keep the payload tight).
            const parsedRun = StrippedExecutionRunPublicStateSchema.safeParse(runRaw);
            if (!parsedRun.success) {
                return;
            }

            const payload = {
                type: 'execution-run-updated' as const,
                sessionId: sid,
                run: parsedRun.data,
            };

            // Broadcast to all participants. Execution runs are a UI optimization; clients must still treat this as a hint.
            for (const participantUserId of participantUserIds) {
                eventRouter.emitEphemeral({
                    userId: participantUserId,
                    payload,
                    recipientFilter: { type: 'all-interested-in-session', sessionId: sid },
                    skipSenderConnection: participantUserId === userId ? connection : undefined,
                });
            }
        } catch (error) {
            log({ module: 'websocket', level: 'error' }, `Error in execution-run-updated handler: ${error}`);
        }
    });

    socket.on('transcript-stream-segment', async (data: any) => {
        try {
            websocketEventsCounter.inc({ event_type: 'transcript-stream-segment' });

            const sid = typeof data?.sid === 'string' ? String(data.sid).trim() : '';
            if (!sid) return;

            const participantUserIds = await authorizeSessionRelayPublish({
                socket,
                connection,
                userId,
                sessionId: sid,
            });
            if (!participantUserIds) return;

            const parsedMessage = StrippedTranscriptStreamSegmentSchema.safeParse(data?.message);
            if (!parsedMessage.success) {
                return;
            }

            const payload = {
                type: 'transcript-stream-segment' as const,
                sessionId: sid,
                message: parsedMessage.data,
            };

            for (const participantUserId of participantUserIds) {
                eventRouter.emitEphemeral({
                    userId: participantUserId,
                    payload,
                    recipientFilter: { type: 'all-interested-in-session', sessionId: sid },
                    skipSenderConnection: participantUserId === userId ? connection : undefined,
                });
            }
        } catch (error) {
            log({ module: 'websocket', level: 'error' }, `Error in transcript-stream-segment handler: ${error}`);
        }
    });

    socket.on('transcript-stream-segment-delta', async (data: any) => {
        try {
            websocketEventsCounter.inc({ event_type: 'transcript-stream-segment-delta' });

            const sid = typeof data?.sid === 'string' ? String(data.sid).trim() : '';
            if (!sid) return;

            const participantUserIds = await authorizeSessionRelayPublish({
                socket,
                connection,
                userId,
                sessionId: sid,
            });
            if (!participantUserIds) return;

            const parsedMessage = StrippedTranscriptStreamSegmentDeltaSchema.safeParse(data?.message);
            if (!parsedMessage.success) {
                return;
            }

            const payload = {
                type: 'transcript-stream-segment-delta' as const,
                sessionId: sid,
                message: parsedMessage.data,
            };

            for (const participantUserId of participantUserIds) {
                eventRouter.emitEphemeral({
                    userId: participantUserId,
                    payload,
                    recipientFilter: { type: 'all-interested-in-session', sessionId: sid },
                    skipSenderConnection: participantUserId === userId ? connection : undefined,
                });
            }
        } catch (error) {
            log({ module: 'websocket', level: 'error' }, `Error in transcript-stream-segment-delta handler: ${error}`);
        }
    });

    const receiveMessageLock = new AsyncLock();
    // Pending materializations this socket has received and not yet answered, by request, with the callbacks
    // waiting for each answer.
    const outstandingMaterializations = new Map<string, Array<(response: any) => void>>();
    socket.on('message', async (data: any, callback?: (response: any) => void) => {
        const registrationDeadlineAtMs = Date.now() + UNREGISTERED_PUBLISHER_MESSAGE_GRACE_MS;
        await receiveMessageLock.inLock(async () => {
            const respond = (response: any) => {
                if (typeof callback === 'function') {
                    callback(response);
                }
            };

            try {
                websocketEventsCounter.inc({ event_type: 'message' });
                const sid = typeof data?.sid === 'string' ? data.sid : null;
                const content = normalizeIncomingSessionMessageContent(data?.message);
                const localId = typeof data?.localId === 'string' ? data.localId : null;
                const trustedSessionEventType = data?.sessionEventType === 'ready' ? 'ready' : undefined;
                const echoToSender = data?.echoToSender === true;
                const parsedSidechainId = parseSessionMessageSidechainId(data?.sidechainId, { emptyString: "invalid" });
                if (!parsedSidechainId.ok) {
                    socketMessageAckCounter.inc({ result: 'error', error: 'invalid-params' });
                    respond({ ok: false, error: 'invalid-params' });
                    return;
                }
                const sidechainId = parsedSidechainId.sidechainId;

                if (!sid || sid.trim().length === 0 || !content) {
                    socketMessageAckCounter.inc({ result: 'error', error: 'invalid-params' });
                    respond({ ok: false, error: 'invalid-params' });
                    return;
                }

                if (!canMutateSocketSession(connection, sid)) {
                    socketMessageAckCounter.inc({ result: 'error', error: 'forbidden' });
                    respond({ ok: false, error: 'forbidden' });
                    return;
                }

                // Machine-bound session sockets are accepted as transcript publishers only
                // while they remain the current runtime owner. The released `message` event
                // is still supported for older servers, but a current server must not let a
                // superseded provider socket keep writing transcript rows.
                const messagePublisher = trustedTranscriptObservationPublisher
                    ? await resolveMessageTranscriptPublisher({
                        socket,
                        connection,
                        userId,
                        sessionId: sid,
                        trusted: trustedTranscriptObservationPublisher,
                        registrationDeadlineAtMs,
                    })
                    : null;
                if (messagePublisher && !messagePublisher.ok) {
                    socketMessageAckCounter.inc({ result: 'error', error: messagePublisher.error });
                    respond({ ok: false, error: messagePublisher.error });
                    return;
                }
                const currentTranscriptPublisher = messagePublisher?.ok ? messagePublisher.publisher : null;

                // Immutable old UIs wrote user prompts directly to the transcript. The Pending
                // Queue is now the only user-input ingress, so reject this exact release-proven shape
                // before any transcript or provider-visible effect.
                if (isReleasedUiV020DirectUserMessagePayload(data)) {
                    socketMessageAckCounter.inc({ result: 'error', error: 'client-upgrade-required' });
                    respond({ ok: false, error: 'client-upgrade-required' });
                    return;
                }

                // The Agent-transition divider namespace belongs to the owner-only
                // cutover command. Rejecting it here keeps that command the sole
                // producer of a transition boundary on every generic ingress.
                if (isSessionAgentTransitionDividerLocalId(localId)) {
                    socketMessageAckCounter.inc({ result: 'error', error: 'reserved-local-id' });
                    respond({ ok: false, error: 'reserved-local-id' });
                    return;
                }

                const messageRole = resolveSocketSuppliedMessageRole(data);

                if (shouldLogSocketMessageDiagnostics()) {
                    const loggedLength = (() => {
                        if (content.t === "encrypted") return content.c.length;
                        try {
                            return JSON.stringify(content.v ?? null).length;
                        } catch {
                            return 0;
                        }
                    })();
                    log(
                        { module: 'websocket' },
                        `Received message from socket ${socket.id}: sessionId=${sid}, messageLength=${loggedLength} bytes, connectionType=${connection.connectionType}, connectionSessionId=${connection.connectionType === 'session-scoped' ? connection.sessionId : 'N/A'}`
                    );
                }

                const result = await createSessionMessage({
                    actorUserId: userId,
                    sessionId: sid,
                    content,
                    localId,
                    sidechainId,
                    messageRole,
                    ...(currentTranscriptPublisher
                        ? {
                            trustedPublisherFence: {
                                ...trustedTranscriptObservationPublisher!.binding,
                                publisherGeneration: currentTranscriptPublisher.publisherGeneration,
                            },
                        }
                        : {}),
                    ...(trustedSessionEventType ? { trustedSessionEventType } : {}),
                });

                if (!result.ok) {
                    socketMessageAckCounter.inc({ result: 'error', error: result.error });
                    respond({ ok: false, error: result.error });
                    return;
                }

                socketMessageAckCounter.inc({ result: 'ok', error: 'none' });
                respond({
                    ok: true,
                    id: result.message.id,
                    seq: result.message.seq,
                    localId: result.message.localId,
                    didWrite: result.didWrite,
                    ...(result.didUpdate ? { didUpdate: true } : {}),
                });

                if (!result.didWrite && !result.didUpdate) {
                    return;
                }

                await Promise.all(result.participantCursors.map(async ({ accountId: participantUserId, cursor }) => {
                    const options = result.attentionImpact ? { attentionImpact: result.attentionImpact } : undefined;
                    const payload = result.didWrite
                        ? (
                            options
                                ? buildNewMessageUpdate(result.message, sid, cursor, randomKeyNaked(12), options)
                                : buildNewMessageUpdate(result.message, sid, cursor, randomKeyNaked(12))
                        )
                        : (
                            options
                                ? buildMessageUpdatedUpdate(result.message, sid, cursor, randomKeyNaked(12), options)
                                : buildMessageUpdatedUpdate(result.message, sid, cursor, randomKeyNaked(12))
                        );
                    eventRouter.emitUpdate({
                        userId: participantUserId,
                        payload,
                        recipientFilter: { type: 'all-interested-in-session', sessionId: sid },
                        skipSenderConnection: participantUserId === userId && !echoToSender ? connection : undefined,
                    });
                }));
                if (result.didWrite) {
                    await publishSessionReadyProjectionUpdate({
                        sessionId: sid,
                        readyProjection: result.readyProjection,
                        skipSenderAccountId: userId,
                        skipSenderConnection: echoToSender ? undefined : connection,
                    });
                }
                scheduleSessionParticipantBadgeRefresh({
                    badgeAttentionChanged: result.badgeAttentionChanged,
                    participantCursors: result.participantCursors,
                });
            } catch (error) {
                log({ module: 'websocket', level: 'error' }, `Error in message handler: ${error}`);
                socketMessageAckCounter.inc({ result: 'error', error: 'internal' });
                respond({ ok: false, error: 'internal' });
            }
        });
    });

    socket.on(ACCEPTED_PENDING_SETTLEMENT_EVENT_V1, async (data: unknown, callback?: (response: unknown) => void) => {
        const respond = (response: unknown, version: 1 | 2 = 1) => {
            const schema = version === 2 ? AcceptedPendingSettlementResponseV2Schema : AcceptedPendingSettlementResponseV1Schema;
            callback?.(schema.parse(response));
        };
        try {
            await receiveMessageLock.inLock(async () => {
                const parsed = AcceptedPendingSettlementRequestSchema.safeParse(data);
                if (!parsed.success || !canMutateSocketSession(connection, parsed.data.sessionId)) {
                    respond({ ok: false, error: "invalid-params" });
                    return;
                }
                const request = parsed.data;
                const { v, sessionId, localId } = request;
                const trusted = trustedTranscriptObservationPublisher;
                if (
                    connection.connectionType !== "session-scoped"
                    || !trusted
                    || !trusted.presence.runAsCurrentPublisher
                    || trusted.binding.accountId !== userId
                    || trusted.binding.sessionId !== sessionId
                    || !await authorizeSessionRelayPublish({ socket, connection, userId, sessionId })
                ) {
                    warnPendingPublisherAuthorityRefused({
                        event: ACCEPTED_PENDING_SETTLEMENT_EVENT_V1,
                        socket,
                        connection,
                        trusted,
                        refusal: readPendingPublisherBindingRefusal({
                            connection,
                            trusted,
                            hasPublisherOperation: Boolean(trusted?.presence.runAsCurrentPublisher),
                            userId,
                            sessionId,
                        }),
                    });
                    respond({ ok: false, error: "forbidden" });
                    return;
                }
                const current = await trusted.presence.runAsCurrentPublisher({
                    socket,
                    binding: trusted.binding,
                    action: async (publisher) => await coordinateAcceptedPendingSettlement({
                        actorUserId: userId,
                        sessionId,
                        localId,
                        ...(request.attemptId !== undefined ? { attemptId: request.attemptId } : {}),
                        ...(request.v === 2 ? { outcome: request.outcome } : {}),
                        trustedPublisherFence: {
                            ...trusted.binding,
                            publisherGeneration: publisher.publisherGeneration,
                        },
                    }),
                });
                if (current.status !== "current") {
                    warnPendingPublisherAuthorityRefused({
                        event: ACCEPTED_PENDING_SETTLEMENT_EVENT_V1,
                        socket,
                        connection,
                        trusted,
                        refusal: readPendingPublisherNotCurrentRefusal(current),
                    });
                    respond({ ok: false, error: "forbidden" });
                    return;
                }
                const result = current.value;
                if (!result.ok) {
                    if (result.error === "forbidden") {
                        warnPendingPublisherAuthorityRefused({
                            event: ACCEPTED_PENDING_SETTLEMENT_EVENT_V1,
                            socket,
                            connection,
                            trusted,
                            refusal: { kind: "service_forbidden" },
                        });
                    }
                    respond({
                        ok: false,
                        error: result.error,
                        ...(result.error === "transaction-unavailable" ? { retryAfterMs: result.retryAfterMs } : {}),
                        ...(result.error === "transaction-unavailable" && result.correlationId
                            ? { correlationId: result.correlationId }
                            : {}),
                    });
                    return;
                }
                respond({
                    ok: true,
                    didResolve: result.didResolve,
                    pendingCount: result.pendingCount,
                    pendingBlockedCount: result.pendingBlockedCount,
                    pendingVersion: result.pendingVersion,
                    ...(result.message ? { message: serializePendingMaterializedMessage(result.message) } : {}),
                }, v);
            });
        } catch (error) {
            if (isTransactionAcquisitionUnavailableError(error)) {
                warn(
                    { module: "websocket", event: ACCEPTED_PENDING_SETTLEMENT_EVENT_V1, err: error },
                    "Accepted pending settlement publisher authority transaction unavailable",
                );
                respond({
                    ok: false,
                    error: "transaction-unavailable",
                    retryAfterMs: resolvePendingTransactionRetryAfterMs(Math.random),
                });
                return;
            }
            logError(
                { module: "websocket", event: ACCEPTED_PENDING_SETTLEMENT_EVENT_V1, err: error },
                "Error in accepted pending settlement handler",
            );
            respond({ ok: false, error: "internal" });
        }
    });

    const handlePendingMaterialize = async (
        data: any,
        callback?: (response: any) => void,
        exactLocalIdRequired = false,
    ) => {
        // One handler serves both events; refusal warnings name the event the runner sent.
        const materializeEvent = exactLocalIdRequired ? "pending-materialize-exact-v1" : "pending-materialize-next";
        // Answered when the claim completes: it waits its turn for the write connection, and the runner's
        // ACK timeout (90 s since 2026-12-09, above Eric's 60 s floor) is longer than any such wait should be.
        // A request equal to one this socket already has outstanding (a runner's retry after its ACK timed
        // out) joins that one and gets its answer, so retries never queue another claim behind it. Two equal
        // "next" requests would get the same message anyway: the second rejoins the row the first claimed
        // (`tryRejoinProviderClaimInTx`) unless the runner lists it in `heldLocalIds`, which makes it a
        // different request.
        const requestKey = readOutstandingMaterializationKey(materializeEvent, data);
        const joined = requestKey.kind === "payload" ? outstandingMaterializations.get(requestKey.key) : undefined;
        if (joined) {
            if (typeof callback === 'function') joined.push(callback);
            return;
        }
        const callbacks: Array<(response: any) => void> = typeof callback === 'function' ? [callback] : [];
        if (requestKey.kind === "payload") outstandingMaterializations.set(requestKey.key, callbacks);
        const forget = (): void => {
            if (requestKey.kind === "payload" && outstandingMaterializations.get(requestKey.key) === callbacks) {
                outstandingMaterializations.delete(requestKey.key);
            }
        };
        let answered = false;
        const respond = (response: any) => {
            if (answered) return;
            answered = true;
            forget();
            for (const answer of callbacks) answer(response);
        };
        try {
            await receiveMessageLock.inLock(async () => {
            try {
                const sid = typeof data?.sid === 'string' ? data.sid : null;
                if (!sid) {
                    respond({ ok: false, error: 'invalid-params' });
                    return;
                }
                const requestedLocalId = data?.requestedLocalId === undefined
                    ? undefined
                    : readPendingLocalId(data.requestedLocalId) ?? null;
                if ((data?.requestedLocalId !== undefined && requestedLocalId === null)
                    || (exactLocalIdRequired && requestedLocalId === undefined)
                    || (!exactLocalIdRequired && requestedLocalId !== undefined)) {
                    respond({ ok: false, error: 'invalid-params' });
                    return;
                }

                if (!canMutateSocketSession(connection, sid)) {
                    respond({ ok: false, error: 'invalid-params' });
                    return;
                }

                const expectedPendingVersion = typeof data?.expectedPendingVersion === 'number'
                    && Number.isSafeInteger(data.expectedPendingVersion)
                    && data.expectedPendingVersion >= 0
                    ? data.expectedPendingVersion
                    : undefined;
                const deliveryState = resolvePendingMaterializeDeliveryStateOptIn(data);
                if (deliveryState !== "provider") {
                    warnPendingPublisherAuthorityRefused({
                        event: materializeEvent,
                        socket,
                        connection,
                        trusted: trustedTranscriptObservationPublisher,
                        refusal: { kind: "delivery_state_opt_in_absent" },
                    });
                    respond({ ok: false, error: "forbidden" });
                    return;
                }
                const deliveryTimingParseResult = parsePendingMaterializeDeliveryTiming(data);
                const foregroundState = data?.foregroundState;
                const expectedRuntimeActivityRevision = typeof data?.expectedRuntimeActivityRevision === "number"
                    && Number.isSafeInteger(data.expectedRuntimeActivityRevision)
                    && data.expectedRuntimeActivityRevision >= 0
                    ? data.expectedRuntimeActivityRevision
                    : undefined;
                if (deliveryTimingParseResult.status !== "valid") {
                    respond({ ok: false, error: 'invalid-params' });
                    return;
                }
                const deliveryTiming = deliveryTimingParseResult.value;
                const custody = PendingClaimCustodySchema.safeParse(data);
                if (!custody.success) {
                    respond({ ok: false, error: "invalid-params" });
                    return;
                }
                if (!isPendingForegroundState(foregroundState)) {
                    respond({ ok: false, error: 'invalid-params' });
                    return;
                }
                const heldLocalIds = PendingMaterializeHeldLocalIdsSchema.optional().safeParse(data?.heldLocalIds);
                if (!heldLocalIds.success) {
                    respond({ ok: false, error: "invalid-params" });
                    return;
                }
                const commonMaterializeParams = {
                    ...(data?.claimBatch === true && !requestedLocalId ? { claimBatch: true } : {}),
                    acceptedCustodyLocalIds: custody.data.acceptedCustodyLocalIds,
                    ...(heldLocalIds.data !== undefined ? { heldLocalIds: heldLocalIds.data } : {}),
                    actorUserId: userId,
                    sessionId: sid,
                    ...(requestedLocalId ? { requestedLocalId } : {}),
                    ...(expectedPendingVersion !== undefined ? { expectedPendingVersion } : {}),
                    deliveryTiming,
                    foregroundState,
                    ...(expectedRuntimeActivityRevision !== undefined ? { expectedRuntimeActivityRevision } : {}),
                };
                const trusted = trustedTranscriptObservationPublisher;
                if (
                    connection.connectionType !== "session-scoped"
                    || !trusted
                    || !trusted.presence.runAsCurrentPublisherInTx
                    || trusted.binding.accountId !== userId
                    || trusted.binding.sessionId !== sid
                ) {
                    warnPendingPublisherAuthorityRefused({
                        event: materializeEvent,
                        socket,
                        connection,
                        trusted,
                        refusal: readPendingPublisherBindingRefusal({
                            connection,
                            trusted,
                            hasPublisherOperation: Boolean(trusted?.presence.runAsCurrentPublisherInTx),
                            userId,
                            sessionId: sid,
                        }),
                    });
                    respond({ ok: false, error: "forbidden" });
                    return;
                }
                const current = await trusted.presence.runAsCurrentPublisherInTx({
                    socket,
                    binding: trusted.binding,
                    action: async (publisher, tx) => {
                        // Existing runners understand this retryable refusal. Their next claim
                        // must never mark a queued row as delivering during a version change.
                        if (trusted.presence.isPublisherClaimHeld?.(socket, sid)) {
                            return { result: {
                                ok: false, error: "transaction-unavailable", retryAfterMs: resolvePendingTransactionRetryAfterMs(Math.random),
                            } as const, custodyDeliveryStatuses: undefined };
                        }
                        const result = await materializeNextPendingMessageForCurrentPublisherInTx({
                            ...commonMaterializeParams,
                            tx,
                            trustedPublisherFence: {
                                ...trusted.binding,
                                publisherGeneration: publisher.publisherGeneration,
                            },
                        });
                        return {
                            result,
                            ...(result.ok && custody.data.custodyLocalIds ? {
                                custodyDeliveryStatuses: await readPendingCustodyDeliveryStatusesInTx(tx, sid, custody.data.custodyLocalIds),
                            } : {}),
                        };
                    },
                });
                if (current.status !== "current") {
                    warnPendingPublisherAuthorityRefused({
                        event: materializeEvent,
                        socket,
                        connection,
                        trusted,
                        refusal: readPendingPublisherNotCurrentRefusal(current),
                    });
                    respond({ ok: false, error: "forbidden" });
                    return;
                }
                const { result, custodyDeliveryStatuses } = current.value;
                const custodyReply = custodyDeliveryStatuses ? { custodyDeliveryStatuses } : {};

                if (!result.ok) {
                    if (result.error === "forbidden") {
                        warnPendingPublisherAuthorityRefused({
                            event: materializeEvent,
                            socket,
                            connection,
                            trusted,
                            refusal: { kind: "service_forbidden" },
                        });
                    }
                    respond({
                        ok: false,
                        error: result.error,
                        ...(result.error === "transaction-unavailable" ? { retryAfterMs: result.retryAfterMs } : {}),
                    });
                    return;
                }

                if (!result.didMaterialize) {
                    const response = {
                        ok: true,
                        didMaterialize: false,
                        ...custodyReply,
                        pendingCount: result.pendingCount,
                        pendingBlockedCount: result.pendingBlockedCount,
                        pendingVersion: result.pendingVersion,
                        ...(result.deliveryState ? { deliveryState: result.deliveryState } : {}),
                        ...(result.deferredReason ? { deferredReason: result.deferredReason } : {}),
                        ...(result.retryAfterMs !== undefined ? { retryAfterMs: result.retryAfterMs } : {}),
                    };
                    respond(response);
                    if (result.pendingStateChanged === true) {
                        const participantCursorsPending = result.participantCursorsPending ?? [];
                        await Promise.all(
                            participantCursorsPending.map(async ({ accountId, cursor }) => {
                                const payload = buildPendingChangedUpdate(
                                    {
                                        sessionId: sid,
                                        pendingCount: result.pendingCount,
                                        pendingBlockedCount: result.pendingBlockedCount,
                                        pendingVersion: result.pendingVersion,
                                        changedByAccountId: userId,
                                    },
                                    cursor,
                                    randomKeyNaked(12),
                                );
                                eventRouter.emitUpdate({
                                    userId: accountId,
                                    payload,
                                    recipientFilter: { type: 'all-interested-in-session', sessionId: sid },
                                });
                            }),
                        );
                        scheduleSessionParticipantBadgeRefresh({
                            badgeAttentionChanged: result.badgeAttentionChanged ?? false,
                            participantCursors: participantCursorsPending,
                        });
                    }
                    return;
                }

                respond({
                    ok: true,
                    didMaterialize: true,
                    ...custodyReply,
                    didWrite: result.didWriteMessage,
                    pendingCount: result.pendingCount,
                    pendingBlockedCount: result.pendingBlockedCount,
                    pendingVersion: result.pendingVersion,
                    ...(result.deliveryState ? { deliveryState: result.deliveryState } : {}),
                    message: serializePendingMaterializedMessage(result.message),
                    ...(result.riders ? { riders: result.riders.map(serializePendingMaterializedMessage) } : {}),
                });

                await Promise.all(
                    result.participantCursorsPending.map(async ({ accountId, cursor }) => {
                        const payload = buildPendingChangedUpdate(
                            {
                                sessionId: sid,
                                pendingCount: result.pendingCount,
                                pendingBlockedCount: result.pendingBlockedCount,
                                pendingVersion: result.pendingVersion,
                                changedByAccountId: userId,
                            },
                            cursor,
                            randomKeyNaked(12),
                        );
                        eventRouter.emitUpdate({
                            userId: accountId,
                            payload,
                            recipientFilter: { type: 'all-interested-in-session', sessionId: sid },
                        });
                    }),
                );
                scheduleSessionParticipantBadgeRefresh({
                    badgeAttentionChanged: result.badgeAttentionChanged,
                    participantCursors: result.participantCursorsPending,
                });
            } catch (error) {
                if (isTransactionAcquisitionUnavailableError(error)) {
                    throw error;
                }
                log({ module: 'websocket', level: 'error' }, `Error in pending-materialize-next: ${error}`);
                const failure = mapPendingMaterializationError(error);
                if (!failure.ok && failure.error === "forbidden") {
                    warnPendingPublisherAuthorityRefused({
                        event: materializeEvent,
                        socket,
                        connection,
                        trusted: trustedTranscriptObservationPublisher,
                        refusal: { kind: "publisher_fence_lost" },
                    });
                }
                respond({
                    ok: false,
                    error: failure.ok ? "internal" : failure.error,
                    ...(!failure.ok && failure.error === "transaction-unavailable"
                        ? { retryAfterMs: failure.retryAfterMs }
                        : {}),
                });
            }
            });
        } catch (error) {
            if (isTransactionAcquisitionUnavailableError(error)) {
                respond({
                    ok: false,
                    error: "transaction-unavailable",
                    retryAfterMs: resolvePendingTransactionRetryAfterMs(Math.random),
                });
                return;
            }
            log({ module: 'websocket', level: 'error' }, `Error admitting pending-materialize-next: ${error}`);
            respond({ ok: false, error: 'internal' });
        } finally {
            // Every path answers; this only keeps a request that somehow did not from swallowing later ones.
            forget();
        }
    };
    socket.on('pending-materialize-next', (data, callback) => handlePendingMaterialize(data, callback));
    socket.on('pending-materialize-exact-v1', (data, callback) => handlePendingMaterialize(data, callback, true));

}
