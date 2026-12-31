import type { TrackedSession } from '@/daemon/types';
import { ConnectedServiceSwitchDeferralConflictError } from '@/daemon/connectedServices/sessionAuthSwitch/connectedServiceSwitchDeferralQueue';
import { isPidSafeHappySessionProcess } from '@/daemon/pidSafety';
import { isTrackedSessionRunnerCurrent, resolveTrackedSessionRunnerSignalTarget } from '@/daemon/sessionRunnerProcessIdentity';
import {
  SESSION_RUNNER_RESTART_DISABLED_REASONS,
  type SessionRunnerRestartDisabledReason,
} from '@happier-dev/protocol';

import { isSamePlannedRunnerRestartIntent, isRestartCancelledBeforeSignal, type RestartCompletionWaiter, type RestartCompletionWaiters } from './completionWaiters';
import type { RestartSessionRunnerCompletion } from './restartSessionRunnerOnCurrentRuntime';
import { resolveSessionRunnerActivityDisabledReason } from '../sessionRunnerRuntime/resolveActivityDisabledReason';

import type {
  PlannedRunnerRestartIntent,
  PlannedRunnerRestartDeferral,
  PlannedRunnerRestartNotSignaledReason,
  PlannedRunnerRestartReason,
  PlannedRunnerRestartSignalActivityGateResult,
  PlannedRunnerRestartSignalRequest,
  PlannedRunnerRestartSignalResult,
} from './types';

// Machine sockets don't receive ordinary pending-queue changes. After these server
// checks the intent stays parked until a turn, provider, credential or reconnect event.
const SERVER_RECHECK_DELAYS_MS = [60_000, 120_000, 240_000];

type RestartWait = 'server' | 'boundary' | 'provider';
export type RestartAttempt = {
  current: () => boolean;
  take: () => boolean;
  changed: () => boolean;
  watchBoundary: () => void;
};
type Payload = {
  owner: object;
  attempt: (attempt: RestartAttempt) => Promise<RestartWait | (() => void)>;
  cancel: () => void;
  providerCheckMs?: number;
};
type Slot = { payload: Payload; wake: () => void };

// Only the slot's driver can enter PID reservation. A replacement invalidates the
// old signal check immediately, but waits for that attempt to release its PID.
export function createPendingRunnerRestarts() {
  const slots = new Map<string | object, Slot>();
  const keyFor = (owner: object) => (owner as Partial<TrackedSession>).happySessionId || owner;

  async function drive(key: string | object, slot: Slot) {
    let checks = 0;
    while (slots.get(key) === slot) {
      const payload = slot.payload;
      let changed = false;
      slot.wake = () => { changed = true; };
      const current = () => slots.get(key) === slot && slot.payload === payload;
      // The signal adapter calls take synchronously after its last idle check.
      // From here on the completion waiter owns retirement, even on runner exit.
      const take = () => current() && slots.delete(key);
      const outcome = await payload.attempt({
        current, take, changed: () => changed,
        // The turn queue may have consumed a boundary while admitting this request.
        watchBoundary: () => { changed = false; },
      });
      if (typeof outcome === 'function') {
        take();
        outcome();
        continue;
      }
      if (!current() || changed) continue;
      const delay = outcome === 'server' ? SERVER_RECHECK_DELAYS_MS[checks++]
        : outcome === 'provider' ? payload.providerCheckMs : undefined;
      const boundary = new Promise<void>((resolve) => { slot.wake = resolve; });
      const timer = delay === undefined ? undefined : setTimeout(slot.wake, delay);
      timer?.unref?.();
      await boundary;
      clearTimeout(timer);
    }
  }

  return {
    get size() { return slots.size; },
    wake(sessionId?: string) {
      if (sessionId) slots.get(sessionId)?.wake();
      else for (const slot of slots.values()) slot.wake();
    },
    revisit(owner: object) {
      const slot = slots.get(keyFor(owner));
      if (slot?.payload.owner === owner) slot.wake();
    },
    forget(owner: object) {
      const key = keyFor(owner);
      const slot = slots.get(key);
      if (slot?.payload.owner !== owner) return;
      slots.delete(key);
      slot.payload.cancel();
      slot.wake();
    },
    run<T extends object>(input: {
      owner: object;
      superseded: T;
      attempt: (attempt: RestartAttempt) => Promise<T | RestartWait>;
      onCancel?: () => void;
      providerCheckMs?: number;
    }): Promise<T> {
      return new Promise<T>((resolve, reject) => {
        const key = keyFor(input.owner);
        const payload: Payload = {
          owner: input.owner,
          providerCheckMs: input.providerCheckMs,
          cancel() { input.onCancel?.(); resolve(input.superseded); },
          async attempt(attempt) {
            try {
              const result = await input.attempt(attempt);
              if (typeof result === 'string') return result;
              return () => resolve(result);
            } catch (error) {
              return () => reject(error);
            }
          },
        };
        const existing = slots.get(key);
        if (existing) {
          existing.payload.cancel();
          existing.payload = payload;
          existing.wake();
          return;
        }
        const slot = { payload, wake: () => {} };
        slots.set(key, slot);
        void drive(key, slot);
      });
    },
  };
}

