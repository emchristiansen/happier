import { afterEach, describe, expect, it, vi } from 'vitest';
import { createClaudeRefreshRestartGate } from '@/daemon/connectedServices/refresh/claudeRefreshRestart';
import { admitTurnLifecycleProviderActivity } from '@/daemon/connectedServices/recovery/providerActivityProofRecorder';
import { once } from 'node:events';
import { spawnInlineNodeTestProcess, isPidAlive } from '@/testkit/process/spawn';

import type { TrackedSession } from '@/daemon/types';
import { createConnectedServiceSwitchDeferralQueue } from '@/daemon/connectedServices/sessionAuthSwitch/connectedServiceSwitchDeferralQueue';
import { requestConnectedServiceSessionRestartSignal } from '@/daemon/connectedServices/sessionAuthSwitch/requestConnectedServiceSessionRestartSignal';
import { resolveSessionRunnerActivityDisabledReason } from '@/daemon/sessionRunnerRuntime/resolveActivityDisabledReason';
import { createRestartCompletionWaiters } from './completionWaiters';
import { createPendingRunnerRestarts, requestPlannedRunnerRestart, requestRestartAtTurnBoundary } from './requestPlannedRunnerRestart';
import { restartSessionRunnerOnCurrentRuntime } from './restartSessionRunnerOnCurrentRuntime';
import { restartStaleSessionRunnersAfterDaemonStart } from './restartStaleRunnersAfterDaemonStart';
import { applyTrackedSessionTurnLifecycle } from '@/daemon/sessions/applyTrackedSessionTurnLifecycle';
import { resolveSessionRunnerRuntimeState } from '@/daemon/sessionRunnerRuntime/resolveRuntimeState';

function createHarness(options: Readonly<{ beforeSignal?: (tracked: TrackedSession) => Promise<void> }> = {}) {
  const tracked: TrackedSession = {
    startedBy: 'daemon',
    pid: 838383,
    happySessionId: 'active-foreground',
    processCommandHash: 'process-hash',
    processCommand: 'node /Users/alice/.happier/cli-dev/versions/0.2.10/package-dist/index.mjs claude --happy-starting-mode remote --started-by daemon',
    vendorResumeId: 'native-claude-session',
    activeTurnId: 'canonical-turn-active-before-daemon-restart',
    reattachedFromDiskMarker: true,
    spawnOptions: {
      directory: '/tmp/restart-test',
      backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
      resume: 'native-claude-session',
    },
  };
  const queue = createConnectedServiceSwitchDeferralQueue({ timeoutMs: 60_000, disableDeferral: false });
  // Genuine OS boundary: no real process receives a signal in this probe.
  const kill = vi.spyOn(process, 'kill').mockImplementation(() => true);
  const waiters = createRestartCompletionWaiters({ timeoutMs: 60_000 });
  const currentIdentity = {
    status: 'known', source: 'launch_spec', comparableId: 'version:0.2.11', entrypointVersion: '0.2.11',
  } as const;
  const activityGuard = (sessionId: string) => resolveSessionRunnerActivityDisabledReason(sessionId, {
    isTurnInProgress: (id) => queue.isTurnInFlight(id),
  });
  // Compose the daemon restart owners; only OS inspection and signaling are replaced.
  const requestRestart = async () => {
    const result = await requestPlannedRunnerRestart({
      sessionId: tracked.happySessionId!, tracked, reason: 'version_runtime_refresh',
      deferral: { kind: 'none' },
      restartRequestedPids: new Set(),
      completionWaiters: waiters,
      pidToTrackedSession: new Map([[tracked.pid, tracked]]),
      canSignal: async () => {
        const reason = activityGuard(tracked.happySessionId!);
        await options.beforeSignal?.(tracked);
        return reason ?? true;
      },
      // Genuine OS inspection boundary; the fixture represents a verified live runner.
      isProcessSafeToSignal: async () => true,
      requestSignal: ({ shouldSignal, onSignalFailure, onProcessAlreadyMissing }) =>
        requestConnectedServiceSessionRestartSignal({
          pid: tracked.pid, delayMs: 0, shouldSignal, onSignalFailure, onProcessAlreadyMissing,
        }),
      logDebug: () => {},
    });
    waiters.settle(tracked.happySessionId!, tracked.pid, { ok: true });
    return result;
  };
  const readServerRuntimeActivity = async () => ({ runtimeActivityState: 'idle' as const, runtimeActivityActiveCount: 0 });
  const restart = () => restartSessionRunnerOnCurrentRuntime({
    request: {
      sessionId: tracked.happySessionId!, mode: 'force_current_cli',
      reason: 'daemon_restart_session_runners_command',
    },
    tracked, currentIdentity, requestRestart,
    resolveActivityDisabledReason: activityGuard,
    readServerRuntimeActivity,
    // Genuine filesystem boundary: this runner has no terminal-host attachment file.
    readTerminalAttachmentInfo: async () => null,
  });
  return { tracked, queue, kill, restart, requestRestart, currentIdentity, activityGuard, readServerRuntimeActivity };
}

afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); });

describe('foreground turn custody during runner restart', () => {
  it('blocks an observed live turn even when the server background projection is idle', async () => {
    const probe = createHarness();
    probe.queue.recordTurnLifecycleEvent({ sessionId: probe.tracked.happySessionId!, event: 'task_started' });
    const result = await probe.restart();
    expect(result).toMatchObject({ ok: false, status: 'busy', reasonCode: 'turn_in_progress' });
    expect(probe.kill).not.toHaveBeenCalled();
  });

  it('blocks a reattached active canonical turn before a doctor runner restart sends SIGTERM', async () => {
    const probe = createHarness();
    expect(probe.queue.isTurnInFlight(probe.tracked.happySessionId!)).toBe(false);
    const result = await probe.restart();
    expect({ result, osSignals: probe.kill.mock.calls }).toMatchObject({
      result: { ok: false, status: 'busy', reasonCode: 'turn_in_progress' },
      osSignals: [],
    });
  });

  it('also blocks the startup restart pass', async () => {
    const probe = createHarness();
    const result = await restartStaleSessionRunnersAfterDaemonStart({
      readSettings: async () => ({ restartSessionRunnersOnUpdate: true }),
      isShuttingDown: () => false,
      resolveCurrentIdentity: () => probe.currentIdentity,
      trackedSessions: () => [probe.tracked],
      requestRestart: probe.requestRestart,
      resolveActivityDisabledReason: probe.activityGuard,
      readServerRuntimeActivity: probe.readServerRuntimeActivity,
      logDebug: () => {}, logWarn: () => {},
    });
    expect(result).toMatchObject({ status: 'completed', result: { restartedCount: 0, skippedCount: 1 } });
    expect(probe.kill).not.toHaveBeenCalled();
  });

  it('blocks a live queue turn at the final signal boundary', async () => {
    const probe = createHarness();
    probe.queue.recordTurnLifecycleEvent({ sessionId: probe.tracked.happySessionId!, event: 'prompt_or_steer' });
    const result = await probe.requestRestart();
    expect(result).toMatchObject({ signaled: false, notSignaledReason: 'activity_in_progress' });
    expect(probe.kill).not.toHaveBeenCalled();
  });
});


