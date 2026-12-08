import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { TrackedSession } from '@/daemon/types';

import {
  createConnectedServiceSwitchDeferralQueue,
  type ConnectedServiceSwitchDeferralQueue,
  type ConnectedServiceSwitchTarget,
} from './connectedServiceSwitchDeferralQueue';
import {
  resumeDeferredConnectedServiceRestarts,
  type PendingConnectedServiceRestartIntent,
} from './resumeDeferredConnectedServiceRestarts';

const SESSION_ID = 'sess-pool-switch';
const RUNNER_PID = 4242;
const POOL_TARGET: ConnectedServiceSwitchTarget = {
  serviceId: 'anthropic',
  profileId: 'member-b',
  groupId: 'anthropic-pool',
  generation: 7,
};

type MarkerRecord = {
  respawnBindingsProfileId: string;
  restartIntent: Readonly<{ requestedAtMs: number }> | null;
  activeTurnId: string | null;
};

/**
 * The session marker as the durable store the daemon keeps per runner pid: the respawn descriptor's
 * bindings, the restart intent and the exact active turn. Survives a daemon restart; memory does not.
 */
function createMarkerStore(initial: MarkerRecord): Readonly<{ marker: MarkerRecord }> {
  return { marker: { ...initial } };
}

/** One daemon incarnation: its own in-memory deferral queue and the restart signal it would send. */
function startDaemonIncarnation(store: Readonly<{ marker: MarkerRecord }>): Readonly<{
  queue: ConnectedServiceSwitchDeferralQueue;
  signalRestart: ReturnType<typeof vi.fn>;
  requestRestart: (tracked: TrackedSession, targetProfileId: string) => Promise<unknown>;
}> {
  const queue = createConnectedServiceSwitchDeferralQueue({ timeoutMs: 60_000, disableDeferral: false });
  const signalRestart = vi.fn(async (_pid: number) => {
    // Respawn success settles the record for the retired runner.
    store.marker.restartIntent = null;
  });
  const requestRestart = async (tracked: TrackedSession, targetProfileId: string): Promise<unknown> => {
    // Record before: the target bindings and the intent are durable before the restart waits.
    store.marker.respawnBindingsProfileId = targetProfileId;
    store.marker.restartIntent = { requestedAtMs: 1_000 };
    return await queue.requestSwitch({
      sessionId: SESSION_ID,
      policy: 'defer_until_turn_boundary',
      source: 'automatic',
      target: POOL_TARGET,
      runSwitch: async () => await signalRestart(tracked.pid),
    });
  };
  return { queue, signalRestart, requestRestart };
}

function reattachFromMarker(store: Readonly<{ marker: MarkerRecord }>): Readonly<{
  tracked: TrackedSession;
  intents: PendingConnectedServiceRestartIntent[];
}> {
  const tracked: TrackedSession = {
    startedBy: 'daemon',
    happySessionId: SESSION_ID,
    pid: RUNNER_PID,
    reattachedFromDiskMarker: true,
    ...(store.marker.activeTurnId ? { activeTurnId: store.marker.activeTurnId } : {}),
  };
  const intents = store.marker.restartIntent
    ? [{ sessionId: SESSION_ID, pid: RUNNER_PID, requestedAtMs: store.marker.restartIntent.requestedAtMs }]
    : [];
  return { tracked, intents };
}

describe('resumeDeferredConnectedServiceRestarts', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('re-requests a deferred pool-switch restart after a daemon restart and applies it at the next turn end', async () => {
    const store = createMarkerStore({ respawnBindingsProfileId: 'member-a', restartIntent: null, activeTurnId: 'turn-1' });

    // Daemon A: the pool switch lands mid-turn; the restart waits for the turn's end.
    const daemonA = startDaemonIncarnation(store);
    daemonA.queue.recordTurnLifecycleEvent({ sessionId: SESSION_ID, event: 'prompt_or_steer' });
    const { tracked: trackedInA } = reattachFromMarker(store);
    const deferredInA = daemonA.requestRestart(trackedInA, 'member-b');
    const deferredInAOutcome = expect(deferredInA).rejects.toMatchObject({ code: 'daemon_shutdown' });

    // Daemon A stops before the turn ends: its queue (memory) is gone, the marker is not.
    daemonA.queue.cancelAll('daemon_shutdown');
    await deferredInAOutcome;
    expect(daemonA.signalRestart).not.toHaveBeenCalled();
    expect(store.marker.restartIntent).not.toBeNull();
    expect(store.marker.respawnBindingsProfileId).toBe('member-b');

    // Daemon B: reattach, then resume what the marker records.
    const daemonB = startDaemonIncarnation(store);
    const { tracked, intents } = reattachFromMarker(store);
    const onRestartFailed = vi.fn();
    const outcomes = resumeDeferredConnectedServiceRestarts({
      intents,
      trackedSessions: [tracked],
      turnDeferralQueue: daemonB.queue,
      requestRestart: async ({ tracked: resumed }) => await daemonB.requestRestart(resumed, store.marker.respawnBindingsProfileId),
      onRestartFailed,
    });
    expect(outcomes).toEqual([{ kind: 'requested', sessionId: SESSION_ID, pid: RUNNER_PID, turn: 'awaiting_turn_end' }]);

    // The turn that was live across the daemon restart is not cut, however long it runs.
    await vi.advanceTimersByTimeAsync(10 * 60_000);
    expect(daemonB.signalRestart).not.toHaveBeenCalled();

    daemonB.queue.recordTurnLifecycleEvent({ sessionId: SESSION_ID, event: 'assistant_message_end' });
    await vi.advanceTimersByTimeAsync(0);
    expect(daemonB.signalRestart).toHaveBeenCalledTimes(1);
    expect(daemonB.signalRestart).toHaveBeenCalledWith(RUNNER_PID);
    expect(store.marker.restartIntent).toBeNull();
    expect(onRestartFailed).not.toHaveBeenCalled();
  });

  it('restarts at once when the reattached runner has no active turn', async () => {
    const store = createMarkerStore({ respawnBindingsProfileId: 'member-b', restartIntent: { requestedAtMs: 1_000 }, activeTurnId: null });
    const daemon = startDaemonIncarnation(store);
    const { tracked, intents } = reattachFromMarker(store);

    const outcomes = resumeDeferredConnectedServiceRestarts({
      intents,
      trackedSessions: [tracked],
      turnDeferralQueue: daemon.queue,
      requestRestart: async ({ tracked: resumed }) => await daemon.requestRestart(resumed, 'member-b'),
      onRestartFailed: vi.fn(),
    });
    await vi.advanceTimersByTimeAsync(0);

    expect(outcomes).toEqual([{ kind: 'requested', sessionId: SESSION_ID, pid: RUNNER_PID, turn: 'idle' }]);
    expect(daemon.signalRestart).toHaveBeenCalledTimes(1);
  });

  it('reports an intent whose runner is no longer tracked without requesting anything', () => {
    const queue = createConnectedServiceSwitchDeferralQueue({ timeoutMs: 60_000, disableDeferral: false });
    const requestRestart = vi.fn(async () => undefined);

    const outcomes = resumeDeferredConnectedServiceRestarts({
      intents: [{ sessionId: SESSION_ID, pid: RUNNER_PID, requestedAtMs: 1_000 }],
      trackedSessions: [],
      turnDeferralQueue: queue,
      requestRestart,
      onRestartFailed: vi.fn(),
    });

    expect(outcomes).toEqual([{ kind: 'runner_not_tracked', sessionId: SESSION_ID, pid: RUNNER_PID }]);
    expect(requestRestart).not.toHaveBeenCalled();
  });
});
