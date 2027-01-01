import { describe, expect, it, vi } from 'vitest';

import type { TrackedSession } from '../types';
import { applyTrackedSessionTurnLifecycle } from './applyTrackedSessionTurnLifecycle';

function tracked(overrides: Partial<TrackedSession> = {}): TrackedSession {
  return {
    pid: 41,
    sessionRunnerPid: 42,
    startedBy: 'daemon',
    happySessionId: 'session-1',
    ...overrides,
  };
}

describe('applyTrackedSessionTurnLifecycle', () => {
  it('records one exact open turn and clears it only for the matching terminal event', async () => {
    const current = tracked();
    const updateSessionMarkerActiveTurn = vi.fn(async () => true);

    await expect(applyTrackedSessionTurnLifecycle({
      trackedSessions: [current],
      sessionId: 'session-1',
      event: 'prompt_or_steer',
      turnId: 'session-turn:exact-1',
      updateSessionMarkerActiveTurn,
    })).resolves.toEqual({ status: 'recorded', activeTurnId: 'session-turn:exact-1' });
    expect(current.activeTurnId).toBe('session-turn:exact-1');
    expect(updateSessionMarkerActiveTurn).toHaveBeenLastCalledWith({
      pid: 42,
      sessionId: 'session-1',
      activeTurnId: 'session-turn:exact-1',
    });

    await expect(applyTrackedSessionTurnLifecycle({
      trackedSessions: [current],
      sessionId: 'session-1',
      event: 'assistant_message_end',
      turnId: 'session-turn:other',
      updateSessionMarkerActiveTurn,
    })).resolves.toEqual({ status: 'ignored_turn_mismatch', activeTurnId: 'session-turn:exact-1' });
    expect(current.activeTurnId).toBe('session-turn:exact-1');

    await expect(applyTrackedSessionTurnLifecycle({
      trackedSessions: [current],
      sessionId: 'session-1',
      event: 'assistant_message_end',
      turnId: 'session-turn:exact-1',
      updateSessionMarkerActiveTurn,
    })).resolves.toEqual({ status: 'recorded', activeTurnId: null });
    expect(current.activeTurnId).toBeUndefined();
    expect(updateSessionMarkerActiveTurn).toHaveBeenLastCalledWith({
      pid: 42,
      sessionId: 'session-1',
      activeTurnId: null,
    });
  });

  it('does not infer a turn or mutate tracked state when the exact id is absent', async () => {
    const current = tracked({ activeTurnId: 'session-turn:existing' });
    const updateSessionMarkerActiveTurn = vi.fn(async () => true);

    await expect(applyTrackedSessionTurnLifecycle({
      trackedSessions: [current],
      sessionId: 'session-1',
      event: 'assistant_message_end',
      updateSessionMarkerActiveTurn,
    })).resolves.toEqual({ status: 'ignored_missing_exact_turn', activeTurnId: 'session-turn:existing' });
    expect(current.activeTurnId).toBe('session-turn:existing');
    expect(updateSessionMarkerActiveTurn).not.toHaveBeenCalled();
  });

  it('retains prior ownership when its marker is unavailable', async () => {
    const current = tracked({ activeTurnId: 'session-turn:existing' });
    const updateSessionMarkerActiveTurn = vi.fn(async () => false);

    await expect(applyTrackedSessionTurnLifecycle({
      trackedSessions: [current],
      sessionId: 'session-1',
      event: 'prompt_or_steer',
      turnId: 'session-turn:replacement',
      updateSessionMarkerActiveTurn,
    })).resolves.toEqual({
      status: 'ignored_marker_not_updated',
      activeTurnId: 'session-turn:existing',
    });
    expect(current.activeTurnId).toBe('session-turn:existing');
  });

  it('retains the matching live turn even when terminal marker persistence fails', async () => {
    const current = tracked({ activeTurnId: 'session-turn:existing' });
    const updateSessionMarkerActiveTurn = vi.fn(async () => {
      throw new Error('marker write failed');
    });

    await expect(applyTrackedSessionTurnLifecycle({
      trackedSessions: [current],
      sessionId: 'session-1',
      event: 'assistant_message_end',
      turnId: 'session-turn:existing',
      updateSessionMarkerActiveTurn,
    })).rejects.toThrow('marker write failed');
    expect(current.activeTurnId).toBe('session-turn:existing');
  });
});

it.each([{ entries: [] }, { entries: [tracked(), tracked()] }])('ignores an ACP runner terminal without one tracked session', async ({ entries }) => {
  const onTurnBoundary = vi.fn();
  await applyTrackedSessionTurnLifecycle({
    trackedSessions: entries, sessionId: 'session-1', event: 'turn_cancelled',
    runnerBoundarySource: 'acp', onTurnBoundary,
  });
  expect(onTurnBoundary).not.toHaveBeenCalled();
});

it('serializes a terminal behind a pending start without exposing speculative ownership', async () => {
  const current = tracked();
  let release!: () => void;
  const pending = new Promise<boolean>(resolve => { release = () => resolve(true); });
  const commitTurn = vi.fn();
  const transition = { trackedSessions: [current], sessionId: 'session-1', turnId: 'turn', commitTurn,
    updateSessionMarkerActiveTurn: async () => pending };
  const start = applyTrackedSessionTurnLifecycle({ ...transition, event: 'task_started' });
  const terminal = applyTrackedSessionTurnLifecycle({ ...transition, event: 'assistant_message_end' });
  expect(current.activeTurnId).toBeUndefined();
  expect(commitTurn).not.toHaveBeenCalled();
  release();
  await Promise.all([start, terminal]);
  expect(commitTurn.mock.calls).toEqual([['session-1', 'turn'], ['session-1', null]]);
  expect(current.activeTurnId).toBeUndefined();
});

it('publishes neither ownership nor a restart boundary when the durable intent fails', async () => {
  const current = tracked({ activeTurnId: 'turn' });
  const onTurnBoundary = vi.fn();
  await expect(applyTrackedSessionTurnLifecycle({
    trackedSessions: [current], sessionId: 'session-1', turnId: 'turn',
    event: 'assistant_message_end', onTurnBoundary,
    updateSessionMarkerActiveTurn: async () => true,
    commitTurn: () => { throw new Error('intent failed'); },
  })).rejects.toThrow('intent failed');
  expect(current.activeTurnId).toBe('turn');
  expect(onTurnBoundary).not.toHaveBeenCalled();
});
