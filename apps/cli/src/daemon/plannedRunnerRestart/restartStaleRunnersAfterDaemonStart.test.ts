import { afterEach, describe, expect, it, vi } from 'vitest';

import { RestartAllSessionRunnersResultV1Schema } from '@happier-dev/protocol';

import type { TrackedSession } from '@/daemon/types';
import type { SpawnSessionOptions } from '@/rpc/handlers/registerSessionHandlers';
import { createConnectedServiceSwitchDeferralQueue } from '@/daemon/connectedServices/sessionAuthSwitch/connectedServiceSwitchDeferralQueue';

import type { SessionRunnerEntrypointIdentity } from '../sessionRunnerRuntime/types';
import { resolveSessionRunnerActivityDisabledReason } from '../sessionRunnerRuntime/resolveActivityDisabledReason';
import {
  STALE_RUNNER_SERVER_ACTIVITY_RECHECK_MS,
  createStaleRunnerTurnEndRevisit,
  restartStaleSessionRunnersAfterDaemonStart,
} from './restartStaleRunnersAfterDaemonStart';

const CURRENT_VERSION = '0.2.11';

function currentIdentity(version: string = CURRENT_VERSION): SessionRunnerEntrypointIdentity {
  return {
    status: 'known',
    source: 'launch_spec',
    comparableId: `version:${version}`,
    entrypointVersion: version,
  };
}

function runnerCommand(version: string): string {
  return `node /Users/alice/.happier/cli-dev/versions/${version}/package-dist/index.mjs claude --happy-starting-mode remote --started-by daemon`;
}

function trackedSession(overrides: Partial<TrackedSession> = {}): TrackedSession {
  return {
    startedBy: 'daemon',
    pid: 4242,
    happySessionId: 'sess-1',
    processCommandHash: 'hash-1',
    processCommand: runnerCommand('0.2.10'),
    vendorResumeId: 'claude-thread-1',
    spawnOptions: {
      directory: '/tmp/workspace',
      backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
      resume: 'claude-thread-1',
    } satisfies SpawnSessionOptions,
    ...overrides,
  };
}

/**
 * Boundary fake for the OS signal/respawn adapter: records which runners were signalled.
 * Everything above it (eligibility, version gate, activity gate, aggregation) is real.
 */
function createSignalBoundary(options: Readonly<{ fail?: boolean; onSignal?: () => void }> = {}) {
  const signalledSessionIds: string[] = [];
  const requestRestart = async (input: Readonly<{ sessionId: string; tracked: TrackedSession }>) => {
    if (options.fail) throw new Error('signal adapter unavailable');
    signalledSessionIds.push(input.sessionId);
    options.onSignal?.();
    return { signaled: true };
  };
  return { signalledSessionIds, requestRestart };
}

function createLogSink() {
  const debug: Array<{ message: string; payload?: unknown }> = [];
  const warn: Array<{ message: string; payload?: unknown }> = [];
  return {
    debug,
    warn,
    logDebug: (message: string, payload?: unknown) => debug.push({ message, payload }),
    logWarn: (message: string, payload?: unknown) => warn.push({ message, payload }),
  };
}

