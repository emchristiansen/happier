type ConnectedServiceSwitchDeferralPolicy =
  | 'defer_until_turn_boundary'
  | 'defer_until_idle';

type ConnectedServiceSwitchSource = 'manual' | 'automatic';

type ConnectedServiceSwitchDeferralCompletionReason =
  | 'completed_at_boundary'
  | 'aborted_after_timeout'
  | 'switch_cancelled'
  | 'session_terminated'
  | 'daemon_shutdown';

/**
 * How long a deferred switch that has STARTED may run before its waiting callers are released with
 * `switch_execution_timeout` (CL-1, a hung runSwitch). It never bounds the wait for a turn boundary.
 * Provenance: the 60 s value is the former HAPPIER_CONNECTED_SERVICES_TURN_DEFERRAL_TIMEOUT_MS default,
 * which bounded both the boundary wait and the execution; the boundary bound was removed on 2026-12-08
 * (Eric: nothing fails on a timer) and the execution bound kept unchanged. Before changing it, measure
 * how long a restart signal plus respawn admission takes under a busy daemon.
 */
export const CONNECTED_SERVICE_SWITCH_EXECUTION_TIMEOUT_MS = 60_000;

export type ConnectedServiceSwitchTarget = Readonly<{
  serviceId: string;
  profileId: string;
  groupId: string;
  generation: number;
  /** Exact opaque identity of a typed failed-adapter restart requirement. */
  credentialRevision?: string;
}>;

export type ConnectedServiceTurnLifecycleEvent =
  | 'prompt_or_steer'
  | 'task_started'
  | 'assistant_message_end'
  | 'turn_cancelled'
  | 'acp_prompt_completed'
  | 'acp_turn_settled';

type ConnectedServiceSwitchRequest = Readonly<{
  sessionId: string;
  requireTurnBoundary?: boolean;
  policy: ConnectedServiceSwitchDeferralPolicy;
  source: ConnectedServiceSwitchSource;
  target: ConnectedServiceSwitchTarget;
  runSwitch: () => Promise<unknown>;
}>;

type ConnectedServiceSwitchDeferralQueueParams = Readonly<{
  /**
   * Bounds only the execution of a switch that has already started (CL-1, a hung runSwitch). The wait
   * for the turn boundary has no bound: a deferred switch never forces itself into a live turn (Eric:
   * nothing fails on a timer). It runs at the turn's end, or is cancelled when the session stops or a
   * newer switch supersedes it.
   */
  timeoutMs: number;
  disableDeferral: boolean;
  hasTrackedActiveTurn?: (sessionId: string) => boolean;
  emitSessionEvent?: (sessionId: string, event: unknown) => void;
  nowMs?: () => number;
}>;

type DeferredRequest = Readonly<{
  resolve: (result: unknown) => void;
  reject: (error: unknown) => void;
}>;

type PendingSwitch = {
  sessionId: string;
  policy: ConnectedServiceSwitchDeferralPolicy;
  source: ConnectedServiceSwitchSource;
  target: ConnectedServiceSwitchTarget;
  runSwitch: () => Promise<unknown>;
  requestedAtMs: number;
  requests: DeferredRequest[];
  settled: boolean;
  // Claimed synchronously when execution begins (before the runSwitch await) so a second terminal
  // turn event arriving during that await cannot re-invoke runSwitch on the same pending.
  executing: boolean;
};

type SessionTurnState = {
  turnId?: string;
  lastEndedTurnId?: string;
  inFlight: boolean;
  lastEvent: ConnectedServiceTurnLifecycleEvent | null;
  hasProviderActivityThisTurn: boolean;
};

export class ConnectedServiceSwitchDeferralConflictError extends Error {
  public readonly code:
    | 'group_generation_conflict'
    | 'switch_cancelled'
    | 'switch_execution_timeout'
    | 'session_terminated'
    | 'daemon_shutdown';

  public constructor(input: Readonly<{
    code: ConnectedServiceSwitchDeferralConflictError['code'];
    message: string;
  }>) {
    super(input.message);
    this.name = 'ConnectedServiceSwitchDeferralConflictError';
    this.code = input.code;
  }
}

function normalizeTarget(target: ConnectedServiceSwitchTarget): ConnectedServiceSwitchTarget {
  return {
    serviceId: String(target.serviceId ?? '').trim(),
    profileId: String(target.profileId ?? '').trim(),
    groupId: String(target.groupId ?? '').trim(),
    generation: Number.isFinite(target.generation) ? Math.max(0, Math.trunc(target.generation)) : 0,
    ...(target.credentialRevision === undefined ? {} : { credentialRevision: target.credentialRevision }),
  };
}