describe('foreground restart lifecycle boundaries', () => {
  it('previews a reattached foreground turn as ineligible for restart', () => {
    const probe = createHarness();
    const state = resolveSessionRunnerRuntimeState({
      sessionId: probe.tracked.happySessionId!, tracked: probe.tracked,
      currentIdentity: probe.currentIdentity, resolveActivityDisabledReason: probe.activityGuard,
    });
    expect(state.plannedRestart).toMatchObject({ eligible: false, disabledReason: 'turn_in_progress' });
  });

  it('checks exact turn custody again after the awaited final activity reader', async () => {
    const probe = createHarness({ beforeSignal: async (tracked) => {
      await applyTrackedSessionTurnLifecycle({
        trackedSessions: [tracked], sessionId: tracked.happySessionId!,
        event: 'task_started', turnId: 'turn-started-during-signal-probe',
        updateSessionMarkerActiveTurn: async () => true, // Filesystem boundary.
      });
    } });
    delete probe.tracked.activeTurnId;
    const result = await probe.requestRestart();
    expect(result).toMatchObject({
      signaled: false, notSignaledReason: 'activity_in_progress', activityDisabledReason: 'turn_in_progress',
    });
    expect(probe.kill).not.toHaveBeenCalled();
  });

  it('allows refresh after the exact persisted turn completes', async () => {
    const probe = createHarness();
    await applyTrackedSessionTurnLifecycle({
      trackedSessions: [probe.tracked], sessionId: probe.tracked.happySessionId!,
      event: 'assistant_message_end', turnId: probe.tracked.activeTurnId,
      updateSessionMarkerActiveTurn: async () => true, // Filesystem boundary.
    });
    expect(await probe.restart()).toMatchObject({ ok: true, status: 'restarted' });
    expect(probe.kill).toHaveBeenCalledWith(probe.tracked.pid, 'SIGTERM');
  });
});


it('waits for the end of an exact turn longer than 60 s before a connected-service switch restart', async () => {
  vi.useFakeTimers();
  const probe = createHarness();
  probe.queue.recordTurnLifecycleEvent({ sessionId: probe.tracked.happySessionId!, event: 'task_started' });
  const waiters = createRestartCompletionWaiters({ timeoutMs: 60_000 });
  const pending = requestPlannedRunnerRestart({
    sessionId: probe.tracked.happySessionId!, tracked: probe.tracked, reason: 'connected_service_switch',
    deferral: {
      kind: 'connected_service_switch', source: 'automatic', policy: 'defer_until_turn_boundary',
      target: { serviceId: 'anthropic', profileId: 'work', groupId: 'primary', generation: 2 },
      turnDeferralQueue: probe.queue,
    },
    restartRequestedPids: new Set(), completionWaiters: waiters,
    pidToTrackedSession: new Map([[probe.tracked.pid, probe.tracked]]),
    canSignal: () => probe.activityGuard(probe.tracked.happySessionId!) ?? true,
    isProcessSafeToSignal: async () => true,
    requestSignal: ({ shouldSignal, onSignalFailure, onProcessAlreadyMissing }) =>
      requestConnectedServiceSessionRestartSignal({
        pid: probe.tracked.pid, delayMs: 0, shouldSignal, onSignalFailure, onProcessAlreadyMissing,
      }),
    logDebug: () => {},
  });
  expect(probe.kill).not.toHaveBeenCalled();
  // Nothing fails on a timer: the switch never forces itself into the live turn.
  await vi.advanceTimersByTimeAsync(10 * 60_000);
  expect(probe.kill).not.toHaveBeenCalled();
  await applyTrackedSessionTurnLifecycle({
    trackedSessions: [probe.tracked], sessionId: probe.tracked.happySessionId!,
    event: 'assistant_message_end', turnId: probe.tracked.activeTurnId,
    updateSessionMarkerActiveTurn: async () => true, // Filesystem boundary.
  });
  probe.queue.recordTurnLifecycleEvent({ sessionId: probe.tracked.happySessionId!, event: 'assistant_message_end' });
  expect(await pending).toMatchObject({ signaled: true });
  expect(probe.kill).toHaveBeenCalledWith(probe.tracked.pid, 'SIGTERM');
  waiters.settle(probe.tracked.happySessionId!, probe.tracked.pid, { ok: true });
});