describe('restartStaleSessionRunnersAfterDaemonStart', () => {
  it('does nothing when the setting is off (the default)', async () => {
    const signal = createSignalBoundary();
    const logs = createLogSink();

    const outcome = await restartStaleSessionRunnersAfterDaemonStart({
      readSettings: async () => ({}),
      isShuttingDown: () => false,
      resolveCurrentIdentity: () => currentIdentity(),
      trackedSessions: () => [trackedSession()],
      requestRestart: signal.requestRestart,
      logDebug: logs.logDebug,
      logWarn: logs.logWarn,
    });

    expect(outcome).toEqual({ status: 'disabled' });
    expect(signal.signalledSessionIds).toEqual([]);
  });

  it('leaves a stale runner alone while the server projects background agents', async () => {
    const signal = createSignalBoundary();
    const logs = createLogSink();

    const outcome = await restartStaleSessionRunnersAfterDaemonStart({
      readSettings: async () => ({ restartSessionRunnersOnUpdate: true }),
      isShuttingDown: () => false,
      resolveCurrentIdentity: () => currentIdentity(),
      trackedSessions: () => [trackedSession()],
      requestRestart: signal.requestRestart,
      readServerRuntimeActivity: async () => ({ runtimeActivityState: 'active', runtimeActivityActiveCount: 1 }),
      logDebug: logs.logDebug,
      logWarn: logs.logWarn,
    });

    expect(outcome).toEqual(expect.objectContaining({
      status: 'completed',
      result: expect.objectContaining({ restartedCount: 0, skippedCount: 1 }),
    }));
    expect(signal.signalledSessionIds).toEqual([]);
  });

  it('restarts stale runners with the on-update config reason in if_stale mode when enabled', async () => {
    const signal = createSignalBoundary();
    const logs = createLogSink();

    const outcome = await restartStaleSessionRunnersAfterDaemonStart({
      readSettings: async () => ({ restartSessionRunnersOnUpdate: true }),
      isShuttingDown: () => false,
      resolveCurrentIdentity: () => currentIdentity(),
      trackedSessions: () => [
        trackedSession(),
        trackedSession({ pid: 4343, happySessionId: 'sess-2', processCommand: runnerCommand(CURRENT_VERSION) }),
      ],
      requestRestart: signal.requestRestart,
      logDebug: logs.logDebug,
      logWarn: logs.logWarn,
    });

    expect(outcome.status).toBe('completed');
    if (outcome.status !== 'completed') return;
    expect(outcome.request).toEqual({ mode: 'if_stale', reason: 'restart_session_runners_on_update_config' });
    expect(RestartAllSessionRunnersResultV1Schema.parse(outcome.result)).toEqual(outcome.result);
    expect(outcome.result).toEqual(expect.objectContaining({ ok: true, mode: 'if_stale', restartedCount: 1, failedCount: 0 }));
    expect(signal.signalledSessionIds).toEqual(['sess-1']);
    expect(logs.debug.length).toBeGreaterThan(0);
  });

  it('is a no-op when every runner already runs the current CLI (same-version daemon restart)', async () => {
    const signal = createSignalBoundary();
    const logs = createLogSink();

    const outcome = await restartStaleSessionRunnersAfterDaemonStart({
      readSettings: async () => ({ restartSessionRunnersOnUpdate: true }),
      isShuttingDown: () => false,
      resolveCurrentIdentity: () => currentIdentity(),
      trackedSessions: () => [trackedSession({ processCommand: runnerCommand(CURRENT_VERSION) })],
      requestRestart: signal.requestRestart,
      logDebug: logs.logDebug,
      logWarn: logs.logWarn,
    });

    expect(outcome.status).toBe('completed');
    if (outcome.status !== 'completed') return;
    expect(outcome.result.restartedCount).toBe(0);
    expect(outcome.result.results).toEqual([expect.objectContaining({ status: 'already_current' })]);
    expect(signal.signalledSessionIds).toEqual([]);
  });

  it('skips a stale runner whose durable marker still records an active turn the fresh daemon has not observed', async () => {
    // After a daemon restart the in-memory turn queue is empty, so only the reattached marker's
    // activeTurnId proves the runner is mid-turn. An automatic restart must not interrupt it.
    const freshQueue = createConnectedServiceSwitchDeferralQueue({ timeoutMs: 60_000, disableDeferral: false });
    const signal = createSignalBoundary();
    const logs = createLogSink();

    const outcome = await restartStaleSessionRunnersAfterDaemonStart({
      readSettings: async () => ({ restartSessionRunnersOnUpdate: true }),
      isShuttingDown: () => false,
      resolveCurrentIdentity: () => currentIdentity(),
      trackedSessions: () => [trackedSession({ activeTurnId: 'turn-7', reattachedFromDiskMarker: true })],
      requestRestart: signal.requestRestart,
      resolveActivityDisabledReason: (sessionId) => resolveSessionRunnerActivityDisabledReason(sessionId, {
        isTurnInProgress: (id) => freshQueue.isTurnInFlight(id),
      }),
      logDebug: logs.logDebug,
      logWarn: logs.logWarn,
    });

    expect(outcome.status).toBe('completed');
    if (outcome.status !== 'completed') return;
    expect(outcome.result.results).toEqual([
      expect.objectContaining({ ok: false, status: 'busy', reasonCode: 'turn_in_progress' }),
    ]);
    expect(signal.signalledSessionIds).toEqual([]);
  });

  it('logs and contains a restart failure instead of throwing into daemon startup', async () => {
    const signal = createSignalBoundary({ fail: true });
    const logs = createLogSink();

    const outcome = await restartStaleSessionRunnersAfterDaemonStart({
      readSettings: async () => ({ restartSessionRunnersOnUpdate: true }),
      isShuttingDown: () => false,
      resolveCurrentIdentity: () => currentIdentity(),
      trackedSessions: () => [trackedSession()],
      requestRestart: signal.requestRestart,
      logDebug: logs.logDebug,
      logWarn: logs.logWarn,
    });

    expect(outcome.status).toBe('failed');
    expect(logs.warn).toHaveLength(1);
  });

  it('does not start while the daemon is shutting down', async () => {
    const signal = createSignalBoundary();
    const logs = createLogSink();

    const outcome = await restartStaleSessionRunnersAfterDaemonStart({
      readSettings: async () => ({ restartSessionRunnersOnUpdate: true }),
      isShuttingDown: () => true,
      resolveCurrentIdentity: () => currentIdentity(),
      trackedSessions: () => [trackedSession()],
      requestRestart: signal.requestRestart,
      logDebug: logs.logDebug,
      logWarn: logs.logWarn,
    });

    expect(outcome).toEqual({ status: 'shutting_down' });
    expect(signal.signalledSessionIds).toEqual([]);
  });

  it('stops restarting further runners once daemon shutdown begins mid-pass', async () => {
    let shuttingDown = false;
    const signal = createSignalBoundary({ onSignal: () => { shuttingDown = true; } });
    const logs = createLogSink();

    const outcome = await restartStaleSessionRunnersAfterDaemonStart({
      readSettings: async () => ({ restartSessionRunnersOnUpdate: true }),
      isShuttingDown: () => shuttingDown,
      resolveCurrentIdentity: () => currentIdentity(),
      trackedSessions: () => [
        trackedSession(),
        trackedSession({ pid: 4343, happySessionId: 'sess-2' }),
      ],
      requestRestart: signal.requestRestart,
      logDebug: logs.logDebug,
      logWarn: logs.logWarn,
    });

    expect(outcome.status).toBe('completed');
    expect(signal.signalledSessionIds).toEqual(['sess-1']);
  });
});

