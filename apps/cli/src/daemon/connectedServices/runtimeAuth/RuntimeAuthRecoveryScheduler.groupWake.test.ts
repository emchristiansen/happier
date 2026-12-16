import { afterEach, describe, expect, it, vi } from 'vitest';

import type { TransactionalRecoveryStore } from '../recoveryScheduler/DurableBackoffRecoveryScheduler';
import { RUNTIME_AUTH_RECOVERY_UNRETRYABLE_ACCOUNT_ATTEMPT_WAIT_MS, RuntimeAuthRecoveryScheduler, type RuntimeAuthRecoveryIntent } from './RuntimeAuthRecoveryScheduler';
import { NO_ELIGIBLE_MEMBER_RECHECK_MS } from './resolveRuntimeAuthRecoveryResultDisposition';
import type { ConnectedServiceRuntimeFailureClassification } from './types';

const GUARANTEED_RESET_AT_MS = 2 * 24 * 60 * 60_000;

function usageLimit(groupId: string): ConnectedServiceRuntimeFailureClassification {
  return {
    kind: 'usage_limit', serviceId: 'openai-codex', profileId: 'spent', groupId,
    resetsAtMs: GUARANTEED_RESET_AT_MS, planType: null, rateLimits: null, source: 'structured_provider_error',
  } as ConnectedServiceRuntimeFailureClassification;
}

describe('runtime-auth recovery waiting for a group member with room', () => {
  it('draws again when a member of its group gains room, long before the guaranteed reset', async () => {
    let nowMs = 1_000;
    let roomOn: string | null = null;
    const draws: string[] = [];
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => nowMs, baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      recover: async ({ sessionId }) => {
        draws.push(sessionId);
        return roomOn === null
          ? { status: 'no_eligible_member', generation: 3, groupExhausted: true, retryAtMs: GUARANTEED_RESET_AT_MS,
              excluded: [{ profileId: 'other', reason: 'quota_exhausted', retryAtMs: GUARANTEED_RESET_AT_MS }] }
          : { status: 'switched', activeProfileId: roomOn, generation: 4, restartRequested: true };
      },
    });
    try {
      await scheduler.beginClassifiedFailure({ sessionId: 'in-team', switchesThisTurn: 0, classification: usageLimit('team') });
      await scheduler.beginClassifiedFailure({ sessionId: 'in-elsewhere', switchesThisTurn: 0, classification: usageLimit('elsewhere') });
      await scheduler.wake({ sessionId: 'in-team', reason: 'manual' });
      await scheduler.wake({ sessionId: 'in-elsewhere', reason: 'manual' });
      // The backstop caps the wait; the guaranteed reset is two days out.
      expect(scheduler.read('in-team')).toMatchObject({
        status: 'waiting', lastError: 'no_eligible_member', nextRetryAtMs: nowMs + NO_ELIGIBLE_MEMBER_RECHECK_MS,
      });
      expect([...scheduler.listGroupIdsWaitingForMemberRoom({ serviceId: 'openai-codex' })].sort()).toEqual(['elsewhere', 'team']);

      nowMs = 61_000;
      roomOn = 'fresh';
      draws.length = 0;
      await expect(scheduler.wakeGroupWaiters({ serviceId: 'openai-codex', groupId: 'team' })).resolves.toEqual(['in-team']);
      expect(draws).toEqual(['in-team']);
      expect(scheduler.read('in-team')?.status).not.toBe('waiting');
      expect(scheduler.read('in-elsewhere')).toMatchObject({ status: 'waiting', lastError: 'no_eligible_member' });
    } finally {
      scheduler.dispose();
    }
  });

  it('re-arms the same wait when the woken draw still finds no member', async () => {
    let nowMs = 1_000;
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => nowMs, baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      recover: async () => ({ status: 'no_eligible_member', generation: 3, groupExhausted: true,
        retryAtMs: GUARANTEED_RESET_AT_MS, excluded: [] }),
    });
    try {
      await scheduler.beginClassifiedFailure({ sessionId: 'in-team', switchesThisTurn: 0, classification: usageLimit('team') });
      await scheduler.wake({ sessionId: 'in-team', reason: 'manual' });
      nowMs = 10_000;
      await scheduler.wakeGroupWaiters({ serviceId: 'openai-codex', groupId: 'team' });
      expect(scheduler.read('in-team')).toMatchObject({
        status: 'waiting', lastError: 'no_eligible_member', nextRetryAtMs: 10_000 + NO_ELIGIBLE_MEMBER_RECHECK_MS,
      });
    } finally {
      scheduler.dispose();
    }
  });

  it('draws again when a restart moved the session onto another member, and only then', async () => {
    let nowMs = 1_000;
    let draws = 0;
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => nowMs, baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      recover: async () => {
        draws += 1;
        return { status: 'no_eligible_member', generation: 3, groupExhausted: true, retryAtMs: GUARANTEED_RESET_AT_MS, excluded: [] };
      },
    });
    try {
      await scheduler.beginClassifiedFailure({ sessionId: 'moved', switchesThisTurn: 0, classification: usageLimit('team') });
      await scheduler.wake({ sessionId: 'moved', reason: 'manual' });
      draws = 0;
      nowMs = 2_000;
      // Re-registration on the member that failed is not a move.
      await expect(scheduler.wakeAfterSessionMovedToMember({
        sessionId: 'moved', serviceId: 'openai-codex', groupId: 'team', profileId: 'spent',
      })).resolves.toEqual([]);
      await expect(scheduler.wakeAfterSessionMovedToMember({
        sessionId: 'moved', serviceId: 'openai-codex', groupId: 'other-team', profileId: 'fresh',
      })).resolves.toEqual([]);
      expect(draws).toBe(0);
      await expect(scheduler.wakeAfterSessionMovedToMember({
        sessionId: 'moved', serviceId: 'openai-codex', groupId: 'team', profileId: 'fresh',
      })).resolves.toEqual(['moved']);
      expect(draws).toBe(1);
    } finally {
      scheduler.dispose();
    }
  });
});