it('keeps a real owned process alive during a turn and signals it after exact settlement', async () => {
  const child = spawnInlineNodeTestProcess("process.send('ready'); setInterval(() => {}, 1000)", {
    stdio: ['ignore', 'ignore', 'ignore', 'ipc'],
  });
  const exited = once(child, 'exit');
  try {
    await once(child, 'message');
    const probe = createHarness();
    probe.kill.mockRestore();
    probe.tracked.pid = child.pid!;
    expect(await probe.restart()).toMatchObject({ ok: false, status: 'busy', reasonCode: 'turn_in_progress' });
    expect(isPidAlive(child.pid!)).toBe(true);
    await applyTrackedSessionTurnLifecycle({
      trackedSessions: [probe.tracked], sessionId: probe.tracked.happySessionId!,
      event: 'assistant_message_end', turnId: probe.tracked.activeTurnId,
      updateSessionMarkerActiveTurn: async () => true, // Filesystem boundary; process signaling is real.
    });
    expect(await probe.restart()).toMatchObject({ ok: true, status: 'restarted' });
    await exited;
    expect(isPidAlive(child.pid!)).toBe(false);
  } finally {
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
    await exited;
  }
});

it.each([false, true])('defers an automatic Antigravity refresh across stale terminals with disableDeferral=%s', async (disableDeferral) => {
  vi.useFakeTimers();
  const probe = createHarness();
  const sessionId = probe.tracked.happySessionId!;
  const queue = createConnectedServiceSwitchDeferralQueue({
    timeoutMs: 60_000, disableDeferral,
    hasTrackedActiveTurn: () => Boolean(probe.tracked.activeTurnId),
  });
  const runSwitch = vi.fn(async () => {});
  const pending = queue.requestSwitch({
    sessionId, policy: 'defer_until_turn_boundary', source: 'automatic', requireTurnBoundary: true,
    target: { serviceId: 'antigravity', profileId: 'work', groupId: 'primary', generation: 1 },
    runSwitch,
  });
  const terminal = (turnId: string) => applyTrackedSessionTurnLifecycle({
    trackedSessions: [probe.tracked], sessionId, event: 'assistant_message_end', turnId,
    updateSessionMarkerActiveTurn: async () => true,
    onTurnBoundary: () => queue.recordTurnLifecycleEvent({ sessionId, event: 'assistant_message_end' }),
  });
  await terminal('previous-turn');
  await vi.advanceTimersByTimeAsync(20 * 60_000);
  expect(runSwitch).not.toHaveBeenCalled();
  await terminal(probe.tracked.activeTurnId!);
  await pending;
  expect(runSwitch).toHaveBeenCalledTimes(1);
});

it.each(['idless', 'untracked', 'failed submission', 'missing marker'] as const)(
  'releases a pending switch when the terminal is %s', async (scenario) => {
    const { tracked } = createHarness();
    delete tracked.activeTurnId;
    const sessionId = tracked.happySessionId!;
    const queue = createConnectedServiceSwitchDeferralQueue({
      timeoutMs: 60_000, disableDeferral: false, hasTrackedActiveTurn: () => Boolean(tracked.activeTurnId),
    });
    queue.recordTurnLifecycleEvent({ sessionId, event: 'prompt_or_steer' });
    if (scenario === 'missing marker') tracked.activeTurnId = 'turn';
    const runSwitch = vi.fn(async () => {});
    const pending = queue.requestSwitch({
      sessionId, policy: 'defer_until_turn_boundary', source: 'automatic',
      target: { serviceId: 'antigravity', profileId: 'work', groupId: '', generation: 0 },
      runSwitch,
    });
    await applyTrackedSessionTurnLifecycle({
      trackedSessions: scenario === 'untracked' ? [] : [tracked], runnerBoundarySource: 'runner', sessionId, event: 'assistant_message_end',
      ...(scenario === 'idless' ? {} : { turnId: 'turn' }),
      updateSessionMarkerActiveTurn: async () => false,
      onTurnBoundary: () => queue.recordTurnLifecycleEvent({ sessionId, event: 'assistant_message_end' }),
    });
    expect(queue.isTurnInFlight(sessionId)).toBe(false);
    await pending;
    expect(runSwitch).toHaveBeenCalledTimes(1);
  },
);