export function isSameConnectedServiceSwitchTarget(a: ConnectedServiceSwitchTarget, b: ConnectedServiceSwitchTarget): boolean {
  a = normalizeTarget(a);
  b = normalizeTarget(b);
  return a.serviceId === b.serviceId
    && a.profileId === b.profileId
    && a.groupId === b.groupId
    && a.generation === b.generation
    && a.credentialRevision === b.credentialRevision;
}

function isOlderGeneration(input: Readonly<{
  pending: ConnectedServiceSwitchTarget;
  next: ConnectedServiceSwitchTarget;
}>): boolean {
  if (input.pending.serviceId !== input.next.serviceId) return false;
  if (input.pending.groupId !== input.next.groupId) return false;
  return input.next.generation < input.pending.generation;
}

function shouldReplacePending(input: Readonly<{
  pendingSource: ConnectedServiceSwitchSource;
  nextSource: ConnectedServiceSwitchSource;
}>): boolean {
  if (input.pendingSource === 'manual' && input.nextSource !== 'manual') {
    return false;
  }
  return true;
}

function createDeferredPromise(): Readonly<{
  promise: Promise<unknown>;
  request: DeferredRequest;
}> {
  let resolve: ((result: unknown) => void) | null = null;
  let reject: ((error: unknown) => void) | null = null;
  const promise = new Promise<unknown>((promiseResolve, promiseReject) => {
    resolve = promiseResolve;
    reject = promiseReject;
  });
  return {
    promise,
    request: {
      resolve: (result) => resolve?.(result),
      reject: (error) => reject?.(error),
    },
  };
}

export type ConnectedServiceSwitchDeferralQueue = Readonly<{
  requestSwitch: (input: ConnectedServiceSwitchRequest) => Promise<unknown>;
  recordTurnLifecycleEvent: (input: Readonly<{ sessionId: string; event: ConnectedServiceTurnLifecycleEvent; turnId?: string }>) => void;
  isTurnInFlight: (sessionId: string) => boolean;
  getTurnLifecycleState: (sessionId: string) => Readonly<{
    inFlight: boolean;
    lastEvent: ConnectedServiceTurnLifecycleEvent | null;
    hasProviderActivityThisTurn: boolean;
  }>;
  cancelSession: (sessionId: string, reason: 'session_terminated' | 'session_restarting') => void;
  cancelAll: (reason: 'daemon_shutdown') => void;
}>;

