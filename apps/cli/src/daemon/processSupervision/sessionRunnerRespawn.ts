/**
 * Session runner respawn scheduling for the daemon.
 *
 * This is responsible for restarting session runner processes after unexpected termination,
 * while ensuring stop requests never trigger restart loops.
 */

import type { SpawnSessionOptions } from '@/rpc/handlers/registerSessionHandlers';
import type { TrackedSession } from '@/daemon/types';
import {
  CONNECTED_SERVICE_UX_DIAGNOSTIC_CODES,
  SPAWN_SESSION_ERROR_CODES,
  isConnectedServiceResumeUnreachableSpawnErrorDetail,
  isConnectedServiceUxDiagnosticSpawnErrorDetail,
} from '@happier-dev/protocol';

import { RestartController } from '@/subprocess/supervision/restartController';
import type { StopRequest, TerminationEvent } from '@/subprocess/supervision/types';

export type DaemonChildExit = Readonly<{ reason: string; code: number | null; signal: string | null }>;

/**
 * Why the daemon itself ended a runner it wants relaunched at once: a connected-service account or
 * credential change, or a planned move of an idle runner onto the current CLI runtime. Both run on the
 * intended-restart budget; the cause only names the relaunch truthfully in the log.
 */
export type SessionRunnerForcedRestartCause = 'connected_service' | 'version_runtime_refresh';

export type SessionRunnerRespawnManager = Readonly<{
  markStopRequested: (sessionId: string, request: StopRequest) => void;
  clearStopRequested: (sessionId: string) => void;
  handleUnexpectedExit: (
    trackedSession: TrackedSession,
    exit: DaemonChildExit,
    options?: Readonly<{ forcedRestart?: SessionRunnerForcedRestartCause; quotaRecoveryAttemptId?: string }>,
  ) => void;
}>;

export type SessionRunnerRespawnOptionsResolver = (input: Readonly<{
  sessionId: string;
  previousPid: number;
  spawnOptions: SpawnSessionOptions;
  vendorResumeId: string;
  defaultOptions: SpawnSessionOptions;
}>) => SpawnSessionOptions | Promise<SpawnSessionOptions>;

export type SessionRunnerRespawnTerminalReason =
  | 'already_running'
  | 'stop_requested'
  | 'missing_spawn_options'
  | 'directory_approval_required'
  | 'not_authenticated'
  | 'resume_unreachable'
  | 'no_restart';

function normalizeSessionId(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim() : '';
}

function normalizeOptionalString(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim() : '';
}

function isNotAuthenticatedSpawnResult(result: unknown): boolean {
  if (!result || typeof result !== 'object') return false;
  const value = result as { code?: unknown; error?: unknown; errorCode?: unknown; errorMessage?: unknown };
  return (
    value.code === 'not_authenticated' ||
    value.error === 'not_authenticated' ||
    value.errorCode === 'not_authenticated' ||
    value.errorMessage === 'not_authenticated'
  );
}

function isChildExitedBeforeWebhookSpawnResult(result: unknown): boolean {
  if (!result || typeof result !== 'object') return false;
  const value = result as Readonly<{ type?: unknown; errorCode?: unknown }>;
  return (
    value.type === 'error'
    && value.errorCode === SPAWN_SESSION_ERROR_CODES.CHILD_EXITED_BEFORE_WEBHOOK
  );
}

function isResumeUnreachableSpawnResult(result: unknown): boolean {
  if (!result || typeof result !== 'object') return false;
  const value = result as { errorDetail?: unknown };
  return isConnectedServiceResumeUnreachableSpawnErrorDetail(value.errorDetail);
}

/**
 * The account group refused the relaunch with a refusal a later attempt can clear on its own (no member
 * can take the session now: all spent, held, or a launch unsettled). Read from the typed spawn error
 * detail that `buildPerSessionSpawnErrorResult` writes, never from the message text.
 */