export type BoundaryResult = { waitFor?: 'server' | 'boundary' };

export function requestRestartAtTurnBoundary<T extends { signaled: boolean; activityDisabledReason?: SessionRunnerRestartDisabledReason }>(
  input: Readonly<{
    tracked: TrackedSession;
    pending: ReturnType<typeof createPendingRunnerRestarts>;
    recordIntent: () => Promise<void>;
    request: (attempt: RestartAttempt) => Promise<T>;
    isCurrent: () => boolean;
    hasServerWork: () => boolean;
    attempt?: RestartAttempt;
    defer?: boolean;
    superseded: T;
  }>,
): Promise<T & BoundaryResult> {
  let recorded = false;
  async function run(attempt: RestartAttempt): Promise<T & BoundaryResult> {
    if (!recorded) await input.recordIntent();
    if (!attempt.current()) return input.superseded;
    const result = await input.request(attempt);
    if (result.activityDisabledReason !== 'turn_in_progress' || !input.isCurrent() || !attempt.current()) return result;
    // A refused signal cleared the marker. Restore it before parking.
    await input.recordIntent();
    recorded = true;
    return { ...result, waitFor: input.hasServerWork() ? 'server' : 'boundary' };
  }
  if (input.attempt) return run(input.attempt);
  if (input.defer === false) {
    return run({ current: () => true, take: () => true, changed: () => false, watchBoundary: () => {} });
  }
  return input.pending.run<T>({
    owner: input.tracked,
    superseded: input.superseded,
    attempt: async (attempt) => {
      const result = await run(attempt);
      return result.waitFor ?? result;
    },
  });
}

async function runWithDeferral(input: Readonly<{
  sessionId: string;
  deferral: PlannedRunnerRestartDeferral;
  runSwitch: () => Promise<unknown>;
}>): Promise<unknown> {
  if (input.deferral.kind === 'none') {
    return await input.runSwitch();
  }
  return await input.deferral.turnDeferralQueue.requestSwitch({
    sessionId: input.sessionId,
    source: input.deferral.source,
    policy: input.deferral.policy,
    target: input.deferral.target,
    ...(input.deferral.requireTurnBoundary ? { requireTurnBoundary: true } : {}),
    runSwitch: input.runSwitch,
  });
}

const RESTART_DISABLED_REASON_SET = new Set<string>(SESSION_RUNNER_RESTART_DISABLED_REASONS);

function normalizeActivityDisabledReason(
  value: PlannedRunnerRestartSignalActivityGateResult,
): SessionRunnerRestartDisabledReason | null {
  return typeof value === 'string' && RESTART_DISABLED_REASON_SET.has(value) ? value : null;
}

// The queue also executes pre-turn account switches whose callbacks return void. Keep the
// selected restart result nominal so a coalesced caller cannot mistake that other operation for
// a restart, and preserve the completion promise even if retirement settles before it resumes.
class PlannedRunnerRestartExecution {
  constructor(readonly outcome: Readonly<{
    intent: PlannedRunnerRestartIntent;
    signaled: boolean;
    completionPromise: Promise<RestartSessionRunnerCompletion> | null;
    notSignaledReason?: PlannedRunnerRestartNotSignaledReason;
    activityDisabledReason?: SessionRunnerRestartDisabledReason;
  }>) {}
}