describe('createStaleRunnerTurnEndRevisit', () => {
  afterEach(() => { vi.useRealTimers(); });

  function setup(options: Readonly<{ restartSessionRunnersOnUpdate?: boolean; serverActive?: () => boolean }> = {}) {
    const signal = createSignalBoundary();
    const logs = createLogSink();
    const turnInProgress = new Set<string>(['sess-1']);
    let tracked: TrackedSession | null = trackedSession();
    const deps = {
      readSettings: async () => ({ restartSessionRunnersOnUpdate: options.restartSessionRunnersOnUpdate ?? true }),
      isShuttingDown: () => false,
      resolveCurrentIdentity: () => currentIdentity(),
      requestRestart: signal.requestRestart,
      resolveActivityDisabledReason: (sessionId: string) => resolveSessionRunnerActivityDisabledReason(sessionId, {
        isTurnInProgress: (id) => turnInProgress.has(id),
      }),
      ...(options.serverActive ? {
        readServerRuntimeActivity: async () => options.serverActive!()
          ? { runtimeActivityState: 'active' as const, runtimeActivityActiveCount: 1 }
          : { runtimeActivityState: 'idle' as const, runtimeActivityActiveCount: 0 },
      } : {}),
      logDebug: logs.logDebug,
      logWarn: logs.logWarn,
    };
    const revisit = createStaleRunnerTurnEndRevisit({ ...deps, findTrackedSession: () => tracked });
    return {
      signal, deps, revisit, turnInProgress,
      setTracked: (next: TrackedSession | null) => { tracked = next; },
    };
  }

  it('restarts a runner the pass skipped mid-turn once its turn ends', async () => {
    const { signal, deps, revisit, turnInProgress } = setup();

    const outcome = await restartStaleSessionRunnersAfterDaemonStart({
      ...deps,
      trackedSessions: () => [trackedSession()],
      onBusy: revisit.awaitTurnEnd,
    });
    expect(outcome.status === 'completed' && outcome.result.results).toEqual([
      expect.objectContaining({ status: 'busy', reasonCode: 'turn_in_progress' }),
    ]);
    expect(signal.signalledSessionIds).toEqual([]);

    turnInProgress.delete('sess-1');
    await revisit.onTurnBoundary('sess-1');
    expect(signal.signalledSessionIds).toEqual(['sess-1']);

    // Revisited once: a later boundary does not restart it again.
    await revisit.onTurnBoundary('sess-1');
    expect(signal.signalledSessionIds).toEqual(['sess-1']);
  });

  it('waits for the following boundary when the runner is busy again, and never interrupts it', async () => {
    const { signal, revisit, turnInProgress } = setup();
    revisit.awaitTurnEnd('sess-1');

    await revisit.onTurnBoundary('sess-1');
    expect(signal.signalledSessionIds).toEqual([]);

    turnInProgress.delete('sess-1');
    await revisit.onTurnBoundary('sess-1');
    expect(signal.signalledSessionIds).toEqual(['sess-1']);
  });

  it('leaves alone a session it was not asked to revisit, and a runner already current', async () => {
    const { signal, revisit, turnInProgress, setTracked } = setup();
    turnInProgress.clear();
    await revisit.onTurnBoundary('sess-1');
    expect(signal.signalledSessionIds).toEqual([]);

    setTracked(trackedSession({ processCommand: runnerCommand(CURRENT_VERSION) }));
    revisit.awaitTurnEnd('sess-1');
    await revisit.onTurnBoundary('sess-1');
    expect(signal.signalledSessionIds).toEqual([]);
  });

  it('does nothing once the setting is off', async () => {
    const { signal, revisit, turnInProgress } = setup({ restartSessionRunnersOnUpdate: false });
    turnInProgress.clear();
    revisit.awaitTurnEnd('sess-1');
    await revisit.onTurnBoundary('sess-1');
    expect(signal.signalledSessionIds).toEqual([]);
  });

  it('asks again after the recheck delay when the server projection still shows the ended turn', async () => {
    vi.useFakeTimers();
    let serverActive = true;
    const { signal, revisit, turnInProgress } = setup({ serverActive: () => serverActive });
    revisit.awaitTurnEnd('sess-1');

    turnInProgress.delete('sess-1');
    await revisit.onTurnBoundary('sess-1');
    expect(signal.signalledSessionIds).toEqual([]);

    serverActive = false;
    await vi.advanceTimersByTimeAsync(STALE_RUNNER_SERVER_ACTIVITY_RECHECK_MS);
    // The revisit reads the terminal attachment from disk, which fake timers do not drive.
    await vi.waitFor(() => expect(signal.signalledSessionIds).toEqual(['sess-1']));
  });

  it('moves a runner whose turn ended before the pass handed it over', async () => {
    vi.useFakeTimers();
    const { signal, revisit, turnInProgress } = setup();
    // The boundary came while the pass was still deciding; nothing awaited it yet.
    turnInProgress.delete('sess-1');
    await revisit.onTurnBoundary('sess-1');
    revisit.awaitTurnEnd('sess-1');
    expect(signal.signalledSessionIds).toEqual([]);

    await vi.advanceTimersByTimeAsync(STALE_RUNNER_SERVER_ACTIVITY_RECHECK_MS);
    // The revisit reads the terminal attachment from disk, which fake timers do not drive.
    await vi.waitFor(() => expect(signal.signalledSessionIds).toEqual(['sess-1']));
  });

  it('forgets a session whose runner is gone', async () => {
    vi.useFakeTimers();
    const { signal, revisit, turnInProgress } = setup();
    turnInProgress.delete('sess-1');
    revisit.awaitTurnEnd('sess-1');
    revisit.forget('sess-1');

    await vi.advanceTimersByTimeAsync(STALE_RUNNER_SERVER_ACTIVITY_RECHECK_MS);
    await revisit.onTurnBoundary('sess-1');
    expect(signal.signalledSessionIds).toEqual([]);
  });
});