function isGroupRecoveryRefusalSpawnResult(result: unknown): boolean {
  if (!result || typeof result !== 'object') return false;
  const value = result as Readonly<{ type?: unknown; errorCode?: unknown; errorDetail?: unknown }>;
  return value.type === 'error'
    && value.errorCode === SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED
    && isConnectedServiceUxDiagnosticSpawnErrorDetail(value.errorDetail)
    && value.errorDetail.uxDiagnostic.code === CONNECTED_SERVICE_UX_DIAGNOSTIC_CODES.noEligibleGroupMember
    && value.errorDetail.uxDiagnostic.retryable === true;
}

function toTerminationEvent(exit: DaemonChildExit): TerminationEvent {
  if (typeof exit.signal === 'string' && exit.signal.trim().length > 0) {
    return { type: 'signaled', signal: exit.signal as NodeJS.Signals };
  }
  if (typeof exit.code === 'number' && Number.isFinite(exit.code)) {
    return { type: 'exited', code: Math.max(0, Math.trunc(exit.code)) };
  }
  if (exit.reason === 'process-missing' || exit.reason === 'process-reused') return { type: 'missing' };
  if (exit.reason === 'process-error') {
    return { type: 'spawn_error', errorName: 'Error', errorMessage: 'process-error' };
  }
  return { type: 'exited', code: 1 };
}

const connectedServiceRestartRequestedTerminationEvent: TerminationEvent = {
  type: 'spawn_error',
  errorName: 'ConnectedServiceRestartRequested',
  errorMessage: 'connected_service_auth_group_restart_requested',
};

const versionRuntimeRefreshRequestedTerminationEvent: TerminationEvent = {
  type: 'spawn_error',
  errorName: 'VersionRuntimeRefreshRequested',
  errorMessage: 'version_runtime_refresh_restart_requested',
};

const FORCED_RESTART_TERMINATION_EVENTS: Readonly<Record<SessionRunnerForcedRestartCause, TerminationEvent>> = {
  connected_service: connectedServiceRestartRequestedTerminationEvent,
  version_runtime_refresh: versionRuntimeRefreshRequestedTerminationEvent,
};

type SessionRunnerRespawnKind = 'connected_service_intended_restart' | 'version_runtime_refresh_restart' | 'respawn_retry';

function resolveRespawnKind(event: TerminationEvent): SessionRunnerRespawnKind {
  if (event === connectedServiceRestartRequestedTerminationEvent) return 'connected_service_intended_restart';
  if (event === versionRuntimeRefreshRequestedTerminationEvent) return 'version_runtime_refresh_restart';
  return 'respawn_retry';
}

export type SessionRunnerReplacementOperand =
  | Readonly<{ replaceable: true; spawnOptions: SpawnSessionOptions; vendorResumeId: string }>
  | Readonly<{ replaceable: false; reason: 'not_daemon_started' | 'missing_spawn_options' }>;

/**
 * The single eligibility rule for relaunching a session runner after it exits: only a
 * daemon-started runner whose spawn options name a working directory can be replaced. Callers that
 * are about to retire a runner (connected-service restarts) evaluate the same rule on the operand
 * they will leave on the tracked session, so an unreplaceable runner is never retired.
 */
export function resolveSessionRunnerReplacementOperand(
  tracked: Pick<TrackedSession, 'startedBy' | 'spawnOptions' | 'vendorResumeId'>,
): SessionRunnerReplacementOperand {
  if (tracked.startedBy !== 'daemon') return { replaceable: false, reason: 'not_daemon_started' };
  const spawnOptions = tracked.spawnOptions;
  if (!spawnOptions || !normalizeOptionalString(spawnOptions.directory)) {
    return { replaceable: false, reason: 'missing_spawn_options' };
  }
  return { replaceable: true, spawnOptions, vendorResumeId: normalizeOptionalString(tracked.vendorResumeId) };
}