it('records one refresh attempt per boundary when a successor opens during authorization', async () => {
  vi.useFakeTimers();
  const { tracked, queue, kill } = createHarness();
  const sessionId = tracked.happySessionId!;
  const pending = createPendingRunnerRestarts();
  const event = (event: 'task_started' | 'assistant_message_end') => {
    queue.recordTurnLifecycleEvent({ sessionId, event });
    if (event === 'assistant_message_end') {
      pending.wake(sessionId);
    }
  };
  event('task_started');
  const requestSwitch = vi.spyOn(queue, 'requestSwitch');
  const recordIntent = vi.fn(async () => {});
  const waiters = createRestartCompletionWaiters({ timeoutMs: 60_000 });
  const restartRequestedPids = new Set<number>();
  const authorize = vi.fn(async () => true).mockImplementationOnce(async () => { event('task_started'); return true; });
  const restart = requestRestartAtTurnBoundary({
    tracked, pending, superseded: { signaled: false }, recordIntent, isCurrent: () => true, hasServerWork: () => false,
    request: ({ watchBoundary, take }) => requestPlannedRunnerRestart({
      canSignal: () => { watchBoundary(); return true; },
      sessionId, tracked, reason: 'connected_service_switch', completionWaiters: waiters,
      restartRequestedPids, pidToTrackedSession: new Map([[tracked.pid, tracked]]),
      deferral: { kind: 'connected_service_switch', policy: 'defer_until_turn_boundary', source: 'automatic',
        requireTurnBoundary: true, turnDeferralQueue: queue,
        target: { serviceId: 'antigravity', profileId: 'work', groupId: '', generation: 0 } },
      isProcessSafeToSignal: authorize,
      requestSignal: ({ shouldSignal, onSignalFailure, onProcessAlreadyMissing }) =>
        requestConnectedServiceSessionRestartSignal({
          pid: tracked.pid, delayMs: 0, shouldSignal, onSignalFailure, onProcessAlreadyMissing, takeRestart: take,
          isTurnOpen: () => queue.isTurnInFlight(sessionId),
        }),
      logDebug: () => {},
    }),
  });
  await vi.advanceTimersByTimeAsync(0);
  expect(requestSwitch).toHaveBeenCalledTimes(1);
  event('assistant_message_end');
  await vi.advanceTimersByTimeAsync(120_000);
  expect(requestSwitch).toHaveBeenCalledTimes(1);
  expect(recordIntent).toHaveBeenCalledTimes(2);
  expect(authorize).toHaveBeenCalledTimes(1);
  expect(kill).not.toHaveBeenCalled();
  event('assistant_message_end');
  await vi.advanceTimersByTimeAsync(0);
  expect(await restart).toMatchObject({ signaled: true });
  expect(requestSwitch).toHaveBeenCalledTimes(2);
  expect(recordIntent).toHaveBeenCalledTimes(2);
  expect(kill).toHaveBeenCalledTimes(1);
  waiters.settle(sessionId, tracked.pid, { ok: true });
});

it('ignores a duplicate exact end during a successor submission even while the old marker is writing', async () => {
  const { tracked, queue } = createHarness();
  const sessionId = tracked.happySessionId!;
  const firstTurnId = tracked.activeTurnId!;
  queue.recordTurnLifecycleEvent({ sessionId, event: 'task_started', turnId: firstTurnId });
  let finishMarker!: (ok: boolean) => void;
  const marker = new Promise<boolean>((resolve) => { finishMarker = resolve; });
  const terminal = (turnId: string) => applyTrackedSessionTurnLifecycle({
    trackedSessions: [tracked], sessionId, event: 'assistant_message_end', turnId,
    updateSessionMarkerActiveTurn: () => marker,
    onTurnBoundary: () => queue.recordTurnLifecycleEvent({ sessionId, event: 'assistant_message_end', turnId }),
  });
  const write = terminal(firstTurnId);
  queue.recordTurnLifecycleEvent({ sessionId, event: 'prompt_or_steer' });
  finishMarker(true);
  await write;
  await terminal(firstTurnId);
  expect(queue.isTurnInFlight(sessionId)).toBe(true);
  await terminal('failed-before-task-started');
  expect(queue.isTurnInFlight(sessionId)).toBe(false);
});

