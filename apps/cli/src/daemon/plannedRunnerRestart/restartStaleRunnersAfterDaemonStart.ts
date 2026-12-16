import type { Settings } from '@/persistence';
import type { TrackedSession } from '@/daemon/types';

import type { SessionRunnerEntrypointIdentity } from '../sessionRunnerRuntime/types';
import { restartAllSessionRunnersOnCurrentRuntime, restartSessionRunnerOnCurrentRuntime } from './restartSessionRunnerOnCurrentRuntime';
import type {
  PlannedRunnerRestartMode,
  RestartAllSessionRunnersResult,
  RestartSessionRunnerRequest,
  RestartSessionRunnerResult,
} from './types';

type RestartAllInput = Parameters<typeof restartAllSessionRunnersOnCurrentRuntime>[0];

export type RestartStaleSessionRunnersAfterDaemonStartOutcome =
  | Readonly<{ status: 'disabled' }>
  | Readonly<{ status: 'shutting_down' }>
  | Readonly<{
    status: 'completed';
    request: Readonly<{ mode: PlannedRunnerRestartMode; reason: RestartSessionRunnerRequest['reason'] }>;
    result: RestartAllSessionRunnersResult;
  }>
  | Readonly<{ status: 'failed' }>;

const REQUEST = {
  mode: 'if_stale',
  reason: 'restart_session_runners_on_update_config',
} as const satisfies Readonly<{ mode: PlannedRunnerRestartMode; reason: RestartSessionRunnerRequest['reason'] }>;

/** What the stale-runner pass and its turn-end revisit both need to restart one runner. */
type StaleRunnerRestartDeps = Readonly<{
  readSettings: () => Promise<Pick<Settings, 'restartSessionRunnersOnUpdate'>>;
  isShuttingDown: () => boolean;
  resolveCurrentIdentity: () => SessionRunnerEntrypointIdentity;
  requestRestart: RestartAllInput['requestRestart'];
  resolveActivityDisabledReason?: RestartAllInput['resolveActivityDisabledReason'];
  refreshTrackedSessionRuntimeSnapshot?: RestartAllInput['refreshTrackedSessionRuntimeSnapshot'];
  readServerRuntimeActivity?: RestartAllInput['readServerRuntimeActivity'];
  logDebug: (message: string, payload?: unknown) => void;
  logWarn: (message: string, payload?: unknown) => void;
}>;

/**
 * Opt-in (`restartSessionRunnersOnUpdate`) startup pass that moves idle tracked runners still
 * pinned to an older CLI runtime onto the current one. `if_stale` makes same-version daemon
 * restarts a no-op. A runner busy with a turn is never interrupted: `onBusy` hands it to the
 * turn-end revisit instead. Never throws: failures are logged and the daemon keeps running.
 */
export async function restartStaleSessionRunnersAfterDaemonStart(input: StaleRunnerRestartDeps & Readonly<{
  trackedSessions: () => ReadonlyArray<TrackedSession>;
  onBusy?: (sessionId: string) => void;
}>): Promise<RestartStaleSessionRunnersAfterDaemonStartOutcome> {
  try {
    const settings = await input.readSettings();
    if (settings.restartSessionRunnersOnUpdate !== true) return { status: 'disabled' };
    if (input.isShuttingDown()) return { status: 'shutting_down' };

    const trackedSessions = input.trackedSessions();
    const result = await restartAllSessionRunnersOnCurrentRuntime({
      ...REQUEST,
      currentIdentity: input.resolveCurrentIdentity(),
      trackedSessions,
      requestRestart: input.requestRestart,
      resolveActivityDisabledReason: input.resolveActivityDisabledReason,
      ...(input.refreshTrackedSessionRuntimeSnapshot
        ? { refreshTrackedSessionRuntimeSnapshot: input.refreshTrackedSessionRuntimeSnapshot }
        : {}),
      ...(input.readServerRuntimeActivity ? { readServerRuntimeActivity: input.readServerRuntimeActivity } : {}),
      shouldContinue: () => !input.isShuttingDown(),
      onResult: (entry) => {
        if (entry.status === 'busy') input.onBusy?.(entry.sessionId);
      },
    });

    const summary = {
      ...REQUEST,
      requestedCount: result.requestedCount,
      restartedCount: result.restartedCount,
      skippedCount: result.skippedCount,
      failedCount: result.failedCount,
      results: result.results.map((entry) => ({
        sessionId: entry.sessionId,
        status: entry.status,
        ...(entry.reasonCode ? { reasonCode: entry.reasonCode } : {}),
      })),
    };
    if (result.failedCount > 0) {
      input.logWarn('[DAEMON RUN] Automatic session runner restart after daemon start had failures', summary);
    } else {
      input.logDebug('[DAEMON RUN] Automatic session runner restart after daemon start finished', summary);
    }
    return { status: 'completed', request: REQUEST, result };
  } catch (error) {
    input.logWarn('[DAEMON RUN] Automatic session runner restart after daemon start failed', {
      ...REQUEST,
      error: error instanceof Error ? error.message : String(error),
    });
    return { status: 'failed' };
  }
}

