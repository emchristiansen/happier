import type { SessionUserMessageAdmissionBody } from '@/session/services/admitSessionUserMessage';
import { createHash } from 'node:crypto';

import {
  buildUsageLimitIssueFingerprint,
  readPendingLocalId,
  TIMEOUT_FLOOR_MS,
  resolvePendingPriorityInvocation,
  type SessionContinuationResumePromptModeV1,
} from '@happier-dev/protocol';
import { resolveSessionPendingQueueDeliveryTiming } from '@/agent/runtime/sessionInput/pendingQueueDrainPolicy';
import { listQueuedPendingQueueV2RequestedActionsFromServer } from '@/api/session/pendingQueueV2Transport';
import type { Credentials } from '@/persistence';
import { sendSessionMessage } from '@/session/services/sendSessionMessage';
import type { RawSessionRecord } from '@/session/transport/http/sessionsHttp';
import { getActiveAccountSettingsSnapshot } from '@/settings/accountSettings/activeAccountSettingsSnapshot';
import { logger } from '@/ui/logger';

import { buildContinuationResumePrompt } from './continuationResumePrompt';
import { registeredFailureBinding } from '../runtimeAuth/markPerSessionMemberHomeFailureReport';
import type { ConnectedServiceRuntimeTarget } from '../runtimeRegistry/target';
import type { ConnectedServiceRuntimeAuthFailureKind } from '../runtimeAuth/types';
import type { ConnectedServiceSessionAuthSwitchReason } from '../runtimeAuth/connectedServiceSessionAuthSwitchCore';

export type ConnectedServiceContinuationInterruption =
  | 'none'
  | 'clean_boundary'
  | 'forced_turn_cancelled'
  | 'provider_failed_turn';

type ConnectedServiceContinuationMessageDispatcherDeps = Readonly<{
  credentials: Credentials;
  sendMessage?: typeof sendSessionMessage;
  assertCanAdmit?: () => void;
  preserveAdmission?: (body: SessionUserMessageAdmissionBody) => Promise<SessionUserMessageAdmissionBody>;
}>;

export type RuntimeAuthRecoveryContinuationAdmission = Readonly<{
  armedAtMs: number;
  registration?: ConnectedServiceRuntimeTarget | null;
  groupId?: string | null;
  runtimeIssueFingerprint?: string | null;
  isCurrent: () => boolean;
  readActiveTurnId: () => string | null;
}>;

export function createConnectedServiceContinuationHandler(params: Readonly<{
  credentials: Credentials;
  interruptedOriginId?: string | null;
  resumePromptMode: SessionContinuationResumePromptModeV1;
  customResumePrompt?: string | null;
  recoveryKind?: ConnectedServiceRuntimeAuthFailureKind | null;
  serviceId?: string;
  runtimeAuthRecovery?: RuntimeAuthRecoveryContinuationAdmission;
  resolveInterruption: (input: Readonly<{
    sessionId: string;
    action: 'hot_applied' | 'restart_requested';
    switchReason?: ConnectedServiceSessionAuthSwitchReason;
  }>) => ConnectedServiceContinuationInterruption;
}>) {
  const dispatcher = createConnectedServiceContinuationMessageDispatcher({ credentials: params.credentials });
  return async (input: Readonly<{
    sessionId: string;
    attemptId: string;
    action: 'hot_applied' | 'restart_requested';
    switchReason?: ConnectedServiceSessionAuthSwitchReason;
  }>) => {
    const interruptedOriginId = params.interruptedOriginId?.trim() ?? '';
    if (!interruptedOriginId) return;
    await dispatcher.enqueueInterruptedOriginContinuation({
      sessionId: input.sessionId,
      attemptId: input.attemptId,
      interruptedOriginId,
      interruption: params.resolveInterruption({
        sessionId: input.sessionId,
        action: input.action,
        switchReason: input.switchReason,
      }),
      resumePromptMode: params.resumePromptMode,
      customResumePrompt: params.customResumePrompt,
      recoveryKind: params.recoveryKind,
      serviceId: params.serviceId,
      runtimeAuthRecovery: params.runtimeAuthRecovery,
    });
  };
}

function createContinuationLocalId(sessionId: string, attemptId: string, interruptedOriginId: string): string {
  if (!sessionId.trim() || !attemptId.trim() || !interruptedOriginId.trim()) {
    throw new Error('connected_service_continuation_identity_invalid');
  }
  const digest = createHash('sha256')
    .update(JSON.stringify([sessionId, attemptId, interruptedOriginId]))
    .digest('hex')
    .slice(0, 32);
  const localId = `connected-service-continuation:${digest}`;
  const validated = readPendingLocalId(localId);
  if (validated === null) {
    throw new Error('connected_service_continuation_local_id_invalid');
  }
  return validated;
}

