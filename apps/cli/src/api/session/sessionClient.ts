import { forgetPendingAcceptance, recordPendingAcceptance } from './pendingAcceptanceReceipts';
import { PendingInputCustody } from '@/agent/runtime/sessionInput/pendingInputCustody';
import type { StopReason } from '@agentclientprotocol/sdk';
import { logger } from '@/ui/logger'
import { readSessionTranscriptStorage } from '@/agent/runtime/readSessionTranscriptStorage';
import { buildSessionEventContent } from './sessionEventContent';
import { EventEmitter } from 'node:events'
import axios from 'axios';
import { Socket } from 'socket.io-client'
import { AgentState, ClientToServerEvents, MessageAckResponseSchema, MessageContent, Metadata, ServerToClientEvents, Session, SessionMessageContent, SessionMessageContentSchema, Update, UserMessage, UserMessageSchema, Usage } from '../types'
import { decodeBase64, decrypt, encodeBase64, encrypt } from '../encryption';
import { backoff, delayUnrefAbortable } from '@/utils/time';
import { classifyServerEndpointError } from '@/api/client/classifyServerEndpointError';
import { PendingInputRetryEpisode } from './pendingInputRetryEpisode';
import { SessionArchiveInputAdmission, type RequestArchivedSessionCleanup } from './sessionArchiveInputAdmission';
import { LruSet, setBoundedMap } from '@/utils/collections/lru';
import { readNonBlankOpaqueIdentifier } from '@/utils/opaqueIdentifiers';
import { readTranscriptSidechainId } from '@/session/shared/readTranscriptSidechainId';
import { createSerializedWorkQueueDiagnostics, type SerializedWorkDiagnosticContext } from '@/utils/serializedWorkQueueDiagnostics';
import { recordRuntimeAuthProviderCompletion } from '@/daemon/connectedServices/runtimeAuth/reportConnectedServiceRuntimeAuthFailureToDaemon';
import {
    isConditionalPendingSteerClaim,
    type PendingForegroundState,
    normalizeSessionMetadataForRead,
    projectSessionMetadataForWire,
    readPendingLocalId,
    redactBugReportSensitiveText,
    type PendingQueueWakeRunnerIncarnationV1,
} from '@happier-dev/protocol';
import { readProcessInstanceFingerprintSync } from '@happier-dev/cli-common/processInstance';
import { inferAgentIdFromSessionMetadata } from '@happier-dev/agents';
import { configuration } from '@/configuration';
import { readPositiveIntEnv } from '@/utils/readPositiveIntEnv';
import type { RawJSONLines } from '@/backends/claude/types';
import { persistClaudeToolResultMedia } from '@/backends/claude/attachments/persistClaudeToolResultMedia';
import { compactClaudeToolResultMetadata } from '@/backends/claude/utils/claudeToolResultMetadata';
import { readClaudeUserMessageText } from '@/backends/claude/utils/readClaudeUserMessageText';
import {
    buildClaudeJsonlLocalId,
    buildClaudeJsonlLocalIdFromMessageKey,
    buildClaudeJsonlMessageKey,
    extractClaudeJsonlMessageKeyFromLocalId,
    extractClaudeJsonlMessageKeyFromSessionContent,
    type ClaudeJsonlMessageIdentity,
    type CommittedClaudeJsonlMessageBaseline,
} from '@/backends/claude/utils/claudeJsonlMessageKey';
import { createHash, randomUUID } from 'node:crypto';
import {
    openAgentStateRequestSettlement,
    sealAgentStateRequestSettlement,
    type AgentStateRequestSettlementEncryptionScope,
} from './agentStateRequestSettlementEncryption';
import {
    AgentStateRequestSettlementSchema,
    applyAgentStateRequestSettlement,
    buildAgentStateRequestSettlement,
} from './agentStateRequestSettlement';
import { retireCompletedRequestHistory } from '@/agent/permissions/agentStateRequestStore';
import { isStreamingToolResultOutput } from '@/agent/acp/bridge/AcpToolCallRevisionPublisher';
import { AsyncLock } from '@/utils/lock';
import { RpcHandlerManager } from '../rpc/RpcHandlerManager';
import { registerSessionHandlers } from '@/rpc/handlers/registerSessionHandlers';
import type { PendingMaterializationServiceability, SessionRuntimeControls } from '@/rpc/handlers/sessionControls';
import {
    clearSessionRuntimeControls,
    copyCallableSessionRuntimeControls,
} from './sessionRuntimeControls';
import { registerExecutionRunHandlers } from '@/rpc/handlers/executionRuns';
import { createExecutionRunTranscriptWriter } from '@/api/session/executionRunTranscriptWriter';
import { registerEphemeralTaskHandlers } from '@/rpc/handlers/ephemeralTasks';
import { emitSocketWithAck } from '@/session/transport/shared/socketAck';
import {
    fetchSessionSystemRecord as fetchSessionSystemRecordHttp,
    fetchSessionSystemRecordsPage as fetchSessionSystemRecordsPageHttp,
    upsertSessionSystemRecord as upsertSessionSystemRecordHttp,
} from '@/session/transport/http/sessionSystemRecordsHttp';
import { requestPendingQueueV2SteerNow } from './pendingQueueV2Transport';
import { createExecutionRunBackend } from '@/agent/executionRuns/runtime/createExecutionRunBackend';
import { CodexLikePermissionHandler } from '@/agent/permissions/CodexLikePermissionHandler';
import type { PermissionRequestPushSender } from '@/agent/permissions/BasePermissionHandler';
import { getOrCreateSessionPermissionRpcRouter, type SessionPermissionRpcRouter } from '@/agent/permissions/sessionPermissionRpcRouter';
import { ExecutionBudgetRegistry } from '@/daemon/executionBudget/ExecutionBudgetRegistry';
import { readCredentials, readAccountChangesCursor } from '@/persistence';
import { RPC_METHODS } from '@happier-dev/protocol/rpc';
import { callMachineRpc } from '@/session/transport/rpc/machineRpc';
import {
    applyAccountSettingsV2Update,
    bootstrapAccountSettingsContext,
    refreshActiveAccountSettingsFromServer,
} from '@/settings/accountSettings/bootstrapAccountSettingsContext';
import { AcceptedPendingSettlementResponseV1Schema, AccountSettingsV2GetResponseSchema, TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';
import {
    getActiveAccountSettingsSnapshot,
    subscribeActiveAccountSettingsSnapshot,
} from '@/settings/accountSettings/activeAccountSettingsSnapshot';
import { resolveSessionPendingQueueDeliveryTiming } from '@/agent/runtime/sessionInput/pendingQueueDrainPolicy';
import { withPendingQueueLateDeliveryLine } from '@/agent/runtime/sessionInput/pendingQueueBatchEnvelope';
import type { CatalogAgentId } from '@/backends/types';
import { addDiscardedCommittedMessageLocalIds } from '../queue/discardedCommittedMessageLocalIds';
import { fetchSessionSnapshotUpdateFromServer, shouldSyncSessionSnapshotOnConnect } from './snapshotSync';
import { createUserScopedSocket } from './sockets';
import { isToolTraceEnabled, recordAcpToolTraceEventIfNeeded, recordClaudeToolTraceEvents, recordCodexToolTraceEventIfNeeded } from './toolTrace';
import type {
    SessionRuntimeActivityContributionHandle,
    SessionRuntimeActivitySnapshotPublisher,
} from '@/session/runtimeActivity/types';
import {
    resolveExplicitUserPromptRecoveryDecision,
    type ExplicitUserPromptRecoveryDecision,
} from '@/session/usageLimitRecoveryControls/sessionUsageLimitRecoveryOperationResult';
import {
    RUNTIME_ACTIVITY_DESIRED_REOFFER_REQUEST,
    createRuntimeActivitySnapshotSessionMutationPublisher,
    type RuntimeActivitySnapshotSessionMutationPublisher,
} from './mutations/runtimeActivitySnapshotSessionMutationPublisher';
import {
    createSessionSyncPendingInputServerContractController,
    supportsPendingExactLocalIdV1,
    supportsPendingInputV1,
    supportsRuntimeActivityV2,
    type SessionSyncPendingInputServerContractResult,
} from '@/api/clientCompatibility/sessionSyncPendingInputServerContract';
import { fetchSessionByIdCompat, fetchSessionTurnsProjection } from '@/session/transport/http/sessionsHttp';
import type { SessionMessageCommitResult } from './sessionMessageCommitResult';

export type SessionRuntimeActivityClientConfig = Readonly<{
    executionRunContributionHandle: SessionRuntimeActivityContributionHandle;
}>;

type SessionMessageCommitPayload = Readonly<{
    message: string | { t: 'plain'; v: unknown };
    sidechainId: string | null;
    messageRole?: SessionMessageRole;
    sessionEventType?: 'ready';
    markAsUserMessage?: boolean;
    requireWriteDisposition?: boolean;
}>;

type QueuedSessionMessage = SessionMessageCommitPayload & Readonly<{
    localId: string;
    retryToken?: SessionMessageCommitRetryToken;
}>;

export type SessionPermissionNotificationConfig = Readonly<{
    permissionRequestPushSender: PermissionRequestPushSender | null;
}>;

type SessionMessageCommitObservation = Readonly<{
    localId: string;
    messageId: string;
    seq: number;
    didWrite: boolean | null;
}>;

function requireExactCommitLocalId(localId: unknown): string {
    const exactLocalId = readPendingLocalId(localId);
    if (!exactLocalId) {
        throw new Error('Exact message commit requires a caller-supplied non-blank localId');
    }
    return exactLocalId;
}

function requireExactCommitResult(
    result: SessionMessageCommitObservation | null,
    localId: string,
): SessionMessageCommitResult {
    if (!result || result.localId !== localId || typeof result.didWrite !== 'boolean') {
        throw new Error(`Exact message commit for ${localId} did not return durable didWrite acknowledgement`);
    }
    return {
        localId: result.localId,
        messageId: result.messageId,
        seq: result.seq,
        didWrite: result.didWrite,
    };
}

type ExplicitUserRecoveryDecision = ExplicitUserPromptRecoveryDecision;

function readExplicitUserRecoveryStatus(metadata: Metadata | null) {
    if (!metadata || typeof metadata !== 'object') return null;
    const parsed = SessionUsageLimitRecoveryV1Schema.safeParse(
        (metadata as Record<string, unknown>)[SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY],
    );
    return parsed.success ? parsed.data.status : null;
}

function hasBlockingExplicitUserRecoveryEvidence(metadata: Metadata | null): boolean {
    const status = readExplicitUserRecoveryStatus(metadata);
    return status === 'waiting' || status === 'armed' || status === 'checking';
}

function hasClearedConnectedServiceTransitionConstraint(metadata: Metadata | null): boolean {
    return readExplicitUserRecoveryStatus(metadata) === 'paused';
}
import {
    isAgentStateTooLargeError,
    updateSessionAgentStateWithAck,
    updateSessionMetadataWithAck,
    updateSessionMetadataWithAckResult,
} from './stateUpdates';
import { SOCKET_RPC_EVENTS } from '@happier-dev/protocol/socketRpc';
import {
    SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY,
    SessionUsageLimitRecoveryV1Schema,
    SESSION_RUNTIME_ACTIVITY_CLOSE_EVENT,
    SessionRuntimeActivityCloseAckSchema,
    SessionRuntimeActivityCloseRequestSchema,
    SessionTranscriptObservationProvenanceV1Schema,
} from '@happier-dev/protocol';
import {
    readSessionRuntimeActivityProjectionBoundary,
    type SessionRuntimeActivityProjectionBoundary,
} from './runtimeActivityProjection';
import type {
    PrimaryTurnStatusV1,
    SessionMessageRole,
    SessionPendingQueueDeliveryTiming,
    PendingRequestedActionV1,
    SessionRuntimeActivityProjection,
    SessionSystemRecord,
    SessionSystemRecordKind,
    SessionSystemRecordNamespace,
    SessionSystemRecordUpsertRequest,
    SessionTranscriptObservationProvenanceV1,
    SessionTurnsProjectionV1,
} from '@happier-dev/protocol';
import { calculateCost } from '@/utils/pricing';
import { buildPendingSessionUserMessageBody } from '@/session/services/buildPendingSessionUserMessageBody';
import { buildAcpAgentMessageEnvelope, shouldTraceAcpMessageType } from './acpMessageEnvelope';
import { normalizeAcpSessionMessageBody, normalizeCodexSessionMessageBody } from './sessionOutboundMessageNormalization';
import {
    resolveAcpSessionMessageRole,
    resolveClaudeSessionMessageRole,
    resolveCodexSessionMessageRole,
    resolveSessionEventMessageRole,
} from './messageRole';
import { buildUsageReportFromAcpTokenCount } from './acpTokenCountUsageReport';
import {
    fetchLatestUserPermissionIntentFromEncryptedTranscript,
    fetchRecentTranscriptTextItemsForAcpImportFromServer,
    type CommittedTranscriptIdentitySnapshot,
} from './transcriptQueries';
import { extractSemanticTranscriptItemFromDecryptedPayload } from '@/session/services/transcript/extractSemanticTranscriptItem';
import {
    discardPendingQueueV2Messages,
    enqueuePendingQueueV2MessageViaHttp,
    listPendingQueueV2DeliveryStatusesFromServer,
    listPendingQueueV2LocalIdsFromServer,
    listPendingQueueV2ActionableLocalIdsFromServer,
    materializeNextPendingQueueV2Message,
    blockPendingQueueV2Delivery,
    PendingQueueAcceptedSettlementError,
    PendingQueueAcceptedSettlementAmbiguousError,
    PendingQueueMaterializationTransportAmbiguousError,
    isAcceptedPendingQueueV2DeliveryNotFound,
    resolveAcceptedPendingQueueV2Delivery,
    readAcceptedPendingQueueV2DeliveryRetryDirective,
    type PendingMaterializationDeliveryState,
    type PendingQueueDeliveryBlockedReason,
    type PendingQueueMaterializedMessage,
    type PendingQueueMaterializeNextResult,
} from './pendingQueueV2Transport';
import {
    resolvePendingQueueReconcileWhenEmpty,
    type PendingQueueReadOptions,
} from './pendingQueueReadPolicy';
import { waitForTranscriptEncryptedMessageByLocalId } from './transcriptMessageLookup';
import { continuePendingQueueV2OnReleasedServer } from './pendingQueueV2ReleasedServerAdapter';
import { catchUpSessionMessagesAfterSeq } from './sessionMessageCatchUp';
import { fetchEncryptedTranscriptMessagesPage } from '@/session/replay/fetchEncryptedTranscriptMessages';
import {
    isV2ChangesSyncEnabled,
    runSessionChangesSyncOnConnect,
    type SessionCatchUpRequest,
    type SessionChangesSyncReason,
} from './sessionChangesSyncOnConnect';
import { fetchChangesAccountId } from '../changes';
import { handleSessionNewMessageUpdate } from './sessionNewMessageUpdate';
import {
    applyAcknowledgedRuntimeActivityProjection as reduceAcknowledgedRuntimeActivityProjection,
    handleSessionStateUpdate,
} from './sessionStateUpdateHandling';
import type { SessionSnapshotRefreshReasonInput } from './sessionSnapshotRefreshReason';
import {
    isActiveLatestTurnStatus,
    isTerminalTurnLifecycleEvent,
    latestTurnStatusForTurnLifecycleEvent,
    readLatestTurnStatusSnapshot,
    type LatestTurnStatusSnapshot,
    type SessionTurnLifecycleObserverEvent,
} from './sessionTurnStatusSnapshot';
import type { ACPMessageData, ACPProvider, SessionEventMessage } from './sessionMessageTypes';
import type { StreamedTranscriptEnqueueOptions } from './streamedTranscriptWriter/types';
import {
    createTurnAssistantTextSnapshotStore,
    extractTurnAssistantTextFromSessionContent,
    type TurnAssistantTextCandidate,
    type TurnAssistantTextSnapshot,
} from './turnAssistantTextSnapshot';
import {
    createManagedConnectionSupervisor,
    DEFAULT_MANAGED_CONNECTION_POLICY,
    type ManagedConnectionState,
    type ManagedConnectionSupervisor,
    type ReadinessProbeResult,
} from '@happier-dev/connection-supervisor';
import { createLoopbackReadinessProbe } from '@/api/connection/createLoopbackReadinessProbe';
import { createSessionSocketTransport } from './connection/createSessionSocketTransport';
import { ensureSessionConnectionSupervisionActive } from './connection/ensureSessionConnectionSupervisionActive';
import { SESSION_CONNECTION_STATE_EVENT } from './connection/sessionConnectionStateEvent';
import { connectionState } from '@/api/offline/serverConnectionErrors';
import {
    createAuthenticationHttpStatusError,
    isAuthenticationError,
    isPermanentRequestError,
    readAuthenticationStatus,
    readHttpStatus,
    isPermanentRequestStatus,
} from '@/api/client/httpStatusError';
import { serializeAxiosErrorForLog } from '@/api/client/serializeAxiosErrorForLog';
import {
    createDisconnectedEphemeralSendOutcome,
    type EphemeralSendOutcome,
} from './ephemeralSendOutcome';
import { serializeOutboundError } from './outboundErrorSerialization';
import { resolveServerHttpBaseUrl } from '@/session/transport/http/serverHttpBaseUrl';
import { resolveSessionControlSocketConnectTimeoutMs } from '@/session/transport/shared/sessionTimeouts';
import {
    executeExecutionRunAction,
    getExecutionRun,
    listExecutionRuns,
    sendExecutionRunMessage,
    startExecutionRun,
    stopExecutionRun,
    waitForExecutionRun,
} from '@/session/services/executionRuns';
import { normalizeExecutionRunWaitTimeoutMs } from '@/session/services/executionRunWaitTiming';
import { createEventShapeLoggerForLog } from '@/diagnostics/eventShapeForLog';
import { runSupervisedRequest } from '@/api/connection/requestSupervision/runSupervisedRequest';
import { updateAgentStateBestEffort, updateMetadataBestEffort, type AgentStateWriteOptions } from './sessionWritesBestEffort';
import { readCliClientUpgradeRequired } from '@/api/clientCompatibility/cliClientCompatibility';
import { normalizeAgentPromptPayload } from '@/agent/core/AgentPromptPayload';
import type {
    MaterializeNextPendingOptions,
    MaterializeNextPendingResult,
    PendingMaterializationDiagnosticPhase,
    PendingInputSteerNowAdmission,
    ClaudeTranscriptObservation,
    RecoveredClaudeTranscriptMessage,
    SessionUserMessageDeliveryInfo,
} from './sessionClientPort';
import {
    CommittedUserMessageSeqTracker,
    type CommittedUserMessageSeqWaitOptions,
} from './committedUserMessageSeqTracker';
import {
    createSessionMutationOutbox,
    SessionMutationJournalAdmissionBlockedError,
    type RuntimeActivitySnapshotTail,
    type SessionMutationDeliveryIssue,
    type SessionMutationOutbox,
} from './mutations/createSessionMutationOutbox';
import {
    createSessionMessageCommitRetry,
    type SessionMessageCommitRetryToken,
} from './sessionMessageCommitRetry';
import {
    createTranscriptMessageAppendMutation,
} from './mutations/sessionMutationTypes';
import { createSessionTurnLifecycle } from '@/agent/runtime/session/turn/lifecycle';
import { createSessionUsageLimitRecoveryRuntime } from '@/session/usageLimitRecoveryControls/createSessionUsageLimitRecoveryRuntime';
import { observeAcpLifecycleMarker } from '@/agent/runtime/session/turn/lifecycleMarkerAdapter';
import type { SessionTurnLifecycleControllerWithActiveTurnWitness } from '@/agent/runtime/session/turn/types';
import { createSessionTurnMutationWriter } from '@/agent/runtime/session/turn/writer';
import { notifyDaemonConnectedServiceTurnLifecycle, notifyDaemonConnectedServiceUsageLimitWaitResumeCancel } from '@/daemon/controlClient';
import {
    ConnectedServiceTurnLifecycleResultSchema,
    type ConnectedServiceTurnLifecycleResult,
    nativeProviderSourceFromMetadata,
    type TurnCompletionContract,
} from '@/daemon/connectedServices/connectedServiceTurnLifecycleContract';
import {
    applyKnownPendingQueueState,
    countMaterializablePendingRows,
    readKnownPendingQueueState,
    UNKNOWN_PENDING_QUEUE_STATE,
    type KnownPendingQueueState,
    type PendingQueueState,
} from './pendingQueueState';
import type { PendingForegroundSteerability } from './pendingForegroundSteerability';
import {
    type PendingQueueRuntimeActivityProjection,
} from '@/agent/runtime/sessionInput/pendingQueueDrainPolicy';
import type { ProviderOwnedUserMessageEchoClassifier } from './providerOwnedUserMessageEcho';

function reportPendingMaterializationDiagnosticPhase(
    observer: ((phase: PendingMaterializationDiagnosticPhase) => void) | undefined,
    phase: PendingMaterializationDiagnosticPhase,
): void {
    try {
        observer?.(phase);
    } catch {
        // Diagnostics must never alter materialization or provider-custody behavior.
    }
}

/** A runtime-owned transcript order: runs a commit after the rows the runtime produced before it. */
export type SessionTranscriptCommitOrder = Readonly<{
    runInOrder: <T>(commit: () => Promise<T>) => Promise<T>;
}>;

export type SessionProviderInputOutcomeProducer = Readonly<{
    providerId: CatalogAgentId;
    mode: string;
    /** Provider-owned proof that this producer is the active runtime tuple for this session. */
    matchesCurrentSession: (session: Readonly<{ metadata: Metadata | null }>) => boolean;
    /**
     * Commits an accepted input's transcript row in the runtime's order, after the output the
     * runtime produced before accepting it. Without it, the row commits as soon as it is accepted.
     */
    transcriptCommitOrder?: SessionTranscriptCommitOrder;
}>;

/** Why a provider input outcome producer was not bound to this session. */
type ProviderInputOutcomeBindRefusal =
    | Readonly<{ kind: 'producer_agent_differs_from_session_agent'; sessionAgentId: CatalogAgentId }>
    | Readonly<{ kind: 'producer_mode_missing' }>
    | Readonly<{ kind: 'producer_runtime_check_missing' }>
    | Readonly<{ kind: 'producer_runtime_not_current' }>
    | Readonly<{ kind: 'producer_runtime_check_threw'; error: unknown }>;

type SessionProviderInputOutcomeIdentity = Readonly<{
    localId: string;
}>;

export type SessionProviderInputRejectedBeforeEffectReason = Extract<
    PendingQueueDeliveryBlockedReason,
    | 'terminal_composer_draft'
    | 'runtime_config_blocked'
    | 'provider_unavailable_before_acceptance'
    | 'runtime_disposed_before_delivery'
    | 'invalid_prompt_text'
    | 'attempt_expired_before_write'
    | 'provider_rejected_before_acceptance'
    | 'steering_unavailable'
    | 'payload_too_large'
>;

const PROVIDER_INPUT_REJECTED_BEFORE_EFFECT_REASONS = new Set<PendingQueueDeliveryBlockedReason>([
    'terminal_composer_draft',
    'runtime_config_blocked',
    'provider_unavailable_before_acceptance',
    'runtime_disposed_before_delivery',
    'invalid_prompt_text',
    'attempt_expired_before_write',
    'provider_rejected_before_acceptance',
    'steering_unavailable',
    'payload_too_large',
]);

const REVERSIBLE_PROVIDER_INPUT_BLOCK_REASONS = new Set<PendingQueueDeliveryBlockedReason>([
    'terminal_composer_draft',
    'runtime_config_blocked',
    'provider_unavailable_before_acceptance',
]);

function isReversibleProviderInputBlockReason(
    reason: PendingQueueDeliveryBlockedReason,
): boolean {
    return REVERSIBLE_PROVIDER_INPUT_BLOCK_REASONS.has(reason);
}

function isSessionProviderInputRejectedBeforeEffectReason(
    value: unknown,
): value is SessionProviderInputRejectedBeforeEffectReason {
    return typeof value === 'string'
        && PROVIDER_INPUT_REJECTED_BEFORE_EFFECT_REASONS.has(value as PendingQueueDeliveryBlockedReason);
}

export type SessionProviderInputOutcome =
    | (SessionProviderInputOutcomeIdentity & Readonly<{
        kind: 'accepted';
        /** Terminal handoff confirms invocation and leaves the provider to publish its own turns. */
        delivery?: Readonly<{ kind: 'primary_turn' | 'command' | 'terminal_handoff' }>;
        providerRequestId?: string;
        providerTurnId?: string;
        /** Model captured for this new provider prompt before dispatch. Omitted for in-flight steer. */
        appliedModelId?: string;
    }>)
    | (SessionProviderInputOutcomeIdentity & Readonly<{
        kind: 'rejected_before_effect';
        reason: SessionProviderInputRejectedBeforeEffectReason;
    }>)
    | (SessionProviderInputOutcomeIdentity & Readonly<{ kind: 'effect_may_have_occurred' }>)
    | (SessionProviderInputOutcomeIdentity & Readonly<{ kind: 'custody_observed' }>);

export type SessionProviderInputOutcomeObserver = (outcome: SessionProviderInputOutcome) => void;

function resolveSessionCatalogAgentId(metadata: unknown): CatalogAgentId {
    return inferAgentIdFromSessionMetadata(metadata, 'claude');
}

type RpcLifecycleRegistration = Readonly<{
    dispose: () => Promise<void>;
}>;

const STALE_LOCAL_ACTIVE_TURN_RECONCILE_MS = 5 * 60 * 1000;

function isProviderProgressTranscriptBody(value: unknown): boolean {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const body = value as { role?: unknown; content?: { type?: unknown; data?: { type?: unknown } } };
    return body.role !== 'user'
        && !(body.role === 'agent' && body.content?.type === 'event' && body.content.data?.type === 'message');
}

function readPlannedServerRestartRetryAfterMs(payload: unknown): number | undefined {
    if (!payload || typeof payload !== 'object') return undefined;
    const raw = (payload as { retryAfterMs?: unknown }).retryAfterMs;
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0) return undefined;
    return Math.trunc(raw);
}

function arePendingQueueStatesEqual(left: PendingQueueState, right: PendingQueueState): boolean {
    if (left.known !== right.known) return false;
    if (!left.known || !right.known) return true;
    return left.pendingCount === right.pendingCount
        && left.pendingBlockedCount === right.pendingBlockedCount
        && left.pendingVersion === right.pendingVersion;
}

type RuntimeActivityProjectionForPendingDrain = PendingQueueRuntimeActivityProjection & Readonly<{
    runtimeActivityObservedAt?: unknown;
}>;

function readRuntimeActivityProjectionForPendingDrain(value: unknown): RuntimeActivityProjectionForPendingDrain {
    return readSessionRuntimeActivityProjectionBoundary(value);
}

function resolveSessionSocketMachineIdForBootstrap(metadata: Metadata | null): string | undefined {
    if (!metadata || typeof metadata.machineId !== 'string') {
        return undefined;
    }
    const machineId = metadata.machineId.trim();
    return machineId.length > 0 ? machineId : undefined;
}

function readUnknownRecordProperty(value: unknown, key: string): unknown {
    if (!value || typeof value !== 'object') return undefined;
    return (value as Record<string, unknown>)[key];
}

function isTerminalPendingDeliveryNotFound(
    operation: 'accepted' | 'block',
    error: unknown,
): boolean {
    if (operation === 'accepted') {
        return isAcceptedPendingQueueV2DeliveryNotFound(error);
    }
    return axios.isAxiosError(error) && error.response?.status === 404;
}

function serializeAcceptedPendingSettlementErrorForLog(error: unknown): Record<string, unknown> {
    const serialized = serializeAxiosErrorForLog(error);
    if (error instanceof PendingQueueAcceptedSettlementAmbiguousError) {
        return { ...serialized, classification: error.classification, cause: serializeAxiosErrorForLog(error.cause) };
    }
    if (!(error instanceof PendingQueueAcceptedSettlementError)) return serialized;
    return {
        ...serialized,
        settlementError: error.settlementError,
        ...(error.retryAfterMs !== undefined ? { retryAfterMs: error.retryAfterMs } : {}),
        ...(error.correlationId ? { correlationId: error.correlationId } : {}),
    };
}

function readAcceptedPendingSettlementFailureDiagnostic(error: unknown) {
    if (error instanceof PendingQueueAcceptedSettlementError) {
        const ack = AcceptedPendingSettlementResponseV1Schema.safeParse({
            ok: false,
            error: error.settlementError,
            ...(error.settlementError === 'transaction-unavailable' ? {
                retryAfterMs: error.retryAfterMs,
                ...(error.correlationId ? { correlationId: error.correlationId } : {}),
            } : {}),
        });
        if (ack.success && !ack.data.ok) {
            return {
                kind: 'server_ack' as const,
                error: ack.data.error,
                ...(ack.data.error === 'transaction-unavailable' && ack.data.correlationId
                    ? { correlationId: ack.data.correlationId } : {}),
            };
        }
    } else if (error instanceof PendingQueueAcceptedSettlementAmbiguousError) {
        if (error.classification === 'transport_failure' || error.classification === 'malformed_ack') {
            return { kind: 'ambiguous' as const, classification: error.classification };
        }
    } else if (error && typeof error === 'object' && 'code' in error) {
        if (error.code === 'socket_not_connected' || error.code === 'socket_ack_timeout') {
            return { kind: 'socket' as const, code: error.code };
        }
    }
    return { kind: 'unknown' as const };
}

export function classifySessionTransportErrorToProbeResult(
    error: unknown,
): Exclude<ReadinessProbeResult, Readonly<{ status: 'ready' }>> | null {
    if (readCliClientUpgradeRequired(error)) {
        return {
            status: 'auth_failed',
            statusCode: 426,
            errorMessage: 'This Happier session runner must be upgraded before it can sync sessions.',
        };
    }
    const statusCode = readAuthenticationStatus(error);
    if (!statusCode) return null;
    return {
        status: 'auth_failed',
        statusCode,
        errorMessage: error instanceof Error ? error.message : 'Authentication failed',
    };
}

function logSessionConnectionState(state: ManagedConnectionState): void {
    logger.infoFile('[API] Session socket connection state', {
        phase: state.phase,
        reason: state.reason,
        attempt: state.attempt,
        nextRetryAt: state.nextRetryAt,
        lastErrorMessage: state.lastErrorMessage
            ? redactBugReportSensitiveText(state.lastErrorMessage)
            : null,
    });
}

const SESSION_PRESENCE_RECONNECT_REASSERT_DELAY_MS = 2_000;
// Bounded retry of a connected socket's setup after it returned false: 250 ms doubling to a 30 s
// cap, ten attempts (about 92 s). After that, a pending-input pass or a reconnect starts setup.
const SESSION_SOCKET_SETUP_RETRY_BASE_MS = 250;
const SESSION_SOCKET_SETUP_RETRY_MAX_MS = 30_000;
const SESSION_SOCKET_SETUP_MAX_CONNECT_ATTEMPTS = 10;

/** One connection's setup: readiness convergence (retried on failure), then its completion steps once. */
type ConnectedSessionSetup = {
    readonly epoch: number;
    readonly socket: Socket<ServerToClientEvents, ClientToServerEvents>;
    readonly isReconnect: boolean;
    /** Aborted when a newer connection replaces this one or the client starts closing. */
    readonly lifetime: AbortController;
    contractPrepared: boolean;
    failedAttempts: number;
    attempt: Promise<boolean> | null;
    completion: Promise<void> | null;
};
// How long a `thinking=true` keepalive may persist against an already-terminal turn status
// before the publisher self-heals it to idle. Comfortably longer than a new turn's
// status-update lag, well under the UI's ~120s thinking-freshness window.
// Eric, 2026-12-09: timeouts are at least 60 s. Was 15_000; the floor still fits under the 120 s window.
const STUCK_THINKING_TERMINAL_KEEPALIVE_GUARD_MS = TIMEOUT_FLOOR_MS;
const SESSION_CLIENT_RECEIVED_MESSAGE_ID_CACHE_MAX_ENTRIES = 1_000;
const SESSION_CLIENT_TOOL_CALL_CACHE_MAX_ENTRIES = 1_000;
// Explicit transport uncertainty and abandoned custody still need recovery. Elapsed time
// alone cannot invalidate the claim of a producer that can still accept the input.
const PENDING_REOFFER_DELAY_MS = 60_000;
const MAX_PENDING_OUTCOME_WRITES = 4;
// Eric requires at least 60 s even for overrides. A shorter watchdog could re-offer input before a slow provider answers.
const PENDING_CUSTODY_OUTCOME_TIMEOUT_MS = 120_000;
// Keep equal to apps/server/sources/app/session/pending/pendingMessageService.ts
// UNCERTAIN_DELIVERY_TOMBSTONE_REASONS: both retain identity for exact late acceptance.
const UNCERTAIN_PENDING_DELIVERY_TOMBSTONE_REASONS: ReadonlySet<string> = new Set([
    'dismissed_uncertain', 'resent_as_new',
]);
// Recovery only: hints and turn-end remain the fast path. Slow *successful* reads also
// stretch the cadence so a saturated relay does not need to fail before we shed reads.
const PENDING_DISCOVERY_BASE_DELAY_MS = 300_000;
const PENDING_DISCOVERY_MAX_DELAY_MS = 1_800_000;
const PENDING_DISCOVERY_MAX_TIMER_DELAY_MS = 2_147_483_647;
const PENDING_DISCOVERY_FAST_READ_MS = 1_000;
const PENDING_DISCOVERY_SLOW_READ_MS = 2_000;
type SessionSnapshotReadResult =
    | Readonly<{ status: 'readable'; elapsedMs: number; pendingQueueState: KnownPendingQueueState | null; archived: boolean }>
    | Readonly<{ status: 'failed'; retryable: boolean; retryAfterMs?: number }>
    | Readonly<{ status: 'obsolete' }>;
type SessionSocketAckWriteEvent = 'update-metadata' | 'update-state';
type SessionAliveMode = 'local' | 'remote';
type SessionAlivePayload = Readonly<{
    sid: string;
    time: number;
    thinking: boolean;
    mode: SessionAliveMode;
    latestTurnStatus?: PrimaryTurnStatusV1;
    latestTurnStatusObservedAt?: number;
}>;
type SessionPresenceSnapshot = Readonly<{
    thinking: boolean;
    mode: SessionAliveMode;
}>;
type AcceptedCanonicalPendingDeliveryOperationAuthority = Readonly<{
    producerGeneration: number;
    sessionConnectionEpoch: number;
    socket: Socket<ServerToClientEvents, ClientToServerEvents>;
    abortSignal: AbortSignal;
}>;
/**
 * One lost-publisher episode. The first refusal requests one supervisor reconnect, whose connect
 * path reclaims publisher status; a refusal on that reclaimed connection is terminal until a
 * later connection claims publisher status again. Any accepted claim ends the episode. A reconnect
 * that does not reclaim publisher status within `configuration.pendingPublisherRecoveryDeadlineMs`
 * completes the episode as terminal too, so recovery always ends.
 */
type PendingPublisherRecovery =
    | Readonly<{ state: 'current' }>
    | Readonly<{ state: 'reconnect_requested'; episode: number }>
    | Readonly<{ state: 'reclaimed'; sessionConnectionEpoch: number }>
    | Readonly<{ state: 'publisher_lost' }>;

function readFiniteTimestampMs(value: unknown): number | null {
    if (typeof value !== 'number' && typeof value !== 'bigint') return null;
    const numeric = typeof value === 'bigint' ? Number(value) : value;
    if (!Number.isFinite(numeric) || numeric < 0) return null;
    return Math.trunc(numeric);
}

type SessionSocketNotReadyError = Error & Readonly<{
    code: 'socket_not_connected' | 'socket_auth_failed' | 'session_closed';
    event: SessionSocketAckWriteEvent;
    retryable: boolean;
}>;

function createSessionSocketNotReadyError(params: Readonly<{
    code: SessionSocketNotReadyError['code'];
    event: SessionSocketAckWriteEvent;
    message: string;
    retryable: boolean;
}>): SessionSocketNotReadyError {
    const error = new Error(params.message) as SessionSocketNotReadyError;
    Object.defineProperty(error, 'code', { value: params.code, enumerable: true });
    Object.defineProperty(error, 'event', { value: params.event, enumerable: true });
    Object.defineProperty(error, 'retryable', { value: params.retryable, enumerable: true });
    return error;
}

export class ApiSessionClient extends EventEmitter {
    private static readonly STARTUP_MESSAGE_CATCH_UP_RETRY_DELAYS_MS = [250, 1_000, 2_500] as const;

    private readonly token: string;
    private readonly requestSettlementEncryptionScope: AgentStateRequestSettlementEncryptionScope;
    readonly sessionId: string;
    private metadata: Metadata | null;
    private runtimeWorkingDirectory: string | null = null;
    private metadataVersion: number;
    private sessionSocketMachineId: string | undefined;
    private agentState: AgentState | null;
    private agentStateVersion: number;
    private socket!: Socket<ServerToClientEvents, ClientToServerEvents>;
    private userSocket: Socket<ServerToClientEvents, ClientToServerEvents>;
    private readonly pendingMessages: Array<{ message: UserMessage; deliveryInfo: SessionUserMessageDeliveryInfo; custody?: PendingInputCustody | undefined }> = [];
    private pendingMessageRegistration: Readonly<{
        ordinary: (message: UserMessage, info?: SessionUserMessageDeliveryInfo) => unknown | Promise<unknown>;
        boundCodexSteer?: (message: UserMessage, delivery: import('./sessionClientPort').BoundCodexSteerDelivery) => unknown | Promise<unknown>;
    }> | null = null;
    readonly rpcHandlerManager: RpcHandlerManager;
    private executionRunPermissionHandler: CodexLikePermissionHandler | null = null;
    private readonly rpcLifecycleRegistrations: RpcLifecycleRegistration[] = [];
    private executionRunLifecycleRegistration: RpcLifecycleRegistration | null = null;
    private agentStateLock = new AsyncLock();
    private requestSettlementAdmissionLock = new AsyncLock();
    private metadataLock = new AsyncLock();
    private encryptionKey: Uint8Array;
    private encryptionVariant: 'legacy' | 'dataKey';
    private readonly outboundShapeLogger = createEventShapeLoggerForLog({ logger, scope: 'session-out' });
    private sessionConnectionSupervisor: ManagedConnectionSupervisor | null = null;
    private currentConnectionState: ManagedConnectionState = {
        phase: 'idle',
        reason: null,
        attempt: 0,
        nextRetryAt: null,
        lastConnectedAt: null,
        lastDisconnectedAt: null,
        lastErrorMessage: null,
    };
    private queuedDisconnectedSessionMessages = new Map<string, QueuedSessionMessage>();
    private readonly sessionEncryptionMode: 'e2ee' | 'plain';
    private disconnectedSendLogged = false;
    private latestSessionPresence: SessionPresenceSnapshot = { thinking: false, mode: 'remote' };
    private reconnectPresenceReassertTimer: ReturnType<typeof setTimeout> | null = null;
    // LocalId registries are intentionally phase-specific:
    // pendingMaterializedLocalIds: optimistic UI rows awaiting materialization.
    // committedLocalIdsAwaitingEcho: committed outbound rows awaiting socket echo.
    // pendingQueueMaterializedLocalIds: pending queue rows already emitted locally.
    // agentQueueEchoSuppressedLocalIds: local prompt echoes already handled for the live queue.
    // agentQueueDeliveredLocalIds: prompt attempts already handed to the live agent queue.
    // explicitUserRecoveryDecisionsByLocalId: one provider-neutral pre-delivery decision for each
    //   fresh direct prompt id. The result, including a blocking result, is replayed exactly once.
    private readonly pendingMaterializedLocalIds = new Set<string>();
    private readonly committedLocalIdsAwaitingEcho = new Set<string>();
    private readonly pendingClaudeJsonlConsumedKeysByLocalId = new Map<string, string>();
    private readonly liveClaudeCreatedAtByLocalId = new Map<string, number>();
    private readonly pendingQueueMaterializedLocalIds = new Set<string>();
    private readonly canonicalPendingDeliveryByLocalId = new Map<string, Readonly<{
        custody: PendingInputCustody;
        state: PendingMaterializationDeliveryState;
        /** The provider-input producer generation bound when the row was claimed. */
        producerGeneration: number;
        custodyObserved?: boolean;
        requestedAction?: PendingRequestedActionV1;
        providerAction?: import('@happier-dev/protocol').PendingProviderAction;
        /** The row's send time (ms since epoch, server clock), when the claim reported one. */
        sentAtMs?: number;
        acceptedDeliveryKind?: NonNullable<Extract<SessionProviderInputOutcome, { kind: 'accepted' }>['delivery']>['kind'];
        turnPublication?: {
            turnId: string | null;
            published: boolean;
        };
    }>>();
    // Timed-out claims still owned by their live producer. Later rows may pass them.
    private readonly heldProviderClaimLocalIds = new Set<string>();
    // Claimed rows delivered inside one provider input, keyed by that input's carrier localId.
    // Backends report outcomes for the carrier only; each outcome and block applies to its riders
    // too, so a rider settles only after the provider accepted the input containing it.
    private readonly pendingBatchRiderLocalIdsByCarrier = new Map<string, readonly string[]>();
    // Generic reversible provider-path blocks retain identity so exact late provider evidence can
    // still settle the row. A proven pre-provider lifecycle failure retires it after durable block.
    private readonly serverBlockedCanonicalPendingDeliveryLocalIds = new Set<string>();
    private readonly pendingCustodyOutcomeTimers = new Map<string, ReturnType<typeof setTimeout>>();
    private readonly canonicalPendingDeliveryBlocks = new Map<string, Readonly<{
        reason: PendingQueueDeliveryBlockedReason;
        providerEffect?: 'none';
        status: 'pending' | 'written';
        failures: number;
    }>>();
    // The provider can report a precise rejection while a terminal turn observer reports only
    // ambiguity. Serialize those writes per exact claim so a later weaker report observes the
    // already-settled claim instead of overwriting the durable reason.
    private readonly canonicalPendingDeliveryBlockWritesByLocalId = new Map<string, Promise<boolean>>();
    private readonly agentQueueEchoSuppressedLocalIds = new Set<string>();
    private readonly agentQueueDeliveredLocalIds = new Set<string>();
    private readonly explicitUserRecoveryDecisionsByLocalId = new Map<string, Promise<ExplicitUserRecoveryDecision>>();
    private readonly acceptedProviderInputLocalIds = new Set<string>();
    private readonly acceptedSettlementAttempts = new WeakMap<PendingInputCustody, number>();
    private providerInputOutcomeProducerGeneration = 0;
    private readonly providerInputTerminalOutcomeByLocalId = new Map<string, 'accepted' | 'rejected_before_effect'>();
    private readonly providerInputAcceptedTurnIdByLocalId = new Map<string, string>();
    private readonly providerInputRejectedReasonByLocalId = new Map<string, SessionProviderInputRejectedBeforeEffectReason>();
    private readonly providerInputOutcomeWaiters = new Map<string, Set<(outcome: Readonly<{
        kind: 'accepted' | 'rejected_before_effect';
        providerTurnId?: string;
        reason?: SessionProviderInputRejectedBeforeEffectReason;
    }>) => void>>();
    private readonly providerInputUncertainLocalIds = new Set<string>();
    private readonly acceptedCanonicalPendingDeliveryResolutionWrites = new Set<Promise<void>>();
    private readonly acceptedCanonicalPendingDeliveryResolutionLocalIdsInFlight = new Set<string>();
    // Held inputs already named in the runner log; pruned to the currently held set at each hold.
    private readonly materializationHeldLoggedLocalIds = new Set<string>();
    private readonly runtimeTerminationAbortController = new AbortController();
    private readonly committedLocalIdCleanupTimers = new Map<string, ReturnType<typeof setTimeout>>();
    private readonly agentQueueEchoSuppressedLocalIdCleanupTimers = new Map<string, ReturnType<typeof setTimeout>>();
    private readonly agentQueueDeliveredLocalIdCleanupTimers = new Map<string, ReturnType<typeof setTimeout>>();
    private readonly explicitUserRecoveryCheckedLocalIdCleanupTimers = new Map<string, ReturnType<typeof setTimeout>>();
    private pendingWakeSeq = 0;
    private pendingQueueState: PendingQueueState = UNKNOWN_PENDING_QUEUE_STATE;
    private pendingQueueStateReconcileInFlight: {
        request: { force: boolean; discovery: boolean };
        promise: Promise<boolean>;
    } | null = null;
    private pendingReofferTimer: ReturnType<typeof setTimeout> | null = null;
    private pendingReofferDue = false;
    private pendingReofferNeeded = false;
    private pendingDiscoveryTimer: ReturnType<typeof setTimeout> | null = null;
    private pendingDiscoveryProducer: Readonly<{ generation: number; producer: SessionProviderInputOutcomeProducer }> | null = null;
    private pendingDiscoveryDelayMs = PENDING_DISCOVERY_BASE_DELAY_MS;
    private pendingDiscoveryNotBeforeMs = 0;
    private pendingDiscoveryReadFailed = false;
    private pendingDiscoveryArchived = false;
    private lastPendingQueueStateReconcileAt = 0;
    private latestTurnStatus: LatestTurnStatusSnapshot | undefined = undefined;
    private latestTurnStatusObservedAtMs: number | null = null;
    // Defense-in-depth against a stuck `thinking=true` keepalive that no live turn backs:
    // when the latest turn status is already terminal but `thinking` stays latched, the 2s
    // keepalive would otherwise republish thinking=true with fresh timestamps forever
    // (stuck "working"/"online"). We tolerate a brief window (a new turn's status update can
    // lag its thinking flip) then self-heal to idle, emitting one-shot telemetry.
    private thinkingLatchTerminalSinceMs: number | null = null;
    private reportedStuckThinkingSelfHeal = false;
    private localActiveTurnStartedAtMs: number | null = null;
    /** Decisions settled before this (the latest turn's end, else this runner's start) are history. */
    private completedRequestHistoryCutoffMs = Date.now();
    /** Tool calls closed in the current turn; a decision settled before its call closed is history. */
    private readonly completedRequestToolCallClosedAtMs = new Map<string, number>();
    private lastLocalActiveTurnProgressAtMs: number | null = null;
    private runtimeActivityProjection: RuntimeActivityProjectionForPendingDrain = {};
    private lastTurnStatusRefreshPendingVersion: number | null = null;
    private lastBlockedTurnStatusRefreshAt = 0;
    private readonly sessionMessageCommitRetry = createSessionMessageCommitRetry<SessionMessageCommitPayload, ReturnType<typeof setTimeout>>({
        maxAttempts: 3,
        resolveDelayMs: (attempt) => 1_000 * attempt,
        scheduleTimer: (callback, delayMs) => {
            const timer = setTimeout(callback, delayMs);
            timer.unref?.();
            return timer;
        },
        clearTimer: (timer) => clearTimeout(timer),
    });
    private userSocketDisconnectTimer: ReturnType<typeof setTimeout> | null = null;
    private closed = false;
    private readonly metadataWaitAbortController = new AbortController();
    private readonly archiveInputAdmission: SessionArchiveInputAdmission | null;
    private readonly archiveAdmissionTermination = new AbortController();
    private runtimeTerminationStarted = false;
    private snapshotSyncInFlight: Promise<SessionSnapshotReadResult> | null = null;
    private readonly toolCallCanonicalNameByProviderAndId = new Map<string, { rawToolName: string; canonicalToolName: string }>();
    private readonly permissionToolCallRawInputByProviderAndId = new Map<string, unknown>();
    private readonly toolCallInputByProviderAndId = new Map<string, unknown>();
    private readonly receivedMessageIds = new LruSet(SESSION_CLIENT_RECEIVED_MESSAGE_ID_CACHE_MAX_ENTRIES);
    private lastObservedMessageSeq = 0;
    private lastObservedUserMessageSeq = 0;
    private readonly turnAssistantTextSnapshotStore = createTurnAssistantTextSnapshotStore({
        maxTextChars: configuration.readyNotificationAssistantTextMaxChars,
    });
    private hasConnectedOnce = false;
    /**
     * Increments on every session socket connect. Live-stream writers use this to detect
     * reconnects and resync receivers with a full snapshot before resuming delta emissions.
     */
    private sessionConnectionEpoch = 0;
    private sessionSyncPendingInputServerContract: SessionSyncPendingInputServerContractResult | null = null;
    private pendingPublisherRecovery: PendingPublisherRecovery = { state: 'current' };
    private pendingPublisherRecoveryEpisode = 0;
    private pendingPublisherRecoveryDeadlineTimer: ReturnType<typeof setTimeout> | null = null;
    /** Set at `close()` entry, before its awaits, so no in-flight continuation can start a recovery episode. */
    private closeStarted = false;
    private pendingInputReadinessAbortController: AbortController | null = null;
    private convergePendingInputReadiness: ((onContractPrepared?: () => void) => Promise<boolean>) | null = null;
    private ensureConnectedSessionSetupForPendingInput: (() => void) | null = null;
    private retireConnectedSessionSetup: (() => void) | null = null;
    private readonly transcriptReplayReadyListeners = new Set<(signal: AbortSignal) => Promise<void>>();
    private changesSyncInFlight: Promise<void> | null = null;
    private readonly sessionChangesCursorByAccountId = new Map<string, number>();
    private accountIdPromise: Promise<string> | null = null;
    private accountSettingsSyncBarrier: Promise<boolean> | null = null;
    private accountSettingsSyncBarrierState: 'applying' | 'failed' | null = null;
    private accountSettingsSyncFailure: unknown = null;
    private accountSettingsRequestInFlight: Promise<boolean> | null = null;
    private accountSettingsPendingEligibilityWakeWithheld = false;
    private accountSettingsEventRevision = 0;
    private accountSettingsHighestObservedVersion = -1;
    private userSocketSettingsConnectionEpoch = 0;
    private userSocketSettingsConvergedEpoch = -1;
    private userSocketSettingsConvergenceInFlight: Promise<void> | null = null;
    private readonly accountSettingsRetryEpisode = new PendingInputRetryEpisode('account_settings');
    private accountSettingsRetryAbortController: AbortController | null = null;
    private accountSettingsRetryRequiresUserSocket = true;
    private readonly accountSettingsEligibilityWaiters = new Set<() => void>();
    private accountSettingsHintConvergenceInFlight: Promise<void> | null = null;
    private startupMessageCatchUpStarted = false;
    private startupMessageCatchUpRetryIndex = 0;
    private startupMessageCatchUpRetryTimer: ReturnType<typeof setTimeout> | null = null;
    private startupMessageCatchUpInitialAfterSeq = 0;
    private readonly startupMessageCatchUpExplicitAfterSeq: number | null;
    private readonly startedByDaemonProcess: boolean;
    /** The active turn a provider runner marked as settled by its own result (see TURN_COMPLETION_CONTRACTS). */
    private resultBoundTurnCompletion: Readonly<{ turnId: string; contract: TurnCompletionContract }> | null = null;
    private readonly transcriptStorage: 'persisted' | 'direct';
    private readonly transcriptRecoveryErrorStateByLocalId = new Map<string, { lastLoggedAt: number; suppressed: number }>();
    private messageCommitQueueTail: Promise<unknown> = Promise.resolve();
    private bestEffortMessageCommitQueueTail: Promise<unknown> = Promise.resolve();
    private requiredMessageCommitQueueTail: Promise<unknown> = Promise.resolve();
    private readonly messageCommitQueueDiagnostics = createSerializedWorkQueueDiagnostics({
        queueName: 'session-message-commit',
        slowAfterMs: 30_000,
        report: (report) => {
            logger.infoFile('[SOCKET] Serialized message commit queue diagnostic', {
                sessionId: this.sessionId,
                ...report,
            });
        },
    });
    private daemonTurnLifecycleNotifyTail: Promise<void> = Promise.resolve();
    private readonly pendingDurableSessionWrites = new Set<Promise<void>>();
    private readonly committedUserMessageSeqTracker = new CommittedUserMessageSeqTracker();
    private readonly sessionMutationOutbox: SessionMutationOutbox;
    private readonly runtimeActivitySnapshotPublisher: RuntimeActivitySnapshotSessionMutationPublisher;
    readonly sessionTurnLifecycle: SessionTurnLifecycleControllerWithActiveTurnWitness;
    private readonly sessionRuntimeControls: Partial<SessionRuntimeControls> = {};
    private usageLimitRecoveryRuntime: ReturnType<typeof createSessionUsageLimitRecoveryRuntime> | null = null;
    private providerUsageLimitRecoveryCheckNow: SessionRuntimeControls['checkUsageLimitRecoveryNow'];
    private readonly baseSessionRuntimeControls: Partial<SessionRuntimeControls> = {};
    private readonly sessionRuntimeControlRegistrations = new Set<Partial<SessionRuntimeControls>>();
    private providerOwnedUserMessageEchoClassifier: ProviderOwnedUserMessageEchoClassifier | null = null;
    readonly executionRuns = {
        start: async (request: unknown) =>
            await startExecutionRun({
                ...this.getExecutionRunServiceContext(),
                request,
            }),
        list: async (request: unknown) =>
            await listExecutionRuns({
                ...this.getExecutionRunServiceContext(),
                request,
            }),
        get: async (request: unknown) =>
            await getExecutionRun({
                ...this.getExecutionRunServiceContext(),
                request,
            }),
        send: async (request: unknown) =>
            await sendExecutionRunMessage({
                ...this.getExecutionRunServiceContext(),
                request,
            }),
        stop: async (request: unknown) =>
            await stopExecutionRun({
                ...this.getExecutionRunServiceContext(),
                request,
            }),
        action: async (request: unknown) =>
            await executeExecutionRunAction({
                ...this.getExecutionRunServiceContext(),
                request,
            }),
        wait: async (request: unknown) => {
            const rawTimeoutSeconds = readUnknownRecordProperty(request, 'timeoutSeconds');

            return await waitForExecutionRun({
                ...this.getExecutionRunServiceContext(),
                runId: String(readUnknownRecordProperty(request, 'runId') ?? ''),
                timeoutMs: normalizeExecutionRunWaitTimeoutMs(rawTimeoutSeconds),
            });
        },
    } as const;

    /**
     * Returns the latest known agentState (may be stale if socket is disconnected).
     * Useful for rebuilding in-memory caches (e.g. permission allowlists) without server changes.
     */
    getAgentStateSnapshot(): AgentState | null {
        return this.agentState;
    }

    async readSessionTurnsProjection(): Promise<SessionTurnsProjectionV1 | null> {
        return await fetchSessionTurnsProjection({
            token: this.token,
            sessionId: this.sessionId,
        });
    }

    beginTurnAssistantTextSnapshot(params?: {
        turnToken?: string;
        startSeqExclusive?: number | null;
    }): string {
        return this.turnAssistantTextSnapshotStore.beginTurn(params);
    }

    getTurnAssistantTextSnapshot(params: {
        turnToken?: string | null;
        startSeqExclusive?: number | null;
    }): TurnAssistantTextSnapshot | null {
        return this.turnAssistantTextSnapshotStore.getForTurn(params);
    }

    private getExecutionRunServiceContext() {
        return {
            token: this.token,
            sessionId: this.sessionId,
            mode: this.sessionEncryptionMode,
            ctx: {
                encryptionKey: this.encryptionKey,
                encryptionVariant: this.encryptionVariant,
            },
        } as const;
    }

    private logSendWhileDisconnected(context: string, details?: Record<string, unknown>): void {
        if (this.socket.connected || this.disconnectedSendLogged) return;
        this.disconnectedSendLogged = true;
        logger.debug(
            `[API] Socket not connected; queueing ${context} until supervised reconnect.`,
            details
        );
    }

    subscribeToSessionConnectionState(listener: (state: ManagedConnectionState) => void): () => void {
        this.on(SESSION_CONNECTION_STATE_EVENT, listener);
        return () => { this.off(SESSION_CONNECTION_STATE_EVENT, listener); };
    }

    subscribeToTranscriptReplayReady(listener: (signal: AbortSignal) => Promise<void>): () => void {
        this.transcriptReplayReadyListeners.add(listener);
        return () => { this.transcriptReplayReadyListeners.delete(listener); };
    }

    private isSessionSocketOnlineForAckWrite(): boolean {
        return (this.socket as Socket<ServerToClientEvents, ClientToServerEvents> | undefined)?.connected === true
            || this.currentConnectionState.phase === 'online';
    }

    private async waitForSessionSocketOnlineForAckWrite(event: SessionSocketAckWriteEvent): Promise<void> {
        if (this.isSessionSocketOnlineForAckWrite()) return;
        if (this.closed) {
            throw createSessionSocketNotReadyError({
                code: 'session_closed',
                event,
                message: `${event} session is closed`,
                retryable: false,
            });
        }

        const supervisor = this.sessionConnectionSupervisor;
        if (!supervisor) return;

        const timeoutMs = resolveSessionControlSocketConnectTimeoutMs();
        await new Promise<void>((resolve, reject) => {
            let settled = false;
            let timer: ReturnType<typeof setTimeout> | null = null;
            const cleanup = () => {
                if (timer) {
                    clearTimeout(timer);
                    timer = null;
                }
                this.off(SESSION_CONNECTION_STATE_EVENT, onStateChange);
            };
            const settle = (fn: () => void) => {
                if (settled) return;
                settled = true;
                cleanup();
                fn();
            };
            const check = () => {
                if (this.isSessionSocketOnlineForAckWrite()) {
                    settle(resolve);
                    return;
                }
                if (this.closed) {
                    settle(() => reject(createSessionSocketNotReadyError({
                        code: 'session_closed',
                        event,
                        message: `${event} session is closed`,
                        retryable: false,
                    })));
                    return;
                }
                if (this.currentConnectionState.phase === 'auth_failed') {
                    settle(() => reject(createSessionSocketNotReadyError({
                        code: 'socket_auth_failed',
                        event,
                        message: `${event} session socket authentication failed`,
                        retryable: false,
                    })));
                }
            };
            const onStateChange = () => check();

            this.on(SESSION_CONNECTION_STATE_EVENT, onStateChange);
            timer = setTimeout(() => {
                settle(() => reject(createSessionSocketNotReadyError({
                    code: 'socket_not_connected',
                    event,
                    message: `${event} socket is not connected`,
                    retryable: true,
                })));
            }, timeoutMs);
            timer.unref?.();

            void ensureSessionConnectionSupervisionActive(supervisor).catch((error) => {
                settle(() => reject(error));
            });
            check();
        });
    }

    private observeTurnAssistantTextFromSessionContent(
        content: unknown,
        params: Omit<TurnAssistantTextCandidate, 'text' | 'provider' | 'sidechainId'> & {
            provider?: string | null;
            sidechainId?: string | null;
        },
    ): void {
        this.observeExtractedTurnAssistantText(extractTurnAssistantTextFromSessionContent(content), params);
    }

    private observeExtractedTurnAssistantText(
        extracted: ReturnType<typeof extractTurnAssistantTextFromSessionContent>,
        params: Omit<TurnAssistantTextCandidate, 'text' | 'provider' | 'sidechainId'> & {
            provider?: string | null;
            sidechainId?: string | null;
        },
    ): void {
        if (!extracted) return;
        this.turnAssistantTextSnapshotStore.observe({
            ...params,
            text: extracted.text,
            provider: params.provider ?? extracted.provider,
            sidechainId: params.sidechainId ?? extracted.sidechainId,
        });
    }

        constructor(
            token: string,
            session: Session,
            runtimeActivity?: SessionRuntimeActivityClientConfig,
            permissionNotifications?: SessionPermissionNotificationConfig,
            requestArchivedStop?: RequestArchivedSessionCleanup,
        ) {
	        super()
	        this.token = token;
	        this.sessionId = session.id;
            this.archiveInputAdmission = requestArchivedStop ? new SessionArchiveInputAdmission({
                token,
                sessionId: session.id,
                lifetime: AbortSignal.any([
                    this.metadataWaitAbortController.signal, this.archiveAdmissionTermination.signal,
                ]),
                connectionEpoch: () => this.sessionConnectionEpoch,
                waitForFreshEvent: (signal) => this.waitForPendingEligibilityUpdate(signal),
                requestArchivedStop,
            }) : null;
            this.requestSettlementEncryptionScope = {
                token, sessionId: session.id, serverId: configuration.activeServerId,
                installationIdentityPath: configuration.installationIdentityFile,
            };
            this.metadata = normalizeSessionMetadataForRead(session.metadata);
	        this.metadataVersion = session.metadataVersion;
            this.sessionSocketMachineId = resolveSessionSocketMachineIdForBootstrap(session.metadata);
            this.agentState = session.agentState;
	        this.agentStateVersion = session.agentStateVersion;
            this.pendingQueueState = readKnownPendingQueueState(session) ?? UNKNOWN_PENDING_QUEUE_STATE;
            const initialLatestTurnStatus = readLatestTurnStatusSnapshot(
                (session as { latestTurnStatus?: unknown }).latestTurnStatus,
            );
            if (initialLatestTurnStatus !== undefined) {
                this.applyLatestTurnStatusProjection(
                    initialLatestTurnStatus,
                    (session as { latestTurnStatusObservedAt?: unknown }).latestTurnStatusObservedAt,
                );
            }
            this.runtimeActivityProjection = readRuntimeActivityProjectionForPendingDrain(session);
            this.lastObservedMessageSeq =
                typeof session.seq === 'number' && Number.isFinite(session.seq) && session.seq >= 0
                    ? Math.trunc(session.seq)
                    : 0;
            this.startupMessageCatchUpExplicitAfterSeq =
                typeof session.initialTranscriptAfterSeq === 'number'
                && Number.isFinite(session.initialTranscriptAfterSeq)
                && session.initialTranscriptAfterSeq >= 0
                    ? Math.trunc(session.initialTranscriptAfterSeq)
                    : null;
	        if (session.encryptionMode === 'plain') {
	            this.sessionEncryptionMode = 'plain';
	            // Plaintext sessions should not require encryption materials. Keep dummy values for
	            // legacy surfaces that still accept encryption key args; they must branch on
	            // `sessionEncryptionMode` and never encrypt/decrypt.
	            this.encryptionKey = new Uint8Array(32);
	            this.encryptionVariant = 'dataKey';
	        } else {
	            this.sessionEncryptionMode = 'e2ee';
	            this.encryptionKey = session.encryptionKey;
	            this.encryptionVariant = session.encryptionVariant;
	        }
	        this.transcriptStorage = readSessionTranscriptStorage();
        this.startedByDaemonProcess = (() => {
            const idx = process.argv.indexOf('--started-by');
            if (idx < 0) return false;
            const value = process.argv[idx + 1];
            return value === 'daemon';
        })();

        // Initialize RPC handler manager
        this.rpcHandlerManager = new RpcHandlerManager({
            scopePrefix: this.sessionId,
            encryptionKey: this.encryptionKey,
            encryptionVariant: this.encryptionVariant,
            encryptionMode: this.sessionEncryptionMode,
            responseMaxBytes: configuration.rpcResponseMaxBytes,
            logger: (msg, data) => logger.debug(msg, data),
            onRegistrationError: (error) => {
                const probe = classifySessionTransportErrorToProbeResult(error);
                const supervisor = this.sessionConnectionSupervisor;
                const probeReportScope = supervisor?.captureProbeReportScope?.();
                if (probe && probeReportScope) {
                    supervisor?.reportProbeResult?.(probe, probeReportScope);
                }
            },
        });
        this.executionRunPermissionHandler = new CodexLikePermissionHandler({
            session: this,
            logPrefix: '[ExecutionRun]',
            requestScope: 'execution_run',
            pushSender: permissionNotifications?.permissionRequestPushSender ?? null,
            getAccountSettings: () => getActiveAccountSettingsSnapshot()?.settings ?? null,
            getAccountSettingsSecretsReadKeys: () =>
                getActiveAccountSettingsSnapshot()?.settingsSecretsReadKeys ?? [],
        });
        const parentProvider = resolveSessionCatalogAgentId(this.metadata);

        this.usageLimitRecoveryRuntime = createSessionUsageLimitRecoveryRuntime({
            sessionId: this.sessionId,
            getMetadata: () => this.getMetadataSnapshot(),
            updateMetadata: async (update) => { await this.updateMetadata(update); },
            getCredentials: async () => {
                const credentials = await readCredentials();
                return credentials?.token === this.token ? credentials : null;
            },
            getAccountSettings: () => getActiveAccountSettingsSnapshot()?.settings ?? null,
            notifyUsageLimitWaitResumeCancelled: notifyDaemonConnectedServiceUsageLimitWaitResumeCancel,
        });
        this.rebuildSessionRuntimeControls();
        this.rpcLifecycleRegistrations.push(registerSessionHandlers(this.rpcHandlerManager, this.metadata?.path, {
            getSessionMetadata: () => this.getMetadataSnapshot(),
            updateSessionMetadata: (handler) => this.updateMetadata(handler),
            updateSessionMetadataWithResult: (handler) => this.updateMetadataWithResult(handler),
            enqueueSessionUserMessage: (request) => this.enqueueSessionUserMessage(request),
            revalidateExplicitUserRequest: async ({ localId }) => {
                const requestId = readPendingLocalId(localId);
                if (requestId) {
                    return await this.revalidateUsageLimitRecoveryForExplicitUserPrompt(requestId);
                }
                return { status: 'ready' };
            },
            sessionRuntimeControls: this.sessionRuntimeControls,
            getUsageLimitRecoveryCheckNow: () => this.resolveUsageLimitRecoveryCheckNow(),
            // QAE-1: a user "Stop waiting" handled session-side (provider runtime
            // control or metadata fallback) must also cancel the daemon's durable
            // recovery wait state, or it resumes the session involuntarily later.
            notifyUsageLimitWaitResumeCancelled: notifyDaemonConnectedServiceUsageLimitWaitResumeCancel,
        }));

        const transcriptWriter = createExecutionRunTranscriptWriter({
            parentProvider,
            randomId: randomUUID,
            sendUserTextMessage: (text, options) => this.sendUserTextMessage(text, options),
            sendAgentMessage: (provider, body, options) => this.sendAgentMessage(provider, body, options),
            sendUserTextMessageCommitted: async (text, options) => {
                await this.sendUserTextMessageCommitted(text, options);
            },
            sendAgentMessageCommitted: async (provider, body, options) => {
                await this.sendAgentMessageCommitted(provider, body, options);
            },
        });

        const hasBudgetCaps =
            configuration.executionRunsMaxConcurrentPerSession !== null
            || configuration.ephemeralTasksMaxConcurrentPerSession !== null
            || typeof configuration.executionBudgetMaxConcurrentTotalPerSession === 'number'
            || (configuration.executionBudgetMaxConcurrentByClass && Object.keys(configuration.executionBudgetMaxConcurrentByClass).length > 0);
        const executionBudgetRegistry = hasBudgetCaps
            ? new ExecutionBudgetRegistry({
                maxConcurrentExecutionRuns: configuration.executionRunsMaxConcurrentPerSession,
                maxConcurrentEphemeralTasks: configuration.ephemeralTasksMaxConcurrentPerSession,
                ...(typeof configuration.executionBudgetMaxConcurrentTotalPerSession === 'number'
                    ? { maxConcurrentTotal: configuration.executionBudgetMaxConcurrentTotalPerSession }
                    : {}),
                ...(configuration.executionBudgetMaxConcurrentByClass
                    && Object.keys(configuration.executionBudgetMaxConcurrentByClass).length > 0
                    ? { maxConcurrentByClass: configuration.executionBudgetMaxConcurrentByClass }
                    : {}),
            })
            : undefined;

        // Runtime-activity authority must exist before producer/RPC composition registers its
        // immutable expected owners. Registering producers first silently returned null and left
        // an authorized v2 session with no execution-run owner.
        this.userSocket = createUserScopedSocket({ token: this.token, sessionUpdateInterest: this.sessionId });
        this.sessionMutationOutbox = createSessionMutationOutbox({
            token: this.token,
            sessionId: this.sessionId,
            getSocket: () => this.socket as any,
            requestReconnect: (reason) => this.kickSessionSocketReconnectForDurableMutation(reason),
            onSessionTurnDelivered: (mutation) => {
                if (mutation.action !== 'begin') return;
                let changed = false;
                for (const claim of this.canonicalPendingDeliveryByLocalId.values()) {
                    if (claim.turnPublication?.turnId === mutation.turnId && !claim.turnPublication.published) {
                        claim.turnPublication.published = true;
                        changed = true;
                    }
                }
                if (changed) this.publishPendingEligibilityWake();
            },
            deliverAgentStateRequestSettlement: async (mutation) => {
                const decrypted = await openAgentStateRequestSettlement(this.requestSettlementEncryptionScope, mutation.content);
                // The crypto boundary also returns null for a wrong key. Retain that
                // ciphertext for recovery rather than permanently quarantining it.
                if (decrypted === null) throw new Error('Request settlement recovery could not decrypt payload');
                const settlement = AgentStateRequestSettlementSchema.safeParse(decrypted);
                if (!settlement.success) {
                    logger.infoFile('[API] Invalid durable request settlement payload', {
                        sessionId: this.sessionId,
                        mutationId: mutation.mutationId,
                    });
                    return { status: 'permanent_invalid_payload', reason: 'invalid_agent_state_request_settlement' };
                }
                try {
                    await this.updateAgentState((state) => applyAgentStateRequestSettlement(state, settlement.data));
                } catch (error) {
                    // updateAgentState already retired all published history; a settlement that still
                    // cannot fit would otherwise hold every later ordered mutation forever.
                    if (isAgentStateTooLargeError(error)) {
                        return { status: 'permanent_invalid_payload', reason: 'agent_state_too_large' };
                    }
                    throw error;
                }
                return { status: 'delivered', path: 'socket' };
            },
            onAuthoritativeMutationDeliveryIssue: (issue) => this.reportDurableMutationDeliveryIssue(issue),
        });
        this.runtimeActivitySnapshotPublisher = createRuntimeActivitySnapshotSessionMutationPublisher({
            sessionId: this.sessionId,
            journal: this.sessionMutationOutbox,
        });
        // Always register execution-run RPC methods so callers never see "RPC method not available".
        // Feature gating is enforced inside the handler implementations.
        const streamedTranscriptSession = {
            subscribeToTranscriptReplayReady: (listener: (signal: AbortSignal) => Promise<void>) =>
                this.subscribeToTranscriptReplayReady(listener),
            enqueueAgentMessageCommitted: (provider: ACPProvider, body: ACPMessageData, opts: StreamedTranscriptEnqueueOptions) =>
                this.enqueueAgentMessageCommitted(provider, body, opts),
            sendAgentMessageCommitted: (provider: ACPProvider, body: ACPMessageData, opts: { localId: string; meta?: Record<string, unknown> }) =>
                this.sendAgentMessageCommitted(provider, body, opts),
            sendAgentMessageEphemeral: (provider: ACPProvider, body: ACPMessageData, opts: { localId: string; createdAt: number; updatedAt?: number; meta?: Record<string, unknown>; tick?: number }) =>
                this.sendAgentMessageEphemeral(provider, body, opts),
            sendAgentMessageEphemeralDelta: (
                provider: ACPProvider,
                body: ACPMessageData,
                opts: { localId: string; tick: number; baseLength: number; createdAt: number; updatedAt?: number; meta?: Record<string, unknown> },
            ) => this.sendAgentMessageEphemeralDelta(provider, body, opts),
            getEphemeralStreamConnectionEpoch: () => this.getEphemeralStreamConnectionEpoch(),
        };

        this.executionRunLifecycleRegistration = registerExecutionRunHandlers(this.rpcHandlerManager, {
            sessionId: this.sessionId,
            cwd: this.resolveWorkingDirectory(),
            resolveCwd: () => this.resolveWorkingDirectory(),
            serverUrl: configuration.serverUrl,
            parentProvider,
            createBackend: ({ runId, backendId, backendTarget, permissionMode, modelId, sessionConfigOptionOverrides, accountSettings, start, connectedServicesEnv, connectedServicesCleanup }) =>
                createExecutionRunBackend({
                    cwd: this.resolveWorkingDirectory(),
                    ...(runId ? { runId } : {}),
                    backendId,
                    backendTarget,
                    permissionMode,
                    modelId,
                    ...(sessionConfigOptionOverrides ? { sessionConfigOptionOverrides } : {}),
                    accountSettings,
                    start,
                    ...(connectedServicesEnv ? { connectedServicesEnv } : {}),
                    ...(connectedServicesCleanup ? { connectedServicesCleanup } : {}),
                    interactivePermissionHandler: this.executionRunPermissionHandler ?? undefined,
                }),
            sendAcp: (provider, body, opts) => this.sendAgentMessage(provider as any, body as any, opts),
            streamedTranscriptSession,
            transcriptWriter,
            runtimeActivityContributionHandle: runtimeActivity?.executionRunContributionHandle ?? null,
            enqueueParentSessionInput: async (input) => {
                await this.enqueueSessionUserMessage({
                    ...input,
                    requestedAction: { v: 1, kind: 'steer_if_active' },
                    inputOrigin: 'session_generated',
                });
            },
            budgetRegistry: executionBudgetRegistry,
            onExecutionRunPublicStateUpdated: (run) => {
                try {
                    if (!this.socket.connected) {
                        return;
                    }
                    this.socket.emit('execution-run-updated', { sid: this.sessionId, run });
                } catch {
                    // best effort
                }
            },
            policy: {
                maxConcurrentRuns: configuration.executionRunsMaxConcurrentPerSession,
                boundedTimeoutMs: configuration.executionRunsBoundedTimeoutMs,
                reviewBoundedTimeoutMs: configuration.executionRunsReviewBoundedTimeoutMs,
                maxTurns: configuration.executionRunsMaxTurns,
                maxDepth: configuration.executionRunsMaxDepth,
            },
            resolveAccountSettings: async () => {
                const activeSettings = getActiveAccountSettingsSnapshot()?.settings ?? null;
                if (activeSettings) return activeSettings;
                const credentials = await readCredentials();
                if (!credentials) return null;
                const context = await bootstrapAccountSettingsContext({ credentials, mode: 'fast' });
                return context.settings ?? null;
            },
        });

        this.rpcLifecycleRegistrations.push(this.executionRunLifecycleRegistration);

        registerEphemeralTaskHandlers(this.rpcHandlerManager, {
          workingDirectory: this.resolveWorkingDirectory(),
          resolveWorkingDirectory: () => this.resolveWorkingDirectory(),
          createBackend: (opts) =>
            createExecutionRunBackend({
              cwd: this.resolveWorkingDirectory(),
              ...opts,
              interactivePermissionHandler: this.executionRunPermissionHandler ?? undefined,
            }),
          budgetRegistry: executionBudgetRegistry,
        });

        //
        // Create socket
        //

        this.sessionTurnLifecycle = createSessionTurnLifecycle({
            sessionId: this.sessionId,
            enqueueSessionTurn: createSessionTurnMutationWriter(this.sessionMutationOutbox).enqueueSessionTurn,
            onTurnInputBound: ({ turnId, localIds }) => {
                // A batch's riders entered the provider in the carrier's input, so they share its turn.
                for (const localId of this.normalizeProviderAcceptedUserMessageLocalIds(this.withPendingBatchRiderLocalIds(localIds))) {
                    const publication = this.ensureCanonicalPendingTurnPublication(localId);
                    if (!publication) continue;
                    if (publication.turnId !== null && publication.turnId !== turnId) {
                        // A provider continuation may reuse delivery attribution after exact acceptance.
                        // That acceptance still belongs to the original turn. Before acceptance, an
                        // authorized retry instead owns its newly admitted turn's publication.
                        if (this.providerInputTerminalOutcomeByLocalId.get(localId) === 'accepted') continue;
                        publication.published = false;
                    }
                    publication.turnId = turnId;
                }
            },
            onTurnFailure: (issue) => {
                const recovery = this.usageLimitRecoveryRuntime;
                if (recovery) void recovery.observeFailure(issue).catch(recovery.reportError);
            },
            onTurnCompleted: (observedAt) => {
                const recovery = this.usageLimitRecoveryRuntime;
                if (recovery) void recovery.observeSupersession({ kind: 'turn_completed', observedAtMs: observedAt }).catch(recovery.reportError);
            },
            onTurnLifecycleEvent: (event, terminalStatus, turnId) => {
                if (event !== 'assistant_message_end') {
                    const recovery = this.usageLimitRecoveryRuntime;
                    if (recovery) void recovery.observeSupersession({ kind: 'turn_activity' }).catch(recovery.reportError);
                }
                this.observeTurnLifecycleForPendingDrain(event, terminalStatus);
                void this.notifyDaemonConnectedServiceTurnLifecycle(event, terminalStatus, turnId);
            },
        });
        void this.usageLimitRecoveryRuntime.restore().catch(this.usageLimitRecoveryRuntime.reportError);

        //
        // Handlers
        //
        this.userSocket.on('update', (data: Update) => this.handleLiveUpdate(data, {
            source: 'user-scoped',
            socket: this.userSocket,
        }));
        this.userSocket.on('connect', () => {
            this.userSocketSettingsConnectionEpoch += 1;
            this.resetAccountSettingsRetryForEvent({ preserveRequestOnlyFlight: true });
        });
        // Broadcast-safe session events are optional hints; ignore unless explicitly used.
        this.userSocket.on('session', () => {});

        let currentTransportSocket: typeof this.socket | null = null;
        let currentTransportMachineId: string | undefined;
        const serverContractController = createSessionSyncPendingInputServerContractController({
            serverUrl: resolveServerHttpBaseUrl(),
            token: this.token,
        });
        const invalidateServerContract = async () => {
            const invalidatedContract = serverContractController.invalidate({
                sessionConnectionEpoch: this.sessionConnectionEpoch,
                socket: currentTransportSocket ?? undefined,
            });
            if (!invalidatedContract) return;
            this.sessionSyncPendingInputServerContract = invalidatedContract;
            await this.sessionMutationOutbox.setSessionSyncPendingInputServerContract(invalidatedContract);
        };
        let readinessConvergence: {
            epoch: number;
            socket: Socket<ServerToClientEvents, ClientToServerEvents>;
            promise: Promise<boolean>;
        } | null = null;
        this.convergePendingInputReadiness = (onContractPrepared) => {
            const socket = currentTransportSocket;
            const epoch = this.sessionConnectionEpoch;
            if (!socket || socket.connected !== true || this.closeStarted || this.closed || this.runtimeTerminationStarted) {
                return Promise.resolve(false);
            }
            if (readinessConvergence?.epoch === epoch && readinessConvergence.socket === socket) {
                return readinessConvergence.promise;
            }
            const converge = async () => {
                const probeReportScope = this.sessionConnectionSupervisor?.captureProbeReportScope?.();
                const serverContract = await serverContractController.resolve({
                    sessionConnectionEpoch: epoch,
                    socket,
                    machineId: currentTransportMachineId,
                });
                const isResolvedContractCurrent = () => (
                    serverContract.sessionConnectionEpoch === this.sessionConnectionEpoch
                    && serverContract.socket === this.socket
                    && this.socket === currentTransportSocket
                    && this.socket.connected === true
                    // close() aborts readiness once, at entry; no later step may re-establish it.
                    && !this.closeStarted
                    && !this.closed
                    && !this.runtimeTerminationStarted
                );
                if (!isResolvedContractCurrent()) return false;
                this.pendingInputReadinessAbortController?.abort();
                const pendingInputReadinessAbortController = new AbortController();
                this.pendingInputReadinessAbortController = pendingInputReadinessAbortController;
                const clearPendingInputReadiness = () => {
                    if (this.pendingInputReadinessAbortController === pendingInputReadinessAbortController) {
                        this.pendingInputReadinessAbortController = null;
                    }
                };
                await this.sessionMutationOutbox.setSessionSyncPendingInputServerContract(serverContract);
                if (!isResolvedContractCurrent() || pendingInputReadinessAbortController.signal.aborted) return false;
                if (serverContract.mode === 'auth_failed') {
                    this.sessionSyncPendingInputServerContract = serverContract;
                    clearPendingInputReadiness();
                    this.sessionConnectionSupervisor?.reportProbeResult?.({
                        status: 'auth_failed',
                        statusCode: 401,
                        errorMessage: 'Authentication failed while resolving session compatibility',
                    }, probeReportScope);
                    return false;
                }

                const requiresRuntimeActivityPublisherReadiness = (
                    supportsRuntimeActivityV2(serverContract)
                    && supportsPendingInputV1(serverContract)
                );
                onContractPrepared?.();
                if (supportsRuntimeActivityV2(serverContract)) {
                    await this.runtimeActivitySnapshotPublisher[RUNTIME_ACTIVITY_DESIRED_REOFFER_REQUEST]().catch((error) => {
                        logger.debug('[API] Failed to reoffer Runtime Activity snapshot on connection convergence', {
                            error: serializeAxiosErrorForLog(error),
                        });
                    });
                }
                await this.sessionMutationOutbox.flush('connect').catch((error) => {
                    logger.debug('[API] Failed to flush durable session mutations on connection convergence', {
                        error: serializeAxiosErrorForLog(error),
                    });
                });
                if (requiresRuntimeActivityPublisherReadiness) {
                    while (
                        isResolvedContractCurrent()
                        && this.pendingInputReadinessAbortController === pendingInputReadinessAbortController
                    ) {
                        const tail = this.sessionMutationOutbox.readRuntimeActivitySnapshotTail();
                        if (tail.custody === null && tail.settlement !== null) break;
                        const changed = await this.sessionMutationOutbox.waitForRuntimeActivitySnapshotTailChange(
                            tail.sequence,
                            pendingInputReadinessAbortController.signal,
                        );
                        if (!changed) return false;
                    }
                }
                const signal = pendingInputReadinessAbortController.signal;
                if (!isResolvedContractCurrent() || signal.aborted) return false;
                await Promise.all(Array.from(this.transcriptReplayReadyListeners, async (replay) => {
                    try {
                        await replay(signal);
                    } catch (error) {
                        logger.infoFile('[API] Failed to replay retained transcript after reconnect', {
                            error: serializeAxiosErrorForLog(error),
                        });
                    }
                }));
                if (!isResolvedContractCurrent() || signal.aborted) return false;
                this.sessionSyncPendingInputServerContract = serverContract;
                clearPendingInputReadiness();
                return true;
            };
            const promise = converge().finally(() => {
                if (readinessConvergence?.promise === promise) readinessConvergence = null;
            });
            readinessConvergence = { epoch, socket, promise };
            return promise;
        };
        // Setup for the current connection: readiness convergence, then (once) the steps that need
        // the converged contract. onConnected retries a failed convergence with bounded backoff, and
        // a pending-input pass that finds no current contract starts another attempt, so a setup
        // that returned false never leaves materialization in silent retryable_transport.
        let connectedSessionSetup: ConnectedSessionSetup | null = null;
        const isConnectedSessionSetupCurrent = (setup: ConnectedSessionSetup): boolean => (
            setup === connectedSessionSetup
            && setup.epoch === this.sessionConnectionEpoch
            && setup.socket === this.socket
            && this.socket.connected === true
            && !setup.lifetime.signal.aborted
            && !this.closeStarted
            && !this.closed
            && !this.runtimeTerminationStarted
        );
        const completeConnectedSessionSetup = async (setup: ConnectedSessionSetup): Promise<void> => {
            // On publisher-fenced servers, converged readiness includes this connection's settled publisher claim.
            this.observePendingPublisherClaim(setup.epoch);
            this.reofferAcceptedCanonicalPendingDeliveries();
            this.clearPendingDiscoveryTimer();
            this.schedulePendingDiscovery();

            await this.syncChangesOnConnect({ reason: setup.isReconnect ? 'reconnect' : 'connect' }).catch((error) => {
                logger.debug('[API] Session changes sync on connect failed (non-fatal)', {
                    error: serializeAxiosErrorForLog(error),
                });
            });
            if (shouldSyncSessionSnapshotOnConnect({ metadataVersion: this.metadataVersion, agentStateVersion: this.agentStateVersion })) {
                void this.syncSessionSnapshotFromServer({ reason: 'connect' });
            }

            await this.flushQueuedSessionMessagesOnReconnect().catch((error) => {
                logger.debug('[API] Failed to replay queued session messages on reconnect', {
                    error: serializeAxiosErrorForLog(error),
                });
            });

            // A reconnect, or a setup that completed only on retry, can restore the negotiated
            // materialization contract without changing the pending projection. Publish the
            // canonical eligibility wake so a consumer that previously observed retryable
            // transport re-runs against the healthy session generation instead of waiting for
            // another queue mutation.
            this.publishPendingEligibilityWake();
        };
        const attemptConnectedSessionSetup = (
            setup: ConnectedSessionSetup,
            trigger: 'connect' | 'pending_input',
        ): Promise<boolean> => {
            if (setup.completion) return Promise.resolve(true);
            if (setup.attempt) return setup.attempt;
            const attempt = (async () => {
                let ready = false;
                try {
                    ready = await this.convergePendingInputReadiness?.(() => {
                        if (setup.contractPrepared) return;
                        setup.contractPrepared = true;
                        if (this.shouldKeepUserSocketConnected()) {
                            this.kickUserSocketConnect();
                        }
                        if (setup.isReconnect) {
                            this.reassertSessionPresenceAfterReconnect();
                        }
                    }) === true;
                } catch (error) {
                    logger.infoFile('[API] session socket setup threw; error details not shown', {
                        sessionId: this.sessionId,
                        connectionEpoch: setup.epoch,
                        trigger,
                        errorName: error instanceof Error ? error.name : typeof error,
                    });
                }
                if (ready && isConnectedSessionSetupCurrent(setup)) {
                    setup.completion ??= completeConnectedSessionSetup(setup).catch((error) => {
                        logger.debug('[API] Session socket setup completion failed (non-fatal)', {
                            error: serializeAxiosErrorForLog(error),
                        });
                    });
                    return true;
                }
                if (isConnectedSessionSetupCurrent(setup)) setup.failedAttempts += 1;
                return false;
            })().finally(() => {
                if (setup.attempt === attempt) setup.attempt = null;
            });
            setup.attempt = attempt;
            return attempt;
        };
        const runConnectedSessionSetupWithRetry = async (setup: ConnectedSessionSetup): Promise<void> => {
            while (true) {
                if (await attemptConnectedSessionSetup(setup, 'connect')) {
                    await setup.completion;
                    return;
                }
                // A disconnect or a newer connection owns setup from here.
                if (!isConnectedSessionSetupCurrent(setup)) return;
                const contract = this.sessionSyncPendingInputServerContract;
                if (
                    contract?.mode === 'auth_failed'
                    && contract.sessionConnectionEpoch === setup.epoch
                    && contract.socket === setup.socket
                ) {
                    // Authentication failure is reported to the connection supervisor and is
                    // terminal for this connection; retrying setup cannot change it.
                    logger.infoFile('[API] session socket setup stopped: authentication failed', {
                        sessionId: this.sessionId,
                        connectionEpoch: setup.epoch,
                    });
                    return;
                }
                const exhausted = setup.failedAttempts >= SESSION_SOCKET_SETUP_MAX_CONNECT_ATTEMPTS;
                const retryInMs = Math.min(
                    SESSION_SOCKET_SETUP_RETRY_MAX_MS,
                    SESSION_SOCKET_SETUP_RETRY_BASE_MS * 2 ** Math.max(0, setup.failedAttempts - 1),
                );
                logger.infoFile('[API] session socket setup did not complete', {
                    sessionId: this.sessionId,
                    connectionEpoch: setup.epoch,
                    trigger: 'connect',
                    failedAttempts: setup.failedAttempts,
                    ...(exhausted ? { retryOn: 'next_pending_input_pass_or_reconnect' } : { retryInMs }),
                });
                if (exhausted) return;
                await delayUnrefAbortable(retryInMs, setup.lifetime.signal);
                if (!isConnectedSessionSetupCurrent(setup)) return;
            }
        };
        this.retireConnectedSessionSetup = () => {
            connectedSessionSetup?.lifetime.abort();
        };
        this.ensureConnectedSessionSetupForPendingInput = () => {
            const setup = connectedSessionSetup;
            if (!setup || !isConnectedSessionSetupCurrent(setup) || setup.completion || setup.attempt) return;
            void attemptConnectedSessionSetup(setup, 'pending_input').then((ready) => {
                if (ready || !isConnectedSessionSetupCurrent(setup)) return;
                logger.infoFile('[API] session socket setup did not complete', {
                    sessionId: this.sessionId,
                    connectionEpoch: setup.epoch,
                    trigger: 'pending_input',
                    failedAttempts: setup.failedAttempts,
                    retryOn: 'next_pending_input_pass_or_reconnect',
                });
            });
        };
        this.sessionConnectionSupervisor = createManagedConnectionSupervisor({
            ...DEFAULT_MANAGED_CONNECTION_POLICY,
            createTransport: () => {
                const machineId =
                    this.sessionSocketMachineId
                    ?? resolveSessionSocketMachineIdForBootstrap(this.metadata);
                if (machineId) {
                    this.sessionSocketMachineId = machineId;
                }
                const { socket, transport } = createSessionSocketTransport({
                    token: this.token,
                    sessionId: this.sessionId,
                    machineId,
                });
                this.socket = socket;
                currentTransportSocket = socket;
                currentTransportMachineId = machineId;
                this.installSessionSocketEventHandlers(socket);
                return transport;
            },
            classifyTransportErrorToProbeResult: classifySessionTransportErrorToProbeResult,
            probeReadiness: createLoopbackReadinessProbe({
                serverUrl: resolveServerHttpBaseUrl(),
                token: this.token,
            }),
            onStateChange: (state) => {
                this.currentConnectionState = state;
                logSessionConnectionState(state);
                this.emit(SESSION_CONNECTION_STATE_EVENT, state);
            },
            onConnected: async () => {
                logger.debug('Socket connected successfully');
                this.disconnectedSendLogged = false;
                connectionState.recover();
                this.rpcHandlerManager.onSocketConnect(this.socket);

                const isReconnect = this.hasConnectedOnce;
                this.hasConnectedOnce = true;
                this.sessionConnectionEpoch += 1;
                const connectionEpoch = this.sessionConnectionEpoch;
                this.resetAccountSettingsRetryForEvent();
                connectedSessionSetup?.lifetime.abort();
                if (this.closeStarted) return;
                const setup: ConnectedSessionSetup = {
                    epoch: connectionEpoch,
                    socket: this.socket,
                    isReconnect,
                    lifetime: new AbortController(),
                    contractPrepared: false,
                    failedAttempts: 0,
                    attempt: null,
                    completion: null,
                };
                connectedSessionSetup = setup;
                await runConnectedSessionSetupWithRetry(setup);
            },
            onDisconnected: async ({ event }) => {
                logger.debug('[API] Socket disconnected:', event.reason ?? 'unknown');
                this.clearPendingDiscoveryTimer();
                this.clearReconnectPresenceReassertTimer();
                this.pendingInputReadinessAbortController?.abort();
                this.pendingInputReadinessAbortController = null;
                await invalidateServerContract();
                if (this.socket === currentTransportSocket) {
                    this.rpcHandlerManager.onSocketDisconnect();
                    try {
                        this.userSocket.disconnect();
                    } catch {
                        // ignore
                    }
                }
            },
            onAuthFailed: async () => {
                this.clearPendingDiscoveryTimer();
                this.clearReconnectPresenceReassertTimer();
                this.pendingInputReadinessAbortController?.abort();
                this.pendingInputReadinessAbortController = null;
                await invalidateServerContract();
                if (this.socket === currentTransportSocket) {
                    this.rpcHandlerManager.onSocketDisconnect();
                    try {
                        this.userSocket.disconnect();
                    } catch {
                        // ignore
                    }
                }
            },
        });

        void this.sessionConnectionSupervisor.start();
        this.publishSessionGoalControlCapabilities();
    }

    private rebuildSessionRuntimeControls(): void {
        clearSessionRuntimeControls(this.sessionRuntimeControls);
        copyCallableSessionRuntimeControls(this.sessionRuntimeControls, this.baseSessionRuntimeControls);
        for (const registration of this.sessionRuntimeControlRegistrations) {
            copyCallableSessionRuntimeControls(this.sessionRuntimeControls, registration);
        }
        this.providerUsageLimitRecoveryCheckNow = this.sessionRuntimeControls.checkUsageLimitRecoveryNow;
        copyCallableSessionRuntimeControls(this.sessionRuntimeControls, this.usageLimitRecoveryRuntime?.controls);
        this.sessionRuntimeControls.wakePendingMaterialization = () => this.wakePendingMaterialization();
        this.sessionRuntimeControls.readPendingMaterializationServiceability = (): PendingMaterializationServiceability => {
            if (this.closeStarted || this.closed || this.runtimeTerminationStarted) return { state: 'unservable', reason: 'runtime_terminating' };
            switch (this.pendingPublisherRecovery.state) {
                case 'publisher_lost':
                    return { state: 'unservable', reason: 'publisher_lost', respondent: this.readPendingPublisherRespondent() };
                case 'reconnect_requested':
                    // Unservable but not terminal until the episode completes. Servable would make the
                    // daemon adopt a runner whose Pending claims the server is refusing, and terminal
                    // would let it replace a runner whose one reconnect may still succeed; this keeps
                    // Resume fenced for at most the recovery deadline.
                    return { state: 'unservable', reason: 'publisher_recovering' };
                default:
                    return { state: 'servable' };
            }
        };
    }

    /**
     * This runner's own incarnation, for the daemon to bind a `publisher_lost` report to the exact
     * local process it may stop. The fingerprint is read the way the daemon reads any pid's instance.
     */
    private readPendingPublisherRespondent(): PendingQueueWakeRunnerIncarnationV1 | null {
        const machineId = (this.sessionSocketMachineId ?? resolveSessionSocketMachineIdForBootstrap(this.metadata))?.trim();
        const processInstanceFingerprint = readProcessInstanceFingerprintSync(process.pid)?.trim();
        return machineId && processInstanceFingerprint
            ? { machineId, pid: process.pid, processInstanceFingerprint }
            : null;
    }

    /** Every recovery transition goes through here, so leaving an episode always disarms its deadline. */
    private setPendingPublisherRecovery(next: PendingPublisherRecovery): void {
        this.clearPendingPublisherRecoveryDeadline();
        this.pendingPublisherRecovery = next;
    }

    private clearPendingPublisherRecoveryDeadline(): void {
        if (this.pendingPublisherRecoveryDeadlineTimer) clearTimeout(this.pendingPublisherRecoveryDeadlineTimer);
        this.pendingPublisherRecoveryDeadlineTimer = null;
    }

    private expirePendingPublisherRecovery(episode: number): void {
        const recovery = this.pendingPublisherRecovery;
        // Bound to its episode: a deadline can never end a later episode or overwrite a reclaim.
        if (recovery.state !== 'reconnect_requested' || recovery.episode !== episode) return;
        this.setPendingPublisherRecovery({ state: 'publisher_lost' });
        logger.infoFile('[pendingQueue] reconnect did not reclaim publisher status before its deadline; materialization stopped', {
            sessionId: this.sessionId,
            deadlineMs: configuration.pendingPublisherRecoveryDeadlineMs,
        });
    }

    private observePendingPublisherClaim(sessionConnectionEpoch: number): void {
        if (this.pendingPublisherRecovery.state === 'reconnect_requested') {
            this.setPendingPublisherRecovery({ state: 'reclaimed', sessionConnectionEpoch });
        } else if (this.pendingPublisherRecovery.state === 'publisher_lost') {
            logger.infoFile('[pendingQueue] new connection reclaimed publisher status; materialization resumes', {
                sessionId: this.sessionId,
            });
            this.setPendingPublisherRecovery({ state: 'current' });
        }
    }

    private observePendingPublisherLost(sessionConnectionEpoch: number): void {
        // A refusal that lands while the client is closing or terminating changes nothing: arming a
        // deadline now would outlive close, and no reconnect or replacement is wanted.
        if (this.closeStarted || this.closed || this.runtimeTerminationStarted) return;
        const recovery = this.pendingPublisherRecovery;
        if (recovery.state === 'current') {
            const episode = ++this.pendingPublisherRecoveryEpisode;
            this.setPendingPublisherRecovery({ state: 'reconnect_requested', episode });
            const deadline = setTimeout(
                () => this.expirePendingPublisherRecovery(episode),
                configuration.pendingPublisherRecoveryDeadlineMs,
            );
            deadline.unref?.();
            this.pendingPublisherRecoveryDeadlineTimer = deadline;
            logger.infoFile('[pendingQueue] session socket lost publisher status; reconnecting once', {
                sessionId: this.sessionId,
            });
            // The supervisor owns the session transport: it drops this socket, and its normal
            // connect path reclaims publisher status and publishes the pending eligibility wake.
            this.sessionConnectionSupervisor?.reportProbeResult?.({
                status: 'retry_later',
                reason: 'probe_failed',
                errorMessage: 'Pending materialization lost session publisher status',
            }, this.sessionConnectionSupervisor?.captureProbeReportScope?.());
            return;
        }
        if (recovery.state === 'reclaimed' && sessionConnectionEpoch >= recovery.sessionConnectionEpoch) {
            this.setPendingPublisherRecovery({ state: 'publisher_lost' });
            logger.infoFile('[pendingQueue] reconnect did not restore publisher status; materialization stopped', {
                sessionId: this.sessionId,
            });
        }
    }

    private publishSessionGoalControlCapabilities(): void {
        const sessionGoalSetSupported = typeof this.sessionRuntimeControls.setGoal === 'function';
        const sessionGoalClearSupported = typeof this.sessionRuntimeControls.clearGoal === 'function';
        const currentCapabilities = this.agentState?.capabilities;
        if (
            currentCapabilities?.sessionGoalSetSupported === sessionGoalSetSupported
            && currentCapabilities?.sessionGoalClearSupported === sessionGoalClearSupported
        ) {
            return;
        }
        // Missing fields already mean unsupported to new clients. Avoid an extra write for every
        // older session, while still clearing a stale positive snapshot left by a previous runner.
        if (
            !sessionGoalSetSupported
            && !sessionGoalClearSupported
            && currentCapabilities?.sessionGoalSetSupported === undefined
            && currentCapabilities?.sessionGoalClearSupported === undefined
        ) {
            return;
        }
        updateAgentStateBestEffort(
            this,
            (currentState) => ({
                ...currentState,
                capabilities: {
                    ...(currentState.capabilities && typeof currentState.capabilities === 'object'
                        ? currentState.capabilities
                        : {}),
                    sessionGoalSetSupported,
                    sessionGoalClearSupported,
                },
            }),
            '[session]',
            'goal_runtime_control_capabilities',
        );
    }

    wakePendingMaterialization(): void {
        if (this.closed) return;
        void this.reconcilePendingQueueState({ force: true })
            .catch((error) => {
                logger.debug('[pendingQueue] explicit wake reconciliation failed; publishing the wake with retained state', {
                    sessionId: this.sessionId,
                    error: serializeAxiosErrorForLog(error),
                });
            })
            .finally(() => {
                if (this.closed) return;
                this.publishPendingEligibilityWake();
            });
    }


    setSessionRuntimeControls(controls: SessionRuntimeControls | null): void {
        clearSessionRuntimeControls(this.baseSessionRuntimeControls);
        copyCallableSessionRuntimeControls(this.baseSessionRuntimeControls, controls);
        this.rebuildSessionRuntimeControls();
        this.publishSessionGoalControlCapabilities();
    }

    registerSessionRuntimeControls(controls: Partial<SessionRuntimeControls> | null): () => void {
        const registration: Partial<SessionRuntimeControls> = {};
        copyCallableSessionRuntimeControls(registration, controls);
        if (Object.keys(registration).length === 0) {
            return () => {};
        }
        this.sessionRuntimeControlRegistrations.add(registration);
        this.rebuildSessionRuntimeControls();
        this.publishSessionGoalControlCapabilities();
        let disposed = false;
        return () => {
            if (disposed) return;
            disposed = true;
            this.sessionRuntimeControlRegistrations.delete(registration);
            this.rebuildSessionRuntimeControls();
            this.publishSessionGoalControlCapabilities();
        };
    }

    private async waitForCanonicalPendingDeliveryBlockWrites(localId: string): Promise<void> {
        let write = this.canonicalPendingDeliveryBlockWritesByLocalId.get(localId);
        while (write) {
            await write;
            write = this.canonicalPendingDeliveryBlockWritesByLocalId.get(localId);
        }
    }

    async requestPendingInputSteerNow(localId: string, bindingId: string): Promise<PendingInputSteerNowAdmission> {
        const exactLocalId = readPendingLocalId(localId);
        if (!exactLocalId) return { kind: 'not_admitted', reason: 'invalid_local_id' };
        // A proven refusal is retryable only after its existing durable settlement has
        // retired the old claim and terminal outcome. Never PATCH over retained custody.
        if (this.canonicalPendingDeliveryBlockWritesByLocalId.has(exactLocalId)) {
            try {
                await this.waitForCanonicalPendingDeliveryBlockWrites(exactLocalId);
            } catch {
                return { kind: 'admission_uncertain' };
            }
        }
        if (
            this.canonicalPendingDeliveryByLocalId.has(exactLocalId)
            || this.providerInputTerminalOutcomeByLocalId.has(exactLocalId)
            || this.providerInputUncertainLocalIds.has(exactLocalId)
        ) {
            return { kind: 'not_admitted', reason: 'unsupported' };
        }
        const contract = this.sessionSyncPendingInputServerContract;
        if (
            !contract
            ||
            !supportsPendingInputV1(contract)
            || !supportsPendingExactLocalIdV1(contract)
            || contract?.sessionConnectionEpoch !== this.sessionConnectionEpoch
            || contract.socket !== this.socket
            || contract.socket.connected !== true
            || this.closed
            || this.runtimeTerminationStarted
        ) {
            return { kind: 'not_admitted', reason: 'unsupported' };
        }
        try {
            await requestPendingQueueV2SteerNow({
                token: this.token,
                sessionId: this.sessionId,
                localId: exactLocalId,
                bindingId,
            });
        } catch (error) {
            return isPermanentRequestStatus(readHttpStatus(error))
                ? { kind: 'not_admitted', reason: 'server_rejected' }
                : { kind: 'admission_uncertain' };
        }
        // This acknowledgement proves the durable action even if the publisher connection
        // changed while HTTP was in flight. Materialization independently checks its authority.
        return { kind: 'admitted' };
    }

    async waitForProviderInputTerminalOutcome(
        localId: string,
        timeoutMs = TIMEOUT_FLOOR_MS,
        abortSignal?: AbortSignal,
    ): Promise<Readonly<{
        kind: 'accepted' | 'rejected_before_effect' | 'pending';
        providerTurnId?: string;
        reason?: SessionProviderInputRejectedBeforeEffectReason;
    }>> {
        const exactLocalId = readPendingLocalId(localId);
        if (abortSignal?.aborted) return { kind: 'pending' };
        if (!exactLocalId) return { kind: 'rejected_before_effect' };
        // The caller installs this observer before its PATCH. Join an older refusal's
        // settlement first so that observer cannot capture the previous attempt's result.
        // With no preceding write, registration remains synchronous before the first await.
        if (
            this.providerInputTerminalOutcomeByLocalId.get(exactLocalId) === 'rejected_before_effect'
            && this.canonicalPendingDeliveryBlockWritesByLocalId.has(exactLocalId)
        ) {
            try {
                await this.waitForCanonicalPendingDeliveryBlockWrites(exactLocalId);
            } catch {
                return { kind: 'pending' };
            }
            if (abortSignal?.aborted) return { kind: 'pending' };
        }
        const current = this.providerInputTerminalOutcomeByLocalId.get(exactLocalId);
        if (current === 'accepted') {
            const providerTurnId = this.providerInputAcceptedTurnIdByLocalId.get(exactLocalId);
            return { kind: 'accepted', ...(providerTurnId ? { providerTurnId } : {}) };
        }
        if (current === 'rejected_before_effect') {
            const reason = this.providerInputRejectedReasonByLocalId.get(exactLocalId);
            return { kind: current, ...(reason ? { reason } : {}) };
        }
        if (this.providerInputUncertainLocalIds.has(exactLocalId)) return { kind: 'pending' };
        return await new Promise((resolve) => {
            let settled = false;
            const finish = (outcome: Readonly<{
                kind: 'accepted' | 'rejected_before_effect' | 'pending';
                providerTurnId?: string;
                reason?: SessionProviderInputRejectedBeforeEffectReason;
            }>) => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                abortSignal?.removeEventListener('abort', onAbort);
                const waiters = this.providerInputOutcomeWaiters.get(exactLocalId);
                waiters?.delete(onOutcome);
                if (waiters?.size === 0) this.providerInputOutcomeWaiters.delete(exactLocalId);
                resolve(outcome);
            };
            const onOutcome = (outcome: Readonly<{
                kind: 'accepted' | 'rejected_before_effect';
                providerTurnId?: string;
                reason?: SessionProviderInputRejectedBeforeEffectReason;
            }>) => finish(outcome);
            const onAbort = () => finish({ kind: 'pending' });
            const timer = setTimeout(() => finish({ kind: 'pending' }), Math.max(1, timeoutMs));
            timer.unref?.();
            let waiters = this.providerInputOutcomeWaiters.get(exactLocalId);
            if (!waiters) {
                waiters = new Set();
                this.providerInputOutcomeWaiters.set(exactLocalId, waiters);
            }
            waiters.add(onOutcome);
            abortSignal?.addEventListener('abort', onAbort, { once: true });
            if (abortSignal?.aborted) {
                onAbort();
                return;
            }
            const afterRegistration = this.providerInputTerminalOutcomeByLocalId.get(exactLocalId);
            if (afterRegistration === 'accepted') {
                const providerTurnId = this.providerInputAcceptedTurnIdByLocalId.get(exactLocalId);
                finish({ kind: 'accepted', ...(providerTurnId ? { providerTurnId } : {}) });
            } else if (afterRegistration) {
                const reason = this.providerInputRejectedReasonByLocalId.get(exactLocalId);
                finish({ kind: afterRegistration, ...(reason ? { reason } : {}) });
            }
        });
    }

    setProviderOwnedUserMessageEchoClassifier(classifier: ProviderOwnedUserMessageEchoClassifier | null): void {
        this.providerOwnedUserMessageEchoClassifier = classifier;
    }

    private debugTranscriptRecoveryFetchError(localId: string, error: unknown): void {
        const now = Date.now();
        const throttleMs = configuration.transcriptRecoveryErrorLogThrottleMs;
        const state = this.transcriptRecoveryErrorStateByLocalId.get(localId) ?? { lastLoggedAt: 0, suppressed: 0 };

        if (state.lastLoggedAt === 0 || now - state.lastLoggedAt >= throttleMs) {
            const suppressed = state.suppressed;
            state.lastLoggedAt = now;
            state.suppressed = 0;
            this.transcriptRecoveryErrorStateByLocalId.set(localId, state);
            logger.debug('[API] Failed to fetch transcript messages for pending-queue recovery', {
                localId,
                suppressedSinceLastLog: suppressed,
                error: serializeAxiosErrorForLog(error),
            });
            return;
        }

        state.suppressed += 1;
        this.transcriptRecoveryErrorStateByLocalId.set(localId, state);
    }

    private applyPendingQueueState(state: KnownPendingQueueState, opts?: { emit?: boolean }): boolean {
        const applied = applyKnownPendingQueueState(this.pendingQueueState, state);
        this.pendingQueueState = applied.state;
        this.schedulePendingReoffer();
        if (applied.changed) {
            this.pendingWakeSeq += 1;
            if (!this.closed) {
                this.emitPendingEligibilityUpdated();
            }
            if (opts?.emit === true && !this.closed) {
                this.emit('metadata-updated');
            }
        }
        return applied.changed;
    }

    private normalizeAcceptedCanonicalPendingDeliverySeq(seq: unknown): number | null {
        return typeof seq === 'number' && Number.isSafeInteger(seq) && seq >= 0 ? seq : null;
    }

    private clearCanonicalPendingDeliveryLocalState(
        localId: string,
    ): boolean {
        this.clearPendingCustodyOutcomeTimer(localId);
        this.canonicalPendingDeliveryBlocks.delete(localId);
        this.heldProviderClaimLocalIds.delete(localId);
        let didClear = false;
        if (this.providerInputTerminalOutcomeByLocalId.get(localId) === "accepted"
            && this.pendingInputCustody(localId)?.attemptId !== undefined) {
            try { forgetPendingAcceptance(this.sessionId, localId); } catch {
                // An already settled attempt cannot match a later claim.
            }
        }
        this.canonicalPendingDeliveryByLocalId.get(localId)?.custody?.settle('manual_user_handled');
        if (this.canonicalPendingDeliveryByLocalId.delete(localId)) didClear = true;
        this.pendingBatchRiderLocalIdsByCarrier.delete(localId);
        if (this.serverBlockedCanonicalPendingDeliveryLocalIds.delete(localId)) didClear = true;
        if (this.providerInputTerminalOutcomeByLocalId.delete(localId)) didClear = true;
        if (this.providerInputAcceptedTurnIdByLocalId.delete(localId)) didClear = true;
        if (this.providerInputRejectedReasonByLocalId.delete(localId)) didClear = true;
        if (this.providerInputUncertainLocalIds.delete(localId)) didClear = true;
        const hadMaterializedLocalId = this.hasMaterializedLocalId(localId);
        if (didClear || hadMaterializedLocalId) {
            this.deleteMaterializedLocalId(localId);
            this.publishPendingEligibilityWake();
        }
        return didClear || hadMaterializedLocalId;
    }

    private clearCanonicalPendingDeliveryLocalStates(localIds: readonly string[]): boolean {
        let didClear = false;
        for (const localId of this.normalizeProviderAcceptedUserMessageLocalIds(localIds)) {
            didClear = this.clearCanonicalPendingDeliveryLocalState(localId) || didClear;
        }
        return didClear;
    }

    private async retireStaleCanonicalPendingDeliveryAfterTerminalMiss(
        localId: string,
        operation: 'accepted' | 'block',
        error: unknown,
    ): Promise<boolean> {
        if (!isTerminalPendingDeliveryNotFound(operation, error)) return false;

        const diagnostic = {
            sessionId: this.sessionId,
            localId,
            operation,
        };
        if (operation === 'accepted') {
            logger.infoFile('[pendingQueue] accepted provider delivery remains unresolved', {
                ...diagnostic,
                reason: 'settlement_not_found_without_exact_commit',
                error: serializeAcceptedPendingSettlementErrorForLog(error),
            });
        } else {
            logger.debug('[pendingQueue] retained terminally absent canonical pending delivery without exact committed proof', diagnostic);
        }
        if (operation === 'accepted' && this.canonicalPendingDeliveryByLocalId.has(localId)) {
            this.acceptedProviderInputLocalIds.add(localId);
        }
        return true;
    }

    private isAcceptedCanonicalPendingDeliveryOperationCurrent(
        authority: AcceptedCanonicalPendingDeliveryOperationAuthority,
    ): boolean {
        return !this.closed
            && !this.runtimeTerminationStarted
            && !authority.abortSignal.aborted
            && authority.producerGeneration === this.providerInputOutcomeProducerGeneration
            && authority.sessionConnectionEpoch === this.sessionConnectionEpoch
            && authority.socket === this.socket
            && authority.socket.connected === true;
    }

    private captureAcceptedCanonicalPendingDeliveryOperationAuthority(
        producerGeneration = this.providerInputOutcomeProducerGeneration,
    ): AcceptedCanonicalPendingDeliveryOperationAuthority | null {
        const authority: AcceptedCanonicalPendingDeliveryOperationAuthority = {
            producerGeneration,
            sessionConnectionEpoch: this.sessionConnectionEpoch,
            socket: this.socket,
            abortSignal: this.runtimeTerminationAbortController.signal,
        };
        return this.isAcceptedCanonicalPendingDeliveryOperationCurrent(authority) ? authority : null;
    }

    private async resolveAcceptedCanonicalPendingDelivery(
        localId: string,
        authority: AcceptedCanonicalPendingDeliveryOperationAuthority,
        ordered = false,
    ): Promise<void> {
        if (this.acceptedCanonicalPendingDeliveryResolutionLocalIdsInFlight.has(localId)) return;
        this.acceptedCanonicalPendingDeliveryResolutionLocalIdsInFlight.add(localId);
        try {
            const claim = this.canonicalPendingDeliveryByLocalId.get(localId);
            if (!claim) return;
            let attempt = this.acceptedSettlementAttempts.get(claim.custody) ?? 0;
            const terminalHandoff = claim.acceptedDeliveryKind === 'terminal_handoff';
            if (claim.acceptedDeliveryKind === 'primary_turn') {
                const publication = this.ensureCanonicalPendingTurnPublication(localId);
                if (!publication) return;
                if (publication.turnId === null) {
                    try {
                        logger.infoFile('[pendingQueue] accepted input awaits canonical turn correlation', {
                            sessionId: this.sessionId, localId,
                        });
                    } catch {
                        // Diagnostic sink failure must not change accepted settlement custody or retries.
                    }
                }
                while (!publication.published) {
                    if (!this.isAcceptedCanonicalPendingDeliveryOperationCurrent(authority)
                        || !this.canonicalPendingDeliveryByLocalId.has(localId)) return;
                    if (!await this.waitForPendingEligibilityUpdate(authority.abortSignal)) return;
                }
            }
            // Settlement retries never invoke provider input again and end with existing authority.
            while (true) {
                if (
                    !this.isAcceptedCanonicalPendingDeliveryOperationCurrent(authority)
                    || this.pendingInputCustody(localId) !== claim.custody
                    || this.providerInputTerminalOutcomeByLocalId.get(localId) !== 'accepted'
                ) {
                    return;
                }
                if (attempt >= MAX_PENDING_OUTCOME_WRITES) {
                    // Keep the receipt as a duplicate fence without inventing a transcript sequence.
                    this.acceptedProviderInputLocalIds.add(localId);
                    try {
                        logger.infoFile('[pendingQueue] delivered by provider receipt, relay settlement exhausted', {
                            sessionId: this.sessionId, localId, attemptId: claim.custody.attemptId,
                        });
                    } catch {
                        // Diagnostics cannot interrupt durable settlement.
                    }
                    return;
                }
                try {
                    attempt += 1;
                    this.acceptedSettlementAttempts.set(claim.custody, attempt);
                    const result = await resolveAcceptedPendingQueueV2Delivery({
                        socket: authority.socket,
                        sessionId: this.sessionId,
                        localId,
                        ...(claim.custody.attemptId !== undefined ? { attemptId: claim.custody.attemptId } : {}),
                        ...(terminalHandoff ? { delivery: 'terminal_handoff' } : {}),
                    });
                    if (!this.isAcceptedCanonicalPendingDeliveryOperationCurrent(authority)) return;
                    if (this.pendingInputCustody(localId) !== claim.custody) return;
                    if (result.pendingQueueState) {
                        this.applyPendingQueueState(result.pendingQueueState, { emit: true });
                    } else if (!this.closed) {
                        this.pendingWakeSeq += 1;
                        this.emit('metadata-updated');
                        this.emitPendingEligibilityUpdated();
                    }
                    const hasExactCommittedReplay = result.didResolve === false
                        && result.message?.localId === localId
                        && typeof result.message.seq === 'number';
                    if (!terminalHandoff && result.didResolve !== true && !hasExactCommittedReplay) {
                        if (attempt >= MAX_PENDING_OUTCOME_WRITES) continue;
                        logger.warn('[pendingQueue] accepted settlement lacks exact committed proof; retrying', {
                            sessionId: this.sessionId, localId, retryAfterMs: 60_000 * 2 ** (attempt - 1),
                        });
                        await delayUnrefAbortable(60_000 * 2 ** (attempt - 1), authority.abortSignal);
                        continue;
                    }
                    // This mutation targets one exact localId. A successful server settlement is the
                    // authoritative sequence result; the provider callback sequence was only a hint
                    // available before the durable mutation completed.
                    const resolvedSeq = typeof result.message?.seq === 'number' ? result.message.seq : null;
                    this.acceptedProviderInputLocalIds.add(localId);
                    this.clearCanonicalPendingDeliveryLocalState(localId);
                    if (!terminalHandoff) this.recordCommittedUserMessageSeq(localId, resolvedSeq);
                    return;
                } catch (error) {
                    logger.debug('[pendingQueue] accepted provider delivery resolution failed', {
                        sessionId: this.sessionId,
                        localId,
                        error: serializeAcceptedPendingSettlementErrorForLog(error),
                    });
                    if (!this.isAcceptedCanonicalPendingDeliveryOperationCurrent(authority)) return;
                    if (this.pendingInputCustody(localId) !== claim.custody) return;
                    await this.retireStaleCanonicalPendingDeliveryAfterTerminalMiss(localId, 'accepted', error);
                    if (!this.isAcceptedCanonicalPendingDeliveryOperationCurrent(authority)) return;
                    if (this.canonicalPendingDeliveryByLocalId.has(localId)) {
                        const directive = ordered && readAcceptedPendingQueueV2DeliveryRetryDirective(error);
                        const retryAfterMs = directive
                            ? Math.min(60_000, Math.max(250, directive.retryAfterMs))
                            : 60_000 * 2 ** (attempt - 1);
                        // The server refuses settlement as `forbidden` only when this connection no
                        // longer publishes the session (its session binding or publisher fence), so no
                        // retry on it can succeed. A connection that reclaims publisher status re-offers it.
                        const isPublisherLost = error instanceof PendingQueueAcceptedSettlementError
                            && error.settlementError === 'forbidden';
                        try {
                            logger.warn('[pendingQueue] accepted provider settlement remains unresolved', {
                                sessionId: this.sessionId,
                                localId,
                                attempt,
                                retryAfterMs: isPublisherLost || attempt >= MAX_PENDING_OUTCOME_WRITES ? null : retryAfterMs,
                                willRetry: !isPublisherLost && attempt < MAX_PENDING_OUTCOME_WRITES,
                                retryDisposition: attempt >= MAX_PENDING_OUTCOME_WRITES ? 'provider_receipt' : isPublisherLost ? 'retained_for_publisher_recovery' : 'same_operation_after_backoff',
                                failure: readAcceptedPendingSettlementFailureDiagnostic(error),
                                producerGeneration: authority.producerGeneration,
                                sessionConnectionEpoch: authority.sessionConnectionEpoch,
                                errorValuesOmitted: true,
                            });
                        } catch {
                            // Diagnostic sink failure must not change accepted settlement custody or retries.
                        }
                        if (isPublisherLost) {
                            // This publisher cannot write; its reconnect owner re-offers the retained outcome.
                            this.observePendingPublisherLost(authority.sessionConnectionEpoch);
                            return;
                        }
                        if (attempt >= MAX_PENDING_OUTCOME_WRITES) continue;
                        await delayUnrefAbortable(retryAfterMs, authority.abortSignal);
                    } else {
                        return;
                    }
                }
            }
        } finally {
            this.acceptedCanonicalPendingDeliveryResolutionLocalIdsInFlight.delete(localId);
        }
    }

    private trackAcceptedCanonicalPendingDeliveryResolution(
        localId: string,
        resolution: Promise<void>,
    ): void {
        const tracked = resolution.catch((error) => {
            logger.infoFile('[pendingQueue] accepted provider delivery resolution crashed', {
                sessionId: this.sessionId,
                localId,
                error: serializeAxiosErrorForLog(error),
            });
        });
        this.acceptedCanonicalPendingDeliveryResolutionWrites.add(tracked);
        void tracked.finally(() => {
            this.acceptedCanonicalPendingDeliveryResolutionWrites.delete(tracked);
        });
    }

    private reofferAcceptedCanonicalPendingDeliveries(): void {
        const producerGeneration = this.providerInputOutcomeProducerGeneration;
        const sessionConnectionEpoch = this.sessionConnectionEpoch;
        const precedingResolutions = [...this.acceptedCanonicalPendingDeliveryResolutionWrites];
        const reoffer = async () => {
            await Promise.all(precedingResolutions);
            if (
                this.closed
                || this.runtimeTerminationStarted
                || producerGeneration !== this.providerInputOutcomeProducerGeneration
                || sessionConnectionEpoch !== this.sessionConnectionEpoch
            ) {
                return;
            }
            const authority = this.captureAcceptedCanonicalPendingDeliveryOperationAuthority(producerGeneration);
            if (!authority) return;
            for (const [localId, claim] of this.canonicalPendingDeliveryByLocalId) {
                // Reconnect can expedite a release that has already backed off.
                const block = this.canonicalPendingDeliveryBlocks.get(localId);
                if (block?.status === 'pending' && block.failures > MAX_PENDING_OUTCOME_WRITES) {
                    void this.blockPendingQueueDeliveryLocalId(localId, block.reason, {
                        canonicalOnly: true, ...(block.providerEffect ? { providerEffect: block.providerEffect } : {}),
                    });
                    continue;
                }
                if (this.providerInputTerminalOutcomeByLocalId.get(localId) !== 'accepted') continue;
                if (this.acceptedSettlementAttempts.get(claim.custody) === MAX_PENDING_OUTCOME_WRITES) continue;
                this.trackAcceptedCanonicalPendingDeliveryResolution(
                    localId,
                    this.resolveAcceptedCanonicalPendingDelivery(localId, authority),
                );
            }
        };
        void reoffer().catch((error) => {
            logger.debug('[pendingQueue] accepted provider delivery reoffer after connection crashed', {
                sessionId: this.sessionId,
                error: serializeAxiosErrorForLog(error),
            });
        });
    }

    private async drainAcceptedCanonicalPendingDeliveryResolutionsBeforeClose(): Promise<void> {
        while (this.acceptedCanonicalPendingDeliveryResolutionWrites.size > 0) {
            await Promise.all([...this.acceptedCanonicalPendingDeliveryResolutionWrites]);
        }
    }

    /**
     * Record that the claimed rows `riderLocalIds` travel inside the provider input whose only
     * identity is `carrierLocalId`. Every later outcome or block reported for the carrier applies
     * to each rider as well. Only rows this client holds in canonical custody are bound.
     */
    bindPendingBatchRiders(params: Readonly<{
        carrierLocalId: string;
        riderLocalIds: readonly string[];
    }>): void {
        const carrierLocalId = readPendingLocalId(params.carrierLocalId);
        if (!carrierLocalId || !this.canonicalPendingDeliveryByLocalId.has(carrierLocalId)) return;
        const riderLocalIds = this.normalizeProviderAcceptedUserMessageLocalIds(params.riderLocalIds)
            .filter((localId) => localId !== carrierLocalId && this.canonicalPendingDeliveryByLocalId.has(localId));
        if (riderLocalIds.length === 0) {
            this.pendingBatchRiderLocalIdsByCarrier.delete(carrierLocalId);
            return;
        }
        this.pendingBatchRiderLocalIdsByCarrier.set(carrierLocalId, riderLocalIds);
    }

    private withPendingBatchRiderLocalIds(localIds: readonly string[]): string[] {
        const expanded: string[] = [];
        for (const value of localIds) {
            expanded.push(value);
            const localId = readPendingLocalId(value);
            const riders = localId ? this.pendingBatchRiderLocalIdsByCarrier.get(localId) : undefined;
            if (riders) expanded.push(...riders);
        }
        return expanded;
    }

    async blockPendingMessageDelivery(params: Readonly<{
        localIds: readonly string[] | null | undefined;
        reason: PendingQueueDeliveryBlockedReason;
        providerEffect?: 'none';
    }>): Promise<boolean> {
        return await this.blockCanonicalPendingDeliveries(
            params.localIds,
            params.reason,
            params.providerEffect,
        );
    }

    private async blockCanonicalPendingDeliveries(
        localIds: readonly string[] | null | undefined,
        reason: PendingQueueDeliveryBlockedReason,
        providerEffect?: 'none',
    ): Promise<boolean> {
        if (this.closed) return false;
        const pendingLocalIds = this.normalizeProviderAcceptedUserMessageLocalIds(
            this.withPendingBatchRiderLocalIds(localIds ?? []),
        ).filter((localId) => this.canonicalPendingDeliveryByLocalId.has(localId));
        if (pendingLocalIds.length === 0) return false;

        let didBlock = false;
        const claims = pendingLocalIds.map(id => this.pendingInputCustody(id));
        for (const claim of claims) {
            if (!claim || this.pendingInputCustody(claim.localId) !== claim) continue;
            const localId = claim.localId;
            didBlock = await this.blockPendingQueueDeliveryLocalId(localId, reason, {
                canonicalOnly: true,
                ...(providerEffect ? { providerEffect } : {}),
            }) || didBlock;
        }
        return didBlock;
    }

    private blockPendingQueueDeliveryLocalId(
        localId: string,
        reason: PendingQueueDeliveryBlockedReason,
        opts: Readonly<{ canonicalOnly: boolean; providerEffect?: 'none' }>,
    ): Promise<boolean> {
        const custody = this.pendingInputCustody(localId);
        const precedingWrite = this.canonicalPendingDeliveryBlockWritesByLocalId.get(localId);
        if (this.canonicalPendingDeliveryByLocalId.has(localId)) {
            if (this.providerInputTerminalOutcomeByLocalId.get(localId) === 'accepted') return Promise.resolve(false);
            this.canonicalPendingDeliveryByLocalId.get(localId)?.custody?.settle(reason);
            const existing = this.canonicalPendingDeliveryBlocks.get(localId);
            const isUncertain = (value: PendingQueueDeliveryBlockedReason) => value === 'delivery_outcome_uncertain'
                || value === 'ambiguous_terminal_delivery' || value === 'unknown';
            if (existing && !isUncertain(existing.reason) && isUncertain(reason)) {
                return precedingWrite ? precedingWrite.then(() => false) : Promise.resolve(false);
            }
            if (!existing || existing.reason !== reason || existing.providerEffect !== opts.providerEffect) {
                this.canonicalPendingDeliveryBlocks.set(localId, {
                    reason, ...(opts.providerEffect ? { providerEffect: opts.providerEffect } : {}), status: 'pending', failures: 0,
                });
            }
            this.clearPendingCustodyOutcomeTimer(localId);
            if (!this.closed && !this.closeStarted && !this.runtimeTerminationStarted) this.publishPendingEligibilityWake();
        }
        const write = (async () => {
            if (precedingWrite) {
                await precedingWrite;
            }
            if (this.pendingInputCustody(localId) !== custody) return false;
            return await this.blockPendingQueueDeliveryLocalIdNow(localId, reason, opts);
        })();
        this.canonicalPendingDeliveryBlockWritesByLocalId.set(localId, write);
        const clearWrite = () => {
            if (this.canonicalPendingDeliveryBlockWritesByLocalId.get(localId) === write) {
                this.canonicalPendingDeliveryBlockWritesByLocalId.delete(localId);
                this.schedulePendingCustodyOutcomeTimeout(localId);
            }
        };
        void write.then(clearWrite, clearWrite);
        return write;
    }

    private async blockPendingQueueDeliveryLocalIdNow(
        localId: string,
        reason: PendingQueueDeliveryBlockedReason,
        opts: Readonly<{ canonicalOnly: boolean; providerEffect?: 'none' }>,
    ): Promise<boolean> {
        if (this.closed) return false;
        const canonicalClaim = this.canonicalPendingDeliveryByLocalId.get(localId);
        const wasCanonical = canonicalClaim !== undefined;
        if (opts.canonicalOnly && !wasCanonical) return false;
        if (wasCanonical && this.providerInputTerminalOutcomeByLocalId.get(localId) === 'accepted') return false;
        const blockIntent = this.canonicalPendingDeliveryBlocks.get(localId);
        if (blockIntent?.status === 'written') return true;
        reason = blockIntent?.reason ?? reason;
        opts = { ...opts, ...(blockIntent?.providerEffect ? { providerEffect: blockIntent.providerEffect } : {}) };

        const settlementReason =
            reason === 'steering_unavailable'
            && opts.providerEffect === 'none'
            && canonicalClaim
            && isConditionalPendingSteerClaim({
                requestedAction: canonicalClaim.requestedAction,
                providerAction: canonicalClaim.providerAction,
            })
                ? 'conditional_steer_unavailable'
                : reason;

        const supervisor = this.sessionConnectionSupervisor;
        try {
            const request = () => blockPendingQueueV2Delivery({
                token: this.token,
                sessionId: this.sessionId,
                localId,
                reason: settlementReason,
                ...(canonicalClaim?.custody.attemptId !== undefined ? { attemptId: canonicalClaim.custody.attemptId } : {}),
            });
            const result = supervisor
                ? await runSupervisedRequest({
                    supervisor,
                    purpose: 'durable_write',
                    requireAuth: true,
                    requireOnline: false,
                    request,
                })
                : await request();

            if (this.pendingInputCustody(localId) !== canonicalClaim?.custody) return false;
            if (blockIntent && this.canonicalPendingDeliveryBlocks.get(localId) === blockIntent) {
                this.canonicalPendingDeliveryBlocks.set(localId, { ...blockIntent, status: 'written' });
            }
            const didRequeueConditionalSteer =
                settlementReason === 'conditional_steer_unavailable'
                && result.usedLegacySteeringUnavailableFallback !== true;
            // Only definitive rejection permits another attempt under the same ID after a PATCH.
            if (didRequeueConditionalSteer || settlementReason === 'runtime_disposed_before_delivery'
                || settlementReason === 'attempt_expired_before_write' || settlementReason === 'steering_unavailable'
                || this.providerInputTerminalOutcomeByLocalId.get(localId) === 'rejected_before_effect') {
                this.clearCanonicalPendingDeliveryLocalState(localId);
                this.clearAgentQueueDeliveryAttempt(localId);
            } else if (wasCanonical && this.canonicalPendingDeliveryByLocalId.has(localId)) {
                if (
                    settlementReason !== 'ambiguous_terminal_delivery'
                    && settlementReason !== 'delivery_outcome_uncertain'
                    && !isReversibleProviderInputBlockReason(settlementReason)
                ) {
                    this.clearCanonicalPendingDeliveryLocalState(localId);
                    if (!result.usedLegacySteeringUnavailableFallback) this.clearAgentQueueDeliveryAttempt(localId);
                } else {
                    this.serverBlockedCanonicalPendingDeliveryLocalIds.add(localId);
                    this.clearPendingCustodyOutcomeTimer(localId);
                }
            }
            if (result.pendingQueueState) {
                this.applyPendingQueueState(result.pendingQueueState, { emit: true });
            } else if (!this.closed) {
                this.pendingWakeSeq += 1;
                this.emit('metadata-updated');
                this.emitPendingEligibilityUpdated();
            }
            logger.debug('[pendingQueue] provider delivery block succeeded', {
                sessionId: this.sessionId,
                localId,
                reason: settlementReason,
                canonical: wasCanonical,
                conditionalSteerRequeued: didRequeueConditionalSteer,
                ...(result.pendingQueueState
                    ? {
                        pendingCount: result.pendingQueueState.pendingCount,
                        pendingBlockedCount: result.pendingQueueState.pendingBlockedCount,
                        pendingVersion: result.pendingQueueState.pendingVersion,
                    }
                    : {}),
            });
            return true;
        } catch (error) {
            if (this.pendingInputCustody(localId) !== canonicalClaim?.custody) return false;
            if (blockIntent && this.canonicalPendingDeliveryBlocks.get(localId) === blockIntent) {
                this.canonicalPendingDeliveryBlocks.set(localId, { ...blockIntent, failures: blockIntent.failures + 1 });
            }
            logger.infoFile('[pendingQueue] provider delivery block failed', {
                sessionId: this.sessionId,
                localId,
                reason: settlementReason,
                willRetry: !!blockIntent,
                error: serializeAxiosErrorForLog(error),
            });
            if (await this.retireStaleCanonicalPendingDeliveryAfterTerminalMiss(localId, 'block', error)) {
                return false;
            }
            return opts.canonicalOnly && wasCanonical;
        }
    }

    private clearPendingCustodyOutcomeTimer(localId: string): void {
        const timer = this.pendingCustodyOutcomeTimers.get(localId);
        if (timer) clearTimeout(timer);
        this.pendingCustodyOutcomeTimers.delete(localId);
    }

    private clearPendingCustodyOutcomeTimers(): void {
        for (const localId of this.pendingCustodyOutcomeTimers.keys()) {
            this.clearPendingCustodyOutcomeTimer(localId);
        }
    }

    private pendingCustodyOutcomeTimeoutMs(): number {
        return Math.max(TIMEOUT_FLOOR_MS, Math.min(PENDING_DISCOVERY_MAX_TIMER_DELAY_MS, readPositiveIntEnv(
            'HAPPIER_PENDING_CUSTODY_OUTCOME_TIMEOUT_MS', PENDING_CUSTODY_OUTCOME_TIMEOUT_MS,
        )));
    }

    private pendingOutcomeWriteRetryDelayMs(failures: number): number {
        const exponent = Math.max(0, Math.min(failures, MAX_PENDING_OUTCOME_WRITES) - 1);
        return Math.min(PENDING_CUSTODY_OUTCOME_TIMEOUT_MS, this.pendingCustodyOutcomeTimeoutMs()) * 2 ** exponent;
    }

    private needsPendingCustodyOutcomeWrite(localId: string): boolean {
        if (!this.canonicalPendingDeliveryByLocalId.has(localId)
            || this.providerInputTerminalOutcomeByLocalId.get(localId) === 'accepted') return false;
        const block = this.canonicalPendingDeliveryBlocks.get(localId);
        return block ? block.status === 'pending'
            : !this.providerInputTerminalOutcomeByLocalId.has(localId)
                && !this.serverBlockedCanonicalPendingDeliveryLocalIds.has(localId);
    }

    /** A quiet provider can still take its queued input between turns or acknowledge it late. */
    private isClaimWithCurrentProvider(localId: string): boolean {
        const claim = this.canonicalPendingDeliveryByLocalId.get(localId);
        return claim !== undefined
            // Discovery can stop independently of the bound outcome observer.
            && claim.producerGeneration !== 0
            && claim.producerGeneration === this.providerInputOutcomeProducerGeneration;
    }

    private recheckHeldProviderClaims(): void {
        // A producer change must wake even claims whose quiet-period checks have finished.
        for (const localId of this.heldProviderClaimLocalIds) {
            this.clearPendingCustodyOutcomeTimer(localId);
            this.schedulePendingCustodyOutcomeTimeout(localId);
        }
    }

    private schedulePendingCustodyOutcomeTimeout(localId: string, heldChecks = 0): void {
        if (this.closed || this.closeStarted || this.runtimeTerminationStarted
            || !this.needsPendingCustodyOutcomeWrite(localId)
            || this.canonicalPendingDeliveryBlockWritesByLocalId.has(localId)
            || this.pendingCustodyOutcomeTimers.has(localId)) return;
        const pendingBlock = this.canonicalPendingDeliveryBlocks.get(localId);
        const timeoutMs = pendingBlock
            ? this.pendingOutcomeWriteRetryDelayMs(pendingBlock.failures)
            : Math.min(PENDING_DISCOVERY_MAX_TIMER_DELAY_MS, this.pendingCustodyOutcomeTimeoutMs() * 2 ** heldChecks);
        const timer = setTimeout(() => {
            this.pendingCustodyOutcomeTimers.delete(localId);
            if (this.closed || this.closeStarted || this.runtimeTerminationStarted
                || !this.needsPendingCustodyOutcomeWrite(localId)) return;
            const block = this.canonicalPendingDeliveryBlocks.get(localId);
            if (!block && (this.isClaimWithCurrentProvider(localId) || this.pendingInputCustody(localId)?.held)) {
                // Reporting uncertainty immediately mints a new server identity. Keep the original
                // claim until an outcome, producer replacement or shutdown, but let later input pass.
                const newlyHeld = !this.heldProviderClaimLocalIds.has(localId);
                this.heldProviderClaimLocalIds.add(localId);
                if (heldChecks < 2) this.schedulePendingCustodyOutcomeTimeout(localId, heldChecks + 1);
                if (newlyHeld) this.publishPendingEligibilityWake();
                return;
            }
            this.heldProviderClaimLocalIds.delete(localId);
            logger.infoFile(block ? '[pendingQueue] retrying provider delivery block' : '[pendingQueue] provider custody outcome timed out', {
                sessionId: this.sessionId, localId, timeoutMs,
            });
            if (!block) {
                this.pendingInputCustody(localId)?.dispose();
                return;
            }
            if (block.failures === MAX_PENDING_OUTCOME_WRITES && !block.providerEffect
                && (this.pendingInputCustody(localId)?.submitted || block.reason === 'ambiguous_terminal_delivery')) {
                this.canonicalPendingDeliveryBlocks.set(localId, { ...block, reason: 'delivery_outcome_uncertain' });
            }
            const recovery = this.canonicalPendingDeliveryBlocks.get(localId)!;
            void this.blockPendingQueueDeliveryLocalId(localId, recovery.reason, {
                canonicalOnly: true, ...(block?.providerEffect ? { providerEffect: block.providerEffect } : {}),
            })
                .catch((error) => {
                    logger.infoFile('[pendingQueue] custody timeout block failed', {
                        sessionId: this.sessionId, localId, error: serializeAxiosErrorForLog(error),
                    });
                })
                .finally(() => {
                    // A failed write retains the exact claim and retries on the bounded outcome-write cadence.
                    this.schedulePendingCustodyOutcomeTimeout(localId);
                    if (!this.closed && !this.closeStarted && !this.runtimeTerminationStarted) {
                        this.publishPendingEligibilityWake();
                    }
                });
        }, timeoutMs);
        timer.unref?.();
        this.pendingCustodyOutcomeTimers.set(localId, timer);
    }

    private async reconcileCanonicalPendingDeliveriesBeforeMaterialization(
        requestedLocalId?: string,
        batchHeldLocalIds?: readonly string[],
    ): Promise<boolean> {
        // Reconcile every retained claim, including blocked rows explicitly handled on the server.
        // An exact action may bypass unrelated claims but must reconcile its own local ID.
        const claimedLocalIds = requestedLocalId === undefined
            ? [...this.canonicalPendingDeliveryByLocalId.keys()]
            : this.canonicalPendingDeliveryByLocalId.has(requestedLocalId) ? [requestedLocalId] : [];
        if (claimedLocalIds.length === 0) return true;

        try {
            const statuses = await listPendingQueueV2DeliveryStatusesFromServer({
                token: this.token,
                sessionId: this.sessionId,
                localIds: claimedLocalIds,
            });
            const statusByLocalId = new Map(statuses.map((entry) => [entry.localId, entry]));
            for (const localId of claimedLocalIds) {
                const entry = statusByLocalId.get(localId);
                const status = entry?.status;
                if (this.acceptedCanonicalPendingDeliveryResolutionLocalIdsInFlight.has(localId)) continue;
                if ((status === 'blocked' || (status === 'discarded' && UNCERTAIN_PENDING_DELIVERY_TOMBSTONE_REASONS.has(entry?.discardedReason ?? '')))
                    && this.canonicalPendingDeliveryByLocalId.has(localId)) {
                    // The server already owns this outcome. Retain identity for late acceptance,
                    // but neither hold later rows nor manufacture another uncertainty write.
                    // Wake the consumer only when the row is newly blocked: every pass reconciles
                    // every retained claim, so a wake for an already-known block starts the next
                    // pass at once, and the consumer spins for as long as the claim is retained.
                    const newlyBlocked = !this.serverBlockedCanonicalPendingDeliveryLocalIds.has(localId);
                    this.serverBlockedCanonicalPendingDeliveryLocalIds.add(localId);
                    this.clearPendingCustodyOutcomeTimer(localId);
                    if (newlyBlocked) this.publishPendingEligibilityWake();
                    continue;
                }
                // Absence cannot settle an accepted result or a batch reserved between dequeue
                // and provider entry. Only the exact existing settlement/terminal proof may do so.
                if (status !== 'discarded') continue;
                if (this.providerInputTerminalOutcomeByLocalId.get(localId) === 'accepted') continue;
                if (!this.canonicalPendingDeliveryByLocalId.has(localId)) continue;
                logger.debug('[pendingQueue] exact discarded row retired unaccepted local provider custody', {
                    sessionId: this.sessionId,
                    localId,
                    serverStatus: status ?? 'absent',
                });
                // An explicit discard retires unaccepted custody. Accepted results still need
                // their own exact settlement proof; absence alone proves neither outcome.
                this.acceptedProviderInputLocalIds.delete(localId);
                this.clearCanonicalPendingDeliveryLocalState(localId);
            }
        } catch (error) {
            logger.debug('[pendingQueue] exact local provider custody reconciliation failed closed', {
                sessionId: this.sessionId,
                localIds: claimedLocalIds,
                error: serializeAxiosErrorForLog(error),
            });
        }

        if (requestedLocalId !== undefined) return !this.canonicalPendingDeliveryByLocalId.has(requestedLocalId);
        if (!batchHeldLocalIds?.length) return !this.hasMaterializationBlockingCanonicalPendingDelivery();
        // Rows the runner holds undispatched for the batch this claim would join do not hold it back.
        // Any other unaccepted claim does, a steer included: steer pipelining serves an active
        // turn, and a batch extension must not overtake input the provider has not yet taken.
        const batchHeld = new Set(batchHeldLocalIds);
        return [...this.canonicalPendingDeliveryByLocalId.keys()].every((localId) => (
            batchHeld.has(localId)
            || this.heldProviderClaimLocalIds.has(localId)
            || this.providerInputTerminalOutcomeByLocalId.has(localId)
            || this.canonicalPendingDeliveryBlocks.has(localId)
            || this.serverBlockedCanonicalPendingDeliveryLocalIds.has(localId)
        ));
    }

    private hasMaterializationBlockingCanonicalPendingDelivery(): boolean {
        return this.listMaterializationBlockingCanonicalPendingDeliveryLocalIds().length > 0;
    }

    private listMaterializationBlockingCanonicalPendingDeliveryLocalIds(): string[] {
        return [...this.canonicalPendingDeliveryByLocalId].filter(([localId, claim]) => (
            // A steer is queued by the provider itself until its next input boundary. The server
            // claim rule decides whether a further steer may follow it or the claim is rejoined.
            claim.providerAction !== 'steer'
            && !this.heldProviderClaimLocalIds.has(localId)
            && !this.providerInputTerminalOutcomeByLocalId.has(localId)
            && !this.canonicalPendingDeliveryBlocks.has(localId)
            && !this.serverBlockedCanonicalPendingDeliveryLocalIds.has(localId)
        )).map(([localId]) => localId);
    }

    /**
     * Held custody makes materialization answer `no_pending` while the server still queues input,
     * so name each held input once in the runner log; otherwise that stall leaves no trace there.
     */
    private logMaterializationHeldByProviderCustody(): void {
        const held = this.listMaterializationBlockingCanonicalPendingDeliveryLocalIds();
        for (const localId of this.materializationHeldLoggedLocalIds) {
            if (!held.includes(localId)) this.materializationHeldLoggedLocalIds.delete(localId);
        }
        for (const localId of held) {
            if (this.materializationHeldLoggedLocalIds.has(localId)) continue;
            this.materializationHeldLoggedLocalIds.add(localId);
            logger.infoFile('[pendingQueue] materialization held by provider custody', {
                sessionId: this.sessionId,
                localId,
                providerInputOutcome: this.providerInputTerminalOutcomeByLocalId.get(localId) ?? null,
                publisherRecovery: this.pendingPublisherRecovery.state,
                sessionConnectionEpoch: this.sessionConnectionEpoch,
            });
        }
    }

    async reconcilePendingQueueState(opts?: { force?: boolean; discovery?: boolean }): Promise<boolean> {
        if (this.closed || this.runtimeTerminationStarted) return false;
        const existing = this.pendingQueueStateReconcileInFlight;
        if (existing) {
            existing.request.force ||= opts?.force === true;
            existing.request.discovery ||= opts?.discovery === true;
            return await existing.promise;
        }
        const request = { force: opts?.force === true, discovery: opts?.discovery === true };
        const run = async (): Promise<boolean> => {
            // Keep server projection and exact local custody at this same reconciliation owner.
            // Discovery defers while custody is held; other callers retain exact reconciliation.
            if (!request.discovery) await this.reconcileCanonicalPendingDeliveriesBeforeMaterialization();
            if (this.closed || this.runtimeTerminationStarted) return false;
            if (!request.force && this.pendingQueueState.known && this.pendingQueueState.pendingCount > 0) return false;
            if (!request.force && this.lastPendingQueueStateReconcileAt > 0
                && Date.now() - this.lastPendingQueueStateReconcileAt < configuration.pendingQueueStateReconcileThrottleMs) return false;
            this.lastPendingQueueStateReconcileAt = Date.now();
            const before = this.pendingQueueState;
            const result = await this.readSessionSnapshotFromServer({
                reason: request.discovery ? 'pending-reconciliation' : 'waitForMetadataUpdate',
            });
            const changed = !arePendingQueueStatesEqual(before, this.pendingQueueState);
            // A tick/hint/turn-end that joined this read dirties the same request. The already
            // authoritative response satisfies it; monotonic pendingVersion keeps a newer hint.
            if (request.discovery) this.observePendingDiscoveryRead(result, changed);
            return changed;
        };

        // Publish the complete flight before any custody/snapshot work can emit a reentrant wake.
        const reconcile = Promise.resolve().then(run).finally(() => {
            if (this.pendingQueueStateReconcileInFlight?.promise === reconcile) {
                this.pendingQueueStateReconcileInFlight = null;
            }
        });
        this.pendingQueueStateReconcileInFlight = { request, promise: reconcile };
        return await reconcile;
    }

    private clearPendingReofferTimer(): void {
        if (this.pendingReofferTimer) clearTimeout(this.pendingReofferTimer);
        this.pendingReofferTimer = null;
    }

    private schedulePendingReoffer(): void {
        if (!this.pendingQueueState.known || this.pendingQueueState.pendingCount <= 0) {
            this.clearPendingReofferTimer();
            this.pendingReofferDue = false;
            return;
        }
        // A later outcome can make every remaining row unclaimable after a successful claim.
        // Such projections still need a retry opportunity without another discovery read.
        if (!this.pendingReofferNeeded && countMaterializablePendingRows(this.pendingQueueState) > 0) {
            this.clearPendingReofferTimer();
            this.pendingReofferDue = false;
            return;
        }
        const producerGeneration = this.providerInputOutcomeProducerGeneration;
        const isCurrent = () => !this.closed
            && !this.closeStarted
            && !this.runtimeTerminationStarted
            && !this.pendingDiscoveryArchived
            && producerGeneration === this.providerInputOutcomeProducerGeneration
            && (producerGeneration === 0 || this.isPendingDiscoveryProducerCurrent());
        if (this.pendingReofferTimer || this.pendingReofferDue || !isCurrent()) return;
        this.pendingReofferTimer = setTimeout(() => {
            this.pendingReofferTimer = null;
            if (!isCurrent()) return;
            this.pendingReofferDue = true;
            // No claim/discovery progress with rows remaining warrants another attempt,
            // regardless of server reason tiers. The consumer still owns provider dispatch.
            this.publishPendingEligibilityWake();
        }, PENDING_REOFFER_DELAY_MS);
        this.pendingReofferTimer.unref?.();
    }

    private hasPendingMaterializationWork(): boolean {
        return countMaterializablePendingRows(this.pendingQueueState) > 0 || this.pendingReofferDue;
    }

    private clearPendingDiscoveryTimer(): void {
        if (this.pendingDiscoveryTimer) clearTimeout(this.pendingDiscoveryTimer);
        this.pendingDiscoveryTimer = null;
    }

    private isPendingDiscoveryProducerCurrent(): boolean {
        const owner = this.pendingDiscoveryProducer;
        if (!owner || owner.generation !== this.providerInputOutcomeProducerGeneration
            || this.closed || this.runtimeTerminationStarted || this.pendingDiscoveryArchived) return false;
        try {
            return owner.producer.matchesCurrentSession({ metadata: this.metadata });
        } catch {
            return false;
        }
    }

    private shouldDeferPendingDiscovery(): boolean {
        return this.sessionTurnLifecycle.hasActiveTurn()
            || this.hasMaterializationBlockingCanonicalPendingDelivery()
            || this.pendingInputReadinessAbortController !== null
            || this.accountSettingsSyncBarrierState === 'applying'
            || this.accountSettingsRequestInFlight !== null;
    }

    private schedulePendingDiscovery(): void {
        if (this.pendingDiscoveryTimer || !this.isPendingDiscoveryProducerCurrent()) return;
        const authority = this.captureAcceptedCanonicalPendingDeliveryOperationAuthority();
        if (!authority) return;
        const machineId = this.sessionSocketMachineId;
        const isCurrent = () => this.isPendingDiscoveryProducerCurrent()
            && this.isAcceptedCanonicalPendingDeliveryOperationCurrent(authority)
            && machineId === this.sessionSocketMachineId;
        const delayMs = Math.min(PENDING_DISCOVERY_MAX_TIMER_DELAY_MS, Math.max(
            Math.min(PENDING_DISCOVERY_MAX_DELAY_MS,
                Math.round(this.pendingDiscoveryDelayMs * (0.8 + Math.random() * 0.4))),
            this.pendingDiscoveryNotBeforeMs - Date.now(),
        ));
        this.pendingDiscoveryTimer = setTimeout(() => {
            this.pendingDiscoveryTimer = null;
            if (!isCurrent()) return;
            // A server floor may arrive after this timer was armed, or outlive one
            // supported timer chunk. Neither case permits an early authoritative read.
            if (Date.now() < this.pendingDiscoveryNotBeforeMs || this.shouldDeferPendingDiscovery()) {
                this.schedulePendingDiscovery();
                return;
            }
            void this.reconcilePendingQueueState({ force: true, discovery: true })
                .catch((error) => {
                    logger.debug('[pendingQueue] periodic discovery reconciliation failed', { error: serializeAxiosErrorForLog(error) });
                })
                .finally(() => { if (isCurrent()) this.schedulePendingDiscovery(); });
        }, delayMs);
        this.pendingDiscoveryTimer.unref?.();
    }

    private observePendingDiscoveryRead(result: SessionSnapshotReadResult, changed: boolean): void {
        if (result.status === 'obsolete' || !this.isPendingDiscoveryProducerCurrent()) return;
        if (result.status === 'failed') {
            this.pendingDiscoveryReadFailed = true;
            this.pendingDiscoveryDelayMs = Math.min(PENDING_DISCOVERY_MAX_DELAY_MS, this.pendingDiscoveryDelayMs * 2);
            logger.infoFile('[pendingQueue] authoritative discovery read failed', {
                sessionId: this.sessionId,
                retryable: result.retryable,
                nextDelayBaseMs: this.pendingDiscoveryDelayMs,
                ...(result.retryAfterMs === undefined ? {} : { retryAfterMs: result.retryAfterMs }),
            });
            if (!result.retryable) {
                this.pendingDiscoveryProducer = null;
            }
            return;
        }
        if (result.archived) {
            this.pendingDiscoveryArchived = true;
            this.clearPendingDiscoveryTimer();
            this.clearPendingReofferTimer();
            this.pendingReofferDue = false;
            return;
        }
        if (result.elapsedMs >= PENDING_DISCOVERY_SLOW_READ_MS) {
            this.pendingDiscoveryDelayMs = Math.min(PENDING_DISCOVERY_MAX_DELAY_MS,
                Math.max(this.pendingDiscoveryDelayMs * 2, Math.ceil(result.elapsedMs / 1_000) * PENDING_DISCOVERY_BASE_DELAY_MS));
        } else if (result.elapsedMs < PENDING_DISCOVERY_FAST_READ_MS) {
            this.pendingDiscoveryDelayMs = PENDING_DISCOVERY_BASE_DELAY_MS;
        }
        if (!result.pendingQueueState) return;
        const recovered = this.pendingDiscoveryReadFailed;
        this.pendingDiscoveryReadFailed = false;
        // Only an observed failed-read → readable transition, or new authoritative queue state
        // (emitted by applyPendingQueueState), may renew the existing consumer's bounded episode.
        if (recovered && !changed) this.publishPendingEligibilityWake();
    }

    shouldAttemptPendingMaterialization(opts: {
        requestedLocalId?: string;
        activeTurnSteerability?: PendingForegroundSteerability;
        pendingQueueDeliveryTiming?: SessionPendingQueueDeliveryTiming;
    } = {}): boolean {
        if (this.pendingDiscoveryArchived) return false;
        if (opts.requestedLocalId !== undefined) {
            const localId = readPendingLocalId(opts.requestedLocalId);
            return localId !== null && !this.canonicalPendingDeliveryByLocalId.has(localId);
        }
        if (this.hasMaterializationBlockingCanonicalPendingDelivery()) {
            // Input consumers stop here without reaching materializeNextPendingMessageSafely.
            this.logMaterializationHeldByProviderCustody();
            return false;
        }
        return this.hasPendingMaterializationWork();
    }

    private resolvePendingForegroundState(
        activeTurnSteerability?: PendingForegroundSteerability,
    ): PendingForegroundState {
        const hasActiveForegroundTurn = (
            this.sessionTurnLifecycle.hasActiveTurn()
            && !this.canBypassStaleLocalActiveTurnBlock()
        ) || isActiveLatestTurnStatus(this.latestTurnStatus);
        if (!hasActiveForegroundTurn) return 'ready';
        return activeTurnSteerability === 'steerable'
            ? 'active_steerable'
            : 'active_unsteerable';
    }

    /**
     * True when the canonical pending queue holds rows but every one of them is blocked
     * (undeliverable), i.e. there is no genuinely-deliverable pending work that a completed turn
     * should defer its ready/notification to. Consumers (the Claude ready handler) gate on this so
     * a stuck/blocked row cannot suppress the `ready` session event + push forever. Read-only;
     * distinct from the keepalive/self-healing thinking guard.
     */
    hasOnlyBlockedPendingWork(): boolean {
        const state = this.pendingQueueState;
        if (!state.known || state.pendingCount <= 0) return false;
        return countMaterializablePendingRows(state) === 0;
    }

    private canBypassStaleLocalActiveTurnBlock(now = Date.now()): boolean {
        if (!this.sessionTurnLifecycle.hasActiveTurn()) return false;
        if (this.latestTurnStatus === undefined || isActiveLatestTurnStatus(this.latestTurnStatus)) return false;
        return this.hasStaleLocalActiveTurnWithoutProgress(now);
    }

    private hasStaleLocalActiveTurnWithoutProgress(now = Date.now()): boolean {
        if (!this.sessionTurnLifecycle.hasActiveTurn()) return false;
        const startedAt = this.localActiveTurnStartedAtMs;
        if (startedAt === null) return false;
        const lastProgressAt = this.lastLocalActiveTurnProgressAtMs ?? startedAt;
        return now - lastProgressAt >= STALE_LOCAL_ACTIVE_TURN_RECONCILE_MS;
    }

    /**
     * Canonical turn lifecycle → pending-queue drain trigger.
     *
     * Turns recorded through the canonical session turn lifecycle (e.g. Claude unified
     * terminal turns) do not flow through ACP lifecycle markers, so without this the
     * locally cached latest-turn-status snapshot can stay 'in_progress' forever after a
     * turn ends — permanently blocking pending-queue materialization until a manual
     * "Send now". Keep the snapshot truthful and, on terminal events, wake pending
     * consumers and recover a possibly lost pending-count nudge (fail-safe: a duplicate
     * wake/reconcile is harmless; a missing one strands queued messages).
     */
    private observeTurnLifecycleForPendingDrain(
        event: SessionTurnLifecycleObserverEvent,
        terminalStatus?: 'completed' | 'failed',
    ): void {
        const observedAtMs = Date.now();
        if (event === 'prompt_or_steer' || event === 'task_started') {
            if (this.localActiveTurnStartedAtMs === null || !this.sessionTurnLifecycle.hasActiveTurn()) {
                this.localActiveTurnStartedAtMs = observedAtMs;
            }
            this.lastLocalActiveTurnProgressAtMs = observedAtMs;
        }
        const mapped = latestTurnStatusForTurnLifecycleEvent(event, terminalStatus);
        if (mapped !== undefined) {
            this.applyLatestTurnStatusProjection(mapped, observedAtMs);
        }
        if (!isTerminalTurnLifecycleEvent(event) || this.closed) return;
        this.completedRequestHistoryCutoffMs = observedAtMs;
        this.completedRequestToolCallClosedAtMs.clear();
        this.localActiveTurnStartedAtMs = null;
        this.lastLocalActiveTurnProgressAtMs = null;
        logger.debug('[pendingQueue] turn-end drain trigger', {
            sessionId: this.sessionId,
            event,
            terminalStatus: terminalStatus ?? null,
            pendingCount: this.pendingQueueState.known ? this.pendingQueueState.pendingCount : null,
        });
        this.publishPendingEligibilityWake();
        void this.reconcilePendingQueueState({ force: true }).catch(() => undefined);
    }

    /**
     * Self-heal a stale 'in_progress' snapshot status: when ONLY the snapshot status
     * blocks materialization (no canonical active turn locally — e.g. a respawned
     * runner that never began the turn, or a lost turn-end signal), re-fetch the
     * server snapshot on a throttle so queued messages can never starve forever.
     */
    private async refreshStaleBlockedTurnStatusIfNeeded(): Promise<void> {
        const hasLocalActiveTurn = this.sessionTurnLifecycle.hasActiveTurn();
        const localActiveTurnIsStale = hasLocalActiveTurn && this.hasStaleLocalActiveTurnWithoutProgress();
        if (hasLocalActiveTurn && !localActiveTurnIsStale) return;
        if (!isActiveLatestTurnStatus(this.latestTurnStatus)) return;
        const now = Date.now();
        if (
            this.lastBlockedTurnStatusRefreshAt > 0
            && now - this.lastBlockedTurnStatusRefreshAt < configuration.pendingQueueStateReconcileThrottleMs
        ) {
            return;
        }
        this.lastBlockedTurnStatusRefreshAt = now;
        if (localActiveTurnIsStale) {
            logger.debug('[pendingQueue] stale local active turn snapshot reconcile', {
                sessionId: this.sessionId,
                latestTurnStatus: this.latestTurnStatus ?? null,
                localActiveTurnStartedAtMs: this.localActiveTurnStartedAtMs,
                lastLocalActiveTurnProgressAtMs: this.lastLocalActiveTurnProgressAtMs,
                staleAfterMs: STALE_LOCAL_ACTIVE_TURN_RECONCILE_MS,
            });
        }
        await this.syncSessionSnapshotFromServer({ reason: 'explicit-drain' });
    }

    private async reconcileTurnStatusBeforePendingMaterializationIfNeeded(opts: {
        activeTurnSteerability?: PendingForegroundSteerability;
    } = {}): Promise<boolean> {
        if (!this.pendingQueueState.known || countMaterializablePendingRows(this.pendingQueueState) <= 0) return true;
        if (
            (this.sessionTurnLifecycle.hasActiveTurn() && !this.canBypassStaleLocalActiveTurnBlock())
            || isActiveLatestTurnStatus(this.latestTurnStatus)
        ) {
            await this.refreshStaleBlockedTurnStatusIfNeeded();
            return true;
        }
        if (this.latestTurnStatus === undefined) return true;

        const pendingVersion = this.pendingQueueState.pendingVersion;
        if (
            this.lastTurnStatusRefreshPendingVersion === pendingVersion
        ) {
            return true;
        }

        const refreshed = await this.syncSessionSnapshotFromServer({ reason: 'explicit-drain' });
        if (!refreshed) {
            return false;
        }

        if (this.pendingQueueState.known && this.latestTurnStatus !== undefined) {
            this.lastTurnStatusRefreshPendingVersion = this.pendingQueueState.pendingVersion;
        }
        return true;
    }

    private async syncSessionSnapshotFromServer(opts: { reason: SessionSnapshotRefreshReasonInput }): Promise<boolean> {
        return (await this.readSessionSnapshotFromServer(opts)).status === 'readable';
    }

    private readSessionSnapshotFromServer(opts: { reason: SessionSnapshotRefreshReasonInput }): Promise<SessionSnapshotReadResult> {
        const lifetimeSignal = this.runtimeTerminationAbortController.signal;
        if (this.closed || this.runtimeTerminationStarted || lifetimeSignal.aborted) return Promise.resolve({ status: 'obsolete' });
        if (this.snapshotSyncInFlight) return this.snapshotSyncInFlight;
        const generation = this.providerInputOutcomeProducerGeneration;
        const epoch = this.sessionConnectionEpoch;
        const socket = this.socket;
        const wasConnected = socket.connected === true;
        const machineId = this.sessionSocketMachineId;
        const startedAtMs = Date.now();
        const isCurrent = () => !this.closed && !this.runtimeTerminationStarted && !lifetimeSignal.aborted
            && generation === this.providerInputOutcomeProducerGeneration
            && epoch === this.sessionConnectionEpoch && socket === this.socket
            && (!wasConnected || socket.connected === true)
            && machineId === this.sessionSocketMachineId;
        const p = (async (): Promise<SessionSnapshotReadResult> => {
            try {
                const request = () => fetchSessionSnapshotUpdateFromServer({
                    token: this.token,
                    sessionId: this.sessionId,
                    encryptionKey: this.encryptionKey,
                    encryptionVariant: this.encryptionVariant,
                    currentMetadataVersion: this.metadataVersion,
                    currentAgentStateVersion: this.agentStateVersion,
                    currentMetadata: this.metadata,
                    currentAgentState: this.agentState,
                    reason: opts.reason,
                });
                const supervisor = this.sessionConnectionSupervisor;
                const update = supervisor
                    ? await runSupervisedRequest({
                        supervisor,
                        requireAuth: true,
                        requireOnline: false,
                        request,
                    })
                    : await request();

                if (!isCurrent()) return { status: 'obsolete' };
                if (update.archivedAt !== null && update.archivedAt !== undefined) {
                    this.pendingDiscoveryArchived = true;
                    this.clearPendingDiscoveryTimer();
                    return { status: 'readable', elapsedMs: Date.now() - startedAtMs, pendingQueueState: null, archived: true };
                }

                if (update.metadata) {
                    this.metadata = update.metadata.metadata;
                    this.metadataVersion = update.metadata.metadataVersion;
                    this.emit('metadata-updated');
                }

                if (update.agentState) {
                    this.agentState = update.agentState.agentState;
                    this.agentStateVersion = update.agentState.agentStateVersion;
                }

                const latestTurnStatus = update.latestTurnStatus;
                if (latestTurnStatus !== undefined) {
                    this.applyLatestTurnStatusProjection(
                        latestTurnStatus,
                        update.latestTurnStatusObservedAt,
                    );
                }

                if (update.runtimeActivityProjection) {
                    this.applyRuntimeActivityProjectionFromServer(update.runtimeActivityProjection);
                }

                if (update.pendingQueueState) {
                    this.pendingReofferNeeded = true;
                    this.applyPendingQueueState(update.pendingQueueState, { emit: true });
                    if (latestTurnStatus !== undefined && this.pendingQueueState.known
                        && update.pendingQueueState.pendingVersion === this.pendingQueueState.pendingVersion) {
                        // This same authoritative read already checked turn status for the exact
                        // queue version. A consumer wake must not immediately repeat that read.
                        this.lastTurnStatusRefreshPendingVersion = this.pendingQueueState.pendingVersion;
                    }
                }
                return {
                    status: 'readable', elapsedMs: Math.max(0, Date.now() - startedAtMs),
                    pendingQueueState: update.pendingQueueState ?? null, archived: false,
                };
            } catch (error) {
                const classification = classifyServerEndpointError(error);
                // Pacing belongs to this same session request even after provider rebind.
                // It grants no authority to apply stale state or renew consumer eligibility.
                if (!this.closed && !this.runtimeTerminationStarted && !lifetimeSignal.aborted
                    && classification.retryAfterMs !== undefined) {
                    this.pendingDiscoveryNotBeforeMs = Math.max(this.pendingDiscoveryNotBeforeMs, Date.now() + classification.retryAfterMs);
                }
                if (!isCurrent()) return { status: 'obsolete' };
                logger.debug('[API] Failed to sync session snapshot from server', {
                    reason: opts.reason,
                    error: serializeAxiosErrorForLog(error),
                });
                return { status: 'failed', retryable: !isPermanentRequestError(error), retryAfterMs: classification.retryAfterMs };
            }
        })();

        const inFlight = p.finally(() => {
            if (this.snapshotSyncInFlight === inFlight) {
                this.snapshotSyncInFlight = null;
            }
        });
        this.snapshotSyncInFlight = inFlight;

        return this.snapshotSyncInFlight;
    }

    private kickUserSocketConnect(): void {
        if (this.closed) return;
        if (
            !this.socket?.connected
            && this.currentConnectionState.phase !== 'online'
            && this.currentConnectionState.phase !== 'connecting'
        ) {
            return;
        }
        if (this.userSocketDisconnectTimer) {
            clearTimeout(this.userSocketDisconnectTimer);
            this.userSocketDisconnectTimer = null;
        }
        if (this.userSocket.connected) return;
        try {
            this.userSocket.connect();
        } catch {
            // ignore; transcript recovery will handle missed updates
        }
    }

    private maybeScheduleUserSocketDisconnect(): void {
        if (this.closed) return;
        if (this.shouldKeepUserSocketConnected()) return;
        if (!this.userSocket.connected) return;
        if (this.userSocketDisconnectTimer) return;

        // Short idle grace to avoid thrashing if multiple pending items get materialized back-to-back.
        this.userSocketDisconnectTimer = setTimeout(() => {
            this.userSocketDisconnectTimer = null;
            if (this.shouldKeepUserSocketConnected()) return;
            if (!this.userSocket.connected) return;
            try {
                this.userSocket.disconnect();
            } catch {
                // ignore
            }
        }, 2_000);
        this.userSocketDisconnectTimer.unref?.();
    }

    private hasMaterializedLocalId(localId: string): boolean {
        return this.pendingMaterializedLocalIds.has(localId)
            || this.committedLocalIdsAwaitingEcho.has(localId)
            || this.pendingQueueMaterializedLocalIds.has(localId);
    }

    private shouldKeepUserSocketConnected(): boolean {
        return this.pendingMessageRegistration !== null
            || this.pendingMaterializedLocalIds.size > 0
            || this.committedLocalIdsAwaitingEcho.size > 0
            || this.pendingQueueMaterializedLocalIds.size > 0
            || this.queuedDisconnectedSessionMessages.size > 0;
    }

    private queueSessionMessageUntilReconnect(params: QueuedSessionMessage): void {
        if (this.closed) return;
        this.queuedDisconnectedSessionMessages.set(params.localId, params);
        this.kickSessionSocketReconnectForQueuedMessage(params.localId);
    }

    private kickSessionSocketReconnectForQueuedMessage(localId: string): void {
        const supervisor = this.sessionConnectionSupervisor;
        if (!supervisor) return;
        void ensureSessionConnectionSupervisionActive(supervisor).catch((error) => {
            logger.debug('[API] Failed to restart session socket for queued message', {
                localId,
                error: serializeAxiosErrorForLog(error),
            });
        });
    }

    private kickSessionSocketReconnectForDurableMutation(reason: string): void {
        const supervisor = this.sessionConnectionSupervisor;
        if (!supervisor) return;
        void ensureSessionConnectionSupervisionActive(supervisor).catch((error) => {
            logger.debug('[API] Failed to restart session socket for durable mutation', {
                reason,
                error: serializeAxiosErrorForLog(error),
            });
        });
    }

    private async flushQueuedSessionMessagesOnReconnect(): Promise<void> {
        if (this.closed) return;
        if (!this.socket.connected) return;
        if (this.queuedDisconnectedSessionMessages.size === 0) return;

        const queued = [...this.queuedDisconnectedSessionMessages.values()];
        this.queuedDisconnectedSessionMessages.clear();
        for (const params of queued) {
            if (params.retryToken && !this.sessionMessageCommitRetry.readCurrent(params.retryToken)) {
                continue;
            }
            await this.enqueueMessageCommit('best-effort', {
                operation: 'reconnect-flush',
                details: {
                    localId: params.localId,
                    requireCommit: false,
                    connectionEpoch: this.userSocketSettingsConnectionEpoch,
                },
            }, () => this.commitSessionMessage({ ...params, requireCommit: false }),
            );
        }
    }

    private hasSelfEchoSuppressedLocalId(localId: string): boolean {
        return this.pendingMaterializedLocalIds.has(localId)
            || this.committedLocalIdsAwaitingEcho.has(localId);
    }

    private hasAgentQueueEchoSuppressedLocalId(localId: string): boolean {
        return this.agentQueueEchoSuppressedLocalIds.has(localId);
    }

    private hasAgentQueueDeliveredLocalId(localId: string): boolean {
        return this.agentQueueDeliveredLocalIds.has(localId);
    }

    private hasPendingQueueMaterializedLocalId(localId: string): boolean {
        return this.pendingQueueMaterializedLocalIds.has(localId);
    }

    private markAgentQueueEchoSuppressedLocalId(localId: string): void {
        if (!localId) return;
        this.agentQueueEchoSuppressedLocalIds.add(localId);
        const existingTimer = this.agentQueueEchoSuppressedLocalIdCleanupTimers.get(localId) ?? null;
        if (existingTimer) {
            clearTimeout(existingTimer);
        }
        const timer = setTimeout(() => {
            this.agentQueueEchoSuppressedLocalIdCleanupTimers.delete(localId);
            this.agentQueueEchoSuppressedLocalIds.delete(localId);
        }, configuration.transcriptRecoveryMaxWaitMs);
        timer.unref?.();
        this.agentQueueEchoSuppressedLocalIdCleanupTimers.set(localId, timer);
    }

    private markAgentQueueDeliveredLocalId(localId: string): void {
        if (!localId) return;
        this.agentQueueDeliveredLocalIds.add(localId);
        const existingTimer = this.agentQueueDeliveredLocalIdCleanupTimers.get(localId) ?? null;
        if (existingTimer) {
            clearTimeout(existingTimer);
        }
        const timer = setTimeout(() => {
            this.agentQueueDeliveredLocalIdCleanupTimers.delete(localId);
            this.agentQueueDeliveredLocalIds.delete(localId);
        }, configuration.transcriptRecoveryMaxWaitMs);
        timer.unref?.();
        this.agentQueueDeliveredLocalIdCleanupTimers.set(localId, timer);
    }

    private clearAgentQueueDeliveryAttempt(localId: string): void {
        this.pendingQueueMaterializedLocalIds.delete(localId);
        this.agentQueueEchoSuppressedLocalIds.delete(localId);
        this.agentQueueDeliveredLocalIds.delete(localId);
        const echoTimer = this.agentQueueEchoSuppressedLocalIdCleanupTimers.get(localId);
        if (echoTimer) clearTimeout(echoTimer);
        this.agentQueueEchoSuppressedLocalIdCleanupTimers.delete(localId);
        const deliveryTimer = this.agentQueueDeliveredLocalIdCleanupTimers.get(localId);
        if (deliveryTimer) clearTimeout(deliveryTimer);
        this.agentQueueDeliveredLocalIdCleanupTimers.delete(localId);
    }

    private retainExplicitUserRecoveryDecision(localId: string, decision: Promise<ExplicitUserRecoveryDecision>): void {
        const existingTimer = this.explicitUserRecoveryCheckedLocalIdCleanupTimers.get(localId) ?? null;
        if (existingTimer) clearTimeout(existingTimer);
        const timer = setTimeout(() => {
            this.explicitUserRecoveryCheckedLocalIdCleanupTimers.delete(localId);
            this.explicitUserRecoveryDecisionsByLocalId.delete(localId);
        }, configuration.transcriptRecoveryMaxWaitMs);
        timer.unref?.();
        this.explicitUserRecoveryCheckedLocalIdCleanupTimers.set(localId, timer);
    }

    private resolveUsageLimitRecoveryCheckNow(): SessionRuntimeControls['checkUsageLimitRecoveryNow'] {
        const coreCheck = this.sessionRuntimeControls.checkUsageLimitRecoveryNow;
        const providerCheck = this.providerUsageLimitRecoveryCheckNow;
        return async (request) => {
            const check = request.operation && request.operation !== 'check_now' ? providerCheck ?? coreCheck : coreCheck;
            return check ? await check(request) : { ok: false, errorCode: 'unsupported_session_runtime_method' };
        };
    }

    private async revalidateUsageLimitRecoveryForExplicitUserPrompt(localId: string): Promise<ExplicitUserRecoveryDecision> {
        const existing = this.explicitUserRecoveryDecisionsByLocalId.get(localId);
        if (existing) return await existing;

        const decision = (async (): Promise<ExplicitUserRecoveryDecision> => {
            if (hasClearedConnectedServiceTransitionConstraint(this.metadata)) {
                return { status: 'ready' };
            }
            const recovery = SessionUsageLimitRecoveryV1Schema.safeParse(
                this.metadata?.[SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY],
            );
            if (recovery.success && recovery.data.runtimeAuthRecoveryAttemptId) {
                // Explicit input belongs in Pending before the daemon can decide
                // whether an automatic continuation still has work to resume.
                // Waking recovery here can enqueue old work and reject the new input.
                return { status: 'ready' };
            }
            if (this.sessionRuntimeControls.checkUsageLimitRecoveryNow
                === this.usageLimitRecoveryRuntime?.controls.checkUsageLimitRecoveryNow) {
                // Explicit input takes ordinary Pending custody before an automatic
                // continuation can compete with it; readiness checks never replay old work here.
                return { status: 'ready' };
            }
            const checkNow = this.resolveUsageLimitRecoveryCheckNow();
            if (typeof checkNow !== 'function') {
                return hasBlockingExplicitUserRecoveryEvidence(this.metadata)
                    ? {
                        status: 'unavailable',
                        errorCode: 'session_user_message_recovery_control_unavailable',
                    }
                    : { status: 'ready' };
            }
            try {
                let deadline: ReturnType<typeof setTimeout> | null = null;
                const timeoutResult = new Promise<null>((resolve) => {
                    deadline = setTimeout(() => resolve(null), configuration.transcriptRecoveryMaxWaitMs);
                    deadline.unref?.();
                });
                const result = await Promise.race([
                    Promise.resolve(checkNow({
                        sessionId: this.sessionId,
                        operation: 'check_now',
                    })),
                    timeoutResult,
                ]).finally(() => {
                    if (deadline) clearTimeout(deadline);
                });
                if (result === null) {
                    return {
                        status: 'unavailable',
                        errorCode: 'session_user_message_recovery_control_unavailable',
                    };
                }
                return resolveExplicitUserPromptRecoveryDecision({
                    sessionId: this.sessionId,
                    result,
                    hasBlockingRecoveryEvidence: hasBlockingExplicitUserRecoveryEvidence(this.metadata),
                });
            } catch (error) {
                logger.debug('[SESSION CLIENT] Explicit user-request recovery check failed; blocking prompt delivery', {
                    sessionId: this.sessionId,
                    error: serializeAxiosErrorForLog(error),
                });
                return {
                    status: 'unavailable',
                    errorCode: 'session_user_message_recovery_control_unavailable',
                };
            }
        })();
        this.explicitUserRecoveryDecisionsByLocalId.set(localId, decision);
        this.retainExplicitUserRecoveryDecision(localId, decision);
        return await decision;
    }

    private recordCommittedUserMessageSeq(localId: unknown, seq: unknown): number | null {
        const pendingLocalId = readPendingLocalId(localId);
        const exactSeq = this.normalizeAcceptedCanonicalPendingDeliverySeq(seq);
        const committedSeq = this.committedUserMessageSeqTracker.record(
            pendingLocalId,
            exactSeq,
        );
        return committedSeq;
    }

    private markCommittedLocalIdAwaitingEcho(localId: string): void {
        this.pendingMaterializedLocalIds.delete(localId);
        this.pendingClaudeJsonlConsumedKeysByLocalId.delete(localId);
        this.committedLocalIdsAwaitingEcho.add(localId);
        const existingTimer = this.committedLocalIdCleanupTimers.get(localId) ?? null;
        if (existingTimer) {
            clearTimeout(existingTimer);
        }
        const timer = setTimeout(() => {
            this.committedLocalIdCleanupTimers.delete(localId);
            this.committedLocalIdsAwaitingEcho.delete(localId);
            this.maybeScheduleUserSocketDisconnect();
        }, configuration.transcriptRecoveryMaxWaitMs);
        timer.unref?.();
        this.committedLocalIdCleanupTimers.set(localId, timer);
    }

    private deleteMaterializedLocalId(localId: string): void {
        this.sessionMessageCommitRetry.completeCurrent(localId);
        this.pendingMaterializedLocalIds.delete(localId);
        this.committedLocalIdsAwaitingEcho.delete(localId);
        this.pendingQueueMaterializedLocalIds.delete(localId);
        const cleanupTimer = this.committedLocalIdCleanupTimers.get(localId) ?? null;
        if (cleanupTimer) {
            clearTimeout(cleanupTimer);
            this.committedLocalIdCleanupTimers.delete(localId);
        }
        this.transcriptRecoveryErrorStateByLocalId.delete(localId);
        this.maybeScheduleUserSocketDisconnect();
    }

    private handleLiveUpdate(data: Update, opts: {
        source: 'session-scoped' | 'user-scoped';
        socket: Socket<ServerToClientEvents, ClientToServerEvents>;
    }): void {
        if (
            this.closed
            || (opts.source === 'session-scoped' && opts.socket !== this.socket)
            || (opts.source === 'user-scoped' && opts.socket !== this.userSocket)
        ) {
            return;
        }
        const isAccountSettingsUpdate = opts.source === 'user-scoped'
            && data.body?.t === 'update-account'
            && data.body.settingsV2 !== null
            && data.body.settingsV2 !== undefined;
        const isAccountSettingsHint = opts.source === 'user-scoped'
            && data.body?.t === 'account-settings-changed';
        const parsedAccountSettingsUpdate = isAccountSettingsUpdate
            ? AccountSettingsV2GetResponseSchema.safeParse(data.body.settingsV2)
            : null;
        const accountSettingsUpdate = parsedAccountSettingsUpdate?.success
            ? parsedAccountSettingsUpdate.data
            : null;

        if (!isAccountSettingsUpdate && !isAccountSettingsHint) {
            this.handleUpdate(data, opts);
            return;
        }

        const rawSettingsVersion = isAccountSettingsUpdate
            ? (data.body.settingsV2 as { version?: unknown }).version
            : data.body.t === 'account-settings-changed'
                ? data.body.settingsVersion
                : null;
        const settingsVersion = typeof rawSettingsVersion === 'number'
            && Number.isSafeInteger(rawSettingsVersion)
            && rawSettingsVersion >= 0
            ? rawSettingsVersion
            : null;
        const activeSettingsVersion = getActiveAccountSettingsSnapshot()?.settingsVersion ?? -1;
        const highestKnownSettingsVersion = Math.max(
            activeSettingsVersion,
            this.accountSettingsHighestObservedVersion,
        );
        if (settingsVersion !== null && settingsVersion < highestKnownSettingsVersion) {
            logger.debug('[accountSettings] Ignoring an older live account settings version', {
                settingsVersion,
                highestKnownSettingsVersion,
            });
            return;
        }
        if (settingsVersion !== null) {
            this.accountSettingsHighestObservedVersion = Math.max(
                this.accountSettingsHighestObservedVersion,
                settingsVersion,
            );
        }

        // Settings envelopes carry no session projection themselves. Other envelopes continue
        // through handleUpdate immediately; only their Pending-eligibility effect is withheld.
        const neededConvergenceBeforeEvent = this.userSocketSettingsConvergedEpoch !== this.userSocketSettingsConnectionEpoch;
        this.resetAccountSettingsRetryForEvent({ rearmWaiters: false });
        const revision = ++this.accountSettingsEventRevision;
        if (isAccountSettingsHint) {
            this.userSocketSettingsConvergedEpoch = -1;
            const epoch = this.userSocketSettingsConnectionEpoch;
            const deliveryTimingBeforeUpdate = resolveSessionPendingQueueDeliveryTiming(
                getActiveAccountSettingsSnapshot()?.settings ?? null,
            );
            const current = this.convergeAccountSettingsForUserSocketConnection();
            this.accountSettingsHintConvergenceInFlight = current;
            if (neededConvergenceBeforeEvent) this.rearmAccountSettingsEligibilityWaiters();
            void current.then(() => {
                if (this.closed || opts.socket !== this.userSocket || !opts.socket.connected
                    || epoch !== this.userSocketSettingsConnectionEpoch
                    || this.accountSettingsHintConvergenceInFlight !== current) return;
                const didBroadenEligibility = deliveryTimingBeforeUpdate === 'after_runtime_idle'
                    && resolveSessionPendingQueueDeliveryTiming(getActiveAccountSettingsSnapshot()?.settings ?? null)
                        === 'after_foreground_ready';
                const hadWithheldWake = this.accountSettingsPendingEligibilityWakeWithheld;
                this.accountSettingsPendingEligibilityWakeWithheld = false;
                if (didBroadenEligibility || hadWithheldWake) this.publishPendingEligibilityWake();
            }, () => {}).finally(() => {
                if (this.accountSettingsHintConvergenceInFlight === current) this.accountSettingsHintConvergenceInFlight = null;
            });
            return;
        }
        const sourceUserSocketConnectionEpoch = this.userSocketSettingsConnectionEpoch;
        const deliveryTimingBeforeUpdate = resolveSessionPendingQueueDeliveryTiming(
            getActiveAccountSettingsSnapshot()?.settings ?? null,
        );

        if (isAccountSettingsUpdate && !accountSettingsUpdate) {
            logger.debug('[accountSettings] Ignoring malformed live account settings update and withholding pending eligibility wakes');
            this.accountSettingsSyncBarrier = Promise.resolve(false);
            this.accountSettingsSyncBarrierState = 'failed';
            this.userSocketSettingsConvergedEpoch = -1;
            this.rearmAccountSettingsEligibilityWaiters();
            return;
        }

        const current = (async () => {
            const credentials = await readCredentials();
            if (!credentials || credentials.token !== this.token) {
                throw new Error('Account settings update cannot be applied without active credentials');
            }
            const sourceIsCurrent = () => (
                !this.closed
                && opts.socket === this.userSocket
                && opts.socket.connected === true
                && sourceUserSocketConnectionEpoch === this.userSocketSettingsConnectionEpoch
                && revision === this.accountSettingsEventRevision
            );
            if (!sourceIsCurrent()) throw new Error('Account settings source closed before convergence started');
            if (accountSettingsUpdate && data.body.t === 'update-account') {
                const accountId = await this.getAccountId();
                if (!accountId || accountId !== data.body.id) {
                    throw new Error('Account settings update does not belong to the authenticated account');
                }
                await applyAccountSettingsV2Update({
                    credentials,
                    update: accountSettingsUpdate,
                    shouldCommit: sourceIsCurrent,
                });
            }
            if (!sourceIsCurrent()) {
                throw new Error('Account settings source closed before convergence completed');
            }
            return true;
        })().catch((error) => {
            if (this.accountSettingsSyncBarrier === current) this.accountSettingsSyncFailure = error;
            this.recordAccountSettingsConvergenceFailure(error);
            logger.debug('[accountSettings] Failed to apply live account settings update; withholding pending eligibility wakes', {
                settingsVersion: accountSettingsUpdate?.version
                    ?? (data.body.t === 'account-settings-changed' ? data.body.settingsVersion : null),
                error: serializeAxiosErrorForLog(error),
            });
            return false;
        });
        this.accountSettingsSyncBarrier = current;
        this.accountSettingsSyncBarrierState = 'applying';
        this.accountSettingsSyncFailure = null;
        if (neededConvergenceBeforeEvent) this.rearmAccountSettingsEligibilityWaiters();
        void current.then((didApply) => {
            if (
                this.closed
                || revision !== this.accountSettingsEventRevision
                || this.accountSettingsSyncBarrier !== current
            ) return;
            // A stale source still has to settle its own barrier. Leaving a resolved
            // false promise marked applying makes every later reconnect join it forever.
            if (!didApply
                || opts.socket !== this.userSocket
                || opts.socket.connected !== true
                || sourceUserSocketConnectionEpoch !== this.userSocketSettingsConnectionEpoch) {
                if (didApply) {
                    this.recordAccountSettingsConvergenceFailure(
                        new Error('Account settings live source changed before convergence settled'),
                    );
                }
                this.accountSettingsSyncBarrierState = 'failed';
                this.userSocketSettingsConvergedEpoch = -1;
                logger.infoFile('[accountSettings] Live settings convergence failed; retaining barrier for retry', {
                    settingsVersion,
                    sourceConnectionEpoch: sourceUserSocketConnectionEpoch,
                    currentConnectionEpoch: this.userSocketSettingsConnectionEpoch,
                });
                this.rearmAccountSettingsEligibilityWaiters();
                if (this.accountSettingsPendingEligibilityWakeWithheld) {
                    this.accountSettingsPendingEligibilityWakeWithheld = false;
                    this.publishPendingEligibilityWake();
                }
                return;
            }
            this.accountSettingsSyncBarrier = null;
            this.accountSettingsSyncBarrierState = null;
            this.accountSettingsRetryEpisode.settled();
            this.userSocketSettingsConvergedEpoch = this.userSocketSettingsConnectionEpoch;
            const deliveryTimingAfterUpdate = resolveSessionPendingQueueDeliveryTiming(
                getActiveAccountSettingsSnapshot()?.settings ?? null,
            );
            const didBroadenEligibility = deliveryTimingBeforeUpdate === 'after_runtime_idle'
                && deliveryTimingAfterUpdate === 'after_foreground_ready';
            const hadWithheldWake = this.accountSettingsPendingEligibilityWakeWithheld;
            this.accountSettingsPendingEligibilityWakeWithheld = false;
            if (didBroadenEligibility || hadWithheldWake) {
                this.publishPendingEligibilityWake();
            }
        });
    }

    private handleUpdate(data: Update, opts: {
        source: 'session-scoped' | 'user-scoped';
        catchUpAfterSeq?: number;
        replayPreviouslyObservedMessageIdsForObservation?: boolean;
    }): void {
        try {
            logger.debugLargeJson(`[SOCKET] [UPDATE:${opts.source}] Received update:`, data);

            if (!data.body) {
                logger.debug('[SOCKET] [UPDATE] [ERROR] No body in update!');
                return;
            }

            if (
                (data.body as any)?.t === 'message-updated'
                && (data.body as any)?.sid === this.sessionId
            ) {
                const updatedLocalId = typeof (data.body as any)?.message?.localId === 'string'
                    ? (data.body as any).message.localId
                    : null;
                if (updatedLocalId && this.hasSelfEchoSuppressedLocalId(updatedLocalId)) {
                    this.deleteMaterializedLocalId(updatedLocalId);
                }
            }

            this.recordCommittedUserMessageSeqFromUpdate(data);

            const newMessageHandlingResult = handleSessionNewMessageUpdate({
                update: data,
                sessionId: this.sessionId,
                encryptionKey: this.encryptionKey,
                encryptionVariant: this.encryptionVariant,
                receivedMessageIds: this.receivedMessageIds,
                replayPreviouslyObservedMessageIdsForObservation:
                    opts.replayPreviouslyObservedMessageIdsForObservation,
                lastObservedMessageSeq: this.lastObservedMessageSeq,
                lastObservedUserMessageSeq: this.lastObservedUserMessageSeq,
                hasSelfEchoSuppressedLocalId: (localId) => this.hasSelfEchoSuppressedLocalId(localId),
                hasPendingQueueMaterializedLocalId: (localId) => this.hasPendingQueueMaterializedLocalId(localId),
                deleteMaterializedLocalId: (localId) => this.deleteMaterializedLocalId(localId),
                onObservedMessage: (message) => {
                    if (isProviderProgressTranscriptBody(message.body) && this.sessionTurnLifecycle.hasActiveTurn()) {
                        this.lastLocalActiveTurnProgressAtMs = message.createdAt ?? Date.now();
                    }
                    this.observeTurnAssistantTextFromSessionContent(message.body, {
                        source: 'transcript',
                        seq: message.seq,
                        localId: message.localId,
                        sidechainId: message.sidechainId,
                        observedAtMs: message.createdAt ?? Date.now(),
                    });
                },
                emit: (event, payload) => this.emit(event, payload),
                debug: (message, payload) => logger.debug(message, payload),
                debugLargeJson: (message, payload) => logger.debugLargeJson(message, payload),
            });
            if (newMessageHandlingResult.handled) {
                this.lastObservedMessageSeq = newMessageHandlingResult.lastObservedMessageSeq;
                this.lastObservedUserMessageSeq = Math.max(
                    this.lastObservedUserMessageSeq,
                    newMessageHandlingResult.lastObservedUserMessageSeq,
                );
                return;
            }

            let shouldEmitMetadataUpdated = false;
            const stateUpdateResult = handleSessionStateUpdate({
                update: data,
                updateSource: opts.source,
                sessionId: this.sessionId,
                sessionEncryptionMode: this.sessionEncryptionMode,
                metadata: this.metadata,
                metadataVersion: this.metadataVersion,
                agentState: this.agentState,
                agentStateVersion: this.agentStateVersion,
                pendingWakeSeq: this.pendingWakeSeq,
                pendingQueueState: this.pendingQueueState,
                runtimeActivityProjection: this.runtimeActivityProjection,
                encryptionKey: this.encryptionKey,
                encryptionVariant: this.encryptionVariant,
                onMetadataUpdated: () => {
                    shouldEmitMetadataUpdated = true;
                },
                onPendingChangedDrainTrigger: (snapshot) => {
                    logger.debug('[pendingQueue] pending-changed drain trigger', {
                        sessionId: this.sessionId,
                        updateSource: opts.source,
                        pendingCount: snapshot.pendingCount,
                        pendingBlockedCount: snapshot.pendingBlockedCount,
                        pendingVersion: snapshot.pendingVersion,
                    });
                },
                onRuntimeActivityResyncRequired: () => {
                    void this.syncSessionSnapshotFromServer({ reason: 'runtime-activity-conflict' });
                },
                onWarning: (message) => logger.debug(message),
            });
            if (stateUpdateResult.handled) {
                const pendingWakeSeqBefore = this.pendingWakeSeq;
                const shouldWithholdPendingEligibility = this.accountSettingsSyncBarrierState === 'applying';
                const runtimeActivityWasIdle = this.runtimeActivityProjection.runtimeActivityState === 'idle'
                    && this.runtimeActivityProjection.runtimeActivityActiveCount === 0;
                this.metadata = stateUpdateResult.metadata;
                this.metadataVersion = stateUpdateResult.metadataVersion;
                this.agentState = stateUpdateResult.agentState;
                this.agentStateVersion = stateUpdateResult.agentStateVersion;
                this.pendingWakeSeq = shouldWithholdPendingEligibility
                    ? pendingWakeSeqBefore
                    : stateUpdateResult.pendingWakeSeq;
                this.pendingQueueState = stateUpdateResult.pendingQueueState;
                this.schedulePendingReoffer();
                this.applyRuntimeActivityProjectionFromServer(stateUpdateResult.runtimeActivityProjection, {
                    // handleSessionStateUpdate is the one wake-sequence owner for this envelope.
                    // The projection applier updates local Activity state without publishing a
                    // second wake for the same accepted idle transition.
                    emitPendingEligibility: false,
                });
                const runtimeActivityBecameIdle = !runtimeActivityWasIdle
                    && this.runtimeActivityProjection.runtimeActivityState === 'idle'
                    && this.runtimeActivityProjection.runtimeActivityActiveCount === 0;
                if (stateUpdateResult.pendingWakeSeq !== pendingWakeSeqBefore || runtimeActivityBecameIdle) {
                    this.resetAccountSettingsRetryForEvent();
                }
                if (
                    shouldWithholdPendingEligibility
                    && (
                        stateUpdateResult.pendingWakeSeq !== pendingWakeSeqBefore
                        || runtimeActivityBecameIdle
                    )
                ) {
                    this.accountSettingsPendingEligibilityWakeWithheld = true;
                }
                if (
                    !shouldWithholdPendingEligibility
                    && stateUpdateResult.pendingWakeSeq !== pendingWakeSeqBefore
                ) {
                    this.emitPendingEligibilityUpdated();
                }
                if (
                    shouldEmitMetadataUpdated
                    || (
                        shouldWithholdPendingEligibility
                        && stateUpdateResult.pendingWakeSeq !== pendingWakeSeqBefore
                    )
                ) {
                    this.emit('metadata-updated');
                }
                return;
            }

            // If not a user message, it might be a permission response or other message type
            this.emit('message', data.body);
        } catch (error) {
            logger.debug('[SOCKET] [UPDATE] [ERROR] Error handling update', {
                error: serializeAxiosErrorForLog(error),
            });
        }
    }

    private recordCommittedUserMessageSeqFromUpdate(data: Update): void {
        const body = data.body as any;
        if (
            body?.sid !== this.sessionId
            || (body?.t !== 'new-message' && body?.t !== 'message-updated')
        ) {
            return;
        }
        const message = body.message;
        const messageRole =
            message?.messageRole
            ?? message?.content?.v?.role
            ?? message?.content?.role
            ?? null;
        if (messageRole !== 'user') {
            return;
        }
        const localId = readPendingLocalId(message.localId);
        const committedSeq = this.recordCommittedUserMessageSeq(localId, message.seq);
        if (
            localId === null
            || committedSeq === null
            || this.providerInputTerminalOutcomeByLocalId.get(localId) !== 'accepted'
            || !this.canonicalPendingDeliveryByLocalId.has(localId)
        ) {
            return;
        }

        // The server-authored user transcript row is exact committed proof for this localId.
        // It may arrive even when the accepted-settlement ACK was lost. Retire only local
        // custody bookkeeping; transcript observation never invokes provider input or writes
        // Pending state.
        logger.debug('[pendingQueue] exact committed transcript retired accepted local custody', {
            sessionId: this.sessionId,
            localId,
            seq: committedSeq,
        });
        this.clearCanonicalPendingDeliveryLocalState(localId);
    }

    private async getAccountId(): Promise<string | null> {
        if (this.accountIdPromise) {
            try {
                return await this.accountIdPromise;
            } catch (error) {
                this.accountIdPromise = null;
                if (isAuthenticationError(error)) {
                    if (this.sessionConnectionSupervisor) {
                        return null;
                    }
                    throw error;
                }
                return null;
            }
        }

        const request = () => fetchChangesAccountId({ token: this.token });
        const supervisor = this.sessionConnectionSupervisor;
        const p = supervisor
            ? runSupervisedRequest({
                supervisor,
                requireAuth: true,
                requireOnline: false,
                request,
            })
            : request();

        this.accountIdPromise = p;
        try {
            return await p;
        } catch (error) {
            this.accountIdPromise = null;
            if (isAuthenticationError(error)) {
                if (supervisor) {
                    return null;
                }
                throw error;
            }
            return null;
        }
    }

    private async catchUpSessionMessages(catchUpRequest: SessionCatchUpRequest): Promise<void> {
        const request = () => catchUpSessionMessagesAfterSeq({
            token: this.token,
            sessionId: this.sessionId,
            afterSeq: catchUpRequest.afterSeq,
            onUpdate: (update) => this.handleUpdate(update, {
                source: 'session-scoped',
                catchUpAfterSeq: catchUpRequest.afterSeq,
                replayPreviouslyObservedMessageIdsForObservation:
                    catchUpRequest.replayPreviouslyObservedMessageIdsForObservation,
            }),
        });
        const supervisor = this.sessionConnectionSupervisor;
        if (!supervisor) {
            await request();
            return;
        }
        await runSupervisedRequest({
            supervisor,
            requireAuth: true,
            requireOnline: false,
            request,
        });
    }

    private shouldRunStartupTranscriptCatchUp(): boolean {
        return (
            this.startedByDaemonProcess ||
            this.metadata?.startedBy === 'daemon' ||
            this.metadata?.startedFromDaemon === true
        );
    }

    private resolveStartupTranscriptCatchUpInitialCursor(): SessionCatchUpRequest {
        if (this.startupMessageCatchUpExplicitAfterSeq !== null) {
            return {
                afterSeq: this.startupMessageCatchUpExplicitAfterSeq,
                replayPreviouslyObservedMessageIdsForObservation: true,
            };
        }

        const base = Math.max(0, Math.trunc(this.lastObservedMessageSeq));
        if (!this.shouldRunStartupTranscriptCatchUp()) {
            return { afterSeq: base };
        }
        const rewind = Math.max(0, Math.trunc(configuration.startupTranscriptCatchUpSeqRewind));
        if (rewind <= 0) {
            return { afterSeq: base };
        }
        return { afterSeq: Math.max(0, base - rewind) };
    }

    private scheduleNextStartupMessageCatchUpRetry(): void {
        if (this.closed) return;
        if (this.startupMessageCatchUpRetryTimer) return;
        if (!this.shouldRunStartupTranscriptCatchUp()) return;
        if (this.currentConnectionState?.phase === 'auth_failed') return;

        const delayMs = ApiSessionClient.STARTUP_MESSAGE_CATCH_UP_RETRY_DELAYS_MS[this.startupMessageCatchUpRetryIndex];
        if (typeof delayMs !== 'number') return;

        logger.debug('[API] Scheduling startup transcript catch-up retry', {
            delayMs,
            retryIndex: this.startupMessageCatchUpRetryIndex,
            startupMessageCatchUpInitialAfterSeq: this.startupMessageCatchUpInitialAfterSeq,
            lastObservedMessageSeq: this.lastObservedMessageSeq,
        });
        this.startupMessageCatchUpRetryTimer = setTimeout(() => {
            this.startupMessageCatchUpRetryTimer = null;
            if (this.closed) return;

            this.startupMessageCatchUpRetryIndex += 1;
            logger.debug('[API] Running startup transcript catch-up retry', {
                retryIndex: this.startupMessageCatchUpRetryIndex,
                afterSeq: this.startupMessageCatchUpInitialAfterSeq,
            });
            void this.catchUpSessionMessages({
                afterSeq: this.startupMessageCatchUpInitialAfterSeq,
                replayPreviouslyObservedMessageIdsForObservation:
                    this.startupMessageCatchUpExplicitAfterSeq !== null,
            })
                .then(() => true, (error) => {
                    if (isAuthenticationError(error)) {
                        logger.debug('[API] Startup transcript catch-up retry failed with terminal auth', {
                            error: serializeAxiosErrorForLog(error),
                        });
                        return false;
                    }
                    logger.debug('[API] Startup transcript catch-up retry failed (non-fatal)', {
                        error: serializeAxiosErrorForLog(error),
                    });
                    return true;
                })
                .then((shouldContinue) => {
                    if (shouldContinue) {
                        this.scheduleNextStartupMessageCatchUpRetry();
                    }
                });
        }, delayMs);
        this.startupMessageCatchUpRetryTimer.unref?.();
    }

    private async syncChangesOnConnect(opts: { reason: SessionChangesSyncReason }): Promise<void> {
        const enabled = isV2ChangesSyncEnabled(process.env.HAPPY_ENABLE_V2_CHANGES);
        if (!enabled) {
            return;
        }

        if (this.closed) return;
        if (this.changesSyncInFlight) {
            await this.changesSyncInFlight.catch(() => {});
        }

        const p = runSessionChangesSyncOnConnect({
            reason: opts.reason,
            token: this.token,
            sessionId: this.sessionId,
            lastObservedMessageSeq: this.lastObservedMessageSeq,
            getAccountId: () => this.getAccountId(),
            readChangesCursor: (accountId) => this.readSessionChangesCursor(accountId),
            writeChangesCursor: (accountId, cursor) => this.writeSessionChangesCursor(accountId, cursor),
            catchUpSessionMessages: (request) => this.catchUpSessionMessages(request),
            syncSessionSnapshotFromServer: (syncOpts) => this.syncSessionSnapshotFromServer(syncOpts),
            applyPendingQueueState: (state) => this.applyPendingQueueState(state, { emit: true }),
            refreshAccountSettingsForMinimumVersion: (settingsVersion) => (
                this.refreshAccountSettingsFromChangesHint(settingsVersion)
            ),
            connectionSupervisor: this.sessionConnectionSupervisor,
            onDebug: (message, data) => logger.debug(message, data),
        });

        this.changesSyncInFlight = p;
        try {
            await p;
        } finally {
            if (this.changesSyncInFlight === p) {
                this.changesSyncInFlight = null;
            }
        }
    }

    private refreshAccountSettingsFromChangesHint(settingsVersion: number | null): Promise<void> {
        if (settingsVersion !== null && Number.isSafeInteger(settingsVersion) && settingsVersion >= 0) {
            this.accountSettingsHighestObservedVersion = Math.max(this.accountSettingsHighestObservedVersion, settingsVersion);
        }
        // External changes requests retain the same owner from the first attempt, including
        // when no user socket or eligibility waiter exists to drive convergence for them.
        const current = this.convergeAccountSettingsForUserSocketConnection(false);
        const publishOnCompletion = this.accountSettingsHintConvergenceInFlight !== current;
        this.accountSettingsHintConvergenceInFlight = current;
        return current.then(() => {
            if (this.closed) throw new Error('Account settings convergence was closed');
            // A changes continuation can strengthen the requirement after the owner's
            // final check but before this reaction. Re-enter that same serialized owner.
            if (this.accountSettingsSyncBarrier !== null
                || (getActiveAccountSettingsSnapshot()?.settingsVersion ?? -1) < this.accountSettingsHighestObservedVersion) {
                return this.refreshAccountSettingsFromChangesHint(null);
            }
            if (publishOnCompletion) {
                this.accountSettingsPendingEligibilityWakeWithheld = false;
                this.publishPendingEligibilityWake();
            }
            return;
        }).finally(() => {
            if (this.accountSettingsHintConvergenceInFlight === current) this.accountSettingsHintConvergenceInFlight = null;
        });
    }

    private attemptAccountSettingsRefresh(
        settingsVersion: number | null,
        opts: Readonly<{
            sourceSocket?: Socket<ServerToClientEvents, ClientToServerEvents>;
            signal: AbortSignal;
        }>,
    ): Promise<void> {
        const minimumVersion = Math.max(settingsVersion ?? -1, this.accountSettingsHighestObservedVersion);
        const existingConvergence = this.accountSettingsSyncBarrierState === 'applying'
            ? this.accountSettingsSyncBarrier
            : null;
        if (existingConvergence) {
            return existingConvergence.then((didApply) => {
                if (!didApply) {
                    throw this.accountSettingsSyncFailure instanceof Error
                        ? this.accountSettingsSyncFailure
                        : new Error('Account settings reconnect convergence failed');
                }
            });
        }

        const revision = ++this.accountSettingsEventRevision;
        const sourceUserSocketConnectionEpoch = opts.sourceSocket === this.userSocket
            ? this.userSocketSettingsConnectionEpoch
            : null;
        let failure: unknown = null;
        const sourceIsCurrent = () => (
            !this.closed
            && !opts.signal?.aborted
            && revision === this.accountSettingsEventRevision
            && minimumVersion >= this.accountSettingsHighestObservedVersion
            && (
                !opts.sourceSocket
                || (
                    opts.sourceSocket === this.userSocket
                    && opts.sourceSocket.connected === true
                    && sourceUserSocketConnectionEpoch === this.userSocketSettingsConnectionEpoch
                )
            )
        );
        const recordFailure = (error: unknown): false => {
            failure = error;
            if (this.accountSettingsSyncBarrier === current) this.accountSettingsSyncFailure = error;
            this.recordAccountSettingsConvergenceFailure(error);
            logger.debug('[accountSettings] Failed request-only reconnect convergence; withholding pending eligibility wakes', {
                settingsVersion,
                error: serializeAxiosErrorForLog(error),
            });
            return false;
        };
        // Construct and publish the barrier before the first credential/account await. A Pending
        // hint delivered in the same socket turn must observe fail-closed convergence immediately.
        const previousRequest = this.accountSettingsRequestInFlight;
        const current = (async () => {
            if (previousRequest) await previousRequest;
            if (!sourceIsCurrent()) throw new Error('Account settings reconnect source closed before convergence started');
            const credentials = await readCredentials();
            if (!credentials || credentials.token !== this.token) {
                throw new Error('Account settings reconnect refresh requires the active session credentials');
            }
            const accountId = await this.getAccountId();
            if (!accountId) {
                throw new Error('Account settings reconnect refresh requires an authenticated account');
            }
            await refreshActiveAccountSettingsFromServer({
                credentials,
                minSettingsVersion: minimumVersion >= 0 ? minimumVersion : null,
                shouldCommit: sourceIsCurrent,
            });
            if (!sourceIsCurrent()) {
                throw new Error('Account settings reconnect source closed before convergence completed');
            }
            return true;
        })().catch(recordFailure);
        this.accountSettingsSyncBarrier = current;
        this.accountSettingsSyncBarrierState = 'applying';
        this.accountSettingsSyncFailure = null;
        this.accountSettingsRequestInFlight = current;
        void current.then(() => {
            if (this.accountSettingsRequestInFlight === current) this.accountSettingsRequestInFlight = null;
        });
        return current.then((didApply) => {
            if (didApply && this.accountSettingsSyncBarrier === current && !sourceIsCurrent()) {
                // Success and this completion are separate reactions. A newer minimum or
                // source invalidation must terminalize our own barrier, never a newer one.
                didApply = recordFailure(new Error('Account settings reconnect source changed before convergence settled'));
            }
            if (!didApply) {
                if (this.accountSettingsSyncBarrier === current) {
                    this.accountSettingsSyncBarrierState = 'failed';
                    this.userSocketSettingsConvergedEpoch = -1;
                    if (this.accountSettingsPendingEligibilityWakeWithheld) {
                        this.accountSettingsPendingEligibilityWakeWithheld = false;
                        this.publishPendingEligibilityWake();
                    }
                }
                throw failure instanceof Error ? failure : new Error('Account settings reconnect convergence failed');
            }
            if (this.accountSettingsSyncBarrier !== current) return;
            this.accountSettingsSyncBarrier = null;
            this.accountSettingsSyncBarrierState = null;
            this.accountSettingsRetryEpisode.settled();
            this.accountSettingsHighestObservedVersion = Math.max(
                this.accountSettingsHighestObservedVersion,
                getActiveAccountSettingsSnapshot()?.settingsVersion ?? -1,
            );
            if (!this.accountSettingsHintConvergenceInFlight) this.accountSettingsPendingEligibilityWakeWithheld = false;
        });
    }

    private recordAccountSettingsConvergenceFailure(error: unknown): void {
        const status = readAuthenticationStatus(error);
        if (status) {
            this.sessionConnectionSupervisor?.reportProbeResult?.({
                status: 'auth_failed', statusCode: status, errorMessage: 'Authentication failed while converging account settings',
            });
            return;
        }
        const classification = classifyServerEndpointError(error);
        this.accountSettingsRetryEpisode.failed(classification.retryable ? classification.retryAfterMs : undefined);
    }

    private resetAccountSettingsRetryForEvent(opts: Readonly<{
        rearmWaiters?: boolean;
        preserveRequestOnlyFlight?: boolean;
    }> = {}): void {
        this.accountSettingsRetryEpisode.freshEvent();
        // A user connection does not invalidate an HTTP-only settings source. Keep its
        // physical request and retry owner; socket-bound or cancelled sources still retire.
        const preserveRequestOnlyFlight = opts.preserveRequestOnlyFlight === true
            && !this.closed
            && this.currentConnectionState.phase !== 'auth_failed'
            && this.userSocketSettingsConvergenceInFlight !== null
            && !this.accountSettingsRetryRequiresUserSocket
            && this.accountSettingsRetryAbortController?.signal.aborted === false;
        if (!preserveRequestOnlyFlight) {
            this.accountSettingsRetryAbortController?.abort();
            this.accountSettingsHintConvergenceInFlight = null;
        }
        // Run after this envelope has published its applying/failed barrier. Reuse the active
        // eligibility waiters instead of creating an independent convergence producer.
        if (opts.rearmWaiters !== false) this.rearmAccountSettingsEligibilityWaiters();
    }

    private rearmAccountSettingsEligibilityWaiters(): void {
        for (const onEvent of this.accountSettingsEligibilityWaiters) queueMicrotask(onEvent);
    }

    private convergeAccountSettingsForUserSocketConnection(requireUserSocket = true): Promise<void> {
        const epoch = this.userSocketSettingsConnectionEpoch;
        if (requireUserSocket && this.userSocketSettingsConvergedEpoch === epoch) return Promise.resolve();
        if (this.userSocketSettingsConvergenceInFlight) {
            if (!requireUserSocket && this.accountSettingsRetryRequiresUserSocket && !this.userSocket.connected) {
                this.accountSettingsRetryAbortController?.abort();
            }
            if (this.accountSettingsRetryAbortController?.signal.aborted) {
                // Cancellation fences commits, but the request still owns the shared flight
                // until it settles. Its response may also carry a server retry lower bound.
                return this.userSocketSettingsConvergenceInFlight.catch(() => {}).then(() => {
                    if (this.closed || (requireUserSocket && this.accountSettingsEligibilityWaiters.size === 0 && !this.accountSettingsHintConvergenceInFlight)) {
                        throw new Error('Account settings convergence has no active eligibility waiter');
                    }
                    return this.convergeAccountSettingsForUserSocketConnection(requireUserSocket);
                });
            }
            if (requireUserSocket && !this.accountSettingsRetryRequiresUserSocket) {
                return this.userSocketSettingsConvergenceInFlight.then(() => {
                    if (this.closed || this.currentConnectionState.phase === 'auth_failed'
                        || !this.userSocket.connected || this.userSocketSettingsConnectionEpoch !== epoch) {
                        throw new Error('Account settings user connection changed before shared convergence completed');
                    }
                    if (this.accountSettingsSyncBarrier !== null
                        || (getActiveAccountSettingsSnapshot()?.settingsVersion ?? -1) < this.accountSettingsHighestObservedVersion) {
                        return this.convergeAccountSettingsForUserSocketConnection();
                    }
                    this.userSocketSettingsConvergedEpoch = epoch;
                    return;
                });
            }
            return this.userSocketSettingsConvergenceInFlight;
        }
        const controller = new AbortController();
        this.accountSettingsRetryAbortController = controller;
        this.accountSettingsRetryRequiresUserSocket = requireUserSocket;
        const isCurrent = () => (
            !this.closed
            && !controller.signal.aborted
            && this.currentConnectionState.phase !== 'auth_failed'
            && (!requireUserSocket || (this.userSocket.connected && this.userSocketSettingsConnectionEpoch === epoch))
        );
        const current = (async () => {
            while (isCurrent()) {
                const state = this.accountSettingsRetryEpisode.beginAttempt();
                if (state.status === 'exhausted') {
                    throw Object.assign(new Error('Account settings convergence retry episode exhausted'), { retryState: state });
                }
                if (state.status === 'retrying' && state.retryAtMs > Date.now()) {
                    await delayUnrefAbortable(state.retryAtMs - Date.now(), controller.signal);
                    continue;
                }
                try {
                    await this.attemptAccountSettingsRefresh(
                        this.accountSettingsHighestObservedVersion >= 0 ? this.accountSettingsHighestObservedVersion : null, {
                        sourceSocket: requireUserSocket ? this.userSocket : undefined,
                        signal: controller.signal,
                    });
                    if (!isCurrent()) break;
                    if (this.accountSettingsSyncBarrier !== null
                        || (getActiveAccountSettingsSnapshot()?.settingsVersion ?? -1) < this.accountSettingsHighestObservedVersion) continue;
                    if (requireUserSocket) this.userSocketSettingsConvergedEpoch = epoch;
                    this.accountSettingsRetryEpisode.settled();
                    if (!this.accountSettingsHintConvergenceInFlight) this.accountSettingsPendingEligibilityWakeWithheld = false;
                    return;
                } catch (error) {
                    if (!isCurrent() || isAuthenticationError(error) || this.currentConnectionState.phase === 'auth_failed') throw error;
                }
            }
            throw new Error('Account settings convergence was cancelled or replaced');
        })();
        const tracked = current.finally(() => {
            if (this.userSocketSettingsConvergenceInFlight === tracked) {
                this.userSocketSettingsConvergenceInFlight = null;
            }
            if (this.accountSettingsRetryAbortController === controller) this.accountSettingsRetryAbortController = null;
        });
        this.userSocketSettingsConvergenceInFlight = tracked;
        return tracked;
    }

    private async readSessionChangesCursor(accountId: string): Promise<number> {
        const existing = this.sessionChangesCursorByAccountId.get(accountId);
        if (typeof existing === 'number' && Number.isSafeInteger(existing) && existing >= 0) {
            return existing;
        }

        let initialCursor = 0;
        try {
            initialCursor = await readAccountChangesCursor(accountId);
        } catch {
            initialCursor = 0;
        }
        const normalized = Number.isSafeInteger(initialCursor) && initialCursor >= 0 ? initialCursor : 0;
        this.sessionChangesCursorByAccountId.set(accountId, normalized);
        return normalized;
    }

    private async writeSessionChangesCursor(accountId: string, cursor: number): Promise<void> {
        const normalized = Number.isSafeInteger(cursor) && cursor >= 0 ? cursor : 0;
        const existing = this.sessionChangesCursorByAccountId.get(accountId) ?? 0;
        if (normalized > existing) {
            this.sessionChangesCursorByAccountId.set(accountId, normalized);
        }
    }

    private async recoverMaterializedLocalId(
        localId: string,
        opts?: { maxWaitMs?: number },
    ): Promise<
        | { status: 'recovered' }
        | { status: 'not_found' }
        | { status: 'unsupported'; error: unknown }
    > {
        let unsupportedLookupError: unknown = null;
        const found = await waitForTranscriptEncryptedMessageByLocalId({
            token: this.token,
            sessionId: this.sessionId,
            localId,
            supervisor: this.sessionConnectionSupervisor ?? undefined,
            maxWaitMs: opts?.maxWaitMs,
            onError: (error) => {
                this.debugTranscriptRecoveryFetchError(localId, error);
            },
            onUnsupported: (error) => {
                unsupportedLookupError = error;
            },
        });
        if (unsupportedLookupError) {
            return { status: 'unsupported', error: unsupportedLookupError };
        }
        if (!found) return { status: 'not_found' };

        // Transcript recovery proves durable observation only. Provider input is
        // handed off exclusively from the claimed Pending row returned by the
        // materialization owner; transcript/history must never replay it.
        this.deleteMaterializedLocalId(localId);
        return { status: 'recovered' };
    }

    private readPendingQueueUserMessage(
        message: PendingQueueMaterializedMessage | null | undefined,
    ): UserMessage | null {
        if (!message?.content) return null;
        if (message.messageRole !== null && message.messageRole !== 'user') return null;
        let body: unknown;
        try {
            body = this.decodeStoredSessionMessageContent(message.content);
        } catch (error) {
            logger.debug('[pendingQueue] failed to decode provider-claimed pending message content', {
                sessionId: this.sessionId,
                localId: message.localId ?? null,
                error: serializeAxiosErrorForLog(error),
            });
            return null;
        }

        const bodyRecord = body && typeof body === 'object' ? body as Record<string, unknown> : {};
        const localId = readPendingLocalId(message.localId);
        const bodyWithTransportFields = {
            ...bodyRecord,
            ...(localId ? { localId } : {}),
            ...(typeof message.createdAt === 'number' ? { createdAt: message.createdAt } : {}),
        };
        const parsed = UserMessageSchema.safeParse(bodyWithTransportFields);
        if (!parsed.success) {
            logger.debug('[pendingQueue] provider-claimed pending message is not a user prompt', {
                sessionId: this.sessionId,
                localId,
                issues: parsed.error.issues.map((issue) => ({
                    code: issue.code,
                    path: issue.path,
                })),
            });
            return null;
        }
        return parsed.data;
    }

    pendingInputCustody(localId: string): PendingInputCustody | undefined {
        return this.canonicalPendingDeliveryByLocalId.get(localId)?.custody;
    }

    /** A blocked original can still receive evidence, but cannot enter a new dispatch. */
    canDispatchPendingProviderInput(localId: string, requireCustody = false): boolean {
        if (requireCustody && (!this.isClaimWithCurrentProvider(localId)
            || !this.canonicalPendingDeliveryByLocalId.get(localId)?.custodyObserved)) return false;
        return this.canonicalPendingDeliveryByLocalId.has(localId)
            && !this.canonicalPendingDeliveryBlocks.has(localId)
            && !this.serverBlockedCanonicalPendingDeliveryLocalIds.has(localId)
            && !this.providerInputTerminalOutcomeByLocalId.has(localId)
            && !this.runtimeTerminationStarted && !this.closeStarted && !this.closed;
    }

    private async handOffPendingInput(localId: string | null, deliver: () => unknown): Promise<boolean> {
        if (localId && !this.canDispatchPendingProviderInput(localId)) return false;
        const claim = localId ? this.canonicalPendingDeliveryByLocalId.get(localId) : undefined;
        try {
            await deliver();
            return true;
        } catch (error) {
            if (!localId || !claim) throw error;
            // Never release a successor attempt or undo a recorded provider outcome.
            if (this.pendingInputCustody(localId) === claim.custody && this.canDispatchPendingProviderInput(localId)) {
                if (claim.custody.submitted || claim.providerAction !== 'send') {
                    claim.custody.dispose();
                } else {
                    // Keep the unsubmitted send in the relay's delivering prefix. Releasing
                    // only this row to queued would let the relay rejoin its riders first.
                    claim.custody.settle('runtime_disposed_before_delivery');
                    this.clearAgentQueueDeliveryAttempt(localId);
                    this.clearCanonicalPendingDeliveryLocalState(localId);
                }
            }
            return false;
        }
    }

    private async deliverPendingQueueMessage(
        message: PendingQueueMaterializedMessage | null | undefined,
        opts: Readonly<{ providerAcceptancePending: boolean }>,
    ): Promise<boolean | 'handoff_failed'> {
        const claimedUserMessage = this.readPendingQueueUserMessage(message);
        if (!claimedUserMessage) return false;
        // A message claimed late says so, once, on every delivery path (batch, alone, steer).
        // Both times are the server's: the send time and the claim time.
        const userMessage: UserMessage = {
            ...claimedUserMessage,
            content: {
                ...claimedUserMessage.content,
                text: withPendingQueueLateDeliveryLine(
                    claimedUserMessage.content.text,
                    typeof claimedUserMessage.createdAt === 'number' ? claimedUserMessage.createdAt : null,
                    typeof message?.claimedAt === 'number' ? message.claimedAt : null,
                ),
            },
        };
        const localId = readPendingLocalId(userMessage.localId);
        if (message?.requestedAction?.kind === 'steer_now_bound') {
            const registration = this.pendingMessageRegistration;
            const boundHandler = registration?.boundCodexSteer;
            if (!localId || message.providerAction !== 'steer' || !opts.providerAcceptancePending || !boundHandler) {
                if (localId) await this.blockPendingQueueDeliveryLocalId(localId, 'unsupported_action', { canonicalOnly: true });
                // Handled as refusal; never enter the ordinary callback or its buffer.
                return true;
            }
            const requestedAction = message.requestedAction;
            const delivered = await this.handOffPendingInput(localId, () => boundHandler(userMessage, {
                localId,
                requestedAction,
                ...(message.originalLocalId ? { originalLocalId: message.originalLocalId } : {}),
                providerAction: 'steer',
                providerAcceptancePending: true,
                seq: message.seq,
                isCurrentRegistration: () => this.pendingMessageRegistration === registration
                    && !this.closed && !this.runtimeTerminationStarted
                    && this.canonicalPendingDeliveryByLocalId.get(localId)?.requestedAction === message.requestedAction,
            }));
            return delivered || 'handoff_failed';
        }
        if (localId) {
            if (this.hasAgentQueueDeliveredLocalId(localId)) {
                return true;
            }
            this.markAgentQueueEchoSuppressedLocalId(localId);
            this.markAgentQueueDeliveredLocalId(localId);
        }
        const deliveryInfo: SessionUserMessageDeliveryInfo = {
            seq: typeof message?.seq === 'number' && Number.isFinite(message.seq) ? message.seq : null,
            ...(opts.providerAcceptancePending ? { providerAcceptancePending: true } : {}),
            ...(message?.providerAction ? { pendingProviderAction: message.providerAction } : {}),
            ...(message?.requestedAction ? { pendingRequestedAction: message.requestedAction } : {}),
        };
        if (this.pendingMessageRegistration) {
            const { ordinary } = this.pendingMessageRegistration;
            const delivered = await this.handOffPendingInput(opts.providerAcceptancePending ? localId : null, () => ordinary(userMessage, deliveryInfo));
            if (!delivered) return 'handoff_failed';
        } else {
            this.pendingMessages.push({ message: userMessage, deliveryInfo, custody: localId ? this.pendingInputCustody(localId) : undefined });
        }
        return true;
    }

    onUserMessage(
        callback: (data: UserMessage, info?: SessionUserMessageDeliveryInfo) => unknown | Promise<unknown>,
        opts?: Readonly<{ onBoundCodexSteer: (message: UserMessage, delivery: import('./sessionClientPort').BoundCodexSteerDelivery) => unknown | Promise<unknown> }>,
    ) {
        logger.debug('[API] onUserMessage callback attached', {
            sessionId: this.sessionId,
            startedByDaemonProcess: this.startedByDaemonProcess,
            metadataStartedBy: this.metadata?.startedBy ?? null,
            metadataStartedFromDaemon: this.metadata?.startedFromDaemon ?? null,
        });
        this.pendingMessageRegistration = { ordinary: callback, ...(opts ? { boundCodexSteer: opts.onBoundCodexSteer } : {}) };
        if (this.userSocketDisconnectTimer) {
            clearTimeout(this.userSocketDisconnectTimer);
            this.userSocketDisconnectTimer = null;
        }
        this.kickUserSocketConnect();
        while (this.pendingMessages.length > 0) {
            // Only live provider-claim handoffs enter this process-local buffer while no
            // callback is attached; transcript catch-up never populates it. Preserve the
            // recorded delivery info, including seq=null for an uncommitted provider claim.
            const { message, deliveryInfo, custody } = this.pendingMessages.shift()!;
            const localId = message.localId ?? null;
            if (deliveryInfo.providerAcceptancePending && (!custody || custody.outcome || this.pendingInputCustody(custody.localId) !== custody)) continue;
            void this.handOffPendingInput(deliveryInfo.providerAcceptancePending ? localId : null,
                () => callback(message, deliveryInfo)).catch((error) => {
                logger.debug('[pendingQueue] buffered provider-input callback failed', {
                    sessionId: this.sessionId,
                    localId,
                    error: serializeAxiosErrorForLog(error),
                });
            });
        }
        if (!this.startupMessageCatchUpStarted) {
            this.startupMessageCatchUpStarted = true;
            this.startupMessageCatchUpRetryIndex = 0;
            const startupCursor = this.resolveStartupTranscriptCatchUpInitialCursor();
            this.startupMessageCatchUpInitialAfterSeq = startupCursor.afterSeq;
            void this.catchUpSessionMessages({
                afterSeq: this.startupMessageCatchUpInitialAfterSeq,
                replayPreviouslyObservedMessageIdsForObservation:
                    startupCursor.replayPreviouslyObservedMessageIdsForObservation,
            })
                .then(() => true, (error) => {
                    if (isAuthenticationError(error)) {
                        logger.debug('[API] Initial transcript catch-up failed with terminal auth', {
                            error: serializeAxiosErrorForLog(error),
                        });
                        return false;
                    }
                    logger.debug('[API] Initial transcript catch-up failed (non-fatal)', {
                        error: serializeAxiosErrorForLog(error),
                    });
                    return true;
                })
                .then((shouldContinue) => {
                    if (shouldContinue) {
                        this.scheduleNextStartupMessageCatchUpRetry();
                    }
                });
        }
    }

    private publishPendingEligibilityWake(): void {
        this.pendingWakeSeq += 1;
        this.emit('metadata-updated');
        this.emit('pending-eligibility-updated');
    }

    private emitPendingEligibilityUpdated(): void {
        this.emit('pending-eligibility-updated');
    }

    waitForProviderInputAdmission(abortSignal: AbortSignal): Promise<boolean> {
        if (!this.archiveInputAdmission) {
            // Create/load (including its offline placeholder) retains its existing semantics.
            // Existing-ID startup installs the fresh-read owner at the exact attach factory call.
            return Promise.resolve(!this.closed && !this.runtimeTerminationStarted && !abortSignal.aborted);
        }
        return this.archiveInputAdmission.wait(abortSignal);
    }

    waitForPendingEligibilityUpdate(abortSignal?: AbortSignal): Promise<boolean> {
        if (this.closed || abortSignal?.aborted) return Promise.resolve(false);
        const startPendingWakeSeq = this.pendingWakeSeq;
        return new Promise((resolve) => {
            let cleanedUp = false;
            const finish = (value: boolean) => {
                cleanup();
                resolve(value);
            };
            const onUpdate = () => finish(true);
            const onAbort = () => finish(false);
            let connectConvergenceStarted = false;
            const onSettingsRetryEvent = () => {
                connectConvergenceStarted = false;
                if (!cleanedUp && this.userSocket.connected
                    && this.userSocketSettingsConvergedEpoch !== this.userSocketSettingsConnectionEpoch) onConnect();
            };
            const onConnect = () => {
                if (cleanedUp || connectConvergenceStarted) return;
                connectConvergenceStarted = true;
                const connectionEpoch = this.userSocketSettingsConnectionEpoch;
                void this.convergeAccountSettingsForUserSocketConnection().then(
                    () => finish(true),
                    () => {
                        // A failed connection attempt is not the end of this input wait.
                        // Keep observing eligibility, and converge a newer connection if one
                        // arrived while the previous connection's settings request was pending.
                        connectConvergenceStarted = false;
                        if (
                            !cleanedUp
                            && this.userSocket.connected
                            && this.userSocketSettingsConnectionEpoch !== connectionEpoch
                        ) onConnect();
                    },
                );
            };
            const cleanup = () => {
                if (cleanedUp) return;
                cleanedUp = true;
                this.off('pending-eligibility-updated', onUpdate);
                abortSignal?.removeEventListener('abort', onAbort);
                this.metadataWaitAbortController.signal.removeEventListener('abort', onAbort);
                this.userSocket.off('connect', onConnect);
                this.accountSettingsEligibilityWaiters.delete(onSettingsRetryEvent);
                if (this.accountSettingsEligibilityWaiters.size === 0 && !this.accountSettingsHintConvergenceInFlight) {
                    this.accountSettingsRetryAbortController?.abort();
                }
                this.maybeScheduleUserSocketDisconnect();
            };
            this.on('pending-eligibility-updated', onUpdate);
            abortSignal?.addEventListener('abort', onAbort, { once: true });
            this.metadataWaitAbortController.signal.addEventListener('abort', onAbort, { once: true });
            this.userSocket.on('connect', onConnect);
            this.accountSettingsEligibilityWaiters.add(onSettingsRetryEvent);
            this.kickUserSocketConnect();
            if (this.closed || abortSignal?.aborted) {
                onAbort();
            } else if (
                this.userSocket.connected
                && this.userSocketSettingsConvergedEpoch !== this.userSocketSettingsConnectionEpoch
            ) {
                onConnect();
            } else if (this.pendingWakeSeq !== startPendingWakeSeq) {
                onUpdate();
            }
        });
    }

    waitForMetadataUpdate(abortSignal?: AbortSignal): Promise<boolean> {
        if (this.closed || abortSignal?.aborted) {
            return Promise.resolve(false);
        }

        const startMetadataVersion = this.metadataVersion;
        const startAgentStateVersion = this.agentStateVersion;
        const startPendingWakeSeq = this.pendingWakeSeq;
        const startPendingQueueDeliveryTiming = resolveSessionPendingQueueDeliveryTiming(
            getActiveAccountSettingsSnapshot()?.settings ?? null,
        );
        if (startMetadataVersion < 0 || startAgentStateVersion < 0) {
            void this.syncSessionSnapshotFromServer({ reason: 'waitForMetadataUpdate' });
        }
        return new Promise((resolve) => {
            let cleanedUp = false;
            let unsubscribeAccountSettings = () => {};
            const onUpdate = () => {
                cleanup();
                resolve(true);
            };
            const onAbort = () => {
                cleanup();
                resolve(false);
            };
            const onConnect = () => {
                cleanup();
                resolve(true);
            };
            const cleanup = () => {
                if (cleanedUp) return;
                cleanedUp = true;
                this.off('metadata-updated', onUpdate);
                abortSignal?.removeEventListener('abort', onAbort);
                this.metadataWaitAbortController.signal.removeEventListener('abort', onAbort);
                this.userSocket.off('connect', onConnect);
                unsubscribeAccountSettings();
                this.maybeScheduleUserSocketDisconnect();
            };

            this.on('metadata-updated', onUpdate);
            abortSignal?.addEventListener('abort', onAbort, { once: true });
            this.metadataWaitAbortController.signal.addEventListener('abort', onAbort, { once: true });
            this.userSocket.on('connect', onConnect);
            unsubscribeAccountSettings = subscribeActiveAccountSettingsSnapshot((previous, next) => {
                if (
                    this.accountSettingsSyncBarrier === null
                    &&
                    resolveSessionPendingQueueDeliveryTiming(previous?.settings ?? null) === 'after_runtime_idle'
                    && resolveSessionPendingQueueDeliveryTiming(next.settings) === 'after_foreground_ready'
                ) {
                    onUpdate();
                }
            });

            // Ensure we can observe metadata updates even when the server broadcasts them only to user-scoped clients.
            // This keeps idle agents wakeable without requiring server changes.
            this.kickUserSocketConnect();

            if (this.closed || abortSignal?.aborted) {
                onAbort();
                return;
            }

            // Avoid lost wakeups if a snapshot sync or socket event raced with handler registration.
            if (
                this.metadataVersion !== startMetadataVersion ||
                this.agentStateVersion !== startAgentStateVersion ||
                this.pendingWakeSeq !== startPendingWakeSeq ||
                (
                    startPendingQueueDeliveryTiming === 'after_runtime_idle'
                    && resolveSessionPendingQueueDeliveryTiming(
                        getActiveAccountSettingsSnapshot()?.settings ?? null,
                    ) === 'after_foreground_ready'
                )
            ) {
                onUpdate();
                return;
            }
        });
    }

    /**
     * Ensure we have a decrypted metadata snapshot from the server.
     *
     * Unlike waitForMetadataUpdate(), this does not resolve early just because the socket connected.
     * It resolves only once metadataVersion is >= 0 and metadata is available (or times out).
     */
    async ensureMetadataSnapshot(opts?: { timeoutMs?: number; abortSignal?: AbortSignal }): Promise<Metadata | null> {
        const abortSignal = opts?.abortSignal;
        if (abortSignal?.aborted) return null;

        if (this.metadataVersion >= 0 && this.metadata) {
            return this.metadata;
        }

        const timeoutMs = typeof opts?.timeoutMs === 'number' ? opts.timeoutMs : TIMEOUT_FLOOR_MS;

        if (this.metadataVersion < 0) {
            void this.syncSessionSnapshotFromServer({ reason: 'waitForMetadataUpdate' });
        }

        return await new Promise((resolve) => {
            let cleanedUp = false;
            const onAbort = () => {
                cleanup();
                resolve(null);
            };
            const onDisconnect = () => {
                cleanup();
                resolve(null);
            };
            const onUpdate = () => {
                if (this.metadataVersion >= 0 && this.metadata) {
                    cleanup();
                    resolve(this.metadata);
                }
            };

            const timer = setTimeout(() => {
                cleanup();
                resolve(this.metadataVersion >= 0 ? this.metadata : null);
            }, timeoutMs);
            timer.unref?.();

            const cleanup = () => {
                if (cleanedUp) return;
                cleanedUp = true;
                clearTimeout(timer);
                this.off('metadata-updated', onUpdate);
                abortSignal?.removeEventListener('abort', onAbort);
                this.userSocket.off('disconnect', onDisconnect);
                this.maybeScheduleUserSocketDisconnect();
            };

            this.on('metadata-updated', onUpdate);
            this.userSocket.on('disconnect', onDisconnect);
            abortSignal?.addEventListener('abort', onAbort, { once: true });

            // Avoid lost wakeups if the snapshot sync raced with handler registration.
            onUpdate();
        });
    }

    /**
     * Force a session snapshot sync from the server.
     *
     * This is useful when metadata/agentState may have been updated by another client (e.g. daemon RPC)
     * and this runner needs the latest snapshot before making turn decisions (e.g. replaySeedV1).
     */
    async refreshSessionSnapshotFromServerBestEffort(opts?: { reason?: 'connect' | 'waitForMetadataUpdate' }): Promise<void> {
        const reason = opts?.reason ?? 'waitForMetadataUpdate';
        await this.syncSessionSnapshotFromServer({ reason });
    }

    private async commitSessionMessage(
        params: QueuedSessionMessage & Readonly<{ requireCommit: boolean }>,
    ): Promise<SessionMessageCommitObservation | null> {
        const { localId, requireCommit: _requireCommit, retryToken: previousRetryToken, ...payload } = params;
        if (previousRetryToken && !this.sessionMessageCommitRetry.readCurrent(previousRetryToken)) return null;
        if (localId.length === 0) {
            if (params.requireCommit) {
                throw new Error('localId is required');
            }
            return null;
        }
        if (!this.socket.connected) {
            if (params.requireCommit) {
                throw new Error('Socket not connected');
            }
            this.queueSessionMessageUntilReconnect({
                ...payload, localId,
                ...(previousRetryToken ? { retryToken: previousRetryToken } : {}),
            });
            return null;
        }
        const retryToken = previousRetryToken ?? this.sessionMessageCommitRetry.beginIntent(localId, payload);
        const isDirectTranscript = this.transcriptStorage === 'direct';
        const storageLabel = isDirectTranscript ? 'Direct' : 'Persisted';
        if (!isDirectTranscript || !params.requireCommit) {
            this.pendingMaterializedLocalIds.add(localId);
        }
        const ack = await (async () => {
            try {
                const raw = await emitSocketWithAck({
                    socket: this.socket as any,
                    event: 'message',
                    payload: {
                        sid: this.sessionId,
                        message: params.message,
                        localId,
                        echoToSender: true,
                        sidechainId: params.sidechainId,
                        ...(params.messageRole ? { messageRole: params.messageRole } : {}),
                        ...(params.sessionEventType ? { sessionEventType: params.sessionEventType } : {}),
                    },
                });

                const parsed = MessageAckResponseSchema.safeParse(raw);
                return parsed.success ? parsed.data : null;
            } catch (error) {
                logger.debug(`[SOCKET] ${storageLabel} transcript commit ack failed`, {
                    localId,
                    sidechainId: params.sidechainId,
                    requireCommit: params.requireCommit,
                    error: serializeAxiosErrorForLog(error),
                });
                return null;
            }
        })();

        if (ack && ack.ok === true) {
            if (params.requireWriteDisposition === true) {
                if (ack.localId !== localId) {
                    this.sessionMessageCommitRetry.complete(retryToken);
                    throw new Error(`Exact message commit ACK localId mismatch for ${localId}`);
                }
                if (typeof ack.didWrite !== 'boolean') {
                    this.sessionMessageCommitRetry.complete(retryToken);
                    throw new Error(`Exact message commit ACK for ${localId} omitted didWrite`);
                }
            }
            if (this.sessionMessageCommitRetry.complete(retryToken)) {
                if (params.markAsUserMessage === true) {
                    this.markAgentQueueEchoSuppressedLocalId(ack.localId ?? localId);
                    this.markAgentQueueDeliveredLocalId(ack.localId ?? localId);
                }
                this.markCommittedLocalIdAwaitingEcho(localId);
                // Outbound acknowledgements are transcript observations, not provider input.
                this.lastObservedMessageSeq = Math.max(this.lastObservedMessageSeq, ack.seq);
                if (params.markAsUserMessage === true) {
                    this.lastObservedUserMessageSeq = Math.max(this.lastObservedUserMessageSeq, ack.seq);
                    this.recordCommittedUserMessageSeq(ack.localId ?? localId, ack.seq);
                }
            }
            return {
                localId: ack.localId ?? localId,
                messageId: ack.id,
                seq: ack.seq,
                didWrite: ack.didWrite ?? null,
            };
        }

        if (ack && ack.ok === false) {
            if (ack.error === 'transaction-unavailable') {
                if (!this.sessionMessageCommitRetry.readCurrent(retryToken)) {
                    if (params.requireCommit) {
                        throw new Error('transaction-unavailable: message commit unconfirmed; retry intent no longer current');
                    }
                    return null;
                }
                this.pendingMaterializedLocalIds.add(localId);
                const willRetry = this.scheduleCommitRetry(retryToken);
                logger.infoFile('[SOCKET] Transcript transaction admission unavailable', {
                    localId, requireCommit: params.requireCommit, willRetry,
                });
                if (params.requireCommit) {
                    throw new Error(`transaction-unavailable: message commit unconfirmed; ${willRetry ? 'same intent queued for retry' : 'retry budget exhausted'}`);
                }
                return null;
            }
            if (this.sessionMessageCommitRetry.complete(retryToken) && (!isDirectTranscript || !params.requireCommit)) {
                this.deleteMaterializedLocalId(localId);
            }
            logger.warnFile(`[SOCKET] ${storageLabel} transcript commit rejected`, {
                localId,
                sidechainId: params.sidechainId,
                requireCommit: params.requireCommit,
                error: ack.error,
            });
            if (params.requireCommit) {
                throw new Error(ack.error);
            }
            return null;
        }

        if (!this.sessionMessageCommitRetry.readCurrent(retryToken)) return null;
        if (isDirectTranscript) {
            if (!params.requireCommit) {
                this.scheduleCommitRetry(retryToken);
                return null;
            }
            logger.debug('[SOCKET] Direct transcript commit was not confirmed', {
                localId,
                sidechainId: params.sidechainId,
                requireCommit: params.requireCommit,
            });
            this.sessionMessageCommitRetry.complete(retryToken);
            throw new Error('Message send not confirmed');
        }
        if (params.requireCommit) {
            if (params.requireWriteDisposition === true) {
                this.sessionMessageCommitRetry.complete(retryToken);
                throw new Error(`Exact message commit ACK for ${localId} did not provide durable didWrite disposition`);
            }
            const recovered = await this.recoverMaterializedLocalId(localId, { maxWaitMs: TIMEOUT_FLOOR_MS });
            if (recovered.status === 'unsupported') {
                this.scheduleCommitRetry(retryToken);
                logger.debug('[SOCKET] Persisted transcript commit confirmation unsupported by server after ACK timeout', {
                    localId,
                    sidechainId: params.sidechainId,
                    requireCommit: params.requireCommit,
                    error: serializeAxiosErrorForLog(recovered.error),
                });
                throw new Error('Message commit confirmation unsupported by server (ACK timed out and transcript lookup route is unavailable)');
            }
            if (recovered.status !== 'recovered') {
                logger.debug('[SOCKET] Persisted transcript commit was not confirmed after ACK timeout and recovery miss', {
                    localId,
                    sidechainId: params.sidechainId,
                    requireCommit: params.requireCommit,
                });
                this.sessionMessageCommitRetry.complete(retryToken);
                throw new Error('Message commit not confirmed (ACK timed out and transcript recovery failed)');
            }
            this.sessionMessageCommitRetry.complete(retryToken);
            return null;
        }

        this.scheduleCommitRetry(retryToken);
        return null;
    }

    private enqueueMessageCommit<T>(
        delivery: 'best-effort' | 'required',
        context: SerializedWorkDiagnosticContext,
        fn: () => Promise<T>,
    ): Promise<T> {
        const tracked = this.messageCommitQueueDiagnostics.track(context);
        const laneTail = delivery === 'required'
            ? this.requiredMessageCommitQueueTail
            : this.bestEffortMessageCommitQueueTail;
        // Keep each class ordered and paced, but do not make a slow/lost best-effort ACK the
        // dispatch gate for required transcript and lifecycle commits. The relay remains the
        // canonical per-socket mutation-order owner when the two lanes meet.
        const dispatched = laneTail.then(
            () => tracked.run(fn),
            () => tracked.run(fn),
        );
        const settledLane = dispatched.then(
            () => undefined,
            () => undefined,
        );
        if (delivery === 'required') {
            this.requiredMessageCommitQueueTail = settledLane;
        } else {
            this.bestEffortMessageCommitQueueTail = settledLane;
        }
        // Retain every bounded ACK settlement for flush()/close() without coupling dispatch.
        this.messageCommitQueueTail = Promise.allSettled([
            this.messageCommitQueueTail,
            dispatched,
        ]).then(() => undefined);
        return dispatched;
    }

    private scheduleCommitRetry(retryToken: SessionMessageCommitRetryToken): boolean {
        if (!this.pendingMaterializedLocalIds.has(retryToken.localId)) return false;
        if (!this.sessionMessageCommitRetry.readCurrent(retryToken)) return false;
        const scheduled = this.sessionMessageCommitRetry.schedule(retryToken, (readyToken) => {
            void this.enqueueMessageCommit('best-effort', {
                operation: 'best-effort-retry',
                details: {
                    localId: readyToken.localId,
                    requireCommit: false,
                    connectionEpoch: this.userSocketSettingsConnectionEpoch,
                },
            }, async () => {
                const current = this.sessionMessageCommitRetry.readCurrent(readyToken);
                if (!current || !this.pendingMaterializedLocalIds.has(readyToken.localId)) return null;
                return await this.commitSessionMessage({
                    ...current.payload,
                    localId: readyToken.localId,
                    requireCommit: false,
                    retryToken: readyToken,
                });
            }).catch(() => {
                // Best-effort retry only.
            });
        });
        if (!scheduled) {
            this.sessionMessageCommitRetry.complete(retryToken);
            logger.infoFile('[SOCKET] Transcript commit retry budget exhausted; commit remains unconfirmed', {
                localId: retryToken.localId,
            });
        }
        return scheduled;
    }

    private encryptSessionContent(content: unknown): string {
        return encodeBase64(encrypt(this.encryptionKey, this.encryptionVariant, content as any));
    }

    private buildOutboundSessionMessagePayload(content: unknown): string | { t: 'plain'; v: unknown } {
        if (this.sessionEncryptionMode === 'plain') {
            return { t: 'plain', v: content };
        }
        return this.encryptSessionContent(content);
    }

    private decodeStoredSessionMessageContent(content: SessionMessageContent): unknown {
        if (content.t === 'plain') return content.v;
        return decrypt(this.encryptionKey, this.encryptionVariant, decodeBase64(content.c));
    }

    private commitSessionMessageBestEffort(params: {
        message: string | { t: 'plain'; v: unknown };
        localId: string;
        sidechainId: string | null;
        messageRole?: SessionMessageRole;
        sessionEventType?: 'ready';
        logErrorMessage: string;
        markAsUserMessage?: boolean;
    }): void {
        void this.enqueueMessageCommit('best-effort', {
            operation: 'best-effort-commit',
            details: {
                localId: params.localId,
                messageRole: params.messageRole ?? null,
                sessionEventType: params.sessionEventType ?? null,
                requireCommit: false,
                connectionEpoch: this.userSocketSettingsConnectionEpoch,
            },
        }, () =>
            this.commitSessionMessage({
                message: params.message,
                localId: params.localId,
                sidechainId: params.sidechainId,
                messageRole: params.messageRole,
                sessionEventType: params.sessionEventType,
                requireCommit: false,
                markAsUserMessage: params.markAsUserMessage,
            }),
        ).catch((error) => {
            logger.debug(params.logErrorMessage, {
                localId: params.localId,
                error: serializeAxiosErrorForLog(error),
            });
        });
    }

    private buildUserTextMessageContent(text: string, meta?: Record<string, unknown>): MessageContent {
        return {
            role: 'user',
            content: { type: 'text', text },
            meta: {
                sentFrom: 'cli',
                source: 'cli',
                ...(meta && typeof meta === 'object' ? meta : {}),
            },
        };
    }

    private async enqueueProviderAcceptedUserPrompt(params: {
        text: string;
        localId: string;
        meta: Record<string, unknown>;
        requestedAction: PendingRequestedActionV1;
        firstInputSignal?: AbortSignal;
    }): Promise<void> {
        const producerGeneration = this.providerInputOutcomeProducerGeneration;
        const body = buildPendingSessionUserMessageBody({
            mode: this.sessionEncryptionMode,
            ctx: { encryptionKey: this.encryptionKey, encryptionVariant: this.encryptionVariant },
            localId: params.localId,
            record: this.buildUserTextMessageContent(params.text, params.meta),
            requestedAction: params.requestedAction,
            idempotent: params.firstInputSignal !== undefined,
        });
        const admission = await this.persistPendingQueueUserMessageBody(body, params.firstInputSignal);
        params.firstInputSignal?.throwIfAborted();
        if (params.firstInputSignal && admission?.terminal) return;
        if (params.firstInputSignal && admission?.didWrite === null) {
            logger.infoFile('[pendingQueue] first input accepted with a legacy response without write confirmation');
        }

        // This RPC means "send now", but provider-acceptance sessions must still commit
        // through the pending claim/accept path. The direct materialize attempt keeps the
        // existing immediacy while leaving the row durable if the runtime cannot accept it yet.
        if (!await this.reconcileCanonicalPendingDeliveriesBeforeMaterialization()) return;
        params.firstInputSignal?.throwIfAborted();
        const materialization = await this.runMaterializeNextPendingMessageInner(producerGeneration);
        if (materialization.result.type === 'retryable_transport') {
            // The durable row is now present, but startup/reconnect may have raced the
            // negotiated contract or session socket. Reuse the canonical wake path so it
            // performs an authoritative reconciliation and wakes the shared input consumer;
            // do not add a second enqueue-specific retry loop here.
            this.wakePendingMaterialization();
        }
    }

    private async persistPendingQueueUserMessageBody(
        body: Parameters<typeof enqueuePendingQueueV2MessageViaHttp>[0]['body'],
        firstInputSignal?: AbortSignal,
    ): Promise<Awaited<ReturnType<typeof enqueuePendingQueueV2MessageViaHttp>>> {
        const request = () => enqueuePendingQueueV2MessageViaHttp({
            token: this.token,
            sessionId: this.sessionId,
            body,
            ...(firstInputSignal ? { firstInput: { signal: firstInputSignal } } : {}),
        });
        const supervisor = this.sessionConnectionSupervisor;
        return supervisor
            ? await runSupervisedRequest({
                supervisor,
                requireAuth: true,
                requireOnline: false,
                request,
            })
            : await request();
    }

    private async prepareClaudeSessionMessage(body: RawJSONLines, meta?: Record<string, unknown>): Promise<{
        body: RawJSONLines;
        content: MessageContent;
        sidechainId: string | null;
    }> {
        ({ body, meta } = await persistClaudeToolResultMedia({
            body, meta, workingDirectory: this.resolveWorkingDirectory(), sessionId: this.sessionId,
        }));
        body = compactClaudeToolResultMetadata(body);
        this.outboundShapeLogger.log('claude:raw-jsonl', body);

        const sidechainId = readNonBlankOpaqueIdentifier(body.sidechainId);

        let content: MessageContent;

        const userText = readClaudeUserMessageText(body);
        if (userText !== null) {
            content = this.buildUserTextMessageContent(userText, meta);
        } else {
            // Wrap Claude messages in the expected format
            content = {
                role: 'agent',
                content: {
                    type: 'output',
                    data: body  // This wraps the entire Claude message
                },
                meta: {
                    sentFrom: 'cli',
                    source: 'cli',
                    ...(meta && typeof meta === 'object' ? meta : {}),
                }
            };
        }

        this.outboundShapeLogger.log('claude:session-content', content);
        logger.debugLargeJson('[SOCKET] Sending message through socket:', content)

        return {
            body,
            content,
            sidechainId,
        };
    }

    private createClaudeTranscriptCommitObserver(body: RawJSONLines): (() => void) | undefined {
        const usage = body.type === 'assistant' ? body.message?.usage : undefined;
        const inferenceId = usage && body.type === 'assistant' ? readNonBlankOpaqueIdentifier(body.message?.id) : null;
        const model = body.type === 'assistant' ? body.message?.model : undefined;
        const summary = body.type === 'summary' ? body.summary : undefined;
        if (!inferenceId && summary === undefined) return undefined;
        return () => {
            if (usage && inferenceId) this.sendUsageData(usage, inferenceId, model);
            if (summary === undefined) return;
            updateMetadataBestEffort(
                this,
                (metadata) => ({
                    ...metadata,
                    summary: {
                        text: summary,
                        updatedAt: Date.now()
                    }
                }),
                '[SOCKET]',
                'summary_message',
            );
        };
    }

    sendClaudeSessionMessage(body: RawJSONLines, meta?: Record<string, unknown>) {
        void this.enqueueClaudeTranscriptMessage(body, meta).catch((error) => {
            logger.warnFile('[SOCKET] Failed to admit Claude transcript observation', {
                messageType: body.type, error: serializeAxiosErrorForLog(error),
            });
        });
    }

    enqueueClaudeTranscriptMessage(body: RawJSONLines, meta?: Record<string, unknown>): Promise<void> {
        return this.enqueueClaudeTranscriptMessages([{ message: body, meta }]);
    }

    async enqueueClaudeTranscriptMessages(observations: readonly ClaudeTranscriptObservation[]): Promise<void> {
        if (observations.length === 0) return;
        const observedAt = Date.now();
        const turnToken = this.turnAssistantTextSnapshotStore.getActiveTurnToken();
        await this.enqueueMessageCommit('required', {
            operation: 'claude-transcript-admission',
            details: { count: observations.length },
        }, async () => {
            const admitted = [];
            const preparationErrors: unknown[] = [];
            for (const { message, meta } of observations) {
                try {
                    if (isToolTraceEnabled()) recordClaudeToolTraceEvents({ sessionId: this.sessionId, body: message });
                    const localId = requireExactCommitLocalId(buildClaudeJsonlLocalId(message));
                    const { body, content, sidechainId } = await this.prepareClaudeSessionMessage(message, meta);
                    // The SDK and the subagent file can publish different projections of one
                    // Claude row. Only updatedAt advances when the other projection arrives.
                    const createdAt = this.liveClaudeCreatedAtByLocalId.get(localId) ?? observedAt;
                    setBoundedMap(this.liveClaudeCreatedAtByLocalId, localId, createdAt, SESSION_CLIENT_RECEIVED_MESSAGE_ID_CACHE_MAX_ENTRIES);
                    const text = turnToken ? extractTurnAssistantTextFromSessionContent(content) : null;
                    const observeCommit = this.createClaudeTranscriptCommitObserver(body);
                    this.logSendWhileDisconnected('Claude session message', { type: message.type });
                    admitted.push({
                        localId,
                        sidechainId,
                        text,
                        observeCommit,
                        mutation: createTranscriptMessageAppendMutation({
                            sessionId: this.sessionId,
                            content: this.buildOutboundSessionMessagePayload(content),
                            localId,
                            sidechainId,
                            messageRole: resolveClaudeSessionMessageRole(message),
                            createdAt,
                            updatedAt: observedAt,
                            provenance: { kind: 'non_dependent', source: sidechainId ? 'sidechain' : 'external' },
                        }),
                        ...(observeCommit ? { observeCommitSignal: this.metadataWaitAbortController.signal } : {}),
                    });
                } catch (error) {
                    preparationErrors.push(error);
                }
            }

            const commits = await this.sessionMutationOutbox.enqueueLiveTranscriptMessages(admitted);
            if (!commits) throw new Error('Claude transcript observations did not reach durable custody');
            for (const [index, commit] of commits.entries()) {
                const { localId, sidechainId, text, observeCommit } = admitted[index];
                if (turnToken) {
                    this.observeExtractedTurnAssistantText(text, {
                        source: 'admitted', turnToken, observedAtMs: observedAt, localId, sidechainId, provider: 'claude',
                    });
                }
                void commit?.then((receipt) => {
                    if (receipt) observeCommit?.();
                }).catch((error) => {
                    logger.warnFile('[SOCKET] Failed to apply committed Claude transcript observation', {
                        localId, error: serializeAxiosErrorForLog(error),
                    });
                });
            }
            if (preparationErrors.length === 1) throw preparationErrors[0];
            if (preparationErrors.length > 1) throw new AggregateError(preparationErrors, 'Failed to prepare Claude transcript observations');
        });
    }

    async sendClaudeSessionMessageCommittedExact(
        body: RawJSONLines,
        meta?: Record<string, unknown>,
    ): Promise<void> {
        if (isToolTraceEnabled()) {
            recordClaudeToolTraceEvents({ sessionId: this.sessionId, body });
        }
        const localId = buildClaudeJsonlLocalId(body);
        requireExactCommitLocalId(localId);
        await this.enqueueMessageCommit('required', {
            operation: 'claude-message-exact-commit',
            details: { localId, messageType: body.type, requireCommit: true, connectionEpoch: this.userSocketSettingsConnectionEpoch },
        }, async () => {
            const { content, sidechainId } = await this.prepareClaudeSessionMessage(body, meta);
            this.logSendWhileDisconnected('Claude session message', { type: body.type });
            const commitResult = await this.commitSessionMessage({
                message: this.buildOutboundSessionMessagePayload(content), localId, sidechainId,
                messageRole: resolveClaudeSessionMessageRole(body), requireCommit: true, requireWriteDisposition: true,
            });
            this.observeTurnAssistantTextFromSessionContent(content, {
                source: 'committed', seq: commitResult?.seq ?? null, localId, sidechainId, provider: 'claude',
            });
            this.createClaudeTranscriptCommitObserver(body)?.();
        });
    }

    async sendRecoveredClaudeTranscriptMessages(
        messages: readonly RecoveredClaudeTranscriptMessage[],
    ): Promise<boolean> {
        const batch = [];
        for (const { message, observedAt } of messages) {
            const { body, content, sidechainId } = await this.prepareClaudeSessionMessage(message);
            const localId = requireExactCommitLocalId(buildClaudeJsonlLocalId(body));

            this.logSendWhileDisconnected('Claude session message', { type: message.type });
            batch.push(createTranscriptMessageAppendMutation({
                sessionId: this.sessionId,
                localId,
                content: this.buildOutboundSessionMessagePayload(content),
                sidechainId,
                messageRole: resolveClaudeSessionMessageRole(message),
                createdAt: observedAt,
                updatedAt: observedAt,
                provenance: { kind: 'non_dependent', source: 'history' },
            }));
        }
        return await this.sessionMutationOutbox.enqueueRecoveredTranscriptMessages(batch);
    }

    recordClaudeJsonlMessageConsumed(identity: ClaudeJsonlMessageIdentity, meta?: Record<string, unknown>): void {
        const key = buildClaudeJsonlMessageKey(identity);
        if (!key) return;
        const localId = buildClaudeJsonlLocalIdFromMessageKey(key);
        const sidechainId = readNonBlankOpaqueIdentifier(identity.sidechainId);
        const content = {
            role: 'agent',
            content: {
                type: 'output',
                data: {
                    type: 'progress',
                    marker: 'claude_jsonl_consumed_marker',
                    reason: 'prompt_echo_suppressed',
                },
            },
            meta: {
                sentFrom: 'cli',
                source: 'cli',
                happier: { kind: 'claude_jsonl_consumed_marker.v1' },
                ...(meta && typeof meta === 'object' ? meta : {}),
            },
        };

        // A mode switch can scan the native transcript before the relay receives this marker.
        this.pendingClaudeJsonlConsumedKeysByLocalId.set(localId, key);
        this.commitSessionMessageBestEffort({
            message: this.buildOutboundSessionMessagePayload(content),
            localId,
            sidechainId,
            messageRole: 'event',
            logErrorMessage: '[SOCKET] Failed to commit Claude JSONL consumed marker (non-fatal)',
        });
    }

    private prepareCodexMessage(body: any) {
        const normalizedBody = normalizeCodexSessionMessageBody({
            body,
            toolCallCanonicalNameByProviderAndId: this.toolCallCanonicalNameByProviderAndId,
            maxToolCallCacheEntries: SESSION_CLIENT_TOOL_CALL_CACHE_MAX_ENTRIES,
            debug: (message, data) => logger.debug(message, data),
        });

        const content = {
            role: 'agent',
            content: {
                type: 'codex',
                data: normalizedBody  // This wraps the entire Codex message
            },
            meta: {
                sentFrom: 'cli',
                source: 'cli',
            }
        };

        return { normalizedBody, content };
    }

    sendCodexMessage(body: any) {
        const { normalizedBody, content } = this.prepareCodexMessage(body);

        recordCodexToolTraceEventIfNeeded({ sessionId: this.sessionId, body: normalizedBody });
        
        this.logSendWhileDisconnected('Codex message', { type: normalizedBody?.type });

        const payload = this.buildOutboundSessionMessagePayload(content);
        const localId = randomUUID();
        this.observeTurnAssistantTextFromSessionContent(content, {
            source: 'ephemeral',
            localId,
            sidechainId: null,
            provider: 'codex',
        });
        this.commitSessionMessageBestEffort({
            message: payload,
            localId,
            sidechainId: null,
            messageRole: resolveCodexSessionMessageRole(normalizedBody),
            logErrorMessage: '[SOCKET] Failed to commit Codex message (non-fatal)',
        });

        // Best-effort: allow ACP providers to report token usage via a token_count message.
        if (normalizedBody?.type === 'token_count') {
            try {
                const report = buildUsageReportFromAcpTokenCount({
                    provider: 'codex',
                    sessionId: this.sessionId,
                    body: normalizedBody,
                });
                if (report && this.socket.connected) {
                    this.socket.emit('usage-report', report);
            }
            } catch (error) {
                logger.debug('[SOCKET] Failed to send token_count usage report (non-fatal)', serializeAxiosErrorForLog(error));
            }
        }
    }

    async sendCodexMessageCommitted(
        body: any,
        opts: { localId: string },
    ): Promise<SessionMessageCommitResult> {
        const localId = requireExactCommitLocalId(opts?.localId);
        const { normalizedBody, content } = this.prepareCodexMessage(body);

        recordCodexToolTraceEventIfNeeded({ sessionId: this.sessionId, body: normalizedBody });
        this.logSendWhileDisconnected('Codex message', { type: normalizedBody?.type });

        const result = requireExactCommitResult(await this.enqueueMessageCommit('required', {
            operation: 'codex-message-commit',
            details: {
                localId,
                messageType: typeof normalizedBody?.type === 'string' ? normalizedBody.type : null,
                requireCommit: true,
                connectionEpoch: this.userSocketSettingsConnectionEpoch,
            },
        }, () =>
            this.commitSessionMessage({
                message: this.buildOutboundSessionMessagePayload(content),
                localId,
                sidechainId: null,
                messageRole: resolveCodexSessionMessageRole(normalizedBody),
                requireCommit: true,
                requireWriteDisposition: true,
            }),
        ), localId);
        this.observeTurnAssistantTextFromSessionContent(content, {
            source: 'committed',
            seq: result.seq,
            localId,
            sidechainId: null,
            provider: 'codex',
        });
        return result;
    }

    private prepareAcpAgentMessage(params: {
        provider: ACPProvider;
        body: ACPMessageData;
        meta?: Record<string, unknown>;
        localId?: string;
    }): {
        normalizedBody: ACPMessageData;
        content: ReturnType<typeof buildAcpAgentMessageEnvelope>;
        localId: string;
        sidechainId: string | null;
    } {
        const normalizedBody = normalizeAcpSessionMessageBody({
            provider: params.provider,
            body: params.body,
            toolCallCanonicalNameByProviderAndId: this.toolCallCanonicalNameByProviderAndId,
            permissionToolCallRawInputByProviderAndId: this.permissionToolCallRawInputByProviderAndId,
            toolCallInputByProviderAndId: this.toolCallInputByProviderAndId,
            maxToolCallCacheEntries: SESSION_CLIENT_TOOL_CALL_CACHE_MAX_ENTRIES,
        });
        if (params.localId !== undefined && readPendingLocalId(params.localId) === null) {
            throw new Error('Pending localId must not be blank');
        }
        this.observeToolCallClosedForRequestHistory(normalizedBody);
        const localId = readPendingLocalId(params.localId) ?? randomUUID();
        const sidechainId = (() => {
            const raw = normalizedBody.sidechainId;
            return readNonBlankOpaqueIdentifier(raw);
        })();
        const content = buildAcpAgentMessageEnvelope({
            provider: params.provider,
            body: normalizedBody,
            meta: params.meta,
        });
        return { normalizedBody, content, localId, sidechainId };
    }

    /**
     * Send a generic agent message to the session using ACP (Agent Communication Protocol) format.
     * Works for any agent type (Gemini, Codex, Claude, etc.) - CLI normalizes to unified ACP format.
     *
     * @param provider - The agent provider sending the message (e.g., 'gemini', 'codex', 'claude')
     * @param body - The message payload (type: 'message' | 'reasoning' | 'tool-call' | 'tool-result')
     */
    sendAgentMessage(
        provider: ACPProvider,
        body: ACPMessageData,
        opts?: { localId?: string; meta?: Record<string, unknown>; suppressUsageReport?: boolean },
    ) {
        const lifecycleMarker = observeAcpLifecycleMarker({
            lifecycle: this.sessionTurnLifecycle,
            provider,
            body,
        });
        if (lifecycleMarker.pendingWrite) {
            this.trackSessionTurnWrite(
                lifecycleMarker.pendingWrite,
                lifecycleMarker.body.type === 'task_started'
                    ? { latestTurnStatus: 'in_progress' }
                    : {},
            );
        }
        const { normalizedBody, content, localId, sidechainId } = this.prepareAcpAgentMessage({
            provider,
            body: lifecycleMarker.body,
            meta: opts?.meta,
            localId: opts?.localId,
        });

        if (shouldTraceAcpMessageType(normalizedBody.type, { includeTaskComplete: true })) {
            recordAcpToolTraceEventIfNeeded({
                sessionId: this.sessionId,
                provider,
                body: normalizedBody,
                localId,
            });
        }

        this.outboundShapeLogger.log(`acp:${provider}:${normalizedBody.type}`, normalizedBody);
        
        logger.debug(`[SOCKET] Sending ACP message from ${provider}:`, { type: normalizedBody.type, hasMessage: 'message' in normalizedBody });
        this.logSendWhileDisconnected(`${provider} ACP message`, { type: normalizedBody.type });
        const payload = this.buildOutboundSessionMessagePayload(content);
        this.observeTurnAssistantTextFromSessionContent(content, {
            source: 'ephemeral',
            localId,
            sidechainId,
            provider,
        });
        this.commitSessionMessageBestEffort({
            message: payload,
            localId,
            sidechainId,
            messageRole: resolveAcpSessionMessageRole(normalizedBody),
            logErrorMessage: '[SOCKET] Failed to commit agent message (non-fatal)',
        });

        // Best-effort: allow ACP providers to report token usage via a token_count message.
        if (normalizedBody.type === 'token_count' && opts?.suppressUsageReport !== true) {
            try {
                const report = buildUsageReportFromAcpTokenCount({
                    provider,
                    sessionId: this.sessionId,
                    body: normalizedBody,
                });
                if (report && this.socket.connected) {
                    this.socket.emit('usage-report', report);
            }
            } catch (error) {
                logger.debug('[SOCKET] Failed to send token_count usage report (non-fatal)', serializeAxiosErrorForLog(error));
            }
        }
    }

    private observeToolCallClosedForRequestHistory(body: ACPMessageData): void {
        if (body.type !== 'tool-result' && body.type !== 'tool-call-result') return;
        if (typeof body.callId !== 'string' || isStreamingToolResultOutput(body.output)) return;
        const closed = this.completedRequestToolCallClosedAtMs;
        closed.delete(body.callId);
        closed.set(body.callId, Date.now());
        // A decision retires on the next state write after its call closes, so a short window suffices.
        if (closed.size > SESSION_CLIENT_TOOL_CALL_CACHE_MAX_ENTRIES) {
            const oldest = closed.keys().next().value;
            if (oldest !== undefined) closed.delete(oldest);
        }
    }

    sendAgentMessageEphemeral(
        provider: ACPProvider,
        body: ACPMessageData,
        opts: { localId: string; createdAt: number; updatedAt?: number; meta?: Record<string, unknown>; tick?: number },
    ): EphemeralSendOutcome {
        if (!this.socket.connected) {
            return createDisconnectedEphemeralSendOutcome(this.sessionConnectionEpoch);
        }
        try {
            const { normalizedBody, content, localId, sidechainId } = this.prepareAcpAgentMessage({
                provider,
                body,
                meta: opts.meta,
                localId: opts.localId,
            });
            const payload = this.buildOutboundSessionMessagePayload(content);
            const createdAt =
                typeof opts.createdAt === 'number' && Number.isFinite(opts.createdAt)
                    ? Math.max(0, Math.trunc(opts.createdAt))
                    : Date.now();
            const streamSegmentMeta = opts.meta?.happierStreamSegmentV1;
            const metaUpdatedAt =
                streamSegmentMeta
                && typeof streamSegmentMeta === 'object'
                && typeof (streamSegmentMeta as Record<string, unknown>).updatedAtMs === 'number'
                && Number.isFinite((streamSegmentMeta as Record<string, unknown>).updatedAtMs)
                    ? Math.trunc((streamSegmentMeta as Record<string, unknown>).updatedAtMs as number)
                    : undefined;
            const updatedAt =
                typeof opts.updatedAt === 'number' && Number.isFinite(opts.updatedAt)
                    ? Math.max(createdAt, Math.trunc(opts.updatedAt))
                    : typeof metaUpdatedAt === 'number'
                        ? Math.max(createdAt, metaUpdatedAt)
                        : Math.max(createdAt, Date.now());
            this.observeTurnAssistantTextFromSessionContent(content, {
                source: 'ephemeral',
                localId,
                sidechainId,
                provider,
                observedAtMs: updatedAt,
            });
            if (!this.socket.connected) {
                return createDisconnectedEphemeralSendOutcome(this.sessionConnectionEpoch);
            }
            this.socket.emit('transcript-stream-segment', {
                sid: this.sessionId,
                message: {
                    localId,
                    messageRole: resolveAcpSessionMessageRole(normalizedBody),
                    ...(sidechainId ? { sidechainId } : {}),
                    ...(typeof opts.tick === 'number' && Number.isFinite(opts.tick) && opts.tick >= 0
                        ? { tick: Math.trunc(opts.tick) }
                        : {}),
                    content: payload,
                    createdAt,
                    updatedAt,
                },
            });
            return { accepted: true, epoch: this.sessionConnectionEpoch };
        } catch (error) {
            return {
                accepted: false,
                epoch: this.sessionConnectionEpoch,
                reason: {
                    code: 'local_failure',
                    error: serializeOutboundError(error),
                },
            };
        }
    }

    /**
     * Emit a live transcript delta tick: `body` carries ONLY the text appended since the previous
     * live emission for this segment. Full-snapshot checkpoints still flow through
     * `sendAgentMessageEphemeral`; receivers that cannot chain a delta drop it and resync on the
     * next checkpoint. The delta content goes through the same envelope/encryption choke point as
     * snapshots (`prepareAcpAgentMessage` + `buildOutboundSessionMessagePayload`).
     */
    sendAgentMessageEphemeralDelta(
        provider: ACPProvider,
        body: ACPMessageData,
        opts: { localId: string; tick: number; baseLength: number; createdAt: number; updatedAt?: number; meta?: Record<string, unknown> },
    ): EphemeralSendOutcome {
        if (!this.socket.connected) {
            return createDisconnectedEphemeralSendOutcome(this.sessionConnectionEpoch);
        }
        try {
            const { normalizedBody, content, localId, sidechainId } = this.prepareAcpAgentMessage({
                provider,
                body,
                meta: opts.meta,
                localId: opts.localId,
            });
            const payload = this.buildOutboundSessionMessagePayload(content);
            const createdAt =
                typeof opts.createdAt === 'number' && Number.isFinite(opts.createdAt)
                    ? Math.max(0, Math.trunc(opts.createdAt))
                    : Date.now();
            const updatedAt =
                typeof opts.updatedAt === 'number' && Number.isFinite(opts.updatedAt)
                    ? Math.max(createdAt, Math.trunc(opts.updatedAt))
                    : Math.max(createdAt, Date.now());

            // Intentionally no observeTurnAssistantTextFromSessionContent here: delta bodies carry
            // only appended chars. Periodic full checkpoints keep the turn snapshot fresh.
            if (!this.socket.connected) {
                return createDisconnectedEphemeralSendOutcome(this.sessionConnectionEpoch);
            }
            this.socket.emit('transcript-stream-segment-delta', {
                sid: this.sessionId,
                message: {
                    localId,
                    messageRole: resolveAcpSessionMessageRole(normalizedBody),
                    ...(sidechainId ? { sidechainId } : {}),
                    tick: Math.max(1, Math.trunc(opts.tick)),
                    baseLength: Math.max(0, Math.trunc(opts.baseLength)),
                    content: payload,
                    createdAt,
                    updatedAt,
                },
            });
            return { accepted: true, epoch: this.sessionConnectionEpoch };
        } catch (error) {
            return {
                accepted: false,
                epoch: this.sessionConnectionEpoch,
                reason: {
                    code: 'local_failure',
                    error: serializeOutboundError(error),
                },
            };
        }
    }

    getEphemeralStreamConnectionEpoch(): number {
        return this.sessionConnectionEpoch;
    }

    sendUserTextMessage(text: string, opts?: { localId?: string; meta?: Record<string, unknown> }) {
        const content = this.buildUserTextMessageContent(text, opts?.meta);

        this.logSendWhileDisconnected('User text message', { length: text.length });
        const payload = this.buildOutboundSessionMessagePayload(content);
        const localId = typeof opts?.localId === 'string' && opts.localId.length > 0 ? opts.localId : randomUUID();
        const meta = opts?.meta ?? null;
        const metaSource = typeof (meta as any)?.source === 'string' ? String((meta as any).source) : null;
        const metaSentFrom = typeof (meta as any)?.sentFrom === 'string' ? String((meta as any).sentFrom) : null;
        const shouldSuppressAgentQueueEcho =
            metaSource === 'cli'
            || metaSentFrom === 'cli';
        if (shouldSuppressAgentQueueEcho) {
            // Prevent our own CLI-originating outbound user messages from being treated as inbound prompts
            // if/when the server echoes the transcript update back to this runner.
            this.markAgentQueueEchoSuppressedLocalId(localId);
        }
        this.commitSessionMessageBestEffort({
            message: payload,
            localId,
            sidechainId: null,
            messageRole: 'user',
            markAsUserMessage: true,
            logErrorMessage: '[SOCKET] Failed to commit user message (non-fatal)',
        });
    }

    async sendUserTextMessageCommitted(
        text: string,
        opts: { localId: string; meta?: Record<string, unknown>; provenance?: SessionTranscriptObservationProvenanceV1 },
    ): Promise<void> {
        const content = this.buildUserTextMessageContent(text, opts.meta);
        const payload = this.buildOutboundSessionMessagePayload(content);
        if (opts.provenance !== undefined) {
            const result = await this.sessionMutationOutbox.enqueueTranscriptMessage(createTranscriptMessageAppendMutation({
                sessionId: this.sessionId,
                localId: opts.localId,
                content: payload,
                sidechainId: null,
                messageRole: 'user',
                provenance: opts.provenance,
            }));
            if (!result.persisted) {
                throw new SessionMutationJournalAdmissionBlockedError(new Error('Session transcript journal is closed'));
            }
            return;
        }
        await this.enqueueMessageCommit('required', {
            operation: 'user-message-commit',
            details: {
                localId: opts.localId,
                requireCommit: true,
                connectionEpoch: this.userSocketSettingsConnectionEpoch,
            },
        }, () =>
            this.commitSessionMessage({
                message: payload,
                localId: opts.localId,
                sidechainId: null,
                messageRole: 'user',
                requireCommit: true,
                markAsUserMessage: true,
            }),
        );
    }

    /**
     * Called by a provider runner immediately before it releases the active turn on that turn's own
     * non-error result. Only the completed terminal of that same turn carries the contract to the
     * daemon; any other completion carries none and is never qualified as useful provider work.
     */
    markResultBoundTurnCompletion(contract: TurnCompletionContract): void {
        const turnId = this.sessionTurnLifecycle.getActiveTurnId();
        this.resultBoundTurnCompletion = turnId ? { turnId, contract } : null;
    }

    private acpPromptBoundaries = false;

    useAcpPromptBoundaries(): void {
        this.acpPromptBoundaries = true;
    }

    reportAcpTurnSettlement(turnId: string, stopReason?: StopReason): void {
        void this.notifyDaemonConnectedServiceTurnLifecycle(stopReason ? 'acp_prompt_completed' : 'acp_turn_settled', undefined, turnId, undefined, stopReason);
    }

    private async notifyDaemonConnectedServiceTurnLifecycle(
        event: 'prompt_or_steer' | 'task_started' | 'assistant_message_end' | 'turn_cancelled' | 'acp_prompt_completed' | 'acp_turn_settled',
        terminalStatus?: 'completed' | 'failed',
        turnId?: string,
        requestedAction?: PendingRequestedActionV1,
        acpPromptStopReason?: StopReason,
    ): Promise<ConnectedServiceTurnLifecycleResult | null> {
        if (!this.startedByDaemonProcess) return null;
        if (event === 'assistant_message_end' && terminalStatus === 'completed') {
            recordRuntimeAuthProviderCompletion(this.sessionId);
        }
        let lifecycleResult: ConnectedServiceTurnLifecycleResult | null = null;
        // Consume the mark at the terminal itself; it never outlives the turn it names.
        const boundCompletion = event === 'assistant_message_end' || event === 'turn_cancelled'
            ? this.resultBoundTurnCompletion
            : null;
        if (event === 'assistant_message_end' || event === 'turn_cancelled') this.resultBoundTurnCompletion = null;
        const nativeProviderSource = nativeProviderSourceFromMetadata(this.getMetadataSnapshot());
        const notify = async (): Promise<void> => {
            try {
                const body = {
                    sessionId: this.sessionId,
                    event,
                    ...(terminalStatus ? { terminalStatus } : {}),
                    ...(acpPromptStopReason ? { acpPromptStopReason } : {}),
                    ...(turnId ? { turnId } : {}),
                    ...(requestedAction
                        ? {
                            requestedAction,
                            // Sample runner-local custody inside the serialized operation,
                            // immediately before the predecessor daemon boundary.
                            activeTurnId: this.sessionTurnLifecycle.getActiveTurnId(),
                        }
                        : {}),
                };
                // Only the completed terminal of the exact turn the runner marked carries the contract.
                const turnCompletionContract = event === 'assistant_message_end' && terminalStatus === 'completed'
                    && turnId !== undefined && boundCompletion?.turnId === turnId
                    ? boundCompletion.contract
                    : undefined;
                const options = {
                    ...(nativeProviderSource ? { nativeProviderSource } : {}),
                    ...(turnCompletionContract ? { turnCompletionContract } : {}),
                    ...(this.acpPromptBoundaries ? { runnerBoundarySource: 'acp' as const } : {}),
                };
                const result = Object.keys(options).length > 0
                    ? await notifyDaemonConnectedServiceTurnLifecycle(body, options)
                    : await notifyDaemonConnectedServiceTurnLifecycle(body);
                const parsedResult = ConnectedServiceTurnLifecycleResultSchema.safeParse(result);
                if (parsedResult.success) {
                    lifecycleResult = parsedResult.data;
                    return;
                }
                const resultError =
                    result
                    && typeof result === 'object'
                    && 'error' in result
                    && typeof result.error === 'string'
                        ? result.error
                        : 'connected_service_turn_lifecycle_invalid_response';
                if (resultError) {
                    logger.debug('[SESSION CLIENT] Failed to notify daemon connected-service turn lifecycle (non-fatal)', {
                        sessionId: this.sessionId,
                        event,
                        error: resultError,
                    });
                }
            } catch (error) {
                logger.debug('[SESSION CLIENT] Connected-service turn lifecycle notify threw (non-fatal)', {
                    sessionId: this.sessionId,
                    event,
                    error: serializeAxiosErrorForLog(error),
                });
            }
        };
        const pending = this.daemonTurnLifecycleNotifyTail.then(notify, notify);
        this.daemonTurnLifecycleNotifyTail = pending;
        await pending;
        return lifecycleResult;
    }

    async enqueueSessionUserMessage(params: Readonly<{
        text: string;
        localId?: string;
        meta?: Record<string, unknown>;
        requestedAction?: PendingRequestedActionV1;
        inputOrigin?: 'explicit_user' | 'session_generated';
        firstInput?: Readonly<{ signal?: AbortSignal }>;
    }>): Promise<Readonly<{
        providerAcceptancePending?: boolean;
        recoveryBlocked?: Exclude<ExplicitUserRecoveryDecision, Readonly<{ status: 'ready' }>>;
    }> | void> {
        const text = String(params.text ?? '');
        if (text.length === 0) return;
        if (params.localId !== undefined && readPendingLocalId(params.localId) === null) {
            throw new Error('Pending localId must not be blank');
        }
        const localId = readPendingLocalId(params.localId) ?? randomUUID();
        const firstInputSignal = params.firstInput
            ? (params.firstInput.signal
                ? AbortSignal.any([this.runtimeTerminationAbortController.signal, params.firstInput.signal])
                : this.runtimeTerminationAbortController.signal)
            : undefined;
        firstInputSignal?.throwIfAborted();

        const rawMeta: Record<string, unknown> = params.meta && typeof params.meta === 'object' ? { ...params.meta } : {};
        const normalizedPayload = normalizeAgentPromptPayload({ text, meta: rawMeta });
        const meta: Record<string, unknown> = normalizedPayload.meta && typeof normalizedPayload.meta === 'object'
            ? { ...normalizedPayload.meta }
            : {};
        if (typeof meta.source !== 'string' || meta.source.trim().length === 0) {
            meta.source = 'ui';
        }
        if (typeof meta.sentFrom !== 'string' || meta.sentFrom.trim().length === 0) {
            meta.sentFrom = 'ui';
        }

        if (params.inputOrigin !== 'session_generated') {
            const recoveryDecision = await this.revalidateUsageLimitRecoveryForExplicitUserPrompt(localId);
            if (recoveryDecision.status !== 'ready') {
                return { recoveryBlocked: recoveryDecision };
            }
        }

        const providerAcceptancePending = this.isCurrentPendingInputServerContract();
        await this.enqueueProviderAcceptedUserPrompt({
            text,
            localId,
            meta,
            requestedAction: params.requestedAction ?? { v: 1, kind: 'enqueue' },
            ...(firstInputSignal ? { firstInputSignal } : {}),
        });
        if (providerAcceptancePending) {
            return { providerAcceptancePending: true };
        }
    }

    async enqueueAgentMessageCommitted(
        provider: ACPProvider,
        body: ACPMessageData,
        opts: StreamedTranscriptEnqueueOptions,
    ): Promise<Readonly<{ persisted: boolean; delivered: boolean }>> {
        const { normalizedBody, content, localId, sidechainId } = this.prepareAcpAgentMessage({
            provider,
            body,
            meta: opts?.meta,
            localId: opts.localId,
        });

        if (shouldTraceAcpMessageType(normalizedBody.type)) {
            recordAcpToolTraceEventIfNeeded({ sessionId: this.sessionId, provider, body: normalizedBody, localId });
        }

        const payload = this.buildOutboundSessionMessagePayload(content);
        const streamSegmentMeta = opts.meta?.happierStreamSegmentV1;
        const metaRecord = streamSegmentMeta && typeof streamSegmentMeta === 'object'
            ? streamSegmentMeta as Record<string, unknown>
            : null;
        const createdAt =
            metaRecord && typeof metaRecord.startedAtMs === 'number' && Number.isFinite(metaRecord.startedAtMs)
                ? Math.max(0, Math.trunc(metaRecord.startedAtMs))
                : Date.now();
        const updatedAt =
            metaRecord && typeof metaRecord.updatedAtMs === 'number' && Number.isFinite(metaRecord.updatedAtMs)
                ? Math.max(createdAt, Math.trunc(metaRecord.updatedAtMs))
                : createdAt;
        const provenance = SessionTranscriptObservationProvenanceV1Schema.parse(opts.provenance);
        const awaitDelivery = opts.awaitDelivery !== false;
        const turnToken = this.turnAssistantTextSnapshotStore.getActiveTurnToken();
        const result = await this.sessionMutationOutbox.enqueueTranscriptMessage(createTranscriptMessageAppendMutation({
            sessionId: this.sessionId,
            localId,
            content: payload,
            sidechainId,
            messageRole: resolveAcpSessionMessageRole(normalizedBody),
            createdAt,
            updatedAt,
            provenance,
        }), { awaitDelivery });
        if (turnToken && (awaitDelivery ? result.delivered : result.persisted)) {
            this.observeTurnAssistantTextFromSessionContent(content, {
                source: awaitDelivery ? 'committed' : 'admitted',
                turnToken,
                observedAtMs: updatedAt,
                localId,
                sidechainId,
                provider,
            });
        }
        return result;
    }

    async sendAgentMessageCommitted(
        provider: ACPProvider,
        body: ACPMessageData,
        opts: { localId: string; meta?: Record<string, unknown>; provenance?: SessionTranscriptObservationProvenanceV1 },
    ): Promise<void> {
        // Explicit observation provenance opts into durable journal custody. Callers without
        // provenance retain the required remote-acknowledgement contract below.
        if (opts.provenance !== undefined) {
            const result = await this.enqueueAgentMessageCommitted(provider, body, { ...opts, provenance: opts.provenance });
            if (!result.persisted) {
                throw new SessionMutationJournalAdmissionBlockedError(new Error('Session transcript journal is closed'));
            }
            return;
        }
        const { normalizedBody, content, localId, sidechainId } = this.prepareAcpAgentMessage({
            provider,
            body,
            meta: opts?.meta,
            localId: opts.localId,
        });

        if (shouldTraceAcpMessageType(normalizedBody.type)) {
            recordAcpToolTraceEventIfNeeded({ sessionId: this.sessionId, provider, body: normalizedBody, localId });
        }

        const payload = this.buildOutboundSessionMessagePayload(content);
        const commitResult = await this.enqueueMessageCommit('required', {
            operation: 'agent-message-commit',
            details: {
                localId,
                provider,
                messageType: normalizedBody.type,
                requireCommit: true,
                connectionEpoch: this.userSocketSettingsConnectionEpoch,
            },
        }, () =>
            this.commitSessionMessage({ message: payload, localId, sidechainId, messageRole: resolveAcpSessionMessageRole(normalizedBody), requireCommit: true }),
        );
        this.observeTurnAssistantTextFromSessionContent(content, {
            source: 'committed',
            seq: commitResult?.seq ?? null,
            localId,
            sidechainId,
            provider,
        });
    }

    async sendAgentMessageCommittedExact(
        provider: ACPProvider,
        body: ACPMessageData,
        opts: { localId: string; meta?: Record<string, unknown> },
    ): Promise<SessionMessageCommitResult> {
        const requestedLocalId = requireExactCommitLocalId(opts?.localId);
        const { normalizedBody, content, localId, sidechainId } = this.prepareAcpAgentMessage({
            provider,
            body,
            meta: opts?.meta,
            localId: requestedLocalId,
        });

        if (shouldTraceAcpMessageType(normalizedBody.type)) {
            recordAcpToolTraceEventIfNeeded({ sessionId: this.sessionId, provider, body: normalizedBody, localId });
        }

        const result = requireExactCommitResult(await this.enqueueMessageCommit('required', {
            operation: 'agent-message-exact-commit',
            details: {
                localId,
                provider,
                messageType: normalizedBody.type,
                requireCommit: true,
                connectionEpoch: this.userSocketSettingsConnectionEpoch,
            },
        }, () =>
            this.commitSessionMessage({
                message: this.buildOutboundSessionMessagePayload(content),
                localId,
                sidechainId,
                messageRole: resolveAcpSessionMessageRole(normalizedBody),
                requireCommit: true,
                requireWriteDisposition: true,
            }),
        ), localId);
        this.observeTurnAssistantTextFromSessionContent(content, {
            source: 'committed',
            seq: result.seq,
            localId,
            sidechainId,
            provider,
        });
        return result;
    }

    async fetchRecentTranscriptTextItemsForAcpImport(opts?: { take?: number }): Promise<Array<{ role: 'user' | 'agent'; text: string }>> {
        const request = () => fetchRecentTranscriptTextItemsForAcpImportFromServer({
            token: this.token,
            sessionId: this.sessionId,
            encryptionKey: this.encryptionKey,
            encryptionVariant: this.encryptionVariant,
            take: opts?.take,
        });
        const supervisor = this.sessionConnectionSupervisor;
        if (!supervisor) {
            return request();
        }
        return runSupervisedRequest({
            supervisor,
            requireAuth: true,
            requireOnline: false,
            request,
        });
    }

    async fetchCommittedTranscriptIdentitySnapshot(opts?: { sidechainId: string }): Promise<CommittedTranscriptIdentitySnapshot> {
        const request = async (): Promise<CommittedTranscriptIdentitySnapshot> => {
            const rows: Array<CommittedTranscriptIdentitySnapshot['rows'][number]> = [];
            let complete = true;
            let beforeSeq: number | undefined;
            for (;;) {
                const page = await fetchEncryptedTranscriptMessagesPage({
                    token: this.token, sessionId: this.sessionId, limit: 500,
                    ...(beforeSeq !== undefined ? { beforeSeq } : {}),
                    scope: opts ? 'all' : 'main', roles: ['user', 'agent'],
                });
                for (const row of page.messages) {
                    const stored = SessionMessageContentSchema.safeParse(row.content);
                    if (!stored.success) { complete = false; continue; }
                    let decoded: unknown;
                    try { decoded = this.decodeStoredSessionMessageContent(stored.data); }
                    catch { complete = false; continue; }
                    if (!decoded || typeof decoded !== 'object' || Array.isArray(decoded)) { complete = false; continue; }
                    const item = extractSemanticTranscriptItemFromDecryptedPayload({
                        decrypted: decoded, row, index: rows.length,
                        options: { mode: 'transcript', transcriptRoles: ['user', 'assistant'] },
                    }).item;
                    if (!item || (item.role !== 'user' && item.role !== 'assistant')) continue;
                    const payload = decoded as Record<string, unknown>;
                    const meta = payload.meta && typeof payload.meta === 'object' && !Array.isArray(payload.meta)
                        ? payload.meta as Record<string, unknown> : null;
                    const sidechainId = readTranscriptSidechainId(row.sidechainId, decoded);
                    if (opts ? sidechainId !== opts.sidechainId : sidechainId !== null) continue;
                    rows.push({ localId: readNonBlankOpaqueIdentifier(row.localId), role: item.role === 'user' ? 'user' : 'agent',
                        ...(item.provider ? { provider: item.provider } : {}), meta });
                }
                if (!page.hasMore) break;
                if (page.messages.length === 0 || page.nextBeforeSeq === null
                    || (beforeSeq !== undefined && page.nextBeforeSeq >= beforeSeq)) {
                    complete = false;
                    break;
                }
                beforeSeq = page.nextBeforeSeq;
            }
            return { rows, complete };
        };
        return this.sessionConnectionSupervisor
            ? runSupervisedRequest({ supervisor: this.sessionConnectionSupervisor, requireAuth: true, requireOnline: false, request })
            : request();
    }

    async fetchCommittedClaudeJsonlMessageBaseline(opts?: { take?: number }): Promise<CommittedClaudeJsonlMessageBaseline> {
        const take = typeof opts?.take === 'number' && Number.isFinite(opts.take) && opts.take > 0
            ? Math.trunc(opts.take)
            : 5_000;
        const request = async (): Promise<CommittedClaudeJsonlMessageBaseline> => {
            const keys = new Set(this.pendingClaudeJsonlConsumedKeysByLocalId.values());
            let remaining = take;
            let beforeSeq: number | undefined;
            let complete = true;
            let oldestCoveredAtMs: number | null = null;
            const observeRowCoverage = (createdAt: unknown): void => {
                const createdAtMs = typeof createdAt === 'number' && Number.isFinite(createdAt)
                    ? createdAt
                    : typeof createdAt === 'string'
                        ? Date.parse(createdAt)
                        : Number.NaN;
                if (!Number.isFinite(createdAtMs)) return;
                if (oldestCoveredAtMs === null || createdAtMs < oldestCoveredAtMs) {
                    oldestCoveredAtMs = createdAtMs;
                }
            };
            while (remaining > 0) {
                const page = await fetchEncryptedTranscriptMessagesPage({
                    token: this.token,
                    sessionId: this.sessionId,
                    limit: Math.min(500, remaining),
                    ...(typeof beforeSeq === 'number' ? { beforeSeq } : {}),
                    scope: 'all',
                    roles: ['user', 'agent', 'event'],
                });
                for (const row of page.messages) {
                    observeRowCoverage(row.createdAt);
                    const keyFromLocalId = typeof row.localId === 'string'
                        ? extractClaudeJsonlMessageKeyFromLocalId(row.localId)
                        : null;
                    if (typeof row.localId === 'string' && keyFromLocalId) {
                        keys.add(keyFromLocalId);
                        this.pendingClaudeJsonlConsumedKeysByLocalId.delete(row.localId);
                        continue;
                    }
                    const parsedContent = SessionMessageContentSchema.safeParse(row.content);
                    if (!parsedContent.success) continue;
                    try {
                        const decoded = this.decodeStoredSessionMessageContent(parsedContent.data);
                        const keyFromContent = extractClaudeJsonlMessageKeyFromSessionContent(decoded);
                        if (keyFromContent) keys.add(keyFromContent);
                    } catch (error) {
                        logger.debug('[API] Failed to decode committed Claude transcript row for resume dedupe', {
                            seq: row.seq,
                            error: serializeAxiosErrorForLog(error),
                        });
                    }
                }
                remaining -= page.messages.length;
                if (!page.hasMore || page.nextBeforeSeq === null || page.messages.length === 0) break;
                if (remaining <= 0) {
                    // The take budget ran out while the server still had older rows: the baseline
                    // window is PARTIAL, and rows older than `oldestCoveredAtMs` cannot be proven
                    // uncommitted (Lane N4).
                    complete = false;
                    break;
                }
                beforeSeq = page.nextBeforeSeq;
            }
            return { keys, complete, oldestCoveredAtMs };
        };
        const supervisor = this.sessionConnectionSupervisor;
        if (!supervisor) {
            return request();
        }
        return runSupervisedRequest({
            supervisor,
            requireAuth: true,
            requireOnline: false,
            request,
        });
    }

    async fetchLatestUserPermissionIntentFromTranscript(opts?: { take?: number }): Promise<{ intent: import('../types').PermissionMode; updatedAt: number } | null> {
        const request = () => fetchLatestUserPermissionIntentFromEncryptedTranscript({
            token: this.token,
            sessionId: this.sessionId,
            encryptionKey: this.encryptionKey,
            encryptionVariant: this.encryptionVariant,
            sessionEncryptionMode: this.sessionEncryptionMode,
            take: opts?.take,
        });
        const supervisor = this.sessionConnectionSupervisor;
        if (!supervisor) {
            return request();
        }
        return runSupervisedRequest({
            supervisor,
            requireAuth: true,
            requireOnline: false,
            request,
        });
    }

    sendSessionEvent(event: SessionEventMessage, id?: string) {
        const content = buildSessionEventContent(event, id ?? randomUUID());

        this.logSendWhileDisconnected('session event', { eventType: event.type });

        const payload = this.buildOutboundSessionMessagePayload(content);
        // A caller-supplied event id is also the transcript insertion identity,
        // making retry delivery idempotent at the existing message boundary.
        const localId = id ?? randomUUID();
        this.commitSessionMessageBestEffort({
            message: payload,
            localId,
            sidechainId: null,
            messageRole: resolveSessionEventMessageRole(),
            sessionEventType: event.type === 'ready' ? 'ready' : undefined,
            logErrorMessage: '[SOCKET] Failed to commit session event (non-fatal)',
        });
    }

    async enqueueSessionEvent(event: SessionEventMessage, id: string = randomUUID()): Promise<void> {
        await this.enqueueMessageCommit('required', {
            operation: 'session-event-admission',
            details: { localId: id, eventType: event.type },
        }, async () => {
            const result = await this.sessionMutationOutbox.enqueueTranscriptMessage(createTranscriptMessageAppendMutation({
                sessionId: this.sessionId,
                localId: id,
                content: this.buildOutboundSessionMessagePayload(buildSessionEventContent(event, id)),
                messageRole: resolveSessionEventMessageRole(),
                sessionEventType: event.type === 'ready' ? 'ready' : undefined,
                provenance: { kind: 'non_dependent', source: 'external' },
            }), { awaitDelivery: false });
            if (!result.persisted) throw new Error('Session event did not reach durable transcript custody');
        });
    }

    /** Durable-journal failures surface in the session; the outbox owns when they are reported. */
    private reportDurableMutationDeliveryIssue(issue: SessionMutationDeliveryIssue): void {
        const [first] = issue.mutations;
        const single = issue.mutations.length === 1;
        const permissionOnly = issue.mutations.every((mutation) => mutation.mutationKind === 'agent_state_request_settlement');
        const transcriptOnly = issue.mutations.every((mutation) => mutation.mutationKind === 'transcript_message_append');
        const subject = permissionOnly
            ? (single ? 'A permission decision' : 'Some permission decisions')
            : transcriptOnly
                ? (single ? 'A transcript entry' : 'Some transcript entries')
                : (single ? 'A session update' : 'Some session updates');
        const cause = issue.mutations.every((mutation) => mutation.reason === 'agent_state_too_large')
            ? ' because this session\'s agent state exceeds the relay size limit'
            : '';
        const message = issue.disposition === 'dropped'
            ? `${subject} could not be saved${cause}.${permissionOnly ? '' : ' Parts of this session may be missing.'}`
            : `${subject} keeps failing to save${cause}. New messages from this session may be delayed.`;
        for (const mutation of issue.mutations) {
            logger.infoFile('[API] session_mutation_delivery_issue_reported', {
                sessionId: this.sessionId,
                disposition: issue.disposition,
                ...mutation,
            });
        }
        this.sendSessionEvent({ type: 'message', message }, `session-mutation-issue:${issue.disposition}:${first.mutationId}`);
    }

    async sendSessionEventCommitted(
        event: SessionEventMessage,
        opts: { localId: string },
    ): Promise<SessionMessageCommitResult> {
        const localId = requireExactCommitLocalId(opts?.localId);
        const content = buildSessionEventContent(event, localId);

        this.logSendWhileDisconnected('session event', { eventType: event.type });

        return requireExactCommitResult(await this.enqueueMessageCommit('required', {
            operation: 'session-event-commit',
            details: {
                localId,
                eventType: event.type,
                requireCommit: true,
                connectionEpoch: this.userSocketSettingsConnectionEpoch,
            },
        }, () =>
            this.commitSessionMessage({
                message: this.buildOutboundSessionMessagePayload(content),
                localId,
                sidechainId: null,
                messageRole: resolveSessionEventMessageRole(),
                sessionEventType: event.type === 'ready' ? 'ready' : undefined,
                requireCommit: true,
                requireWriteDisposition: true,
            }),
        ), localId);
    }

    /**
     * Send a ping message to keep the connection alive
     */
    keepAlive(thinking: boolean, mode: SessionAliveMode) {
        if (process.env.DEBUG) { // too verbose for production
            logger.debug(`[API] Sending keep alive message: ${thinking}`);
        }
        const effectiveThinking = this.resolveKeepAliveThinkingWithTerminalGuard(thinking, Date.now());
        this.latestSessionPresence = { thinking: effectiveThinking, mode };
        const payload = this.createSessionAlivePayload(this.latestSessionPresence);
        this.emit('local-presence', { thinking: effectiveThinking, mode });

        if (effectiveThinking) {
            void this.sessionTurnLifecycle.touchActiveTurn({ observedAt: payload.time }).catch((error) => {
                logger.debug('[API] Failed to touch active session turn from keepalive (non-fatal)', {
                    error: serializeAxiosErrorForLog(error),
                });
            });
        }

        // Presence remains reliable for an open canonical turn even when the provider's foreground
        // thinking projection is idle (for example while Codex subagents/background work continue).
        // This changes only transport reliability: the original thinking value stays authoritative.
        this.emitSessionAlive(payload, { volatileWhenIdle: true });
    }

    /**
     * Enforce the invariant that a terminal turn status wins over a latched `thinking=true`
     * keepalive. If a runtime path ever fails to reset `thinking` after the turn terminated,
     * the 2s keepalive would republish thinking=true with fresh timestamps forever — the
     * "stuck working/online" signature. This bounds that: a terminal-status-with-latched-thinking
     * that persists past the guard window self-heals to idle (one-shot telemetry). A short window
     * is tolerated because a fresh turn flips `thinking` before its status update lands.
     */
    private resolveKeepAliveThinkingWithTerminalGuard(thinking: boolean, nowMs: number): boolean {
        if (!thinking) {
            this.thinkingLatchTerminalSinceMs = null;
            this.reportedStuckThinkingSelfHeal = false;
            return false;
        }
        if (
            this.latestTurnStatus === undefined
            || isActiveLatestTurnStatus(this.latestTurnStatus)
            || (
                this.sessionTurnLifecycle.hasActiveTurn()
                && !this.hasStaleLocalActiveTurnWithoutProgress(nowMs)
            )
        ) {
            this.thinkingLatchTerminalSinceMs = null;
            return true;
        }
        if (this.thinkingLatchTerminalSinceMs === null) {
            this.thinkingLatchTerminalSinceMs = nowMs;
            return true;
        }
        const latchedForMs = nowMs - this.thinkingLatchTerminalSinceMs;
        if (latchedForMs < STUCK_THINKING_TERMINAL_KEEPALIVE_GUARD_MS) {
            return true;
        }
        if (!this.reportedStuckThinkingSelfHeal) {
            this.reportedStuckThinkingSelfHeal = true;
            logger.info('[API] Self-healing stuck thinking keepalive: latched thinking against a terminal turn status', {
                sid: this.sessionId,
                latestTurnStatus: this.latestTurnStatus ?? null,
                latchedForMs,
            });
        }
        return false;
    }

    private createSessionAlivePayload(presence: SessionPresenceSnapshot): SessionAlivePayload {
        const payload: SessionAlivePayload = {
            sid: this.sessionId,
            time: Date.now(),
            thinking: presence.thinking,
            mode: presence.mode,
        };
        if (this.latestTurnStatus !== undefined && this.latestTurnStatus !== null) {
            return {
                ...payload,
                latestTurnStatus: this.latestTurnStatus,
                latestTurnStatusObservedAt: this.latestTurnStatusObservedAtMs ?? payload.time,
            };
        }
        return payload;
    }

    private emitSessionAlive(
        payload: SessionAlivePayload,
        options: Readonly<{ volatileWhenIdle: boolean }>,
    ): boolean {
        if ((this.socket as Socket<ServerToClientEvents, ClientToServerEvents> | undefined)?.connected !== true) {
            return false;
        }

        if (
            payload.thinking
            || isActiveLatestTurnStatus(payload.latestTurnStatus)
            || !options.volatileWhenIdle
        ) {
            this.socket.emit('session-alive', payload);
            return true;
        }

        const volatileEmit = (this.socket as any)?.volatile?.emit;
        if (typeof volatileEmit === 'function') {
            volatileEmit.call((this.socket as any).volatile, 'session-alive', payload);
            return true;
        }

        this.socket.emit('session-alive', payload);
        return true;
    }

    private replayLatestSessionPresenceAfterReconnect(): boolean {
        return this.emitSessionAlive(this.createSessionAlivePayload(this.latestSessionPresence), {
            volatileWhenIdle: false,
        });
    }

    private reassertSessionPresenceAfterReconnect(): void {
        this.clearReconnectPresenceReassertTimer();
        this.replayLatestSessionPresenceAfterReconnect();
        this.reconnectPresenceReassertTimer = setTimeout(() => {
            this.reconnectPresenceReassertTimer = null;
            if (this.closed) return;
            this.replayLatestSessionPresenceAfterReconnect();
        }, SESSION_PRESENCE_RECONNECT_REASSERT_DELAY_MS);
        this.reconnectPresenceReassertTimer.unref?.();
    }

    private clearReconnectPresenceReassertTimer(): void {
        if (!this.reconnectPresenceReassertTimer) return;
        clearTimeout(this.reconnectPresenceReassertTimer);
        this.reconnectPresenceReassertTimer = null;
    }

    /**
     * Whether the canonical session turn lifecycle currently has an open (non-terminal) turn.
     * Used by terminal-runtime arbiters to bound their own turn-state heuristics (Lane N2).
     */
    hasActiveCanonicalTurn(): boolean {
        return this.sessionTurnLifecycle.hasActiveTurn();
    }

    /**
     * Send session death message
     */
    sendSessionDeath(): Promise<void> {
        this.trackSessionTurnWrite(
            this.sessionTurnLifecycle.endSession(),
            { latestTurnStatus: 'cancelled' },
        );
        return Promise.resolve();
    }

    private async closeRegisteredRuntimeActivityPublisher(): Promise<void> {
        await this.sessionMutationOutbox.flush('flush');
        if (!this.socket.connected) return;
        const request = SessionRuntimeActivityCloseRequestSchema.parse({ sessionId: this.sessionId });
        let raw: unknown;
        try {
            raw = await emitSocketWithAck({
                socket: this.socket as any,
                event: SESSION_RUNTIME_ACTIVITY_CLOSE_EVENT,
                payload: request,
            });
        } catch (error) {
            try {
                const authoritativeSession = await fetchSessionByIdCompat({
                    token: this.token,
                    sessionId: this.sessionId,
                    reason: 'legacy-compat-proof',
                });
                if (authoritativeSession?.active === false) return;
            } catch {
                // Preserve the socket close failure when the authoritative read is unavailable.
            }
            throw error;
        }
        const acknowledgement = SessionRuntimeActivityCloseAckSchema.safeParse(raw);
        if (!acknowledgement.success
            || ('sessionId' in acknowledgement.data && acknowledgement.data.sessionId !== this.sessionId)) {
            throw new Error('Runtime Activity clean-close acknowledgement is invalid');
        }
        if (acknowledgement.data.status !== 'closed'
            && acknowledgement.data.status !== 'already_inactive') {
            throw new Error(`Runtime Activity clean-close was not confirmed (${acknowledgement.data.status})`);
        }
    }

    /** Claude can publish several observations for one inference. The relay upserts by report key. */
    private sendUsageData(usage: Usage, inferenceId: string, model?: string) {
        // Calculate total tokens
        const totalTokens = usage.input_tokens + usage.output_tokens + (usage.cache_creation_input_tokens || 0) + (usage.cache_read_input_tokens || 0);

        const costs = calculateCost(usage, model);

        // Transform Claude usage format to backend expected format
        const usageReport = {
            key: `claude-inference:${createHash('sha256').update(inferenceId).digest('hex')}`,
            sessionId: this.sessionId,
            tokens: {
                total: totalTokens,
                input: usage.input_tokens,
                output: usage.output_tokens,
                cache_creation: usage.cache_creation_input_tokens || 0,
                cache_read: usage.cache_read_input_tokens || 0
            },
            cost: {
                total: costs.total,
                input: costs.input,
                output: costs.output
            }
        }
        logger.debugLargeJson('[SOCKET] Sending usage data:', usageReport)
        if (!this.socket.connected) {
            return;
        }
        this.socket.emit('usage-report', usageReport);
    }

    /**
     * Update session metadata
     * @param handler - Handler function that returns the updated metadata
     */
    private isCurrentPendingInputServerContract(): boolean {
        return supportsPendingInputV1(this.sessionSyncPendingInputServerContract);
    }

    private normalizeProviderAcceptedUserMessageLocalIds(localIds: readonly string[] | null | undefined): string[] {
        const seen = new Set<string>();
        const normalized: string[] = [];
        for (const value of localIds ?? []) {
            const localId = readPendingLocalId(value);
            if (!localId || seen.has(localId)) continue;
            seen.add(localId);
            normalized.push(localId);
        }
        return normalized;
    }

    private ensureCanonicalPendingTurnPublication(localId: string) {
        const claim = this.canonicalPendingDeliveryByLocalId.get(localId);
        if (!claim) return null;
        if (claim.turnPublication) return claim.turnPublication;
        const turnPublication = { turnId: null as string | null, published: false };
        this.canonicalPendingDeliveryByLocalId.set(localId, { ...claim, turnPublication });
        return turnPublication;
    }

    /**
     * Bind one provider-owned exact-input evidence producer to this live session generation.
     * Rebinding fences every older observer, so a replaced runtime cannot settle current Queue
     * custody even when its final callback arrives late.
     */
    bindProviderInputOutcomeProducer(
        producer: SessionProviderInputOutcomeProducer,
    ): SessionProviderInputOutcomeObserver {
        const currentProviderId = resolveSessionCatalogAgentId(this.metadata);
        const mode = readNonBlankOpaqueIdentifier(producer.mode);
        const refusal = ((): ProviderInputOutcomeBindRefusal | null => {
            if (producer.providerId !== currentProviderId) {
                return { kind: 'producer_agent_differs_from_session_agent', sessionAgentId: currentProviderId };
            }
            if (mode === null) return { kind: 'producer_mode_missing' };
            if (typeof producer.matchesCurrentSession !== 'function') return { kind: 'producer_runtime_check_missing' };
            try {
                return producer.matchesCurrentSession({ metadata: this.metadata })
                    ? null
                    : { kind: 'producer_runtime_not_current' };
            } catch (error) {
                return { kind: 'producer_runtime_check_threw', error };
            }
        })();
        if (refusal || !mode) {
            // Without a bound producer no delivery is ever confirmed, so every delivered message
            // times out and is re-offered. Say why, so that loop has a visible cause.
            logger.infoFile('[pendingQueue] provider input outcome producer not bound', {
                sessionId: this.sessionId,
                producerAgentId: producer.providerId,
                producerMode: producer.mode,
                refusal,
            });
            return () => {};
        }

        // Only a valid canonical producer may advance the generation. Invalid bind attempts must
        // not fence the currently active runtime observer.
        const generation = ++this.providerInputOutcomeProducerGeneration;
        // Exact synchronous transfers (parked startup) precede disposal of the old producer.
        queueMicrotask(() => {
            for (const claim of this.canonicalPendingDeliveryByLocalId.values()) {
                if (claim.producerGeneration > 0 && claim.producerGeneration < generation
                    && (claim.custody?.submitted || claim.custodyObserved)) claim.custody?.dispose();
            }
        });
        this.clearPendingDiscoveryTimer();
        this.pendingDiscoveryProducer = { generation, producer };
        this.recheckHeldProviderClaims();
        this.clearPendingReofferTimer();
        this.schedulePendingReoffer();
        this.pendingDiscoveryReadFailed = false;
        this.pendingDiscoveryDelayMs = PENDING_DISCOVERY_BASE_DELAY_MS;
        this.schedulePendingDiscovery();
        this.reofferAcceptedCanonicalPendingDeliveries();

        return (outcome) => {
            if (
                this.closed
                || this.runtimeTerminationStarted
                || generation !== this.providerInputOutcomeProducerGeneration
            ) {
                return;
            }
            this.observeProviderInputOutcome(
                outcome,
                { providerId: producer.providerId, mode, transcriptCommitOrder: producer.transcriptCommitOrder },
                generation,
            );
        };
    }

    /**
     * Apply a provider outcome to its exact localId and, when that localId carried a batch, to
     * each rider in the same input. The binding lasts until the carrier's own custody ends, so
     * the carrier's turn binding still reaches the riders after acceptance, and an outcome the
     * per-row handler ignores leaves it in place; per-row outcomes are monotonic, so a repeat is
     * harmless.
     */
    private observeProviderInputOutcome(
        outcome: SessionProviderInputOutcome,
        producer: Pick<SessionProviderInputOutcomeProducer, 'providerId' | 'mode' | 'transcriptCommitOrder'>,
        producerGeneration: number,
    ): void {
        const carrierLocalId = readPendingLocalId(outcome.localId);
        const riderLocalIds = carrierLocalId ? this.pendingBatchRiderLocalIdsByCarrier.get(carrierLocalId) : undefined;
        this.observeProviderInputOutcomeForLocalId(outcome, producer, producerGeneration);
        for (const riderLocalId of riderLocalIds ?? []) {
            this.observeProviderInputOutcomeForLocalId({ ...outcome, localId: riderLocalId }, producer, producerGeneration);
        }
    }

    /** Exact accepted/rejected outcomes are terminal and monotonic per Queue localId. */
    private observeProviderInputOutcomeForLocalId(
        outcome: SessionProviderInputOutcome,
        producer: Pick<SessionProviderInputOutcomeProducer, 'providerId' | 'mode' | 'transcriptCommitOrder'>,
        producerGeneration: number,
    ): void {
        const localId = readPendingLocalId(outcome.localId);
        if (!localId) return;
        const reportAcceptedHandoff = (stage: 'accepted_observed' | 'canonical_custody_absent' | 'authority_unavailable' | 'settlement_admitted'): void => {
            if (outcome.kind !== 'accepted') return;
            try {
                const sentAtMs = this.canonicalPendingDeliveryByLocalId.get(localId)?.sentAtMs;
                logger.infoFile('[pendingQueue] provider acceptance handoff', {
                    sessionId: this.sessionId,
                    localId,
                    stage,
                    // The send time in the form the queued-message envelope gives it, so delivery delay can be
                    // measured from the runner log for every provider kind.
                    ...(sentAtMs === undefined ? {} : { sent_at: new Date(sentAtMs).toISOString() }),
                    canonicalCustody: this.canonicalPendingDeliveryByLocalId.has(localId),
                    producerGeneration,
                    sessionConnectionEpoch: this.sessionConnectionEpoch,
                    providerId: producer.providerId,
                    providerMode: producer.mode,
                });
            } catch {
                // Diagnostics never own acceptance, custody or settlement admission.
            }
        };
        reportAcceptedHandoff('accepted_observed');

        for (const trackedLocalId of this.providerInputTerminalOutcomeByLocalId.keys()) {
            if (!this.canonicalPendingDeliveryByLocalId.has(trackedLocalId)) {
                this.providerInputTerminalOutcomeByLocalId.delete(trackedLocalId);
                this.providerInputAcceptedTurnIdByLocalId.delete(trackedLocalId);
                this.providerInputRejectedReasonByLocalId.delete(trackedLocalId);
            }
        }
        for (const trackedLocalId of this.providerInputUncertainLocalIds) {
            if (!this.canonicalPendingDeliveryByLocalId.has(trackedLocalId)) {
                this.providerInputUncertainLocalIds.delete(trackedLocalId);
            }
        }

        // A runner may select its first prompt before binding. Only an exact custody
        // observation transfers a queued claim across generations, never a bind alone.
        if (outcome.kind === 'custody_observed') {
            const claim = this.canonicalPendingDeliveryByLocalId.get(localId);
            if (claim && this.canDispatchPendingProviderInput(localId)) {
                this.canonicalPendingDeliveryByLocalId.set(localId, { ...claim, producerGeneration, custodyObserved: true });
            }
            return;
        }
        if (outcome.kind === 'effect_may_have_occurred') {
            logger.debug('[pendingQueue] observed nonterminal provider-input outcome', {
                sessionId: this.sessionId,
                providerId: producer.providerId,
                providerMode: producer.mode,
                localId,
                outcomeKind: outcome.kind,
            });
            if (this.providerInputUncertainLocalIds.has(localId)) return;
            this.providerInputUncertainLocalIds.add(localId);
            void this.blockPendingMessageDelivery({
                localIds: [localId],
                reason: 'delivery_outcome_uncertain',
            });
            return;
        }

        if (
            outcome.kind === 'rejected_before_effect'
            && !isSessionProviderInputRejectedBeforeEffectReason(outcome.reason)
        ) {
            logger.warn('[pendingQueue] ignored invalid pre-effect provider rejection reason', {
                sessionId: this.sessionId,
                providerId: producer.providerId,
                providerMode: producer.mode,
                localId,
                reason: outcome.reason,
            });
            return;
        }

        const terminalOutcome = outcome.kind;
        const existingTerminalOutcome = this.providerInputTerminalOutcomeByLocalId.get(localId);
        if (existingTerminalOutcome) {
            if (existingTerminalOutcome !== terminalOutcome) {
                logger.warn('[pendingQueue] ignored conflicting provider-input terminal outcome', {
                    sessionId: this.sessionId,
                    providerId: producer.providerId,
                    providerMode: producer.mode,
                    localId,
                    acceptedOutcome: existingTerminalOutcome,
                    ignoredOutcome: terminalOutcome,
                });
            }
            return;
        }

        if (outcome.kind === 'accepted') {
            const appliedModelId = readNonBlankOpaqueIdentifier(outcome.appliedModelId);
            if (appliedModelId) {
                updateMetadataBestEffort(
                    this,
                    (metadata) => {
                        const existing = metadata.sessionAppliedModelV1;
                        if (
                            existing?.provider === producer.providerId
                            && existing.modelId === appliedModelId
                        ) {
                            return metadata;
                        }
                        return {
                            ...metadata,
                            sessionAppliedModelV1: {
                                v: 1,
                                provider: producer.providerId,
                                updatedAt: Date.now(),
                                modelId: appliedModelId,
                            },
                        };
                    },
                    '[pendingQueue]',
                    'provider_prompt_applied_model',
                );
            }
        }

        if (!this.canonicalPendingDeliveryByLocalId.has(localId)) {
            reportAcceptedHandoff('canonical_custody_absent');
            return;
        }
        if (outcome.kind === 'accepted') {
            const claim = this.canonicalPendingDeliveryByLocalId.get(localId)!;
            if (claim.custody.attemptId !== undefined) {
                try {
                    recordPendingAcceptance(this.sessionId, {
                        localId, attemptId: claim.custody.attemptId,
                        ...(outcome.delivery?.kind === "terminal_handoff" ? { handedOff: true as const } : {}),
                    });
                } catch {
                    logger.warn("[pendingQueue] local receipt unavailable, settling through publisher");
                }
            }
            this.canonicalPendingDeliveryByLocalId.set(localId, { ...claim, acceptedDeliveryKind: outcome.delivery?.kind });
            if (!outcome.delivery) {
                // Released producers report exact custody without a corresponding primary-turn witness.
                // Preserve their settlement contract until each producer can supply that witness.
                try {
                    logger.infoFile('[pendingQueue] accepted input uses opaque producer delivery contract', {
                        sessionId: this.sessionId, localId, providerId: producer.providerId, providerMode: producer.mode,
                    });
                } catch {
                    // Diagnostics never own acceptance, custody or settlement admission.
                }
            }
        }
        this.providerInputUncertainLocalIds.delete(localId);
        this.pendingInputCustody(localId)?.settle(outcome.kind === 'accepted' ? 'accepted' : outcome.reason);
        this.providerInputTerminalOutcomeByLocalId.set(localId, terminalOutcome);
        if (outcome.kind === 'accepted') {
            const providerTurnId = readNonBlankOpaqueIdentifier(outcome.providerTurnId);
            if (providerTurnId) this.providerInputAcceptedTurnIdByLocalId.set(localId, providerTurnId);
        } else {
            this.providerInputRejectedReasonByLocalId.set(localId, outcome.reason);
        }
        for (const notify of [...(this.providerInputOutcomeWaiters.get(localId) ?? [])]) {
            notify({
                kind: terminalOutcome,
                ...(outcome.kind === 'accepted' && readNonBlankOpaqueIdentifier(outcome.providerTurnId)
                    ? { providerTurnId: readNonBlankOpaqueIdentifier(outcome.providerTurnId)! }
                    : {}),
                ...(outcome.kind === 'rejected_before_effect' ? { reason: outcome.reason } : {}),
            });
        }
        this.clearPendingCustodyOutcomeTimer(localId);

        if (terminalOutcome === 'accepted') {
            this.canonicalPendingDeliveryBlocks.delete(localId);
            // Exact provider acceptance supersedes any earlier ambiguity/pre-effect block write
            // that failed and was parked for retry. A late failure must not resurrect that block.
            this.acceptedProviderInputLocalIds.add(localId);
            this.publishPendingEligibilityWake();
            const authority = this.captureAcceptedCanonicalPendingDeliveryOperationAuthority(producerGeneration);
            if (!authority) {
                reportAcceptedHandoff('authority_unavailable');
                return;
            }
            reportAcceptedHandoff('settlement_admitted');
            this.trackAcceptedCanonicalPendingDeliveryResolution(
                localId,
                producer.transcriptCommitOrder
                    ? producer.transcriptCommitOrder.runInOrder(() => this.sessionMutationOutbox.enqueueAcceptedPendingSettlement({
                        localId,
                        signal: authority.abortSignal,
                        readPrerequisite: () => {
                            const claim = this.canonicalPendingDeliveryByLocalId.get(localId);
                            if (claim?.acceptedDeliveryKind !== 'primary_turn') return null;
                            const publication = this.ensureCanonicalPendingTurnPublication(localId);
                            return publication?.published ? null : { turnId: publication?.turnId ?? null };
                        },
                        deliver: async () => {
                            const resolution = this.resolveAcceptedCanonicalPendingDelivery(localId, authority, true);
                            this.trackAcceptedCanonicalPendingDeliveryResolution(localId, resolution);
                            await resolution;
                            return { status: 'finished' };
                        },
                        finish: () => this.publishPendingEligibilityWake(),
                    }))
                    : this.resolveAcceptedCanonicalPendingDelivery(localId, authority),
            );
            return;
        }

        void this.blockPendingMessageDelivery({
            localIds: [localId],
            reason: outcome.reason,
            providerEffect: 'none',
        });
    }

    hasPendingProviderInputAcceptance(localId: string): boolean {
        const exactLocalId = readPendingLocalId(localId);
        return exactLocalId !== null && this.acceptedProviderInputLocalIds.has(exactLocalId);
    }

    hasCanonicalPendingProviderInputDelivery(localId: string): boolean {
        const exactLocalId = readPendingLocalId(localId);
        return exactLocalId !== null && this.canonicalPendingDeliveryByLocalId.has(exactLocalId);
    }

    updateMetadata(handler: (metadata: Metadata) => Metadata): Promise<void> {
        return this.metadataLock.inLock(async () => {
            await this.waitForSessionSocketOnlineForAckWrite('update-metadata');
            await updateSessionMetadataWithAck({
                socket: this.socket,
                getSocket: () => this.socket,
                sessionId: this.sessionId,
                sessionEncryptionMode: this.sessionEncryptionMode,
                encryptionKey: this.encryptionKey,
                encryptionVariant: this.encryptionVariant,
                getMetadata: () => this.metadata,
                setMetadata: (metadata) => {
                    this.metadata = metadata;
                },
                getMetadataVersion: () => this.metadataVersion,
                setMetadataVersion: (version) => {
                    this.metadataVersion = version;
                },
                syncSessionSnapshotFromServer: async () => {
                    await this.syncSessionSnapshotFromServer({ reason: 'waitForMetadataUpdate' });
                },
                handler,
            });
        });
    }

    updateMetadataWithResult<TResult>(
        handler: (metadata: Metadata) => Readonly<{ metadata: Metadata; result: TResult }>,
    ): Promise<TResult> {
        return this.metadataLock.inLock(async () => {
            await this.waitForSessionSocketOnlineForAckWrite('update-metadata');
            return await updateSessionMetadataWithAckResult({
                socket: this.socket,
                getSocket: () => this.socket,
                sessionId: this.sessionId,
                sessionEncryptionMode: this.sessionEncryptionMode,
                encryptionKey: this.encryptionKey,
                encryptionVariant: this.encryptionVariant,
                getMetadata: () => this.metadata,
                setMetadata: (metadata) => { this.metadata = metadata; },
                getMetadataVersion: () => this.metadataVersion,
                setMetadataVersion: (version) => { this.metadataVersion = version; },
                syncSessionSnapshotFromServer: async () => {
                    await this.syncSessionSnapshotFromServer({ reason: 'waitForMetadataUpdate' });
                },
                handler,
            });
        });
    }

    getRuntimeActivitySnapshotPublisher(): SessionRuntimeActivitySnapshotPublisher {
        return this.runtimeActivitySnapshotPublisher;
    }

    readRuntimeActivitySnapshotTail(): RuntimeActivitySnapshotTail {
        return this.sessionMutationOutbox.readRuntimeActivitySnapshotTail();
    }

    async waitForRuntimeActivitySnapshotTailChange(sequence: number, signal?: AbortSignal): Promise<boolean> {
        return await this.sessionMutationOutbox.waitForRuntimeActivitySnapshotTailChange(sequence, signal);
    }

    private applyRuntimeActivityProjectionFromServer(
        projectionLike: unknown,
        opts?: { emitPendingEligibility?: boolean },
    ): void {
        const boundary = readRuntimeActivityProjectionForPendingDrain(projectionLike);
        if (
            boundary.runtimeActivityState === undefined
            || boundary.runtimeActivityActiveCount === undefined
            || boundary.runtimeActivityObservedAt === undefined
            || boundary.runtimeActivityRevision === undefined
        ) return;
        this.applyAcknowledgedRuntimeActivityProjection({
            state: boundary.runtimeActivityState ?? 'unknown',
            activeCount: boundary.runtimeActivityActiveCount,
            observedAt: boundary.runtimeActivityObservedAt ?? null,
            revision: boundary.runtimeActivityRevision,
        }, opts);
    }

    private applyAcknowledgedRuntimeActivityProjection(
        projection: SessionRuntimeActivityProjection,
        opts?: { emitPendingEligibility?: boolean },
    ): void {
        const applied = reduceAcknowledgedRuntimeActivityProjection({
            current: this.runtimeActivityProjection,
            projection,
        });
        this.runtimeActivityProjection = applied.projection;
        if (!applied.didBecomeIdle || opts?.emitPendingEligibility === false) return;
        this.pendingWakeSeq += 1;
        this.emit('metadata-updated');
        this.emitPendingEligibilityUpdated();
    }

    getStoredContentEncryptionContext(): Readonly<{
        mode: 'e2ee' | 'plain';
        ctx?: Readonly<{ encryptionKey: Uint8Array; encryptionVariant: 'legacy' | 'dataKey' }>;
    }> {
        if (this.sessionEncryptionMode === 'plain') {
            return { mode: 'plain' };
        }
        return {
            mode: 'e2ee',
            ctx: {
                encryptionKey: this.encryptionKey,
                encryptionVariant: this.encryptionVariant,
            },
        };
    }

    async upsertSessionSystemRecord(request: SessionSystemRecordUpsertRequest): Promise<void> {
        await upsertSessionSystemRecordHttp({
            token: this.token,
            sessionId: this.sessionId,
            namespace: request.namespace,
            kind: request.kind,
            localId: request.localId,
            content: request.content,
        });
    }

    async fetchSessionSystemRecord(params: Readonly<{
        namespace: SessionSystemRecordNamespace;
        localId: string;
    }>): Promise<SessionSystemRecord | null> {
        return fetchSessionSystemRecordHttp({
            token: this.token,
            sessionId: this.sessionId,
            namespace: params.namespace,
            localId: params.localId,
        });
    }

    async fetchSessionSystemRecordsPage(params: Readonly<{
        namespace: SessionSystemRecordNamespace;
        kind: SessionSystemRecordKind;
        cursor?: string;
    }>) {
        return fetchSessionSystemRecordsPageHttp({
            token: this.token,
            sessionId: this.sessionId,
            namespace: params.namespace,
            kind: params.kind,
            ...(params.cursor ? { cursor: params.cursor } : {}),
        });
    }

    /**
     * Update session agent state
     * @param handler - Handler function that returns the updated agent state
     */
    updateAgentState(handler: (state: AgentState) => AgentState, options?: AgentStateWriteOptions): Promise<void> {
        logger.debugLargeJson('Updating agent state', this.agentState);
        let retentionAdmission: Promise<void> | undefined;
        const update = this.agentStateLock.inLock(async () => {
            let captured: ReturnType<typeof buildAgentStateRequestSettlement> = { v: 1, entries: [] };
            let handlerInvoked = false;
            // Over the relay packet budget, every published plain decision is history: the write
            // is whole-state, so re-deriving it after that retirement is the correct retry.
            let retireAllPublishedHistory = false;
            const capture = (state: AgentState) => {
                handlerInvoked = true;
                const updated = retireCompletedRequestHistory(handler(state), {
                    settledBeforeMs: retireAllPublishedHistory
                        ? Number.POSITIVE_INFINITY
                        : this.completedRequestHistoryCutoffMs,
                    published: state,
                    toolCallClosedAtMs: this.completedRequestToolCallClosedAtMs,
                });
                if (options?.retainPermissionCompletionsOnFailure) {
                    captured = buildAgentStateRequestSettlement(state, updated, { automaticHistory: true });
                }
                return updated;
            };
            const write = () => updateSessionAgentStateWithAck({
                socket: this.socket,
                getSocket: () => this.socket,
                sessionId: this.sessionId,
                sessionEncryptionMode: this.sessionEncryptionMode,
                encryptionKey: this.encryptionKey,
                encryptionVariant: this.encryptionVariant,
                getAgentState: () => this.agentState,
                setAgentState: (agentState) => { this.agentState = agentState; },
                getAgentStateVersion: () => this.agentStateVersion,
                setAgentStateVersion: (version) => { this.agentStateVersion = version; },
                syncSessionSnapshotFromServer: async () => {
                    await this.syncSessionSnapshotFromServer({ reason: 'waitForMetadataUpdate' });
                },
                handler: capture,
            });
            try {
                await this.waitForSessionSocketOnlineForAckWrite('update-state');
                try {
                    await write();
                } catch (error) {
                    if (!isAgentStateTooLargeError(error)) throw error;
                    retireAllPublishedHistory = true;
                    logger.infoFile('[API] session_agent_state_history_retired_for_packet_budget', {
                        sessionId: this.sessionId, operation: 'update-state',
                    });
                    await write();
                }
            } catch (error) {
                if (options?.retainPermissionCompletionsOnFailure) {
                    retentionAdmission = (async () => {
                        // Capture and reserve admission under the state lock; await sealing and
                        // disk persistence only after releasing it so ordinary ACK writes can proceed.
                        if (!handlerInvoked) capture(this.agentState ?? {});
                        if (captured.entries.length > 0) {
                            await this.enqueueAgentStateRequestSettlement(captured);
                            logger.infoFile('[API] session_permission_completion_deferred', {
                                sessionId: this.sessionId, operation: 'update-state',
                            });
                        }
                    })();
                }
                throw error;
            }
        }).catch(async (error) => {
            if (retentionAdmission) {
                try {
                    await retentionAdmission;
                } catch (retentionError) {
                    logger.infoFile('[API] session_permission_completion_retention_failed', {
                        sessionId: this.sessionId, operation: 'journal-agent-state-completion',
                    });
                    throw retentionError;
                }
            }
            throw error;
        });
        if (options?.retainPermissionCompletionsOnFailure) {
            // The caller still observes the normal write failure. Close drains the
            // retention attempt, whose failure is reported above in the default log.
            const tracked = update.catch(() => undefined);
            this.pendingDurableSessionWrites.add(tracked);
            void tracked.then(() => this.pendingDurableSessionWrites.delete(tracked));
        }
        return update;
    }

    /** Durable exact request completion; publication and unrelated state updates retain their owner. */
    updateAgentStateRequestSettlement(
        handler: (state: AgentState) => AgentState,
    ): Promise<void> {
        const admission = this.admitAgentStateRequestSettlement(handler);
        const tracked = admission.catch(() => undefined);
        this.pendingDurableSessionWrites.add(tracked);
        void tracked.then(() => this.pendingDurableSessionWrites.delete(tracked));
        return admission;
    }

    private async admitAgentStateRequestSettlement(handler: (state: AgentState) => AgentState): Promise<void> {
        const { admission } = await this.agentStateLock.inLock(() => {
            const state = this.agentState ?? {};
            const settlement = buildAgentStateRequestSettlement(state, handler(state));
            // Reserve admission in capture order without holding the state lock over disk I/O.
            return { admission: this.enqueueAgentStateRequestSettlement(settlement) };
        });
        await admission;
    }

    private async enqueueAgentStateRequestSettlement(
        settlement: ReturnType<typeof buildAgentStateRequestSettlement>,
    ): Promise<void> {
        if (settlement.entries.length === 0) return;
        await this.requestSettlementAdmissionLock.inLock(async () => {
            const content = await sealAgentStateRequestSettlement(this.requestSettlementEncryptionScope, settlement);
            const result = await this.sessionMutationOutbox.enqueueAgentStateRequestSettlement({
                v: 1, source: 'agent_state_request_settlement', sessionId: this.sessionId,
                mutationId: randomUUID(),
                content,
            });
            if (!result.persisted) throw new Error('Request settlement was not durably admitted');
        });
    }

    private trackSessionTurnWrite(
        update: Promise<void>,
        record: Readonly<{ latestTurnStatus?: PrimaryTurnStatusV1 }>,
    ): void {
        if (record.latestTurnStatus !== undefined) {
            this.applyLatestTurnStatusProjection(record.latestTurnStatus, Date.now());
        }
        const tracked = update.catch((error) => {
            logger.debug('[API] Failed to update primary turn runtime state (non-fatal)', {
                latestTurnStatus: record.latestTurnStatus ?? null,
                error: serializeAxiosErrorForLog(error),
            });
        });
        this.pendingDurableSessionWrites.add(tracked);
        void tracked.finally(() => {
            this.pendingDurableSessionWrites.delete(tracked);
        });
    }

    private applyLatestTurnStatusProjection(
        status: LatestTurnStatusSnapshot,
        observedAt: unknown,
    ): void {
        const observedAtMs = readFiniteTimestampMs(observedAt);
        if (observedAtMs === null) {
            // A status without observation time may seed an unknown projection, but it cannot
            // replace timestamped local/server evidence or manufacture freshness for itself.
            if (this.latestTurnStatusObservedAtMs !== null) return;
        } else if (
            this.latestTurnStatusObservedAtMs !== null
            && observedAtMs < this.latestTurnStatusObservedAtMs
        ) {
            return;
        }

        this.latestTurnStatus = status;
        this.latestTurnStatusObservedAtMs = observedAtMs;
    }

    /**
     * Settles every best-effort session write this client still owns: queued transcript commits,
     * durable session mutations, and session turn writes. `flush()` and `close()` share it so a
     * confirmed close can never report success while final transcript rows are still in flight.
     */
    private async drainBestEffortSessionWrites(): Promise<void> {
        await Promise.all([
            this.messageCommitQueueTail.catch(() => undefined),
            this.sessionMutationOutbox.flush('flush').catch(() => undefined),
            ...this.pendingDurableSessionWrites,
        ]);
    }

    /**
     * Wait for socket buffer to flush
     */
    async flush(): Promise<void> {
        await this.drainBestEffortSessionWrites();
        if (!this.socket.connected) {
            return;
        }
        return new Promise((resolve) => {
            let settled = false;
            let timer: ReturnType<typeof setTimeout> | null = null;
            const finish = () => {
                if (settled) {
                    return;
                }
                settled = true;
                if (timer) {
                    clearTimeout(timer);
                }
                resolve();
            };
            this.socket.emit('ping', () => {
                finish();
            });
            timer = setTimeout(() => {
                finish();
            }, 10000);
            timer.unref?.();
        });
    }

    /**
     * Read-only snapshot of the currently known session metadata (decrypted).
     *
     * This is useful for spawn-time decisions that depend on previous metadata values
     * (e.g. session-scoped feature toggles) without requiring a metadata write.
     */
    getMetadataSnapshot(): Metadata | null {
        return this.metadata;
    }

    setRuntimeWorkingDirectory(directory: string): void {
        const normalized = directory.trim();
        if (!normalized) return;
        this.runtimeWorkingDirectory = normalized;
    }

    private resolveWorkingDirectory(): string {
        return this.runtimeWorkingDirectory ?? this.metadata?.path ?? process.cwd();
    }

    /**
     * Read-only snapshot of the last transcript message seq observed by this client.
     *
     * Used for provider integrations that need to distinguish "fresh" sessions from sessions that
     * already contain imported history or prior user prompts (e.g. resume history import).
     */
    getLastObservedMessageSeq(): number {
        return this.lastObservedMessageSeq;
    }

    getOrCreatePermissionRpcRouter(): SessionPermissionRpcRouter {
        return getOrCreateSessionPermissionRpcRouter(this.rpcHandlerManager);
    }

    getLastObservedUserMessageSeq(): number {
        return this.lastObservedUserMessageSeq;
    }

    getCommittedUserMessageSeq(localId: string): number | null {
        return this.committedUserMessageSeqTracker.get(localId);
    }

    waitForCommittedUserMessageSeq(
        localId: string,
        options?: CommittedUserMessageSeqWaitOptions,
    ): Promise<number | null> {
        return this.committedUserMessageSeqTracker.wait(localId, options);
    }

    async close() {
        logger.debug('[API] socket.close() called');
        this.closeStarted = true;
        // Retire this connection's setup before aborting its readiness: a setup attempt that the
        // abort below makes return false must not be retried while the drains below run.
        this.retireConnectedSessionSetup?.();
        // Pending control RPCs can be waiting here; release archive admission before
        // draining RPC executions so closing cannot wait on its own lifetime abort.
        this.archiveAdmissionTermination.abort();
        this.clearPendingDiscoveryTimer();
        this.clearPendingReofferTimer();
        this.pendingReofferDue = false;
        this.clearPendingCustodyOutcomeTimers();
        this.clearPendingPublisherRecoveryDeadline();
        this.accountSettingsRetryAbortController?.abort();
        this.sessionTurnLifecycle.dispose();
        this.startExecutionRunDisposal();
        this.executionRunPermissionHandler?.reset();
        this.executionRunPermissionHandler = null;
        this.pendingInputReadinessAbortController?.abort();
        this.pendingInputReadinessAbortController = null;
        this.runtimeTerminationAbortController.abort();
        // Disposing only stops future retry timers; it never cancels a commit already in flight,
        // which the drain below still settles.
        this.sessionMessageCommitRetry.dispose();
        this.usageLimitRecoveryRuntime?.dispose();
        if (this.startupMessageCatchUpRetryTimer) {
            clearTimeout(this.startupMessageCatchUpRetryTimer);
            this.startupMessageCatchUpRetryTimer = null;
        }
        if (this.userSocketDisconnectTimer) {
            clearTimeout(this.userSocketDisconnectTimer);
            this.userSocketDisconnectTimer = null;
        }
        this.clearReconnectPresenceReassertTimer();
        await this.drainBestEffortSessionWrites();
        await this.rpcHandlerManager.waitForIdle();
        await this.disposeRpcLifecycleRegistrations();
        await this.drainAcceptedCanonicalPendingDeliveryResolutionsBeforeClose();
        await this.blockUnresolvedCanonicalPendingDeliveriesBeforeClose();
        await this.closeRegisteredRuntimeActivityPublisher().catch((error) => {
            logger.debug('[API] Failed to close registered runtime Activity publisher (non-fatal)', {
                error: serializeAxiosErrorForLog(error),
            });
        });
        this.closed = true;
        this.metadataWaitAbortController.abort();
        this.pendingMaterializedLocalIds.clear();
        this.committedLocalIdsAwaitingEcho.clear();
        this.pendingClaudeJsonlConsumedKeysByLocalId.clear();
        this.pendingQueueMaterializedLocalIds.clear();
        this.canonicalPendingDeliveryByLocalId.clear();
        this.pendingBatchRiderLocalIdsByCarrier.clear();
        this.serverBlockedCanonicalPendingDeliveryLocalIds.clear();
        this.canonicalPendingDeliveryBlockWritesByLocalId.clear();
        this.canonicalPendingDeliveryBlocks.clear();
        this.committedUserMessageSeqTracker.clear();
        this.agentQueueEchoSuppressedLocalIds.clear();
        this.agentQueueDeliveredLocalIds.clear();
        this.explicitUserRecoveryDecisionsByLocalId.clear();
        this.acceptedProviderInputLocalIds.clear();
        this.providerInputTerminalOutcomeByLocalId.clear();
        this.providerInputAcceptedTurnIdByLocalId.clear();
        this.providerInputRejectedReasonByLocalId.clear();
        this.providerInputUncertainLocalIds.clear();
        this.acceptedCanonicalPendingDeliveryResolutionWrites.clear();
        this.acceptedCanonicalPendingDeliveryResolutionLocalIdsInFlight.clear();
        this.queuedDisconnectedSessionMessages.clear();
        for (const timer of this.committedLocalIdCleanupTimers.values()) {
            clearTimeout(timer);
        }
        this.committedLocalIdCleanupTimers.clear();
        for (const timer of this.agentQueueEchoSuppressedLocalIdCleanupTimers.values()) {
            clearTimeout(timer);
        }
        this.agentQueueEchoSuppressedLocalIdCleanupTimers.clear();
        for (const timer of this.agentQueueDeliveredLocalIdCleanupTimers.values()) {
            clearTimeout(timer);
        }
        this.agentQueueDeliveredLocalIdCleanupTimers.clear();
        for (const timer of this.explicitUserRecoveryCheckedLocalIdCleanupTimers.values()) {
            clearTimeout(timer);
        }
        this.explicitUserRecoveryCheckedLocalIdCleanupTimers.clear();
        await this.runtimeActivitySnapshotPublisher.close();
        await this.sessionMutationOutbox.close();
        try {
            this.userSocket.close();
        } catch {
            // ignore
        }
        await this.sessionConnectionSupervisor?.stop();
        this.emit('local-closed');
    }

    beginRuntimeTermination(): void {
        if (this.runtimeTerminationStarted) return;
        this.runtimeTerminationStarted = true;
        this.archiveAdmissionTermination.abort();
        this.clearPendingDiscoveryTimer();
        this.clearPendingReofferTimer();
        this.pendingReofferDue = false;
        this.clearPendingCustodyOutcomeTimers();
        this.clearPendingPublisherRecoveryDeadline();
        this.providerInputOutcomeProducerGeneration += 1;
        this.runtimeTerminationAbortController.abort();
        this.startExecutionRunDisposal();
    }

    private startExecutionRunDisposal(): void {
        // Child processes must not wait behind parent provider or transport shutdown.
        // The retained registration joins this same idempotent disposal during close().
        void this.executionRunLifecycleRegistration?.dispose().catch((error: unknown) => {
            logger.infoFile('[API] Failed to dispose execution runs', {
                error: serializeAxiosErrorForLog(error),
            });
        });
    }

    hasRuntimeTerminationStarted(): boolean {
        return this.runtimeTerminationStarted;
    }

    private async blockPendingDeliveryBeforeClose(localId: string, canonicalOnly: boolean): Promise<void> {
        if (this.providerInputTerminalOutcomeByLocalId.get(localId) === 'accepted') {
            logger.debug('[pendingQueue] preserving provider-accepted delivery during close for exact reconciliation', {
                sessionId: this.sessionId,
                localId,
            });
            return;
        }
        const block = this.canonicalPendingDeliveryBlocks.get(localId);
        if (!block && this.serverBlockedCanonicalPendingDeliveryLocalIds.has(localId)) return;
        const reason = block?.reason ?? (this.providerInputUncertainLocalIds.has(localId) || this.pendingInputCustody(localId)?.submitted
            ? 'delivery_outcome_uncertain'
            : 'runtime_disposed_before_delivery');
        await this.blockPendingQueueDeliveryLocalId(localId, reason, {
            canonicalOnly,
            ...(block?.providerEffect ? { providerEffect: block.providerEffect } : {}),
        });
    }

    private async blockUnresolvedCanonicalPendingDeliveriesBeforeClose(): Promise<void> {
        for (const { custody } of [...this.canonicalPendingDeliveryByLocalId.values()]) {
            if (this.pendingInputCustody(custody.localId) !== custody) continue;
            await this.blockPendingDeliveryBeforeClose(custody.localId, true);
        }
    }


    private async disposeRpcLifecycleRegistrations(): Promise<void> {
        const registrations = this.rpcLifecycleRegistrations.splice(0);
        await Promise.all(registrations.map(async (registration) => {
            try {
                await registration.dispose();
            } catch (error) {
                logger.debug('[API] Failed to dispose RPC lifecycle registration', {
                    error: serializeAxiosErrorForLog(error),
                });
            }
        }));
    }

    private installSessionSocketEventHandlers(socket: Socket<ServerToClientEvents, ClientToServerEvents>): void {
        const probeReportScope = this.sessionConnectionSupervisor?.captureProbeReportScope?.();
        socket.on('server:restarting', (payload: unknown) => {
            this.sessionConnectionSupervisor?.reportProbeResult?.({
                status: 'retry_later',
                retryAfterMs: readPlannedServerRestartRetryAfterMs(payload),
                reason: 'server_restarting',
                errorMessage: 'Server restart in progress',
            }, probeReportScope);
        });

        socket.on(SOCKET_RPC_EVENTS.REQUEST, async (data: { method: string, params: unknown }, callback: (response: unknown) => void) => {
            callback(await this.rpcHandlerManager.handleRequest(data));
        });

        socket.on('connect_error', (error) => {
            logger.debug('[API] Socket connection error:', {
                error: serializeAxiosErrorForLog(error),
            });
        });

        socket.on('update', (data: Update) => this.handleLiveUpdate(data, {
            source: 'session-scoped',
            socket,
        }));
        socket.on('session', () => {});
        socket.on('error', (error) => {
            logger.debug('[API] Socket error:', {
                error: serializeAxiosErrorForLog(error),
            });
        });
    }

    /** Complete inventory of the server pending queue, whatever each row's delivery status. */
    async listPendingMessageQueueV2LocalIds(): Promise<string[]> {
        return this.runPendingQueueRead(() => listPendingQueueV2LocalIdsFromServer({
            token: this.token,
            sessionId: this.sessionId,
        }));
    }

    /**
     * Server pending rows a mode switch or a switch-to-local discard acts on: every row except one
     * handed to an external terminal or one whose typed status the server overrode (a queued row
     * whose requested action it cannot parse).
     */
    async listActionablePendingMessageQueueV2LocalIds(): Promise<string[]> {
        return this.runPendingQueueRead(() => listPendingQueueV2ActionableLocalIdsFromServer({
            token: this.token,
            sessionId: this.sessionId,
        }));
    }

    private async runPendingQueueRead<T>(request: () => Promise<T>): Promise<T> {
        const supervisor = this.sessionConnectionSupervisor;
        if (!supervisor) {
            return request();
        }
        return runSupervisedRequest({
            supervisor,
            requireAuth: true,
            requireOnline: false,
            request,
        });
    }

    /**
     * Pending work a mode switch or discard gate should act on: actionable server rows plus inputs
     * already materialized locally but not yet observed in the transcript.
     */
    async peekActionablePendingMessageQueueV2Count(opts?: PendingQueueReadOptions): Promise<number> {
        const policy = resolvePendingQueueReconcileWhenEmpty(opts, 'force');
        if (!this.pendingQueueState.known) {
            await this.reconcilePendingQueueState({ force: true });
        } else if (this.pendingQueueState.pendingCount <= 0) {
            if (policy === 'force') {
                await this.reconcilePendingQueueState({ force: true });
            } else if (policy === 'throttled') {
                await this.reconcilePendingQueueState({ force: false });
            }
        }

        if (this.pendingQueueState.known && this.pendingQueueState.pendingCount <= 0) {
            return this.pendingQueueMaterializedLocalIds.size;
        }

        if (!this.pendingQueueState.known) {
            return this.pendingQueueMaterializedLocalIds.size;
        }

        const localIds = await this.listActionablePendingMessageQueueV2LocalIds();
        // Include materialized-but-not-yet-observed messages as "pending-ish" work.
        // These are messages we already removed from the server pending queue but haven't
        // seen broadcast into the transcript yet; switching modes during this window can
        // silently drop user intent in non-interactive (no TTY) flows.
        return localIds.length + this.pendingQueueMaterializedLocalIds.size;
    }

    /**
     * Discards the same server-row selection the switch count reads (its own fresh read; the count may
     * also include local in-flight inputs). Handed-off and server-overridden rows stay.
     */
    async discardPendingMessageQueueV2All(opts: { reason: 'switch_to_local' | 'manual' }): Promise<number> {
        const localIds = await this.listActionablePendingMessageQueueV2LocalIds();
        if (localIds.length === 0) return 0;
        const request = () => discardPendingQueueV2Messages({
            token: this.token,
            sessionId: this.sessionId,
            localIds,
            reason: opts.reason,
        });
        const supervisor = this.sessionConnectionSupervisor;
        if (!supervisor) {
            return request();
        }
        return runSupervisedRequest({
            supervisor,
            requireAuth: true,
            requireOnline: false,
            request,
        });
    }

    async discardCommittedMessageLocalIds(opts: { localIds: string[]; reason: 'switch_to_local' | 'manual' }): Promise<number> {
        if (!this.socket.connected) {
            return 0;
        }
        if (!this.metadata) {
            return 0;
        }

        const localIds = opts.localIds.filter((id) => typeof id === 'string' && id.length > 0);
        if (localIds.length === 0) {
            return 0;
        }

        let addedCount = 0;

        await this.metadataLock.inLock(async () => {
            await backoff(async () => {
                const current = this.metadata as unknown as Record<string, unknown>;

                const existingRaw = (current as any).discardedCommittedMessageLocalIds;
                const existing = Array.isArray(existingRaw) ? existingRaw.filter((v) => typeof v === 'string') : [];
                const existingSet = new Set(existing);
                const uniqueNew = localIds.filter((id) => !existingSet.has(id));
                if (uniqueNew.length === 0) {
                    addedCount = 0;
                    return;
                }

                const nextMetadata = addDiscardedCommittedMessageLocalIds(current, uniqueNew);
                const metadataPayload =
                    this.sessionEncryptionMode === 'plain'
                        ? JSON.stringify(projectSessionMetadataForWire(nextMetadata))
                        : encodeBase64(encrypt(this.encryptionKey, this.encryptionVariant, projectSessionMetadataForWire(nextMetadata)));
                const answer = await emitSocketWithAck<any>({
                    socket: this.socket as any,
                    event: 'update-metadata',
                    payload: {
                        sid: this.sessionId,
                        expectedVersion: this.metadataVersion,
                        metadata: metadataPayload,
                    },
                });

                if (answer.result === 'success') {
                    this.metadata = normalizeSessionMetadataForRead<Metadata>(
                        this.sessionEncryptionMode === 'plain'
                            ? JSON.parse(String(answer.metadata ?? 'null'))
                            : decrypt(this.encryptionKey, this.encryptionVariant, decodeBase64(answer.metadata)));
                    this.metadataVersion = answer.version;
                    addedCount = uniqueNew.length;
                    return;
                }

                if (answer.result === 'version-mismatch') {
                    if (answer.version > this.metadataVersion) {
                        this.metadataVersion = answer.version;
                        this.metadata = normalizeSessionMetadataForRead<Metadata>(
                            this.sessionEncryptionMode === 'plain'
                                ? JSON.parse(String(answer.metadata ?? 'null'))
                                : decrypt(this.encryptionKey, this.encryptionVariant, decodeBase64(answer.metadata)));
                    }
                    throw new Error('Metadata version mismatch');
                }

                // Hard error - ignore
                addedCount = 0;
            });
        });

        return addedCount;
    }

    /**
     * Drain one server-backed queued message (pending queue V2).
     *
     * Legacy queue-handoff rows are committed into SessionMessage before delivery. Provider-
     * acceptance rows are claimed without a transcript commit, delivered directly to the runtime,
     * and resolved into the transcript only when the provider proves custody.
     */
    private async runMaterializeNextPendingMessageInner(producerGeneration: number, opts: {
        claimBatch?: boolean;
        custodyOwner?: MaterializeNextPendingOptions['custodyOwner'];
        requestedLocalId?: string;
        expectedPendingVersion?: number;
        expectedRuntimeActivityRevision?: number;
        pendingQueueDeliveryTiming?: SessionPendingQueueDeliveryTiming;
        foregroundState?: PendingForegroundState;
        onDiagnosticPhase?: (phase: PendingMaterializationDiagnosticPhase) => void;
    } = {}): Promise<{
        didMaterialize: boolean;
        result: MaterializeNextPendingResult;
    }> {
        if (this.closed || this.runtimeTerminationStarted) {
            return { didMaterialize: false, result: { type: 'retryable_transport' } };
        }
        const supervisor = this.sessionConnectionSupervisor;
        if (!supervisor) {
            return { didMaterialize: false, result: { type: 'retryable_transport' } };
        }
        const contractBeforeSetupCheck = this.sessionSyncPendingInputServerContract;
        if (
            this.socket.connected === true
            && (
                !contractBeforeSetupCheck
                || contractBeforeSetupCheck.sessionConnectionEpoch !== this.sessionConnectionEpoch
                || contractBeforeSetupCheck.socket !== this.socket
            )
        ) {
            // This connected socket's setup has not completed: it returned false, or is still
            // running. Start another attempt (never a second concurrent one) instead of only
            // answering retryable_transport; its completion publishes the eligibility wake.
            this.ensureConnectedSessionSetupForPendingInput?.();
        }
        const previousContract = this.sessionSyncPendingInputServerContract;
        if (
            previousContract?.pendingInput === 'indeterminate'
            && previousContract.mode !== 'auth_failed'
            && previousContract.sessionConnectionEpoch === this.sessionConnectionEpoch
            && previousContract.socket === this.socket
            && this.socket.connected === true
        ) {
            // Pending wakes can follow a transient feature-probe failure without a
            // disconnect. Reuse connection readiness, including publisher settlement.
            await this.convergePendingInputReadiness?.();
        }
        const serverContract = this.sessionSyncPendingInputServerContract;
        if (!serverContract) {
            return { didMaterialize: false, result: { type: 'retryable_transport' } };
        }
        const isServerContractCurrent = () => (
            this.sessionSyncPendingInputServerContract === serverContract
            && serverContract.sessionConnectionEpoch === this.sessionConnectionEpoch
            && serverContract.socket === this.socket
            && serverContract.socket.connected === true
            && !this.closed
            && !this.runtimeTerminationStarted
        );
        const isClaimCurrent = () => producerGeneration === this.providerInputOutcomeProducerGeneration
            && isServerContractCurrent();
        if (!isClaimCurrent()) {
            return { didMaterialize: false, result: { type: 'retryable_transport' } };
        }
        if (serverContract.mode === 'auth_failed') {
            return { didMaterialize: false, result: { type: 'auth_failure', statusCode: 401 } };
        }
        if (
            serverContract.pendingInput === 'indeterminate'
            || serverContract.pendingInput === 'unsupported'
        ) {
            return { didMaterialize: false, result: { type: 'retryable_transport' } };
        }
        if (this.pendingPublisherRecovery.state === 'publisher_lost') {
            // Terminal until a new connection claims publisher status: the server refuses every
            // claim on this one, so neither a wake nor a timer may retry it.
            return { didMaterialize: false, result: { type: 'publisher_lost' } };
        }
        if (opts.requestedLocalId && !supportsPendingExactLocalIdV1(serverContract)) {
            return { didMaterialize: false, result: { type: 'retryable_transport' } };
        }
        if (opts.requestedLocalId !== undefined && this.canonicalPendingDeliveryByLocalId.has(opts.requestedLocalId)) {
            return { didMaterialize: false, result: { type: 'no_pending' } };
        }
        this.pendingReofferDue = false;
        this.schedulePendingReoffer();
        let materializeResult: PendingQueueMaterializeNextResult;
        reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.server_claim');
        if (serverContract.pendingInput === 'released_server_v0_2_1') {
            const releasedResult = await continuePendingQueueV2OnReleasedServer({
                contract: serverContract,
                getServerContract: () => this.sessionSyncPendingInputServerContract,
                token: this.token,
                serverUrl: resolveServerHttpBaseUrl(),
                sessionId: this.sessionId,
                getSessionConnectionEpoch: () => this.sessionConnectionEpoch,
                getSocket: () => this.socket,
                hasCurrentLocalRuntimeAuthority: () => !this.closed && !this.runtimeTerminationStarted,
                decodeStoredContent: (content) => this.decodeStoredSessionMessageContent(content),
                reportDiagnosticPhase: (phase) => {
                    reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, phase);
                },
            });
            if (releasedResult.type === 'auth_failed') {
                return {
                    didMaterialize: false,
                    result: { type: 'auth_failure', statusCode: releasedResult.statusCode },
                };
            }
            if (releasedResult.type === 'no_pending' || releasedResult.type === 'zero_effect') {
                return { didMaterialize: false, result: { type: 'no_pending' } };
            }
            materializeResult = {
                didMaterialize: true,
                localId: releasedResult.message.localId,
                didWrite: true,
                message: releasedResult.message,
            };
        } else {
            const recoveryBeforeRequest = this.pendingPublisherRecovery;
            const custodyLocalIds = [...this.canonicalPendingDeliveryByLocalId.keys()];
            const acceptedCustodyLocalIds = custodyLocalIds.filter(id => this.providerInputTerminalOutcomeByLocalId.get(id) === 'accepted');
            try {
                materializeResult = await runSupervisedRequest({
                    supervisor,
                    requireAuth: true,
                    requireOnline: false,
                    request: async () => materializeNextPendingQueueV2Message({
                        claimBatch: opts.claimBatch,
                        token: this.token,
                        sessionId: this.sessionId,
                        requestedLocalId: opts.requestedLocalId,
                        socket: this.socket,
                        expectedPendingVersion: opts.expectedPendingVersion,
                        expectedRuntimeActivityRevision: opts.expectedRuntimeActivityRevision,
                        ...(
                            opts.expectedPendingVersion === undefined && this.pendingQueueState.known
                                ? { knownPendingVersion: this.pendingQueueState.pendingVersion }
                                : {}
                        ),
                        // Current-contract materialization has one canonical custody shape. Provider
                        // selection cannot opt this invariant in or out.
                        deliveryStateOptIn: true,
                        deliveryTiming: this.accountSettingsSyncBarrier !== null
                            ? 'after_runtime_idle'
                            : getActiveAccountSettingsSnapshot()
                            ? resolveSessionPendingQueueDeliveryTiming(
                                getActiveAccountSettingsSnapshot()?.settings ?? null,
                            )
                            : opts.pendingQueueDeliveryTiming
                                ?? resolveSessionPendingQueueDeliveryTiming(null),
                        foregroundState: opts.foregroundState ?? this.resolvePendingForegroundState(),
                        ...(custodyLocalIds.length ? { custodyLocalIds } : {}),
                        ...(acceptedCustodyLocalIds.length ? { acceptedCustodyLocalIds } : {}),
                        heldLocalIds: custodyLocalIds.filter(id => {
                            const block = this.canonicalPendingDeliveryBlocks.get(id);
                            return !block || block.status !== 'pending' || block.failures <= MAX_PENDING_OUTCOME_WRITES;
                        }),
                    }),
                });
            } catch (error) {
                if (!isClaimCurrent()) {
                    return { didMaterialize: false, result: { type: 'retryable_transport' } };
                }
                if (isAuthenticationError(error)) {
                    return {
                        didMaterialize: false,
                        result: {
                            type: 'auth_failure',
                            statusCode: readAuthenticationStatus(error) ?? 401,
                        },
                    };
                }
                logger.infoFile('[pendingQueue] materialize request failed', {
                    sessionId: this.sessionId,
                    error: {
                        ...serializeOutboundError(error),
                        ...(error instanceof PendingQueueMaterializationTransportAmbiguousError
                            ? {
                                diagnosticCode: error.diagnosticCode,
                                classification: error.classification,
                                ...(error.serverError ? { serverError: error.serverError } : {}),
                                ...(error.retryAfterMs !== undefined ? { retryAfterMs: error.retryAfterMs } : {}),
                            }
                            : {}),
                    },
                });
                if (
                    error instanceof PendingQueueMaterializationTransportAmbiguousError
                    && error.classification === 'publisher_lost'
                ) {
                    this.observePendingPublisherLost(serverContract.sessionConnectionEpoch);
                    return { didMaterialize: false, result: { type: 'publisher_lost' } };
                }
                return {
                    didMaterialize: false,
                    result: {
                        type: 'retryable_transport',
                        // A timed-out socket acknowledgement may have committed the exact frozen
                        // claim on the server. Ask the consumer to rejoin that same claim after a
                        // short delay; other transport failures remain connection-event driven.
                        ...(error instanceof PendingQueueMaterializationTransportAmbiguousError
                            ? { retryAfterMs: error.retryAfterMs ?? 250 }
                            : {}),
                    },
                };
            }
            // Success closes only the recovery observation owned by this request. A later
            // refusal/reclaim must retain its state and deadline, even on the same contract.
            if (isClaimCurrent() && this.pendingPublisherRecovery === recoveryBeforeRequest) {
                this.setPendingPublisherRecovery({ state: 'current' });
            }
        }
        // The relay rejoins delivering rows absent from heldLocalIds under their original
        // IDs. Wake the next owner without transferring custody or minting replacements.
        const rejoinUnhandedClaims = () => {
            if (this.closed || this.runtimeTerminationStarted) return;
            this.clearPendingReofferTimer();
            this.pendingReofferDue = true;
            this.publishPendingEligibilityWake();
        };
        // The released relay already committed this row. It cannot rejoin a claim.
        // Deliver through the current registration while retaining the exact socket fence.
        const released = serverContract.pendingInput === 'released_server_v0_2_1';
        const canHandoff = released && materializeResult.didWrite ? isServerContractCurrent : isClaimCurrent;
        if (!canHandoff()) {
            if (materializeResult.didMaterialize && !materializeResult.didWrite) rejoinUnhandedClaims();
            return {
                didMaterialize: false,
                result: {
                    type: serverContract.pendingInput === 'released_server_v0_2_1'
                        ? 'no_pending'
                        : 'retryable_transport',
                },
            };
        }
        this.pendingReofferNeeded = !materializeResult.didMaterialize;
        this.schedulePendingReoffer();
        // Only an authoritative server projection advances queue counters; the shared owner
        // also wakes consumers when a newly adopted projection changes eligibility.
        if (materializeResult.pendingQueueState) {
            this.applyPendingQueueState(materializeResult.pendingQueueState);
        }
        if (this.closed || this.runtimeTerminationStarted) {
            return { didMaterialize: false, result: { type: 'retryable_transport' } };
        }

        if (!materializeResult.didMaterialize) {
            if (
                materializeResult.deferredReason === 'waiting_for_runtime_activity'
                || materializeResult.deferredReason === 'runtime_activity_unknown'
            ) {
                return {
                    didMaterialize: false,
                    result: {
                        type: 'deferred',
                        reason: materializeResult.deferredReason,
                        ...(materializeResult.retryAfterMs !== undefined
                            ? { retryAfterMs: materializeResult.retryAfterMs }
                            : {}),
                    },
                };
            }
            if (materializeResult.deferredReason === 'pending_version_mismatch') {
                return { didMaterialize: false, result: { type: 'deferred', reason: 'pending_version_mismatch' } };
            }
            if (materializeResult.deferredReason === 'waiting_for_predecessor') {
                return { didMaterialize: false, result: { type: 'deferred', reason: 'waiting_for_predecessor' } };
            }
            if (materializeResult.deferredReason === 'waiting_for_foreground_turn') {
                return { didMaterialize: false, result: { type: 'deferred', reason: 'waiting_for_foreground_turn' } };
            }
            logger.debug('[pendingQueue] materialize result', {
                sessionId: this.sessionId,
                didMaterialize: false,
                pendingCount: this.pendingQueueState.known ? this.pendingQueueState.pendingCount : undefined,
                pendingVersion: this.pendingQueueState.known ? this.pendingQueueState.pendingVersion : undefined,
            });
            return { didMaterialize: false, result: { type: 'no_pending' } };
        }

        if (materializeResult.runtimeActivityNotice) {
            this.sendSessionEvent(
                { type: 'message', message: materializeResult.runtimeActivityNotice.message },
                materializeResult.runtimeActivityNotice.id,
            );
        }

        const group = materializeResult.riders ?? [];
        const riderLocalIds: string[] = [];
        try {
            const first = await this.handoffPendingClaim(materializeResult, opts, canHandoff, released, producerGeneration);
            if (!materializeResult.riders || first.result.type !== 'materialized') return first;
            for (const message of group) {
                if (!isClaimCurrent() || !this.pendingMessageRegistration) break;
                const rider = await this.handoffPendingClaim({
                    didMaterialize: true, didWrite: false, localId: message.localId, message,
                }, opts, isClaimCurrent, false, producerGeneration);
                if (rider.result.type !== 'materialized') break;
                riderLocalIds.push(rider.result.localId);
            }
            return { didMaterialize: true, result: { ...first.result, riderLocalIds } };
        } finally {
            if (riderLocalIds.length < group.length) rejoinUnhandedClaims();
        }
    }

    private async handoffPendingClaim(
        materializeResult: PendingQueueMaterializeNextResult,
        opts: Pick<MaterializeNextPendingOptions, 'onDiagnosticPhase' | 'custodyOwner'>,
        isClaimCurrent: () => boolean,
        released: boolean,
        producerGeneration: number,
    ): Promise<{ didMaterialize: boolean; result: MaterializeNextPendingResult }> {
        const materializedLocalId = materializeResult.message?.localId ?? materializeResult.localId ?? null;
        const materializedMessage = materializeResult.message && !materializeResult.message.localId && materializedLocalId
            ? { ...materializeResult.message, localId: materializedLocalId }
            : materializeResult.message ?? null;
        const materializedProviderClaimState =
            materializeResult.didWrite === false
            && materializedMessage
            && materializedMessage.deliveryStateMalformed !== true
            && readPendingLocalId(materializedMessage.localId) !== null
            && materializedMessage.seq === null
                ? { mode: 'provider' as const, unresolved: true as const }
                : null;
        const explicitUnresolvedProviderDeliveryState =
            materializedMessage?.deliveryState?.unresolved === true
                ? materializedMessage.deliveryState
                : null;
        const inferredProviderDeliveryState =
            materializedProviderClaimState
            && !explicitUnresolvedProviderDeliveryState
                ? materializedProviderClaimState
                : null;
        const unresolvedProviderDeliveryState =
            explicitUnresolvedProviderDeliveryState
                ? explicitUnresolvedProviderDeliveryState
                : inferredProviderDeliveryState;

        if (materializedMessage?.deliveryStateMalformed) {
            logger.debug('[pendingQueue] materialize result ignored malformed pending delivery state', {
                sessionId: this.sessionId,
                localId: materializedLocalId,
                messageSeq: materializedMessage?.seq ?? null,
            });
            if (materializedLocalId) {
                reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.delivery_settlement');
                await this.blockPendingQueueDeliveryLocalId(materializedLocalId, 'unknown', {
                    canonicalOnly: false,
                });
            }
            return { didMaterialize: false, result: { type: 'no_pending' } };
        }

        if (
            materializedMessage
            && unresolvedProviderDeliveryState
            && materializedMessage.localId
        ) {
            // The relay has released a reversible pre-effect block and claimed the same row
            // again. Until this exact response arrives we still accept a late receipt.
            const previous = this.canonicalPendingDeliveryBlocks.get(materializedMessage.localId);
            const previousAttempt = this.pendingInputCustody(materializedMessage.localId)?.attemptId;
            const superseded = previous && previousAttempt !== undefined && materializedMessage.claimedAt != null
                && materializedMessage.claimedAt > previousAttempt;
            if ((superseded || (previous?.status === 'written' && isReversibleProviderInputBlockReason(previous.reason)))
                && this.providerInputTerminalOutcomeByLocalId.get(materializedMessage.localId) !== 'accepted') {
                this.clearCanonicalPendingDeliveryLocalState(materializedMessage.localId);
                this.clearAgentQueueDeliveryAttempt(materializedMessage.localId);
            }
            if (this.canonicalPendingDeliveryByLocalId.has(materializedMessage.localId)) {
                this.pendingReofferNeeded = true;
                this.schedulePendingReoffer();
                logger.debug('[pendingQueue] materialize result suppressed for already-unresolved provider delivery state', {
                    sessionId: this.sessionId,
                    localId: materializedMessage.localId,
                    messageSeq: materializedMessage.seq,
                });
                return { didMaterialize: false, result: { type: 'no_pending' } };
            }
            const id = materializedMessage.localId;
            const custody = new PendingInputCustody(id, reason => {
                if (this.pendingInputCustody(id) !== custody || !this.canDispatchPendingProviderInput(id)) return;
                void this.blockPendingQueueDeliveryLocalId(id, reason, {
                    canonicalOnly: true, ...(reason === 'runtime_disposed_before_delivery' ? { providerEffect: 'none' as const } : {}),
                });
            }, () => {
                for (const rider of this.pendingBatchRiderLocalIdsByCarrier.get(id) ?? []) {
                    this.pendingInputCustody(rider)?.markSubmitted();
                }
            }, materializedMessage.claimedAt ?? undefined);
            this.canonicalPendingDeliveryByLocalId.set(
                materializedMessage.localId,
                {
                    custody,
                    state: unresolvedProviderDeliveryState,
                    producerGeneration,
                    ...(materializedMessage.requestedAction
                        ? { requestedAction: materializedMessage.requestedAction }
                        : {}),
                    ...(materializedMessage.providerAction
                        ? { providerAction: materializedMessage.providerAction }
                        : {}),
                    ...(typeof materializedMessage.createdAt === 'number'
                        ? { sentAtMs: materializedMessage.createdAt }
                        : {}),
                },
            );
            if (opts.custodyOwner) custody.transfer(opts.custodyOwner);
            this.schedulePendingCustodyOutcomeTimeout(materializedMessage.localId);
        }

        if (materializeResult.providerDeliveryContractInvalid === true) {
            // Both materialize transports drop the message whenever they raise this flag
            // (`message: providerDeliveryContractInvalid ? null : message`), so an invalid
            // provider contract is always resolved by blocking the row — a visible, actionable
            // server state — never by parking it in local custody with no successor to inherit it.
            // A materialization that legitimately carries no requested action arrives through the
            // released-server contract with the flag unset and is authorized below.
            logger.debug('[pendingQueue] blocking materialized delivery with an invalid provider contract', {
                sessionId: this.sessionId,
                localId: materializedLocalId,
            });
            if (materializedLocalId) {
                reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.delivery_settlement');
                await this.blockPendingQueueDeliveryLocalId(materializedLocalId, 'unsupported_action', {
                    canonicalOnly: false,
                });
            }
            return { didMaterialize: false, result: { type: 'no_pending' } };
        }

        if (
            this.startedByDaemonProcess
            && materializedMessage?.messageRole === 'user'
        ) {
            const requestedAction = materializedMessage.requestedAction;
            // Prompt admission belongs to Pending and the runner. The daemon observes lifecycle
            // for recovery and switching, but its response is not provider-input authorization.
            // Keep notifications serialized without holding an admitted prompt behind local IPC.
            reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.daemon_lifecycle');
            void this.notifyDaemonConnectedServiceTurnLifecycle(
                'prompt_or_steer',
                undefined,
                undefined,
                requestedAction,
            );
        }

        const shouldClearResolvedCanonicalDelivery = (
            !unresolvedProviderDeliveryState
            && materializedMessage
            && materializedMessage.deliveryState?.unresolved === false
            && materializedMessage.localId
        );

        const isProviderDeliveryHandoff =
            unresolvedProviderDeliveryState?.unresolved === true;
        reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.provider_handoff');
        if (!isClaimCurrent()) {
            if (isProviderDeliveryHandoff && materializedLocalId) {
                this.clearCanonicalPendingDeliveryLocalState(materializedLocalId);
            }
            return {
                didMaterialize: false,
                result: {
                    type: released
                        ? 'no_pending'
                        : 'retryable_transport',
                },
            };
        }
        if (materializedLocalId) {
            this.pendingQueueMaterializedLocalIds.add(materializedLocalId);
        }
        const deliveredMaterializedMessage = await this.deliverPendingQueueMessage(materializedMessage, {
            providerAcceptancePending: isProviderDeliveryHandoff,
        });
        if (deliveredMaterializedMessage === 'handoff_failed') {
            return { didMaterialize: false, result: { type: 'retryable_transport' } };
        }
        if (shouldClearResolvedCanonicalDelivery && materializedMessage?.localId) {
            this.clearCanonicalPendingDeliveryLocalState(materializedMessage.localId);
        }
        logger.debug('[pendingQueue] materialize result', {
            sessionId: this.sessionId,
            didMaterialize: true,
            localId: materializedLocalId,
            didWrite: materializeResult.didWrite,
            messageSeq: materializedMessage?.seq ?? null,
            messageSeqKind: materializedMessage
                ? materializedMessage.seq === null
                    ? 'null'
                    : typeof materializedMessage.seq
                : 'missing',
            messageRole: materializedMessage?.messageRole ?? null,
            deliveredMaterializedMessage,
            providerDeliveryStateUnresolved: materializedMessage?.deliveryState?.unresolved ?? null,
            providerDeliveryStateMalformed: materializedMessage?.deliveryStateMalformed === true,
            providerDeliveryStateInferred: inferredProviderDeliveryState !== null,
            pendingCount: this.pendingQueueState.known ? this.pendingQueueState.pendingCount : undefined,
            pendingVersion: this.pendingQueueState.known ? this.pendingQueueState.pendingVersion : undefined,
        });

        if (
            isProviderDeliveryHandoff
            && materializedMessage?.localId
            && !deliveredMaterializedMessage
        ) {
            reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.delivery_settlement');
            await this.blockCanonicalPendingDeliveries([materializedMessage.localId], 'invalid_prompt_text');
        }

        if (
            materializeResult.didWrite
            && materializedMessage?.messageRole === 'user'
            && materializedMessage.localId
        ) {
            this.recordCommittedUserMessageSeq(
                materializedMessage.localId,
                materializedMessage.seq,
            );
        }

        const message = materializedMessage;
        const messageLocalId = readPendingLocalId(message?.localId);
        if (
            message
            && messageLocalId !== null
            && (
                (
                    typeof message.seq === 'number'
                    && Number.isSafeInteger(message.seq)
                    && message.seq >= 0
                )
                || (
                    isProviderDeliveryHandoff
                    && message.seq === null
                    && deliveredMaterializedMessage
                )
            )
        ) {
            return {
                didMaterialize: true,
                result: {
                    type: 'materialized',
                    localId: messageLocalId,
                    seq: typeof message.seq === 'number' ? message.seq : null,
                    content: message.content ?? null,
                    ...(typeof message.createdAt === 'number' ? { createdAt: message.createdAt } : {}),
                    ...(typeof message.updatedAt === 'number' ? { updatedAt: message.updatedAt } : {}),
                    ...(unresolvedProviderDeliveryState ? { deliveryState: unresolvedProviderDeliveryState } : {}),
                },
            };
        }

        return { didMaterialize: true, result: { type: 'no_pending' } };
    }

    async materializeNextPendingMessageSafely(opts: MaterializeNextPendingOptions = {}): Promise<MaterializeNextPendingResult> {
        const producerGeneration = this.providerInputOutcomeProducerGeneration;
        if (this.pendingDiscoveryArchived) return { type: 'no_pending' };
        if (opts.requestedLocalId !== undefined && readPendingLocalId(opts.requestedLocalId) === null) {
            return { type: 'no_pending' };
        }
        const supervisorState = this.sessionConnectionSupervisor?.getState();
        if (supervisorState?.phase === 'auth_failed') {
            return { type: 'auth_failure', statusCode: 401 };
        }
        if (supervisorState && supervisorState.phase === 'shutting_down') {
            return { type: 'deferred', reason: 'supervisor_offline' };
        }
        if (supervisorState && supervisorState.phase !== 'online') {
            // Supervisor state may lag an exact still-connected session socket. Do not hard-defer
            // here; the server-contract result and exact socket identity are rechecked by the
            // canonical materialization owner below. A disconnected or replaced socket fails closed.
            logger.debug('[pendingQueue] materializing with degraded session socket supervisor', {
                sessionId: this.sessionId,
                phase: supervisorState.phase,
            });
        }
        if (this.pendingPublisherRecovery.state === 'publisher_lost') {
            // Ahead of held custody: an input whose settlement this connection was refused stays
            // held, and the wake must report the lost publisher rather than an empty queue.
            return { type: 'publisher_lost' };
        }
        reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.delivery_reconcile');
        if (!await this.reconcileCanonicalPendingDeliveriesBeforeMaterialization(opts.requestedLocalId, opts.batchHeldLocalIds)) {
            this.logMaterializationHeldByProviderCustody();
            return { type: 'no_pending' };
        }

        const policy = resolvePendingQueueReconcileWhenEmpty(opts, 'skip');
        if (!this.pendingQueueState.known) {
            reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.pending_snapshot');
            await this.reconcilePendingQueueState({ force: true });
        } else if (opts.requestedLocalId === undefined && !this.hasPendingMaterializationWork()) {
            if (policy === 'force') {
                reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.pending_snapshot');
                await this.reconcilePendingQueueState({ force: true });
            } else if (policy === 'throttled') {
                reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.pending_snapshot');
                await this.reconcilePendingQueueState({ force: false });
            }
        }
        if (!this.pendingQueueState.known) {
            return { type: 'retryable_transport' };
        }
        if (opts.requestedLocalId === undefined && !this.hasPendingMaterializationWork()) {
            return { type: 'no_pending' };
        }
        reportPendingMaterializationDiagnosticPhase(opts.onDiagnosticPhase, 'materialize.turn_status');
        const refreshedTurnStatus = await this.reconcileTurnStatusBeforePendingMaterializationIfNeeded({
            activeTurnSteerability: opts.activeTurnSteerability,
        });
        if (!refreshedTurnStatus) {
            this.logPendingMaterializationSkip('turn_status_refresh_failed');
            return { type: 'retryable_transport' };
        }
        if (opts.requestedLocalId === undefined && !this.hasPendingMaterializationWork()) {
            return { type: 'no_pending' };
        }
        // The server selects and conditionally claims the current eligible row in one transaction.
        // Treat our snapshot as a hint so tail appends cannot invalidate that selection.
        // Preserve a version precondition only when the caller explicitly supplied one.

        const inner = await this.runMaterializeNextPendingMessageInner(producerGeneration, {
            custodyOwner: opts.custodyOwner,
            requestedLocalId: opts.requestedLocalId,
            claimBatch: opts.claimBatch,
            expectedPendingVersion: opts.expectedPendingVersion,
            expectedRuntimeActivityRevision: opts.expectedRuntimeActivityRevision,
            pendingQueueDeliveryTiming: opts.pendingQueueDeliveryTiming,
            foregroundState: this.resolvePendingForegroundState(opts.activeTurnSteerability),
            onDiagnosticPhase: opts.onDiagnosticPhase,
        });
        return inner.result;
    }

    /**
     * Known-positive pending count with no materialization attempt is the silent-stuck
     * shape (QA A-F3/C-F2); log why the drain was skipped so it is diagnosable from
     * runner logs without instrumented builds.
     */
    private logPendingMaterializationSkip(
        reason: 'blocked' | 'waiting_for_runtime_activity' | 'runtime_activity_unknown' | 'turn_status_refresh_failed',
        opts: { activeTurnSteerability?: PendingForegroundSteerability } = {},
    ): void {
        logger.debug('[pendingQueue] materialization skipped', {
            sessionId: this.sessionId,
            reason,
            activeTurnSteerability: opts.activeTurnSteerability ?? 'unsteerable',
            hasCanonicalActiveTurn: this.sessionTurnLifecycle.hasActiveTurn(),
            latestTurnStatus: this.latestTurnStatus ?? null,
            pendingCount: this.pendingQueueState.known ? this.pendingQueueState.pendingCount : null,
            pendingVersion: this.pendingQueueState.known ? this.pendingQueueState.pendingVersion : null,
        });
    }

    async popPendingMessage(): Promise<boolean> {
        const producerGeneration = this.providerInputOutcomeProducerGeneration;
        if (this.pendingDiscoveryArchived) return false;
        if (!await this.reconcileCanonicalPendingDeliveriesBeforeMaterialization()) {
            return false;
        }
        if (!this.hasPendingMaterializationWork()) {
            await this.reconcilePendingQueueState({ force: !this.pendingQueueState.known });
        }
        if (!this.hasPendingMaterializationWork()) {
            return false;
        }
        const refreshedTurnStatus = await this.reconcileTurnStatusBeforePendingMaterializationIfNeeded();
        if (!refreshedTurnStatus) {
            return false;
        }
        if (!this.hasPendingMaterializationWork()) {
            return false;
        }
        const inner = await this.runMaterializeNextPendingMessageInner(producerGeneration, {
            foregroundState: this.resolvePendingForegroundState(),
        });
        if (inner.result.type === 'auth_failure') {
            throw createAuthenticationHttpStatusError(
                inner.result.statusCode,
                'Pending queue materialization authentication failed',
            );
        }
        return inner.didMaterialize;
    }
}