/**
 * How long a revisit waits before asking again when the daemon sees no turn but the server still
 * projects activity: a lagging projection right after the turn ended, or background agents still
 * running. 60 s is the workstation's floor for anything we time (Eric, 2026-12-09); one server read
 * per waiting session per minute is negligible, and a runner then moves at most a minute late.
 */
export const STALE_RUNNER_SERVER_ACTIVITY_RECHECK_MS = 60_000;

export type StaleRunnerTurnEndRevisit = Readonly<{
  /** The stale-runner pass found this session's runner busy; move it once it is idle. */
  awaitTurnEnd: (sessionId: string) => void;
  /** A turn of this session reached its boundary. Resolves once any revisit it started settles. */
  onTurnBoundary: (sessionId: string) => Promise<void>;
  /** The session's runner is gone; nothing waits for it any more. */
  forget: (sessionId: string) => void;
}>;

/**
 * The stale-runner pass skips a runner that is mid-turn, and nothing else would move it onto the
 * current runtime. This revisits each such session with the same `if_stale` request and the same
 * activity gates as the pass, so a runner already current or busy again is left alone and is never
 * interrupted. It wakes at the session's next turn boundary; while the daemon sees no turn but the
 * server still projects activity (a projection lagging the boundary, or background agents), it asks
 * again every `STALE_RUNNER_SERVER_ACTIVITY_RECHECK_MS`, so neither a lagging projection nor a turn
 * that ended before the session was handed over leaves it waiting for a turn that may never come.
 * One revisit per session runs at a time.
 */
export function createStaleRunnerTurnEndRevisit(input: StaleRunnerRestartDeps & Readonly<{
  findTrackedSession: (sessionId: string) => TrackedSession | null;
}>): StaleRunnerTurnEndRevisit {
  const awaiting = new Set<string>();
  const inFlight = new Set<string>();
  const recheckTimers = new Map<string, ReturnType<typeof setTimeout>>();

  const isTurnInFlightLocally = (sessionId: string): boolean => input.resolveActivityDisabledReason?.(sessionId) != null;

  const clearRecheck = (sessionId: string): void => {
    const timer = recheckTimers.get(sessionId);
    if (timer) clearTimeout(timer);
    recheckTimers.delete(sessionId);
  };

  /** Waits for the next boundary; with no local turn to end, also asks again after the recheck delay. */
  const wait = (sessionId: string): void => {
    awaiting.add(sessionId);
    if (isTurnInFlightLocally(sessionId) || recheckTimers.has(sessionId)) return;
    const timer = setTimeout(() => {
      recheckTimers.delete(sessionId);
      void attempt(sessionId);
    }, STALE_RUNNER_SERVER_ACTIVITY_RECHECK_MS);
    timer.unref?.();
    recheckTimers.set(sessionId, timer);
  };

  const revisit = async (sessionId: string): Promise<RestartSessionRunnerResult | 'no_runner' | 'not_enabled'> => {
    const settings = await input.readSettings();
    if (settings.restartSessionRunnersOnUpdate !== true || input.isShuttingDown()) return 'not_enabled';
    const tracked = input.findTrackedSession(sessionId);
    if (!tracked) return 'no_runner';
    return await restartSessionRunnerOnCurrentRuntime({
      request: { sessionId, ...REQUEST, dryRun: false },
      tracked,
      currentIdentity: input.resolveCurrentIdentity(),
      requestRestart: input.requestRestart,
      ...(input.resolveActivityDisabledReason ? { resolveActivityDisabledReason: input.resolveActivityDisabledReason } : {}),
      ...(input.refreshTrackedSessionRuntimeSnapshot
        ? { refreshTrackedSessionRuntimeSnapshot: input.refreshTrackedSessionRuntimeSnapshot }
        : {}),
      ...(input.readServerRuntimeActivity ? { readServerRuntimeActivity: input.readServerRuntimeActivity } : {}),
    });
  };

  const attempt = async (sessionId: string): Promise<void> => {
    if (!awaiting.has(sessionId) || inFlight.has(sessionId)) return;
    awaiting.delete(sessionId);
    clearRecheck(sessionId);
    inFlight.add(sessionId);
    try {
      const result = await revisit(sessionId);
      if (typeof result !== 'string' && result.status === 'busy') wait(sessionId);
      input.logDebug('[DAEMON RUN] Stale session runner revisited', {
        ...REQUEST,
        sessionId,
        status: typeof result === 'string' ? result : result.status,
        ...(typeof result !== 'string' && result.reasonCode ? { reasonCode: result.reasonCode } : {}),
      });
    } catch (error) {
      // Asked again later; a failed revisit never leaves the runner forgotten.
      wait(sessionId);
      input.logWarn('[DAEMON RUN] Stale session runner revisit failed', { ...REQUEST, sessionId, error });
    } finally {
      inFlight.delete(sessionId);
    }
  };

  return {
    awaitTurnEnd: wait,
    onTurnBoundary: attempt,
    forget: (sessionId) => {
      awaiting.delete(sessionId);
      clearRecheck(sessionId);
    },
  };
}
