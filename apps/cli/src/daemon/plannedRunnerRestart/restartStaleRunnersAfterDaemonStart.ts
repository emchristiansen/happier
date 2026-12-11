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

export type StaleRunnerTurnEndRevisit = Readonly<{
  /** The stale-runner pass found this session's runner busy; try it again when a turn ends. */
  awaitTurnEnd: (sessionId: string) => void;
  /** A turn of this session reached its boundary. Resolves once any revisit it started settles. */
  onTurnBoundary: (sessionId: string) => Promise<void>;
}>;

/**
 * The stale-runner pass skips a runner that is mid-turn, and nothing else would move it onto the
 * current runtime. This revisits each such session at its next turn boundary, with the same
 * `if_stale` request and the same activity gates as the pass, so a runner already current or busy
 * again is left alone; a busy one waits for its following boundary. One revisit per session runs
 * at a time, and nothing is retried on a timer.
 */
export function createStaleRunnerTurnEndRevisit(input: StaleRunnerRestartDeps & Readonly<{
  findTrackedSession: (sessionId: string) => TrackedSession | null;
}>): StaleRunnerTurnEndRevisit {
  const awaiting = new Set<string>();
  const inFlight = new Set<string>();

  const revisit = async (sessionId: string): Promise<RestartSessionRunnerResult | null> => {
    const settings = await input.readSettings();
    if (settings.restartSessionRunnersOnUpdate !== true || input.isShuttingDown()) return null;
    const tracked = input.findTrackedSession(sessionId);
    if (!tracked) return null;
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

  return {
    awaitTurnEnd: (sessionId) => {
      awaiting.add(sessionId);
    },
    onTurnBoundary: async (sessionId) => {
      if (!awaiting.has(sessionId) || inFlight.has(sessionId)) return;
      awaiting.delete(sessionId);
      inFlight.add(sessionId);
      try {
        const result = await revisit(sessionId);
        if (result?.status === 'busy') awaiting.add(sessionId);
        input.logDebug('[DAEMON RUN] Stale session runner revisited at turn end', {
          ...REQUEST,
          sessionId,
          status: result?.status ?? 'not_revisited',
          ...(result?.reasonCode ? { reasonCode: result.reasonCode } : {}),
        });
      } catch (error) {
        // The next boundary tries again; a failed revisit never leaves the runner forgotten.
        awaiting.add(sessionId);
        input.logWarn('[DAEMON RUN] Stale session runner revisit at turn end failed', {
          ...REQUEST,
          sessionId,
          error: error instanceof Error ? error.message : String(error),
        });
      } finally {
        inFlight.delete(sessionId);
      }
    },
  };
}
