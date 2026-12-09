import { accountSettingsParse, buildUsageLimitIssueFingerprint, isSessionUsageLimitRecoveryForIssue, SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY, SessionUsageLimitRecoveryV1Schema,
  resolveSessionUsageLimitRecoveryResumePromptModeV1, type AccountSettings, type SessionRuntimeIssueV1,
  type SessionUsageLimitRecoveryV1 } from '@happier-dev/protocol';
import type { Metadata } from '@/api/types';
import { RPC_METHODS } from '@happier-dev/protocol/rpc';
import type { Credentials } from '@/persistence';
import type { SessionRuntimeControls } from '@/rpc/handlers/sessionControls';
import { resolveUsageLimitRecoveryFeatureEnabled } from '@/features/usageLimitRecoveryFeatureGate';
import { UsageLimitRecoveryScheduler } from '@/daemon/connectedServices/usageLimitRecovery/UsageLimitRecoveryScheduler';
import { resolveInactiveUsageLimitRecoverySchedulerResult } from '@/daemon/connectedServices/usageLimitRecovery/resolveInactiveUsageLimitRecoverySchedulerResult';
import { continueSessionAfterUsageLimitReset } from '@/daemon/connectedServices/continuation/continueSessionAfterUsageLimitReset';
import { fetchSessionById } from '@/session/transport/http/sessionsHttp';
import { callMachineRpc } from '@/session/transport/rpc/machineRpc';
import { resolveSessionEncryptionContextFromCredentials, resolveSessionStoredContentEncryptionMode,
  tryDecryptSessionMetadata } from '@/session/transport/encryption/sessionEncryptionContext';
import { updateAccountSettingsV2WithRetry } from '@/settings/accountSettings/updateAccountSettingsV2WithRetry';
import { logger } from '@/ui/logger';
import { buildRecoveryIntentFromLatestUsageLimitIssue, buildRecoveryIntentFromUsageLimitIssue, routeSessionUsageLimitRecoveryCheckNow } from './sessionUsageLimitRecoveryControlRouter';
import { readLatestUsageLimitFailureIssue } from './readLatestUsageLimitFailureIssue';
import { hasSameUsageLimitRecoveryIdentity, isPendingUsageLimitRecoveryStatus, mergeUsageLimitRecoveryExplicitRearm } from './mergeUsageLimitRecoveryIntent';
import { mergeUsageLimitRecoveryFieldIntoMetadata } from './persistUsageLimitRecoveryFieldDurably';
import { DEFAULT_USAGE_LIMIT_RECOVERY_BACKOFF_MS } from './createBackoffSessionUsageLimitRecoveryControlAdapter';

type RecoverySupersession =
  | Readonly<{ kind: 'turn_completed'; observedAtMs: number }>
  | Readonly<{ kind: 'turn_activity' }>;

/** The server's latest turn as restore reads it; anything but a completion keeps ordinary restoration. */
type LatestTurnCompletion =
  | Readonly<{ kind: 'completed'; observedAtMs: number }>
  | Readonly<{ kind: 'not_completed' }>
  | Readonly<{ kind: 'session_unavailable' }>
  | Readonly<{ kind: 'lookup_failed'; cause: unknown }>;

type RuntimeControls = Required<Pick<SessionRuntimeControls,
  'enableUsageLimitWaitResume' | 'cancelUsageLimitWaitResume' | 'checkUsageLimitRecoveryNow'>>;

