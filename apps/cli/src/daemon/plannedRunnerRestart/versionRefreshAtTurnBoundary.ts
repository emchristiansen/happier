import type { ApiMachineClient } from '@/api/apiMachine';
import { isTrackedSessionRunnerCurrent, readTrackedSessionRunner } from '../sessionRunnerProcessIdentity';
import { resolveSessionRunnerRuntimeState } from '../sessionRunnerRuntime/resolveRuntimeState';
import type { SessionRunnerEntrypointIdentity } from '../sessionRunnerRuntime/types';
import type { TrackedSession } from '../types';
import type { RestartSessionRunnerRequest, RestartSessionRunnerResult } from './types';

type ClaimHold = NonNullable<Awaited<ReturnType<ApiMachineClient['holdSessionRunnerClaims']>>>;
type Refresh = {
  result: Promise<RestartSessionRunnerResult>;
  boundary: (publisherIncarnationId?: string) => void;
  cancel: () => void;
};

// A completed turn is too late to start holding Pending. Old runners wake their
// drain before notifying the daemon. Arm on the open turn, without reserving a
// restart PID or taking a credential switch's slot.
export function createVersionRefreshAtTurnBoundary(input: {
  currentIdentity: () => SessionRunnerEntrypointIdentity;
  isCurrent: (tracked: TrackedSession) => boolean;
  hold: (tracked: TrackedSession, sessionId: string, restoredTurnId?: string) => Promise<ClaimHold | null>;
  restart: (tracked: TrackedSession, request: RestartSessionRunnerRequest, current: () => boolean) => Promise<RestartSessionRunnerResult>;
  warn: (sessionId: string, error: unknown) => void;
}) {
  const pending = new Map<TrackedSession, Refresh>();

  function arm(tracked: TrackedSession, request: RestartSessionRunnerRequest, restoredTurnId?: string) {
    const previous = pending.get(tracked);
    if (previous) return previous.result;
    const { sessionId } = request;
    const runner = readTrackedSessionRunner(tracked);
    const busy = { ok: false, status: 'busy', sessionId, reasonCode: 'turn_in_progress' } as const;
    if (!tracked.activeTurnId || !input.isCurrent(tracked)) return Promise.resolve(busy);

    let hold: ClaimHold | null = null;
    let restarting = false;
    let resolve!: (result: RestartSessionRunnerResult) => void;
    const result = new Promise<RestartSessionRunnerResult>((done) => { resolve = done; });
    const current = () => pending.get(tracked) === refresh && input.isCurrent(tracked)
      && isTrackedSessionRunnerCurrent(tracked, runner) && hold?.current() === true
      && (!tracked.publisherIncarnationId || tracked.publisherIncarnationId === hold.publisherIncarnationId);
    const finish = (outcome: RestartSessionRunnerResult) => {
      if (pending.get(tracked) !== refresh) return;
      pending.delete(tracked);
      hold?.release();
      resolve(outcome);
    };
    const failed = (error: unknown) => {
      input.warn(sessionId, error);
      finish(busy);
    };
    const refresh: Refresh = {
      result,
      cancel: () => { if (!restarting) finish(busy); },
      boundary: (publisher) => {
        if (restarting) return;
        // Never act on a late acknowledgement. The next prompt may already have been claimed.
        if (!current() || (publisher && publisher !== hold?.publisherIncarnationId)) return finish(busy);
        restarting = true;
        void input.restart(tracked, request, current).then(finish, failed);
      },
    };
    pending.set(tracked, refresh);
    void input.hold(tracked, sessionId, restoredTurnId).then((grant) => {
      if (!grant) return failed('claim_hold_unavailable');
      if (pending.get(tracked) !== refresh) return grant.release();
      hold = grant;
      if (!current()) finish(busy);
    }, failed);
    return result;
  }

  return {
    arm,
    observeTurn(tracked: TrackedSession, restoredTurnId?: string) {
      const sessionId = tracked.happySessionId;
      if (!sessionId || !tracked.activeTurnId || pending.has(tracked)) return;
      const state = resolveSessionRunnerRuntimeState({ sessionId, tracked, currentIdentity: input.currentIdentity() });
      if (state.versionState !== 'stale' || state.plannedRestart.disabledReason !== 'turn_in_progress') return;
      void arm(tracked, {
        sessionId, mode: 'if_stale', expectedRunnerPid: state.runner.pid, reason: 'daemon_dist_generation_rollout',
      }, restoredTurnId).then((outcome) => {
        if (!outcome.ok) input.warn(sessionId, outcome.status);
      });
    },
    boundary(tracked: TrackedSession, publisher?: string) {
      pending.get(tracked)?.boundary(publisher);
    },
    forget(tracked: TrackedSession) {
      pending.get(tracked)?.cancel();
    },
    cancelAll() {
      for (const refresh of pending.values()) refresh.cancel();
    },
  };
}