it.each(['acp_prompt_completed', 'acp_turn_settled'] as const)('keeps an ACP restart pending through runner terminals until matching %s', async (settlement) => {
  const { tracked } = createHarness();
  tracked.spawnOptions!.backendTarget = { kind: 'builtInAgent', agentId: 'agy' };
  const sessionId = tracked.happySessionId!;
  const turnId = tracked.activeTurnId!;
  const queue = createConnectedServiceSwitchDeferralQueue({
    timeoutMs: 60_000, disableDeferral: false, hasTrackedActiveTurn: () => Boolean(tracked.activeTurnId),
  });
  queue.recordTurnLifecycleEvent({ sessionId, event: 'task_started', turnId });
  const runSwitch = vi.fn(async () => {});
  const pending = queue.requestSwitch({
    sessionId, policy: 'defer_until_turn_boundary', source: 'automatic', requireTurnBoundary: true,
    target: { serviceId: 'antigravity', profileId: 'work', groupId: 'primary', generation: 1 },
    runSwitch,
  });
  const report = (event: 'assistant_message_end' | 'turn_cancelled' | 'acp_prompt_completed' | 'acp_turn_settled', id?: string) =>
    applyTrackedSessionTurnLifecycle({
      trackedSessions: [tracked], sessionId, event, turnId: id,
      acpPromptStopReason: event === 'acp_prompt_completed' ? 'end_turn' : undefined,
      updateSessionMarkerActiveTurn: async () => true,
      onTurnBoundary: () => queue.recordTurnLifecycleEvent({ sessionId, event, turnId: id }),
    });
  for (const event of ['assistant_message_end', 'turn_cancelled'] as const) {
    const stale = await report(event, 'stale');
    const exact = await report(event, turnId);
    expect(stale).toEqual({ status: 'ignored_turn_mismatch', activeTurnId: turnId });
    expect(exact).toEqual({ status: 'recorded', activeTurnId: turnId });
    if (event === 'assistant_message_end') {
      expect(admitTurnLifecycleProviderActivity({ event, turnLifecycle: stale })).toEqual({ admitted: false, reason: 'turn_mismatch' });
      expect(admitTurnLifecycleProviderActivity({ event, turnLifecycle: exact })).toEqual({ admitted: true, turnOwnership: 'exact_turn' });
    }
  }
  expect(runSwitch).not.toHaveBeenCalled();
  expect(tracked.activeTurnId).toBe(turnId);
  delete tracked.activeTurnId;
  await report('assistant_message_end');
  await report('turn_cancelled', turnId);
  await report('acp_prompt_completed', turnId);
  expect(runSwitch).not.toHaveBeenCalled();
  tracked.activeTurnId = turnId;
  await report('acp_prompt_completed', 'stale');
  expect(runSwitch).not.toHaveBeenCalled();
  await report(settlement, turnId);
  await report(settlement, turnId);
  await pending;
  expect(runSwitch).toHaveBeenCalledTimes(1);
});