export async function requestPlannedRunnerRestart(input: Readonly<{
  sessionId: string;
  tracked: TrackedSession;
  reason: PlannedRunnerRestartReason;
  deferral: PlannedRunnerRestartDeferral;
  restartRequestedPids: Set<number>;
  completionWaiters: RestartCompletionWaiters;
  awaitCompletion?: boolean;
  observeRunnerRetirement?: (waiter: RestartCompletionWaiter, sessionId: string) => void | Promise<void>;
  onRestartSignaled?: () => void;
  pidToTrackedSession: ReadonlyMap<number, TrackedSession>;
  requestSignal: (request: PlannedRunnerRestartSignalRequest) => Promise<PlannedRunnerRestartSignalResult>;
  canSignal?: () => PlannedRunnerRestartSignalActivityGateResult | Promise<PlannedRunnerRestartSignalActivityGateResult>;
  isShuttingDown?: () => boolean;
  isProcessSafeToSignal?: (params: Readonly<{
    pid: number;
    expectedProcessCommandHash?: string;
    expectedProcessInstanceFingerprint?: string;
  }>) => Promise<boolean>;
  observeProcessMissing?: (tracked: TrackedSession) => void;
  clearRestartIntentForPid?: (pid: number) => void;
  onSignalFailureLogMessage?: string;
  logDebug: (message: string, payload?: unknown) => void;
  logWarn?: (message: string, payload?: unknown) => void;
}>): Promise<Readonly<{
  signaled: boolean;
  completion?: RestartSessionRunnerCompletion;
  notSignaledReason?: PlannedRunnerRestartNotSignaledReason;
  activityDisabledReason?: SessionRunnerRestartDisabledReason;
}>> {
  let signaled = false;
  let completionWaiter: RestartCompletionWaiter | null = null;
  let completionPromise: Promise<RestartSessionRunnerCompletion> | null = null;
  let ownsReservation = false;
  const intent: PlannedRunnerRestartIntent = {
    reason: input.reason,
    tracked: input.tracked,
    ...(input.deferral.target ? { target: input.deferral.target } : {}),
  };
  const clearUnsignaledRequest = () => {
    completionWaiter?.cancel();
    if (!ownsReservation) return;
    ownsReservation = false;
    const trackingPid = completionWaiter?.tracked.pid ?? input.tracked.pid;
    input.restartRequestedPids.delete(trackingPid);
    input.clearRestartIntentForPid?.(trackingPid);
  };
  let notSignaledReason: PlannedRunnerRestartNotSignaledReason | undefined;
  let activityDisabledReason: SessionRunnerRestartDisabledReason | undefined;
  const isProcessSafeToSignal = input.isProcessSafeToSignal ?? isPidSafeHappySessionProcess;
  const captureExecution = () => new PlannedRunnerRestartExecution({
    intent, signaled, completionPromise, notSignaledReason, activityDisabledReason,
  });
  let selectedExecution: unknown;
  try {
    selectedExecution = await runWithDeferral({
      sessionId: input.sessionId,
      runSwitch: async () => {
        completionPromise = input.completionWaiters.join(input.sessionId, input.tracked.pid, intent);
        if (completionPromise) {
          signaled = true;
          return captureExecution();
        }
        if (input.restartRequestedPids.has(input.tracked.pid) || input.completionWaiters.join(input.sessionId, input.tracked.pid)) {
          notSignaledReason = 'duplicate_restart';
          return captureExecution();
        }
        completionWaiter = input.completionWaiters.create(input.sessionId, input.tracked.pid, intent);
        completionPromise = completionWaiter.promise;
        ownsReservation = true;
        input.restartRequestedPids.add(input.tracked.pid);
        let ownerStillCurrent = true;
        let missingProcessObserved = false;

        const runner = resolveTrackedSessionRunnerSignalTarget(input.tracked);
        if (!runner) {
          notSignaledReason = 'unsafe_process';
          clearUnsignaledRequest();
          return captureExecution();
        }
        const isCurrent = () => input.pidToTrackedSession.get(input.tracked.pid) === input.tracked
          && isTrackedSessionRunnerCurrent(input.tracked, runner);
        const signalResult = await input.requestSignal({
          tracked: input.tracked,
          runnerPid: runner.pid,
          shouldSignal: async () => {
            // Deferral cancellation may release this request while the signal delay or an
            // awaited probe is pending. A released request must never send a late SIGTERM.
            if (!ownsReservation) return false;
            ownerStillCurrent = isCurrent();
            if (!ownerStillCurrent) {
              notSignaledReason = 'stale_owner';
              return false;
            }
            const safe = await isProcessSafeToSignal({
              pid: runner.pid,
              ...(runner.processCommandHash
                ? { expectedProcessCommandHash: runner.processCommandHash }
                : {}),
              ...(runner.processInstanceFingerprint
                ? { expectedProcessInstanceFingerprint: runner.processInstanceFingerprint }
                : {}),
            });
            if (!ownsReservation) return false;
            if (!safe) {
              notSignaledReason = 'unsafe_process';
              return false;
            }
            const activityGateResult = await input.canSignal?.();
            if (!ownsReservation) return false;
            ownerStillCurrent = isCurrent();
            if (!ownerStillCurrent) {
              notSignaledReason = 'stale_owner';
              return false;
            }
            // Version refresh never interrupts exact foreground custody. Account switches retain
            // their separate forced-boundary policy, which may intentionally interrupt a turn.
            const exactActivityDisabledReason = (input.reason === 'version_runtime_refresh'
              ? resolveSessionRunnerActivityDisabledReason(input.sessionId, {}, input.tracked)
              : null) ?? normalizeActivityDisabledReason(activityGateResult);
            if (exactActivityDisabledReason || activityGateResult === false) {
              notSignaledReason = 'activity_in_progress';
              activityDisabledReason = exactActivityDisabledReason ?? undefined;
              return false;
            }
            // Final gate after every awaited probe: never stop a runner once daemon shutdown began.
            if (input.isShuttingDown?.()) {
              notSignaledReason = 'shutting_down';
              return false;
            }
            return true;
          },
          onSignalFailure: (error) => {
            clearUnsignaledRequest();
            if (input.onSignalFailureLogMessage) {
              input.logWarn?.(input.onSignalFailureLogMessage, error);
            }
          },
          onProcessAlreadyMissing: () => {
            missingProcessObserved = true;
            input.observeProcessMissing?.(input.tracked);
          },
        });

        if (signalResult.status === 'skipped_stale_owner' && !notSignaledReason) {
          notSignaledReason = 'stale_owner';
        }
        if (signalResult.status === 'skipped_provider_work') notSignaledReason = 'activity_in_progress';
        if (signalResult.status === 'skipped_active_turn') {
          notSignaledReason = 'activity_in_progress';
          activityDisabledReason = 'turn_in_progress';
        }
        if (signalResult.status === 'skipped_duplicate_restart') {
          notSignaledReason = 'duplicate_restart';
        }
        if (signalResult.status === 'skipped_terminal_restart') {
          notSignaledReason = 'terminal_restart';
        }
        if (
          !ownerStillCurrent
          || signalResult.status === 'skipped_stale_owner'
          || signalResult.status === 'skipped_active_turn'
          || signalResult.status === 'skipped_provider_work'
          || signalResult.status === 'skipped_duplicate_restart'
          || signalResult.status === 'skipped_terminal_restart'
        ) {
          clearUnsignaledRequest();
          if (notSignaledReason === 'unsafe_process') {
            input.logWarn?.('[DAEMON RUN] Refusing planned session runner restart because PID identity no longer matches tracked runner', {
              sessionId: input.sessionId,
              pid: input.tracked.pid,
              reason: input.reason,
            });
          }
          return captureExecution();
        }
        if (signalResult.status === 'process_already_missing' && !missingProcessObserved) {
          input.observeProcessMissing?.(input.tracked);
        }
        signaled = true;
        try {
          input.onRestartSignaled?.();
        } catch (error) {
          input.logWarn?.('[DAEMON RUN] Failed to publish planned runner restart notification', error);
        }
        // Reattached runners have no child exit event. The daemon supplies the same physical-exit
        // observer for every planned restart, using the existing completion window.
        try {
          const observation = input.observeRunnerRetirement?.(completionWaiter, input.sessionId);
          if (observation) void observation.catch((error) => {
            input.logWarn?.('[DAEMON RUN] Failed to observe planned runner retirement', error);
          });
        } catch (error) {
          input.logWarn?.('[DAEMON RUN] Failed to observe planned runner retirement', error);
        }
        return captureExecution();
      },
      deferral: input.deferral,
    });
  } catch (error) {
    if (!signaled) clearUnsignaledRequest();
    if (
      input.deferral.kind === 'connected_service_switch' &&
      error instanceof ConnectedServiceSwitchDeferralConflictError &&
      error.code === 'switch_cancelled'
    ) {
      input.logDebug('[DAEMON RUN] Planned runner restart superseded by a newer deferred request', {
        sessionId: input.sessionId,
        reason: input.reason,
        source: input.deferral.source,
      });
      return { signaled: false, notSignaledReason: 'superseded' };
    }
    throw error;
  }

  if (!(selectedExecution instanceof PlannedRunnerRestartExecution) || !isSamePlannedRunnerRestartIntent(selectedExecution.outcome.intent, intent)) {
    return { signaled: false, notSignaledReason: 'duplicate_restart' };
  }
  const selected = selectedExecution.outcome;
  signaled = selected.signaled;
  completionPromise = selected.completionPromise;
  notSignaledReason = selected.notSignaledReason;
  activityDisabledReason = selected.activityDisabledReason;
  if (signaled && (input.awaitCompletion || !ownsReservation) && completionPromise) {
    const completion = await completionPromise;
    if (isRestartCancelledBeforeSignal(completion)) return { signaled: false, notSignaledReason: 'duplicate_restart' };
    return { signaled: true, completion };
  }
  if (signaled || !notSignaledReason) return { signaled };
  return {
    signaled,
    notSignaledReason,
    ...(activityDisabledReason ? { activityDisabledReason } : {}),
  };
}