function buildRespawnOptions(params: Readonly<{
  spawnOptions: SpawnSessionOptions;
  sessionId: string;
  vendorResumeId: string;
}>): SpawnSessionOptions {
  const resumeFromOptions = normalizeOptionalString(params.spawnOptions.resume);
  const resumeFromTracked = normalizeOptionalString(params.vendorResumeId);
  const effectiveResume = resumeFromOptions || resumeFromTracked;
  // Recovery is a new launch, not a retry of the caller's already accepted request.
  const { resume: _resume, spawnNonce: _spawnNonce, ...spawnOptionsWithoutResume } = params.spawnOptions;
  return {
    ...spawnOptionsWithoutResume,
    ...(effectiveResume ? { resume: effectiveResume } : {}),
    existingSessionId: params.sessionId,
    sessionId: undefined,
    approvedNewDirectoryCreation: true,
  };
}

export function createSessionRunnerRespawnManager(params: Readonly<{
  enabled: boolean;
  maxRestarts: number | null;
  /**
   * Own budget for INTENDED connected-service restarts, kept separate from `maxRestarts` so a forced
   * relaunch never consumes the generic crash-loop counter (RR-2). Left undefined the controller uses
   * its bounded default.
   */
  maxIntendedRestarts?: number | null;
  /**
   * Rolling window for intended-restart accounting. Intended restarts inside the window count
   * against `maxIntendedRestarts` even across SUCCESSFUL respawns, so a successful restart loop is
   * still bounded; occasional restarts spread over time decay out.
   */
  intendedRestartWindowMs?: number;
  baseDelayMs: number;
  maxDelayMs: number;
  jitterMs: number;
  isSessionAlreadyRunning: (sessionId: string) => boolean | Promise<boolean>;
  spawnSession: (opts: SpawnSessionOptions, signal?: AbortSignal) => Promise<unknown>;
  resolveRespawnOptions?: SessionRunnerRespawnOptionsResolver;
  onRespawnSuccess?: (input: Readonly<{
    sessionId: string;
    previousPid: number;
    result: unknown;
  }>) => void;
  onRespawnTerminal?: (input: Readonly<{
    sessionId: string;
    previousPid: number;
    reason: SessionRunnerRespawnTerminalReason;
    detail?: string;
  }>) => void;
  random: () => number;
  logDebug: (message: string, payload?: unknown) => void;
  logWarn: (message: string) => void;
}>): SessionRunnerRespawnManager {
  const stopRequestedBySessionId = new Map<string, StopRequest>();
  const enteredQuotaAttempts = new Set<string>();
  const stateBySessionId = new Map<
    string,
    { controller: RestartController; timer: NodeJS.Timeout | null; intended: boolean; quotaRecoveryAttemptId?: string; spawnAbort?: AbortController }
  >();

  const getOrCreateController = (sessionId: string): RestartController => {
    const existing = stateBySessionId.get(sessionId);
    if (existing) return existing.controller;

    const controller = new RestartController(
      {
        mode: 'on_unexpected_exit',
        maxRestarts: params.maxRestarts,
        maxIntendedRestarts: params.maxIntendedRestarts,
        ...(params.intendedRestartWindowMs === undefined ? {} : {
          intendedRestartWindowMs: params.intendedRestartWindowMs,
        }),
        baseDelayMs: params.baseDelayMs,
        maxDelayMs: params.maxDelayMs,
        jitterMs: params.jitterMs,
      },
      { random: params.random },
    );

    const stopRequest = stopRequestedBySessionId.get(sessionId);
    if (stopRequest) controller.markStopRequested(stopRequest);

    stateBySessionId.set(sessionId, { controller, timer: null, intended: false });
    return controller;
  };

  /**
   * A restart cycle that began as an INTENDED connected-service relaunch stays on the intended
   * budget for every retry within that cycle, so the whole storm (initial + retries) is bounded by
   * its OWN limiter and never leaks into the generic crash budget (RR-2). A genuine crash exit runs
   * the generic termination decision.
   */
  const decideRestartForCycle = (
    sessionId: string,
    controller: RestartController,
    event: TerminationEvent,
  ): ReturnType<RestartController['nextDecisionForTermination']> => {
    if (stateBySessionId.get(sessionId)?.quotaRecoveryAttemptId) {
      // One guarded occurrence owns one launch. A technical failure is not another quota
      // refusal and never silently re-enters either the launch or an ordinary retry budget.
      return { type: 'no_restart', reason: 'quota_recovery_attempt_failed' };
    }
    return stateBySessionId.get(sessionId)?.intended === true
      ? controller.nextDecisionForIntendedRestart()
      : controller.nextDecisionForTermination(event);
  };

  const clearTimer = (sessionId: string) => {
    const existing = stateBySessionId.get(sessionId);
    existing?.spawnAbort?.abort(new Error('automatic_respawn_cancelled'));
    if (!existing?.timer) return;
    clearTimeout(existing.timer);
    stateBySessionId.set(sessionId, { ...existing, timer: null });
  };

  /**
   * Ends a respawn cycle (success or terminal outcome). Historically this deleted the whole state,
   * which also reset the intended-restart budget — so a storm of SUCCESSFUL intended restarts
   * (each restart succeeds, state resets, next restart begins; the incident-#1 restart-loop shape)
   * was unbounded across cycles. Intended-restart accounting lives in the controller's rolling
   * window, so while any intended restarts remain inside the window the controller is RETAINED with
   * only its crash budget reset (preserving the historical fresh-crash-budget semantics); once the
   * window decays empty the state is dropped as before.
   */
  const endRespawnCycle = (sessionId: string) => {
    const existing = stateBySessionId.get(sessionId);
    if (!existing) return;
    delete existing.quotaRecoveryAttemptId;
    delete existing.spawnAbort;
    if (existing.controller.hasRecentIntendedRestarts()) {
      existing.controller.resetCrashBudget();
      existing.intended = false;
      existing.timer = null;
      return;
    }
    stateBySessionId.delete(sessionId);
  };

  const scheduleRetryFromTermination = (
    sessionId: string,
    spawnOptions: SpawnSessionOptions,
    vendorResumeId: string,
    event: TerminationEvent,
    previousPid: number,
  ) => {
    const state = stateBySessionId.get(sessionId);
    if (!state) return;

    const decision = decideRestartForCycle(sessionId, state.controller, event);
    if (decision.type === 'no_restart') {
      if (decision.reason.startsWith('max_restarts_exceeded') || decision.reason.startsWith('max_intended_restarts_exceeded')) {
        params.logWarn(`[DAEMON RUN] Session ${sessionId} crashed; respawn suppressed (${decision.reason})`);
      }
      endRespawnCycle(sessionId);
      params.onRespawnTerminal?.({ sessionId, previousPid, reason: 'no_restart', detail: decision.reason });
      return;
    }

    scheduleSpawn(sessionId, spawnOptions, vendorResumeId, decision.delayMs, decision.attempt, event, previousPid);
  };

  /**
   * The waiting state for group recovery: the group refused the relaunch because no member can take
   * the session now. No process was launched, so no restart budget is spent and the cycle never ends
   * here; it asks the group again on the controller's backoff until a member is eligible or Stop
   * arrives. The cycle keeps its kind (`event`), so the eventual launch is the same restart it was.
   */
  const scheduleGroupRecoveryWait = (
    sessionId: string,
    spawnOptions: SpawnSessionOptions,
    vendorResumeId: string,
    event: TerminationEvent,
    previousPid: number,
  ) => {
    const state = stateBySessionId.get(sessionId);
    if (!state) return;
    const decision = state.controller.nextDecisionForGroupRecoveryWait();
    if (decision.type === 'no_restart') {
      endRespawnCycle(sessionId);
      params.onRespawnTerminal?.({ sessionId, previousPid, reason: 'no_restart', detail: decision.reason });
      return;
    }
    params.logWarn(
      `[DAEMON RUN] Session ${sessionId} is waiting for group recovery (no eligible account); `
      + `asking again in ${decision.delayMs}ms (wait ${decision.wait})`,
    );
    scheduleSpawn(sessionId, spawnOptions, vendorResumeId, decision.delayMs, decision.wait, event, previousPid);
  };

  const scheduleSpawn = (
    sessionId: string,
    spawnOptions: SpawnSessionOptions,
    vendorResumeId: string,
    delayMs: number,
    attempt: number,
    event: TerminationEvent,
    previousPid: number,
  ) => {
    clearTimer(sessionId);
    const existing = stateBySessionId.get(sessionId);
    if (!existing) return;
    const spawnAbort = new AbortController();
    let cancellationNotified = false;
    const cancelled = () => {
      if (!spawnAbort.signal.aborted && !stopRequestedBySessionId.has(sessionId)) return false;
      // A later explicit Resume may clear Stop and start another cycle. Its state
      // cannot revive this admitted callback or be retired by its completion.
      if (stateBySessionId.get(sessionId)?.spawnAbort === spawnAbort) endRespawnCycle(sessionId);
      if (!cancellationNotified) {
        cancellationNotified = true;
        params.onRespawnTerminal?.({ sessionId, previousPid, reason: 'stop_requested' });
      }
      return true;
    };

    const timer = setTimeout(() => {
      void (async () => {
        const alreadyRunning = await params.isSessionAlreadyRunning(sessionId);
        if (cancelled()) return;
        if (alreadyRunning) {
          endRespawnCycle(sessionId);
          params.onRespawnTerminal?.({ sessionId, previousPid, reason: 'already_running' });
          return;
        }
        const stopRequest = stopRequestedBySessionId.get(sessionId);
        if (stopRequest) {
          endRespawnCycle(sessionId);
          params.onRespawnTerminal?.({ sessionId, previousPid, reason: 'stop_requested' });
          return;
        }

        const defaultOptions = buildRespawnOptions({ spawnOptions, sessionId, vendorResumeId });
        const respawnOptions = params.resolveRespawnOptions
          ? await params.resolveRespawnOptions({ sessionId, previousPid, spawnOptions, vendorResumeId, defaultOptions })
          : defaultOptions;
        if (cancelled()) return;
        params.logDebug(
          `[DAEMON RUN] Respawning runner for session ${sessionId} after ${delayMs}ms (attempt ${attempt})`,
          { exit: event, attempt, respawnKind: resolveRespawnKind(event) },
        );

        void params
          .spawnSession(respawnOptions, spawnAbort.signal)
          .then((result) => {
            if (cancelled()) return;
            if (result && typeof result === 'object' && (result as any).type === 'success') {
              params.onRespawnSuccess?.({ sessionId, previousPid, result });
              // Cycle end, NOT a full reset: the intended-restart window must survive a successful
              // respawn or a "successful" intended-restart loop is unbounded across cycles (RR-2).
              endRespawnCycle(sessionId);
              return;
            }

            if (result && typeof result === 'object' && (result as any).type === 'requestToApproveDirectoryCreation') {
              params.logWarn(`[DAEMON RUN] Respawn suppressed for session ${sessionId} (directory approval required)`);
              endRespawnCycle(sessionId);
              params.onRespawnTerminal?.({ sessionId, previousPid, reason: 'directory_approval_required' });
              return;
            }

            if (isNotAuthenticatedSpawnResult(result)) {
              params.logWarn(`[DAEMON RUN] Respawn suppressed for session ${sessionId} (auth:not_authenticated)`);
              endRespawnCycle(sessionId);
              params.onRespawnTerminal?.({ sessionId, previousPid, reason: 'not_authenticated' });
              return;
            }

            if (isResumeUnreachableSpawnResult(result)) {
              params.logWarn(`[DAEMON RUN] Respawn suppressed for session ${sessionId} (resume unreachable)`);
              endRespawnCycle(sessionId);
              params.onRespawnTerminal?.({ sessionId, previousPid, reason: 'resume_unreachable' });
              return;
            }

            // The child-exit handler resolves this result before durable exit staging invokes
            // handleUnexpectedExit. That staged notification is the single retry owner for the
            // replacement process, so retrying here as well launches competing replacements.
            if (isChildExitedBeforeWebhookSpawnResult(result)) {
              params.logDebug(
                `[DAEMON RUN] Respawn child exited before webhook for session ${sessionId}; awaiting staged exit notification`,
                result,
              );
              return;
            }

            params.logDebug(`[DAEMON RUN] Respawn attempt returned non-success for session ${sessionId}`, result);
            if (isGroupRecoveryRefusalSpawnResult(result) && !stateBySessionId.get(sessionId)?.quotaRecoveryAttemptId) {
              scheduleGroupRecoveryWait(sessionId, spawnOptions, vendorResumeId, event, previousPid);
              return;
            }
            const retryEvent: TerminationEvent = {
              type: 'spawn_error',
              errorName: 'Error',
              errorMessage:
                result && typeof result === 'object' && typeof (result as any).errorCode === 'string'
                  ? `respawn_failed:${String((result as any).errorCode)}`
                  : 'respawn_failed',
            };
            scheduleRetryFromTermination(sessionId, spawnOptions, vendorResumeId, retryEvent, previousPid);
          })
          .catch((error) => {
            if (cancelled()) return;
            params.logDebug(`[DAEMON RUN] Failed to respawn runner for session ${sessionId}`, error);
            const retryEvent: TerminationEvent = {
              type: 'spawn_error',
              errorName: error instanceof Error ? error.name : 'Error',
              errorMessage: error instanceof Error ? error.message : String(error),
            };
            scheduleRetryFromTermination(sessionId, spawnOptions, vendorResumeId, retryEvent, previousPid);
          });
      })().catch((error) => {
        if (cancelled()) return;
        params.logDebug(`[DAEMON RUN] Failed to evaluate respawn preflight for session ${sessionId}`, error);
        const retryEvent: TerminationEvent = {
          type: 'spawn_error',
          errorName: error instanceof Error ? error.name : 'Error',
          errorMessage: error instanceof Error ? error.message : String(error),
        };
        scheduleRetryFromTermination(sessionId, spawnOptions, vendorResumeId, retryEvent, previousPid);
      });
    }, delayMs) as unknown as { unref?: () => void };
    timer.unref?.();
    stateBySessionId.set(sessionId, { ...existing, timer: timer as any, spawnAbort });
  };

  return {
    markStopRequested: (sessionIdRaw: string, request: StopRequest) => {
      const sessionId = normalizeSessionId(sessionIdRaw);
      if (!sessionId) return;
      stopRequestedBySessionId.set(sessionId, request);
      const existing = stateBySessionId.get(sessionId);
      if (existing) {
        existing.controller.markStopRequested(request);
        clearTimer(sessionId);
      }
    },
    clearStopRequested: (sessionIdRaw: string) => {
      const sessionId = normalizeSessionId(sessionIdRaw);
      if (!sessionId) return;
      stopRequestedBySessionId.delete(sessionId);
      const existing = stateBySessionId.get(sessionId);
      if (existing) {
        existing.controller.clearStopRequested();
      }
    },
    handleUnexpectedExit: (trackedSession: TrackedSession, exit: DaemonChildExit, options) => {
      const forcedRestart = options?.forcedRestart;
      if (!params.enabled && forcedRestart === undefined) return;
      const operand = resolveSessionRunnerReplacementOperand(trackedSession);
      if (!operand.replaceable && operand.reason === 'not_daemon_started') return;
      const sessionId = normalizeSessionId(trackedSession.happySessionId);
      if (!sessionId) return;
      const forceRestart = forcedRestart !== undefined;
      if (options?.quotaRecoveryAttemptId !== undefined && stopRequestedBySessionId.has(sessionId)) {
        params.onRespawnTerminal?.({ sessionId, previousPid: trackedSession.pid, reason: 'stop_requested' });
        return;
      }
      if (forceRestart) {
        // A connected-service-initiated forced restart explicitly supersedes any prior stop request
        // (e.g. a stop request before an explicit connected-service restart). Without this, the forced kill's respawn is
        // silently vetoed and the session dies, surfaced to the user as an exit-143 crash. Clearing
        // here makes the manager map, a freshly-created controller, and the scheduled-spawn re-check
        // all treat this as the intentional restart it is.
        stopRequestedBySessionId.delete(sessionId);
        stateBySessionId.get(sessionId)?.controller.clearStopRequested();
      }
      const stopRequest = stopRequestedBySessionId.get(sessionId);
      if (stopRequest) return;

      if (!operand.replaceable) {
        if (forceRestart) {
          params.onRespawnTerminal?.({ sessionId, previousPid: trackedSession.pid, reason: 'missing_spawn_options' });
        }
        return;
      }

      const { spawnOptions, vendorResumeId } = operand;
      const controller = getOrCreateController(sessionId);
      if (options?.quotaRecoveryAttemptId !== undefined) {
        const attemptId = options.quotaRecoveryAttemptId;
        if (!forceRestart || !attemptId || !vendorResumeId) {
          params.onRespawnTerminal?.({ sessionId, previousPid: trackedSession.pid,
            reason: 'no_restart', detail: 'quota_recovery_attempt_unbound' });
          return;
        }
        const key = JSON.stringify([sessionId, attemptId]);
        if (enteredQuotaAttempts.has(key)) return;
        enteredQuotaAttempts.add(key);
        const state = stateBySessionId.get(sessionId)!;
        state.quotaRecoveryAttemptId = attemptId;
        // Fresh provider refusals have no arbitrary per-session count limit. The daemon's
        // guarded quota owner supplies each new occurrence; ordinary intended/crash
        // restarts keep their existing budgets and are never classified as quota here.
        scheduleSpawn(sessionId, spawnOptions, vendorResumeId, 0, 1,
          connectedServiceRestartRequestedTerminationEvent, trackedSession.pid);
        return;
      }
      if (forceRestart) {
        // Mark this as an intended (connected-service-initiated) restart cycle so its whole storm —
        // the initial relaunch plus any retries — runs on the intended budget, never the generic
        // crash counter (RR-2).
        const state = stateBySessionId.get(sessionId);
        if (state) state.intended = true;
      }
      const event = forcedRestart !== undefined ? FORCED_RESTART_TERMINATION_EVENTS[forcedRestart] : toTerminationEvent(exit);
      const decision = decideRestartForCycle(sessionId, controller, event);
      if (decision.type === 'no_restart') {
        if (decision.reason.startsWith('max_restarts_exceeded') || decision.reason.startsWith('max_intended_restarts_exceeded')) {
          params.logWarn(`[DAEMON RUN] Session ${sessionId} crashed; respawn suppressed (${decision.reason})`);
        }
        endRespawnCycle(sessionId);
        params.onRespawnTerminal?.({
          sessionId,
          previousPid: trackedSession.pid,
          reason: 'no_restart',
          detail: decision.reason,
        });
        return;
      }

      scheduleSpawn(
        sessionId,
        spawnOptions,
        vendorResumeId,
        forceRestart ? 0 : decision.delayMs,
        decision.attempt,
        event,
        trackedSession.pid,
      );
    },
  };
}