it('keeps a refresh pending after bounded server checks and signals once on a later idle boundary', async () => {
  vi.useFakeTimers();
  const { tracked, kill } = createHarness();
  const sessionId = tracked.happySessionId!;
  const pending = createPendingRunnerRestarts();
  const waiters = createRestartCompletionWaiters({ timeoutMs: 60_000 });
  const restartRequestedPids = new Set<number>();
  let busy = true;
  const readWork = vi.fn(() => busy);
  const restart = requestRestartAtTurnBoundary({
    tracked, pending, superseded: { signaled: false }, recordIntent: async () => {},
    isCurrent: () => true, hasServerWork: () => true,
    request: ({ watchBoundary, take }) => requestPlannedRunnerRestart({
      canSignal: () => { watchBoundary(); return true; },
      sessionId, tracked, reason: 'connected_service_switch', completionWaiters: waiters,
      restartRequestedPids, pidToTrackedSession: new Map([[tracked.pid, tracked]]),
      deferral: { kind: 'none' },
      isProcessSafeToSignal: async () => true,
      requestSignal: ({ shouldSignal, onSignalFailure, onProcessAlreadyMissing }) =>
        requestConnectedServiceSessionRestartSignal({
          pid: tracked.pid, delayMs: 0, shouldSignal, onSignalFailure, onProcessAlreadyMissing, takeRestart: take,
          credentialRestartWork: () => readWork() ? {
            kind: 'interrupted', evidence: 'pending_input', interruptedOriginId: 'turn',
            latestTurnAtSignal: { kind: 'read', turnId: 'turn' },
          } : { kind: 'idle' },
        }),
      logDebug: () => {},
    }),
  });
  await vi.advanceTimersByTimeAsync(59_999);
  expect(readWork).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(120_000);
  expect(readWork).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(3_600_000);
  expect(readWork).toHaveBeenCalledTimes(4);
  expect(restartRequestedPids.size).toBe(0);
  expect(kill).not.toHaveBeenCalled();
  pending.wake(sessionId);
  await vi.advanceTimersByTimeAsync(3_600_000);
  expect(readWork).toHaveBeenCalledTimes(5);
  expect(kill).not.toHaveBeenCalled();
  busy = false;
  pending.wake(sessionId);
  pending.wake(sessionId);
  await vi.advanceTimersByTimeAsync(0);
  expect(await restart).toMatchObject({ signaled: true });
  expect(pending.size).toBe(0);
  expect(kill).toHaveBeenCalledTimes(1);
  waiters.settle(sessionId, tracked.pid, { ok: true });
});

it('restarts once on a live rejection after exhausting the server checks without a turn boundary', async () => {
  vi.useFakeTimers();
  const { tracked, kill } = createHarness();
  const sessionId = tracked.happySessionId!;
  const pending = createPendingRunnerRestarts();
  const gate = createClaudeRefreshRestartGate(pending);
  const waiters = createRestartCompletionWaiters({ timeoutMs: 60_000 });
  const restartRequestedPids = new Set<number>();
  const readWork = vi.fn(() => ({
    kind: 'interrupted', evidence: 'pending_input', interruptedOriginId: 'turn',
    latestTurnAtSignal: { kind: 'read', turnId: 'turn' },
  } as const));
  const restart = gate.run<{ signaled: boolean }>({
    owner: tracked, profileId: 'work', read: async () => 'idle', consumeIdle: () => true,
    turnInProgress: () => false, superseded: { signaled: false }, log: () => {},
    request: (probe, providerRestartDecision, attempt) => requestRestartAtTurnBoundary({
      attempt,
      tracked, pending, superseded: { signaled: false }, recordIntent: async () => {}, isCurrent: () => true, hasServerWork: () => true,
      request: ({ take }) => requestPlannedRunnerRestart({
        sessionId, tracked, reason: 'connected_service_switch', completionWaiters: waiters,
        restartRequestedPids, pidToTrackedSession: new Map([[tracked.pid, tracked]]),
        deferral: { kind: 'none' }, isProcessSafeToSignal: async () => true,
        canSignal: async () => {
          const decision = await probe();
          return decision === 'provider_idle' || decision === 'auth_failed';
        },
        requestSignal: ({ shouldSignal, onSignalFailure }) => requestConnectedServiceSessionRestartSignal({
          pid: tracked.pid, delayMs: 0, shouldSignal, onSignalFailure, providerRestartDecision, takeRestart: take,
          credentialRestartWork: readWork,
        }),
        logDebug: () => {},
      }),
    }),
  });
  await vi.advanceTimersByTimeAsync(3_600_000);
  expect(readWork).toHaveBeenCalledTimes(4);
  expect(kill).not.toHaveBeenCalled();
  gate.revisit(tracked);
  await vi.advanceTimersByTimeAsync(0);
  expect(kill).not.toHaveBeenCalled();
  expect(gate.authFailed(tracked, 'work')).toBe(true);
  expect(gate.authFailed(tracked, 'work')).toBe(true);
  await vi.advanceTimersByTimeAsync(0);
  expect(kill).toHaveBeenCalledTimes(1);
  expect(readWork).toHaveBeenCalledTimes(5);
  expect(await restart).toMatchObject({ signaled: true });
  expect(pending.size).toBe(0);
  waiters.settle(sessionId, tracked.pid, { ok: true });
});