/**
 * Queued messages wait until the Session's background work is done, and it still runs: nothing in the queue
 * goes out now, so nothing there would start the stopped turn again. The queue keeps waiting.
 */
async function queuedInputWaitsForRuntimeIdle(token: string, rawSession: RawSessionRecord): Promise<boolean> {
  if (rawSession.active !== true || rawSession.runtimeActivityState !== 'active'
    || resolveSessionPendingQueueDeliveryTiming(getActiveAccountSettingsSnapshot()?.settings) !== 'after_runtime_idle') return false;
  const queued = await listQueuedPendingQueueV2RequestedActionsFromServer({ token, sessionId: rawSession.id });
  return queued.length > 0
    && !queued.some((action) => action !== null && resolvePendingPriorityInvocation(action.kind, 'ready', true) !== null);
}

export function createConnectedServiceContinuationMessageDispatcher(
  deps: ConnectedServiceContinuationMessageDispatcherDeps,
) {
  const sendMessage = deps.sendMessage ?? sendSessionMessage;
  const admitBesideQueuedInput = async (rawSession: RawSessionRecord) =>
    await queuedInputWaitsForRuntimeIdle(deps.credentials.token, rawSession);

  return {
    async sendContinuationPrompt(input: Readonly<{
      sessionId: string;
      prompt: string;
      localId: string;
      continuationLocalIdForTurn?: (turnId: string) => string;
      isCurrent?: Parameters<typeof sendSessionMessage>[0]['canAdmit'];
    }>): Promise<Readonly<{ suppressed: boolean; localId: string }>> {
      const sent = await sendMessage({
        credentials: deps.credentials,
        ...(deps.preserveAdmission ? { preserveAdmission: deps.preserveAdmission } : {}),
        ...(deps.assertCanAdmit ? { assertCanAdmit: deps.assertCanAdmit } : {}),
        idOrPrefix: input.sessionId,
        message: input.prompt,
        localId: input.localId,
        ...(input.continuationLocalIdForTurn ? { continuationLocalIdForTurn: input.continuationLocalIdForTurn } : {}),
        requestedAction: { v: 1, kind: 'send_now' },
        pendingAdmissionMode: 'continuation_if_no_queued_user_input',
        admitBesideQueuedInput,
        ...(input.isCurrent ? { canAdmit: input.isCurrent } : {}),
        resumeInactiveSession: false,
        wait: false,
        // Eric, 2026-12-09: timeouts are at least 60 s. Was 1 ms, which timed out the runner wake nudge before it could answer;
        // with wait: false nothing else waits on it, and the nudge returns as soon as the runner answers.
        timeoutMs: TIMEOUT_FLOOR_MS,
      });
      if (!sent.ok) {
        if (sent.code === 'session_archived') {
          throw Object.assign(new Error(`continuation_prompt_send_failed:${sent.code}`), {
            code: 'connected_service_continuation_failure_superseded', retryable: false,
          });
        }
        throw new Error(`continuation_prompt_send_failed:${sent.code}`);
      }
      return { suppressed: sent.suppressed === true, localId: sent.localId };
    },

    async enqueueInterruptedOriginContinuation(input: Readonly<{
      sessionId: string;
      attemptId: string;
      interruptedOriginId: string;
      interruption: ConnectedServiceContinuationInterruption;
      resumePromptMode: SessionContinuationResumePromptModeV1;
      customResumePrompt?: string | null;
      recoveryKind?: ConnectedServiceRuntimeAuthFailureKind | null;
      afterUsageLimitReset?: boolean;
      claudeCredentialRestart?: boolean;
      serviceId?: string;
      runtimeAuthRecovery?: RuntimeAuthRecoveryContinuationAdmission;
      isCurrent?: Parameters<typeof sendSessionMessage>[0]['canAdmit'];
    }>): Promise<
      | Readonly<{ status: 'not_interrupted' | 'disabled' | 'suppressed_newer_user_input' }>
      | Readonly<{ status: 'enqueued'; localId: string }>
    > {
      if (input.interruption === 'none' || input.interruption === 'clean_boundary') {
        return { status: 'not_interrupted' };
      }
      if (input.resumePromptMode === 'off') {
        return { status: 'disabled' };
      }
      const prompt = buildContinuationResumePrompt({
        resumePromptMode: input.resumePromptMode,
        customResumePrompt: input.customResumePrompt,
        recoveryKind: input.recoveryKind,
        afterUsageLimitReset: input.afterUsageLimitReset,
      });
      const localId = createContinuationLocalId(input.sessionId, input.attemptId, input.interruptedOriginId);
      const recovery = input.runtimeAuthRecovery;
      const poolQuotaRecovery = Boolean(recovery?.groupId && input.recoveryKind === 'usage_limit');
      const isCurrent: typeof input.isCurrent = recovery
        ? async (context) => {
            if (input.isCurrent && !(await input.isCurrent(context))) return false;
            if (!recovery.isCurrent()) return false;
            const session = context.rawSession;
            const activeTurnId = recovery.readActiveTurnId();
            const failedAtMs = session.lastRuntimeIssue?.occurredAt ?? session.latestTurnStatusObservedAt;
            const projectedFailureFingerprint = session.lastRuntimeIssue
              ? buildUsageLimitIssueFingerprint(session.lastRuntimeIssue) : null;
            // The latest turn projection covers consumed messages too; queued-input
            // admission alone cannot protect a newer running/completed/failed turn.
            // Provider observers may enrich the same rejection with another occurrence
            // timestamp or reset boundary. Fingerprint bytes are diagnostic evidence,
            // not a shared failure identity: fence newer failures by recovery arming.
            // A retry may itself have failed while the member switch was
            // settling. Resume that failed quota turn by its own Pending ID.
            const issue = session.lastRuntimeIssue;
            const projectedService = issue?.usageLimit?.connectedService;
            // Older member homes published the failed turn before adding the pool
            // to their report. Only this session's registration can supply it.
            const registration = recovery.registration;
            const registeredBinding = session.id === input.sessionId
              ? registeredFailureBinding(registration, input.sessionId, input.serviceId)
              : null;
            const projectedGroup = projectedService?.groupId ?? registeredBinding?.groupId;
            const projectedServiceId = projectedService?.serviceId ?? registeredBinding?.serviceId;
            const retryQuotaTurn = poolQuotaRecovery && session.id === input.sessionId && Boolean(session.latestTurnId?.trim())
              && issue?.code === 'usage_limit' && issue.status === 'failed'
              && projectedGroup === recovery.groupId
              && Boolean(input.serviceId) && projectedServiceId === input.serviceId;
            const supersededRecovery = session.archivedAt != null
              || (poolQuotaRecovery && session.latestTurnStatus === 'failed' && !retryQuotaTurn)
              || Boolean(activeTurnId && session.latestTurnId && activeTurnId !== session.latestTurnId)
              || (session.latestTurnStatus === 'failed' && typeof failedAtMs === 'number'
                && Number.isFinite(recovery.armedAtMs) && failedAtMs > recovery.armedAtMs && !retryQuotaTurn);
            if (!supersededRecovery && session.latestTurnStatus === 'failed'
              && typeof failedAtMs === 'number' && Number.isFinite(recovery.armedAtMs)) {
              return true;
            }
            // Local failure reporting does not await its durable turn projection.
            // A local failed turn is cleared before its durable projection settles,
            // and daemon replacement also loses that local witness. Keep the latest
            // in-progress projection pending under the scheduler's existing budget.
            const retryable = !supersededRecovery && session.latestTurnStatus === 'in_progress'
              && Boolean(session.latestTurnId)
              && (!activeTurnId || activeTurnId === session.latestTurnId);
            const code = supersededRecovery
              ? 'connected_service_continuation_failure_superseded'
              : retryable ? 'connected_service_continuation_turn_projection_pending'
                : 'connected_service_continuation_turn_projection_unavailable';
            logger.infoFile(retryable
              ? '[ConnectedServices] Runtime-auth continuation awaiting turn projection'
              : '[ConnectedServices] Runtime-auth continuation cannot confirm failed turn', {
              sessionId: input.sessionId, code, retryable, armedAtMs: recovery.armedAtMs, activeTurnId,
              latestTurnId: session.latestTurnId ?? null,
              latestTurnStatus: session.latestTurnStatus ?? null,
              latestTurnStatusObservedAt: session.latestTurnStatusObservedAt ?? null,
              runtimeIssueOccurredAt: session.lastRuntimeIssue?.occurredAt ?? null,
              expectedRuntimeIssueFingerprint: recovery.runtimeIssueFingerprint ?? null,
              projectedFailureFingerprint,
            });
            throw Object.assign(new Error(code), { code, retryable });
          }
        : input.isCurrent;
      // Auth expiry can wake a Claude credential restart on either a group or a member home.
      // Pending admits the same turn once, even across daemon retries.
      const continuationLocalIdForTurn = poolQuotaRecovery || input.claudeCredentialRestart || (input.serviceId === 'claude-subscription' && input.recoveryKind === 'auth_expired')
        ? (turnId: string) => createContinuationLocalId(input.sessionId, 'credential-interruption', turnId)
        : undefined;
      const sent = await this.sendContinuationPrompt({
        sessionId: input.sessionId, prompt, localId, isCurrent, continuationLocalIdForTurn,
      });
      if (sent.suppressed) {
        return { status: 'suppressed_newer_user_input' };
      }
      return { status: 'enqueued', localId: sent.localId };
    },
  };
}