/** The live Session owns ordinary quota waits; inactive recovery uses the same router and Pending continuation. */
export function createSessionUsageLimitRecoveryRuntime(deps: Readonly<{
  sessionId: string;
  getMetadata: () => Metadata | null;
  updateMetadata: (update: (metadata: Metadata) => Metadata) => Promise<void>;
  getCredentials: () => Promise<Credentials | null>;
  getAccountSettings: () => AccountSettings | null;
  notifyUsageLimitWaitResumeCancelled: (request: Readonly<{ sessionId: string; attemptId: string }>) => Promise<unknown>;
  nowMs?: () => number;
}>) {
  const nowMs = deps.nowMs ?? Date.now;
  let disposed = false;
  let acceptedFailure: SessionRuntimeIssueV1 | null = null;
  const read = (): SessionUsageLimitRecoveryV1 | null => {
    const parsed = SessionUsageLimitRecoveryV1Schema.safeParse(deps.getMetadata()?.[SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY]);
    return parsed.success ? parsed.data : null;
  };
  const persist = async (intent: SessionUsageLimitRecoveryV1, observationBase?: Record<string, unknown>) => {
    const baseMetadata = observationBase ?? deps.getMetadata() ?? {};
    await deps.updateMetadata((metadata) => {
      return mergeUsageLimitRecoveryFieldIntoMetadata({ latestMetadata: metadata,
        baseMetadata, candidateMetadata: { [SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY]: intent },
        ...(observationBase ? { mode: 'observed_timing' } : {}),
      }) as Metadata;
    });
  };
  const scheduler = new UsageLimitRecoveryScheduler({ nowMs,
    store: {
      read,
      write: async (_sessionId, intent) => await persist(intent),
      merge: async (_sessionId, intent, merge) => {
        let committed: SessionUsageLimitRecoveryV1 | null = null;
        await deps.updateMetadata((metadata) => {
          const parsed = SessionUsageLimitRecoveryV1Schema.safeParse(metadata[SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY]);
          committed = merge(parsed.success ? parsed.data : null, intent);
          return committed ? { ...metadata, [SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY]: committed } : metadata;
        });
        return committed;
      },
    },
    recover: async (intent) => {
      if (disposed || intent.runtimeAuthRecoveryAttemptId) return { status: 'superseded' };
      if (!await resolveUsageLimitRecoveryFeatureEnabled()) {
        return { status: 'wait', nextCheckAtMs: nowMs() + DEFAULT_USAGE_LIMIT_RECOVERY_BACKOFF_MS,
          lastProbeError: 'feature_disabled' };
      }
      const context = await readContext();
      if (!context) return { status: 'wait', nextCheckAtMs: nowMs() + DEFAULT_USAGE_LIMIT_RECOVERY_BACKOFF_MS,
        lastProbeError: 'usage_limit_recovery_session_unavailable' };
      const latest = readLatestUsageLimitFailureIssue(context.rawSession);
      const current = read();
      if (!current || !hasSameUsageLimitRecoveryIdentity(current, intent)) return { status: 'superseded' };
      if (!latest || buildUsageLimitIssueFingerprint(latest) !== intent.issueFingerprint) {
        const awaitingAcceptedFailure = acceptedFailure && buildUsageLimitIssueFingerprint(acceptedFailure) === intent.issueFingerprint
          && (latest?.occurredAt ?? 0) < acceptedFailure.occurredAt
          && (context.rawSession.latestTurnStatusObservedAt ?? 0) < acceptedFailure.occurredAt;
        return awaitingAcceptedFailure ? { status: 'wait', nextCheckAtMs: nowMs() + DEFAULT_USAGE_LIMIT_RECOVERY_BACKOFF_MS,
          lastProbeError: 'usage_limit_recovery_terminal_mutation_pending' } : { status: 'superseded' };
      }
      const result = await runRoutedCheck(context, intent);
      return resolveInactiveUsageLimitRecoverySchedulerResult({ result, nowMs: nowMs(), fallbackRetryDelayMs: DEFAULT_USAGE_LIMIT_RECOVERY_BACKOFF_MS });
    },
  });

  async function readContext() {
    const credentials = await deps.getCredentials();
    if (!credentials) return null;
    const rawSession = await fetchSessionById({ token: credentials.token, sessionId: deps.sessionId });
    if (!rawSession) return null;
    const metadata = tryDecryptSessionMetadata({ credentials, rawSession });
    if (!metadata) return null;
    return { credentials, token: credentials.token, sessionId: deps.sessionId, rawSession, metadata,
      currentMachineId: deps.getMetadata()?.machineId ?? null,
      ctx: resolveSessionEncryptionContextFromCredentials(credentials, rawSession), mode: resolveSessionStoredContentEncryptionMode(rawSession) };
  }

  async function runRoutedCheck(context: NonNullable<Awaited<ReturnType<typeof readContext>>>, intent: SessionUsageLimitRecoveryV1,
    request: Parameters<RuntimeControls['checkUsageLimitRecoveryNow']>[0] = { sessionId: deps.sessionId }) {
      const result = await routeSessionUsageLimitRecoveryCheckNow({ ...context,
        request,
        callLiveSessionRpc: async () => ({ ok: false, errorCode: 'unsupported_session_runtime_method' }),
        checkRuntimeAuthUsageLimitRecovery: async () => {
          const unavailable = { ok: false, errorCode: 'session_usage_limit_recovery_control_remote_unavailable' };
          if (!context.currentMachineId) return unavailable;
          try {
            return await callMachineRpc({ credentials: context.credentials, machineId: context.currentMachineId,
              method: RPC_METHODS.DAEMON_SESSION_USAGE_LIMIT_CHECK_NOW, request,
              authorization: { kind: 'session.write', sessionId: deps.sessionId } });
          } catch {
            return unavailable;
          }
        },
        resumeInactiveSessionWhenReady: async ({ rawSession, metadata, readiness }) => {
          const parsed = SessionUsageLimitRecoveryV1Schema.safeParse(metadata[SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY]);
          if (!parsed.success) return false;
          const continued = await continueSessionAfterUsageLimitReset({ credentials: context.credentials,
            sessionId: deps.sessionId, rawSession, metadata, recovery: parsed.data,
            ...(readiness ? { readiness } : {}),
            nowMs: nowMs(), customResumePrompt: deps.getAccountSettings()?.usageLimitRecoverySettingsV1?.customResumePrompt,
            isCurrent: () => {
              const fresh = read();
              return !disposed && Boolean(fresh && fresh.status !== 'cancelled' && fresh.status !== 'exhausted'
                && hasSameUsageLimitRecoveryIdentity(fresh, intent) && !fresh.runtimeAuthRecoveryAttemptId);
            }, ensureRuntime: async () => !disposed,
          });
          return continued;
        },
      });
      const record = result && typeof result === 'object' ? result as Record<string, unknown> : null;
      const nextMetadata = record?.metadata;
      if (nextMetadata && typeof nextMetadata === 'object') {
        const next = SessionUsageLimitRecoveryV1Schema.safeParse((nextMetadata as Record<string, unknown>)[SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY]);
        if (next.success) {
          const observationBase = record?.ok === true && record.status === 'waiting'
            && next.data.status === 'waiting' && !next.data.runtimeAuthRecoveryAttemptId
            ? context.metadata
            : undefined;
          await persist(next.data, observationBase);
        }
      }
      return result;
  }

  async function enable(request: Parameters<RuntimeControls['enableUsageLimitWaitResume']>[0], probeUnknownTiming = true) {
    if (disposed || request.sessionId !== deps.sessionId) return { ok: false, errorCode: 'invalid_input' };
    const context = await readContext();
    if (!context) return { ok: false, errorCode: 'usage_limit_recovery_session_unavailable' };
    const existing = read();
    if (existing?.runtimeAuthRecoveryAttemptId) return { ok: false, errorCode: 'unsupported_session_runtime_method' };
    const resumePromptMode = resolveSessionUsageLimitRecoveryResumePromptModeV1({ explicit: request.resumePromptMode,
      existingIntent: existing, accountSettings: deps.getAccountSettings() });
    const intent = buildRecoveryIntentFromLatestUsageLimitIssue({ rawSession: context.rawSession,
      connectedServices: context.metadata.connectedServices, resumePromptMode,
      ...(request.issueFingerprint ? { issueFingerprint: request.issueFingerprint } : {}) });
    if (!intent) return { ok: false, errorCode: 'usage_limit_issue_unavailable' };
    if (request.rememberPreference) await updateAccountSettingsV2WithRetry({ credentials: context.credentials,
      mutate: (settings) => ({ ...settings, usageLimitRecoverySettingsV1: {
        ...accountSettingsParse(settings).usageLimitRecoverySettingsV1, v: 1, mode: 'auto_wait' } }) });
    return await arm(intent, probeUnknownTiming && intent.resetAtMs === null
      && readLatestUsageLimitFailureIssue(context.rawSession)?.usageLimit?.retryAfterMs == null);
  }

  async function arm(intent: SessionUsageLimitRecoveryV1, probeUnknownTiming: boolean) {
    const armed = mergeUsageLimitRecoveryExplicitRearm(read(), { ...intent, armedAtMs: nowMs() });
    await scheduler.upsertScheduled({ sessionId: deps.sessionId, intent: armed });
    if (probeUnknownTiming) {
      await scheduler.checkNow({ sessionId: deps.sessionId });
    }
    return { ok: true, recovery: read() ?? armed };
  }

  const controls: RuntimeControls = {
    enableUsageLimitWaitResume: enable,
    cancelUsageLimitWaitResume: async (request) => {
      if (request.sessionId !== deps.sessionId) return { ok: false, errorCode: 'invalid_input' };
      const cancelled = await scheduler.cancelExact(request);
      return cancelled.status === 'cancelled' ? { ok: true, recovery: cancelled.intent }
        : { ok: false, errorCode: 'usage_limit_recovery_attempt_superseded' };
    },
    checkUsageLimitRecoveryNow: async (request) => {
      if (request.sessionId !== deps.sessionId) return { ok: false, errorCode: 'invalid_input' };
      if (request.operation === 'switch_account_now') return { ok: false, errorCode: 'unsupported_session_runtime_method' };
      let current = read();
      if (current?.status === 'cancelled') return { ok: true, status: 'cancelled' };
      if (current?.status === 'exhausted') return { ok: true, status: 'exhausted' };
      if (current?.runtimeAuthRecoveryAttemptId && request.operation !== 'consume_reset_credit') {
        try {
          const context = await readContext();
          return context ? await runRoutedCheck(context, current, request)
            : { ok: false, errorCode: 'session_usage_limit_recovery_control_remote_unavailable' };
        } catch {
          return { ok: false, errorCode: 'session_usage_limit_recovery_control_remote_unavailable' };
        }
      }
      if (!current || current.status === 'paused') {
        const enabled = await enable(request, false);
        if (!enabled.ok) return enabled;
        current = read();
      }
      if (current && request.resumePromptMode && current.resumePromptMode !== request.resumePromptMode) {
        await persist({ ...current, resumePromptMode: request.resumePromptMode });
      }
      if (request.operation === 'consume_reset_credit') {
        if (!current || current.runtimeAuthRecoveryAttemptId) return { ok: false, errorCode: 'unsupported_session_runtime_method' };
        const context = await readContext();
        if (!context) return { ok: false, errorCode: 'usage_limit_recovery_session_unavailable' };
        const result = await runRoutedCheck(context, current, request);
        const latest = read();
        if (latest) await scheduler.upsertScheduled({ sessionId: deps.sessionId, intent: latest });
        return result;
      }
      return { ok: true, ...await scheduler.checkNow({ sessionId: deps.sessionId }) };
    },
  };

  async function observeSupersession(event: RecoverySupersession): Promise<void> {
    if (disposed || (event.kind === 'turn_completed' && acceptedFailure && acceptedFailure.occurredAt > event.observedAtMs)) return;
    acceptedFailure = null;
    const intent = read();
    if (!intent || (event.kind === 'turn_completed' && intent.armedAtMs > event.observedAtMs)) return;
    const attemptId = intent.runtimeAuthRecoveryAttemptId;
    // Starts, steers and cancellations leave daemon-owned waits in place.
    if (attemptId && (event.kind !== 'turn_completed'
      || (intent.status !== 'waiting' && intent.status !== 'exhausted'))) return;
    const result = await scheduler.cancelExact({ sessionId: deps.sessionId, issueFingerprint: intent.issueFingerprint,
      armedAtMs: intent.armedAtMs, runtimeAuthRecoveryAttemptId: attemptId });
    if (attemptId && result.status === 'cancelled') {
      await deps.notifyUsageLimitWaitResumeCancelled({ sessionId: deps.sessionId, attemptId });
    }
  }

  /**
   * When the server's latest turn for this session completed, if it did. A turn that completed
   * while no live observer ran (before this runtime started, or on a build without the live check)
   * is the same proof as one observed live, so a restored runtime settles the recovery it supersedes.
   */
  async function readLatestTurnCompletion(): Promise<LatestTurnCompletion> {
    let context: Awaited<ReturnType<typeof readContext>>;
    try {
      context = await readContext();
    } catch (cause) {
      return { kind: 'lookup_failed', cause };
    }
    if (!context) return { kind: 'session_unavailable' };
    const observedAtMs = context.rawSession.latestTurnStatusObservedAt;
    return context.rawSession.latestTurnStatus === 'completed' && typeof observedAtMs === 'number' && Number.isFinite(observedAtMs)
      ? { kind: 'completed', observedAtMs }
      : { kind: 'not_completed' };
  }

  return {
    controls,
    restore: async () => {
      const stored = read();
      if (stored && (isPendingUsageLimitRecoveryStatus(stored.status) || stored.status === 'exhausted')) {
        const completion = await readLatestTurnCompletion();
        if (completion.kind === 'completed' && completion.observedAtMs >= stored.armedAtMs) {
          // Settles the recovery the completion supersedes. Restoration below re-reads the intent:
          // a newer wait stored during the lookup is kept by the supersession and restored here.
          await observeSupersession({ kind: 'turn_completed', observedAtMs: completion.observedAtMs });
        }
        // Without completion evidence (a transient lookup failure) the recovery is restored as usual;
        // the next completed turn, observed live, still settles it.
        if (completion.kind === 'lookup_failed') {
          logger.debug('[usage-limit-recovery] Latest turn unavailable at restore; restoring the recovery as usual', {
            sessionId: deps.sessionId, errorType: completion.cause instanceof Error ? completion.cause.name : 'unknown' });
        }
      }
      const intent = read();
      if (!intent || intent.runtimeAuthRecoveryAttemptId
        || !isPendingUsageLimitRecoveryStatus(intent.status)) return;
      if (!await resolveUsageLimitRecoveryFeatureEnabled() || disposed) return;
      await scheduler.upsertScheduled({ sessionId: deps.sessionId, intent });
    },
    observeFailure: async (issue: SessionRuntimeIssueV1) => {
      acceptedFailure = issue.source === 'usage_limit' ? issue : null;
      if (disposed || issue.source !== 'usage_limit' || !issue.usageLimit
        || issue.usageLimit.recoverability !== 'wait' || deps.getAccountSettings()?.usageLimitRecoverySettingsV1?.mode !== 'auto_wait') return;
      if (!await resolveUsageLimitRecoveryFeatureEnabled() || disposed || acceptedFailure !== issue) return;
      const existing = read();
      if (existing && isSessionUsageLimitRecoveryForIssue(issue, existing)) return;
      const resumePromptMode = resolveSessionUsageLimitRecoveryResumePromptModeV1({ existingIntent: existing,
        accountSettings: deps.getAccountSettings() });
      const intent = buildRecoveryIntentFromUsageLimitIssue({ issue, resumePromptMode,
        connectedServices: deps.getMetadata()?.connectedServices });
      if (intent) await arm(intent, intent.resetAtMs === null && issue.usageLimit.retryAfterMs == null);
    },
    observeSupersession,
    dispose: () => { disposed = true; scheduler.dispose(); },
    reportError: (error: unknown) => logger.warn('[usage-limit-recovery] Session recovery could not progress', {
      sessionId: deps.sessionId, errorType: error instanceof Error ? error.name : 'unknown' }),
  };
}