it.each(['parked', 'validating the PID'])('signals only the latest revision on one idle boundary when replaced while %s', async (phase) => {
  vi.useFakeTimers();
  const { tracked, kill } = createHarness();
  const sessionId = tracked.happySessionId!;
  const pending = createPendingRunnerRestarts();
  const gate = createClaudeRefreshRestartGate(pending);
  const waiters = createRestartCompletionWaiters({ timeoutMs: 60_000 });
  const restartRequestedPids = new Set<number>();
  const signaled: string[] = [];
  const target = (credentialRevision: string) => ({
    serviceId: 'claude-subscription', profileId: 'work', groupId: '', generation: 0, credentialRevision,
  });
  let busy = true;
  let release!: () => void;
  const validation = new Promise<void>((resolve) => { release = resolve; });
  const rotate = (credentialRevision: string) => gate.run<{ signaled: boolean }>({
    owner: tracked, profileId: 'work', read: async () => 'idle', consumeIdle: () => true,
    turnInProgress: () => false, superseded: { signaled: false }, log: () => {},
    request: (probe, providerRestartDecision, attempt) => requestRestartAtTurnBoundary({
      attempt,
      tracked, pending, superseded: { signaled: false }, recordIntent: async () => {}, isCurrent: () => true, hasServerWork: () => true,
      request: ({ take }) => requestPlannedRunnerRestart({
        sessionId, tracked, reason: 'connected_service_switch', completionWaiters: waiters,
        restartRequestedPids, pidToTrackedSession: new Map([[tracked.pid, tracked]]),
        deferral: { kind: 'none', target: target(credentialRevision) },
        isProcessSafeToSignal: async () => {
          if (phase === 'validating the PID' && credentialRevision === 'rev-1') await validation;
          return true;
        },
        canSignal: async () => await probe() === 'provider_idle',
        requestSignal: ({ shouldSignal, onSignalFailure }) => requestConnectedServiceSessionRestartSignal({
          pid: tracked.pid, delayMs: 0, shouldSignal, onSignalFailure, providerRestartDecision, takeRestart: take,
          isTurnOpen: () => busy,
        }),
        onRestartSignaled: () => signaled.push(credentialRevision),
        logDebug: () => {},
      }),
    }),
  });
  const first = rotate('rev-1');
  await vi.advanceTimersByTimeAsync(0);
  expect(restartRequestedPids.has(tracked.pid)).toBe(phase === 'validating the PID');
  const latest = rotate('rev-2');
  await vi.advanceTimersByTimeAsync(0);
  release();
  await vi.advanceTimersByTimeAsync(0);
  expect(kill).not.toHaveBeenCalled();
  expect(pending.size).toBe(1);
  expect(restartRequestedPids.size).toBe(0);
  busy = false;
  pending.wake(sessionId);
  await vi.advanceTimersByTimeAsync(0);
  expect(signaled).toEqual(['rev-2']);
  expect(waiters.join(sessionId, tracked.pid, {
    reason: 'connected_service_switch', tracked, target: target('rev-2'),
  })).not.toBeNull();
  expect(kill).toHaveBeenCalledOnce();
  expect(await first).toMatchObject({ signaled: false });
  expect(await latest).toMatchObject({ signaled: true });
  expect(pending.size).toBe(0);
  waiters.settle(sessionId, tracked.pid, { ok: true });
});