describe('runtime-auth recovery waits a member with room can end (pool-only rule, 2026-12-08)', () => {
  it('wakes a superseded group wait and a direct wait of the same service when a member gains room', async () => {
    let nowMs = 1_000;
    let roomOn: string | null = null;
    const draws: string[] = [];
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => nowMs, baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      recover: async ({ sessionId }) => {
        draws.push(sessionId);
        if (roomOn !== null) return { status: 'switched', activeProfileId: roomOn, generation: 4, restartRequested: true };
        return sessionId === 'superseded'
          ? { status: 'generation_apply_failed', activeProfileId: 'other', generation: 3, errorCode: 'credential_revision_superseded' }
          : { status: 'not_group_selection' };
      },
    });
    try {
      await scheduler.beginClassifiedFailure({ sessionId: 'superseded', switchesThisTurn: 0, classification: usageLimit('team') });
      const direct = { ...usageLimit('team'), groupId: null } as ConnectedServiceRuntimeFailureClassification;
      await scheduler.beginClassifiedFailure({ sessionId: 'direct', switchesThisTurn: 0, classification: direct });
      await scheduler.wake({ sessionId: 'superseded', reason: 'manual' });
      await scheduler.wake({ sessionId: 'direct', reason: 'manual' });
      expect(scheduler.read('superseded')).toMatchObject({ status: 'waiting', lastError: 'credential_revision_superseded' });
      expect(scheduler.read('direct')).toMatchObject({ status: 'waiting', lastError: 'awaiting_limit_reset' });
      expect([...scheduler.listGroupIdsWaitingForMemberRoom({ serviceId: 'openai-codex' })]).toEqual(expect.arrayContaining(['team', null]));

      nowMs = 2_000;
      roomOn = 'fresh';
      draws.length = 0;
      const woken = await scheduler.wakeGroupWaiters({ serviceId: 'openai-codex', groupId: 'team' });
      expect([...woken].sort()).toEqual(['direct', 'superseded']);
      expect(draws.sort()).toEqual(['direct', 'superseded']);
      expect(scheduler.read('superseded')?.status).not.toBe('waiting');
      expect(scheduler.read('direct')?.status).not.toBe('waiting');
    } finally {
      scheduler.dispose();
    }
  });
});

describe('a group recovery whose attempt failed for a reason a retry cannot fix (2026-12-08)', () => {
  it('waits for a member change, not the backoff, and draws again when a member gains room', async () => {
    let nowMs = 1_000;
    let fixed = false;
    const draws: number[] = [];
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => nowMs, baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      recover: async () => {
        draws.push(nowMs);
        if (!fixed) throw new Error('Codex connected-service home records no admitted native source');
        return { status: 'switched', activeProfileId: 'fresh', generation: 4, restartRequested: true };
      },
    });
    try {
      await scheduler.beginClassifiedFailure({ sessionId: 'refused-home', switchesThisTurn: 0, classification: usageLimit('team') });
      await scheduler.wake({ sessionId: 'refused-home', reason: 'manual' });
      expect(scheduler.read('refused-home')).toMatchObject({
        status: 'waiting', lastError: 'account_attempt_failed',
        nextRetryAtMs: nowMs + RUNTIME_AUTH_RECOVERY_UNRETRYABLE_ACCOUNT_ATTEMPT_WAIT_MS,
      });
      nowMs = 61_000;
      fixed = true;
      draws.length = 0;
      await expect(scheduler.wakeGroupWaiters({ serviceId: 'openai-codex', groupId: 'team' })).resolves.toEqual(['refused-home']);
      expect(draws).toEqual([61_000]);
      expect(scheduler.read('refused-home')?.status).not.toBe('waiting');
    } finally {
      scheduler.dispose();
    }
  });
});