export function createConnectedServiceSwitchDeferralQueue(
  params: ConnectedServiceSwitchDeferralQueueParams,
): ConnectedServiceSwitchDeferralQueue {
  const timeoutMs = Number.isFinite(params.timeoutMs) ? Math.max(1_000, Math.trunc(params.timeoutMs)) : 60_000;
  const nowMs = params.nowMs ?? Date.now;
  const turnStateBySessionId = new Map<string, SessionTurnState>();
  const pendingBySessionId = new Map<string, PendingSwitch>();
  let daemonShutdownRequested = false;

  const emit = (sessionId: string, event: unknown): void => {
    params.emitSessionEvent?.(sessionId, event);
  };

  const readTurnState = (sessionId: string): SessionTurnState => {
    const existing = turnStateBySessionId.get(sessionId);
    if (existing) return existing;
    const created: SessionTurnState = {
      inFlight: false,
      lastEvent: null,
      hasProviderActivityThisTurn: false,
    };
    turnStateBySessionId.set(sessionId, created);
    return created;
  };

  const settlePending = (pending: PendingSwitch, action: 'resolve' | 'reject', result?: unknown): void => {
    if (pending.settled) return;
    pending.settled = true;
    pendingBySessionId.delete(pending.sessionId);
    const requests = [...pending.requests];
    pending.requests.length = 0;
    for (const request of requests) {
      if (action === 'resolve') {
        request.resolve(result);
      } else {
        request.reject(result);
      }
    }
  };

  const executePendingSwitch = async (
    pending: PendingSwitch,
    reason: ConnectedServiceSwitchDeferralCompletionReason,
  ): Promise<void> => {
    if (pending.settled || pending.executing) return;
    // Claim execution synchronously, before the first await, so concurrent terminal events cannot both
    // pass the guard and double-invoke runSwitch.
    pending.executing = true;
    // CL-1: bound the runSwitch execution itself, so a hung switch (stuck materialization, wedged restart signal)
    // rejects the deferred callers instead of stranding them until session teardown. A late runSwitch
    // outcome after the deadline is ignored via the settled guard; the switch machinery downstream is
    // generation-guarded against a stale completion racing a newer request. The completion event
    // reuses the existing wire reason 'aborted_after_timeout' — no new wire enum member.
    const executionDeadline = setTimeout(() => {
      if (pending.settled) return;
      emit(pending.sessionId, {
        type: 'connected_service_account_switch_deferral_completed',
        policy: pending.policy,
        reason: 'aborted_after_timeout',
      });
      settlePending(pending, 'reject', new ConnectedServiceSwitchDeferralConflictError({
        code: 'switch_execution_timeout',
        message: `Connected-service deferred switch execution exceeded ${timeoutMs}ms`,
      }));
    }, timeoutMs);
    try {
      const result = await pending.runSwitch();
      if (pending.settled) return;
      emit(pending.sessionId, {
        type: 'connected_service_account_switch_deferral_completed',
        policy: pending.policy,
        reason,
      });
      settlePending(pending, 'resolve', result);
    } catch (error) {
      if (pending.settled) return;
      settlePending(pending, 'reject', error);
    } finally {
      clearTimeout(executionDeadline);
    }
  };

  const rejectPending = (
    pending: PendingSwitch,
    reason: Extract<ConnectedServiceSwitchDeferralCompletionReason, 'session_terminated' | 'daemon_shutdown'>,
  ): void => {
    if (pending.settled) return;
    emit(pending.sessionId, {
      type: 'connected_service_account_switch_deferral_completed',
      policy: pending.policy,
      reason,
    });
    const error = new ConnectedServiceSwitchDeferralConflictError({
      code: reason,
      message: `Connected-service deferred switch cancelled: ${reason}`,
    });
    settlePending(pending, 'reject', error);
  };

  const rejectSupersededPending = (pending: PendingSwitch): void => {
    if (pending.settled) return;
    emit(pending.sessionId, {
      type: 'connected_service_account_switch_deferral_completed',
      policy: pending.policy,
      reason: 'switch_cancelled',
    });
    const error = new ConnectedServiceSwitchDeferralConflictError({
      code: 'switch_cancelled',
      message: 'Connected-service deferred switch was superseded by a newer request',
    });
    settlePending(pending, 'reject', error);
  };

  const shouldRunImmediately = (input: ConnectedServiceSwitchRequest): boolean => {
    if (params.disableDeferral && !input.requireTurnBoundary) return true;
    return !isTurnInFlight(input.sessionId);
  };

  const requestSwitch = async (input: ConnectedServiceSwitchRequest): Promise<unknown> => {
    const sessionId = String(input.sessionId ?? '').trim();
    if (!sessionId) return;
    if (daemonShutdownRequested) {
      throw new ConnectedServiceSwitchDeferralConflictError({
        code: 'daemon_shutdown',
        message: 'Connected-service switch refused because daemon shutdown has begun',
      });
    }
    const target = normalizeTarget(input.target);
    if (shouldRunImmediately(input)) {
      return await input.runSwitch();
    }

    const deferred = createDeferredPromise();
    const pending = pendingBySessionId.get(sessionId);
    if (!pending) {
      const created: PendingSwitch = {
        sessionId,
        policy: input.policy,
        source: input.source,
        target,
        runSwitch: input.runSwitch,
        requestedAtMs: nowMs(),
        requests: [deferred.request],
        settled: false,
        executing: false,
      };
      pendingBySessionId.set(sessionId, created);
      emit(sessionId, {
        type: 'connected_service_account_switch_deferred',
        policy: input.policy,
        awaitingBoundary: input.policy === 'defer_until_turn_boundary',
        timeoutMs,
      });
      return await deferred.promise;
    }

    if (isSameConnectedServiceSwitchTarget(pending.target, target)) {
      pending.requests.push(deferred.request);
      return await deferred.promise;
    }

    if (isOlderGeneration({ pending: pending.target, next: target })) {
      throw new ConnectedServiceSwitchDeferralConflictError({
        code: 'group_generation_conflict',
        message: 'Connected-service switch generation is older than pending deferred switch',
      });
    }

    if (!shouldReplacePending({ pendingSource: pending.source, nextSource: input.source })) {
      pending.requests.push(deferred.request);
      return await deferred.promise;
    }

    emit(sessionId, {
      type: 'connected_service_account_switch_deferral_superseded',
      policy: input.policy,
      timeoutMs,
    });
    rejectSupersededPending(pending);

    const replacement: PendingSwitch = {
      sessionId,
      policy: input.policy,
      source: input.source,
      target,
      runSwitch: input.runSwitch,
      requestedAtMs: nowMs(),
      requests: [deferred.request],
      settled: false,
      executing: false,
    };
    pendingBySessionId.set(sessionId, replacement);
    return await deferred.promise;
  };

  const recordTurnLifecycleEvent = (input: Readonly<{
    sessionId: string;
    event: ConnectedServiceTurnLifecycleEvent;
    turnId?: string;
  }>): void => {
    const sessionId = String(input.sessionId ?? '').trim();
    if (!sessionId) return;
    const state = readTurnState(sessionId);
    const turnId = input.turnId?.trim();
    if (input.event === 'prompt_or_steer' || input.event === 'task_started') {
      state.lastEvent = input.event;
      if (turnId) state.turnId = turnId;
      state.inFlight = true;
      if (input.event === 'prompt_or_steer') {
        state.hasProviderActivityThisTurn = false;
      }
      if (input.event === 'task_started') {
        state.hasProviderActivityThisTurn = true;
      }
      return;
    }
    // A runner can report an exact turn before the session appears in the tracked registry.
    if (state.inFlight && turnId) {
      if (state.turnId && state.turnId !== turnId) return;
      if (!state.turnId && state.lastEndedTurnId === turnId) return;
    }
    state.lastEvent = input.event;
    state.lastEndedTurnId = turnId ?? state.turnId;
    delete state.turnId;
    state.inFlight = false;
    const pending = pendingBySessionId.get(sessionId);
    if (!pending || isTurnInFlight(sessionId)) return;
    void executePendingSwitch(pending, 'completed_at_boundary');
  };

  const isTurnInFlight = (sessionId: string): boolean => {
    const normalizedSessionId = String(sessionId ?? '').trim();
    if (!normalizedSessionId) return false;
    return turnStateBySessionId.get(normalizedSessionId)?.inFlight === true
      || params.hasTrackedActiveTurn?.(normalizedSessionId) === true;
  };

  const getTurnLifecycleState = (sessionId: string): Readonly<{
    inFlight: boolean;
    lastEvent: ConnectedServiceTurnLifecycleEvent | null;
    hasProviderActivityThisTurn: boolean;
  }> => {
    const normalizedSessionId = String(sessionId ?? '').trim();
    if (!normalizedSessionId) {
      return {
        inFlight: false,
        lastEvent: null,
        hasProviderActivityThisTurn: false,
      };
    }
    const state = readTurnState(normalizedSessionId);
    return {
      inFlight: state.inFlight,
      lastEvent: state.lastEvent,
      hasProviderActivityThisTurn: state.hasProviderActivityThisTurn,
    };
  };

  const cancelSession = (sessionId: string, reason: 'session_terminated' | 'session_restarting'): void => {
    const normalizedSessionId = String(sessionId ?? '').trim();
    if (!normalizedSessionId) return;
    turnStateBySessionId.delete(normalizedSessionId);
    const pending = pendingBySessionId.get(normalizedSessionId);
    if (!pending) return;
    if (reason === 'session_restarting') {
      // A connected-service forced restart is APPLYING the deferred switch via respawn, not
      // terminating the session. Settle the pending so it never leaks, but emit NO
      // "terminated"/cancelled completion event — the session continues under the restart (otherwise
      // the UI shows a misleading "Account switch cancelled" right as the session restarts; see the
      // exit-143 crash RCA).
      // An executing switch already owns retirement. Let its callback return the selected
      // outcome to every coalesced caller instead of replacing that outcome with void on exit.
      if (pending.executing) return;
      settlePending(pending, 'resolve');
      return;
    }
    rejectPending(pending, reason);
  };

  const cancelAll = (reason: 'daemon_shutdown'): void => {
    // This daemon-owned queue never reopens after shutdown, including for late refresh callbacks.
    daemonShutdownRequested = true;
    const pendingEntries = [...pendingBySessionId.values()];
    turnStateBySessionId.clear();
    for (const pending of pendingEntries) {
      rejectPending(pending, reason);
    }
  };

  return {
    requestSwitch,
    recordTurnLifecycleEvent,
    isTurnInFlight,
    getTurnLifecycleState,
    cancelSession,
    cancelAll,
  };
}
