import { describe, expect, it } from 'vitest';

import { RuntimeAuthRecoveryScheduler } from './RuntimeAuthRecoveryScheduler';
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