// Persisted JSON is the storage boundary a restarted daemon reads; the scheduler normalizes each row.
function createSerializedStore(): TransactionalRecoveryStore<RuntimeAuthRecoveryIntent> & Readonly<{
  rewrite: (key: string, edit: (row: Record<string, unknown>) => Record<string, unknown>) => void;
}> {
  const rows = new Map<string, string>();
  const claims = new Map<string, string>();
  const read = (key: string): unknown => {
    const value = rows.get(key);
    return value === undefined ? null : JSON.parse(value) as unknown;
  };
  return {
    read,
    readAll: () => [...rows.keys()].map((key) => [key, read(key)] as const),
    write: (key, intent) => { rows.set(key, JSON.stringify(intent)); },
    remove: (key) => { rows.delete(key); claims.delete(key); },
    transact: (key, transaction) => {
      const value = rows.get(key);
      const intent = value === undefined ? null : JSON.parse(value) as RuntimeAuthRecoveryIntent;
      const next = transaction({ intent, effectClaimToken: claims.get(key) ?? null });
      if (next.intent === null) {
        rows.delete(key);
        claims.delete(key);
      } else {
        rows.set(key, JSON.stringify(next.intent));
        if (next.effectClaimToken === null) claims.delete(key);
        else claims.set(key, next.effectClaimToken);
      }
      return next.result;
    },
    rewrite: (key, edit) => {
      const value = rows.get(key);
      if (value !== undefined) rows.set(key, JSON.stringify(edit(JSON.parse(value) as Record<string, unknown>)));
    },
  };
}

describe('runtime-auth group-member-room wait restored at daemon start', () => {
  afterEach(() => { vi.useRealTimers(); });

  it('draws within the recheck cap after a predecessor saved a later reset, then waits for that reset as the draw chose', async () => {
    vi.useFakeTimers({ now: 1_000 });
    const store = createSerializedStore();
    const exhausted = async () => ({ status: 'no_eligible_member', generation: 3, groupExhausted: true,
      retryAtMs: GUARANTEED_RESET_AT_MS, excluded: [] });
    const predecessor = new RuntimeAuthRecoveryScheduler({
      durableStore: store, nowMs: () => Date.now(), baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      recover: exhausted,
    });
    await predecessor.beginClassifiedFailure({ sessionId: 'restored', switchesThisTurn: 0, classification: usageLimit('team') });
    await predecessor.wake({ sessionId: 'restored', reason: 'manual' });
    predecessor.dispose();
    const [[key]] = store.readAll?.() ?? [];
    const restartedAtMs = 10_000;
    // One minute past the cap: the backstop fires first, and its draw still finds that reset ahead.
    const savedResetAtMs = restartedAtMs + NO_ELIGIBLE_MEMBER_RECHECK_MS + 60_000;
    // A predecessor without the cap saved a reset past it, and no attempt id.
    store.rewrite(key, ({ attemptId: _attemptId, ...row }) => ({ ...row, nextRetryAtMs: savedResetAtMs }));

    vi.setSystemTime(restartedAtMs);
    const draws: number[] = [];
    const restarted = new RuntimeAuthRecoveryScheduler({
      durableStore: store, nowMs: () => Date.now(), baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      recover: async () => {
        draws.push(Date.now());
        // The first draw finds every member still unavailable until the same reset.
        return draws.length === 1
          ? { status: 'no_eligible_member', generation: 3, groupExhausted: true, retryAtMs: savedResetAtMs,
              excluded: [{ profileId: 'other', reason: 'quota_exhausted', retryAtMs: savedResetAtMs }] }
          : { status: 'switched', activeProfileId: 'fresh', generation: 4, restartRequested: true };
      },
    });
    try {
      expect(restarted.hydrate()).toEqual([expect.objectContaining({
        status: 'waiting', lastError: 'no_eligible_member', nextRetryAtMs: savedResetAtMs,
      })]);
      await vi.advanceTimersByTimeAsync(NO_ELIGIBLE_MEMBER_RECHECK_MS - 1);
      expect(draws).toEqual([]);
      await vi.advanceTimersByTimeAsync(1);
      expect(draws).toEqual([restartedAtMs + NO_ELIGIBLE_MEMBER_RECHECK_MS]);
      expect(restarted.read('restored')).toMatchObject({
        status: 'waiting', lastError: 'no_eligible_member', nextRetryAtMs: savedResetAtMs,
      });
      // The draw wrote the saved reset back as its own deadline; the retired cap must not re-arm on it.
      await vi.advanceTimersByTimeAsync(savedResetAtMs - Date.now() - 1);
      expect(draws).toHaveLength(1);
      await vi.advanceTimersByTimeAsync(1);
      expect(draws).toEqual([restartedAtMs + NO_ELIGIBLE_MEMBER_RECHECK_MS, savedResetAtMs]);
      expect(restarted.read('restored')?.status).not.toBe('waiting');
    } finally {
      restarted.dispose();
    }
  });
});
