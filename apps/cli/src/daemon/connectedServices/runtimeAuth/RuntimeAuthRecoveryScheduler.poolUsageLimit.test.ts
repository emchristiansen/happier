import { describe, expect, it } from 'vitest';

import { RuntimeAuthRecoveryScheduler, type RuntimeAuthRecoveryDiagnostic } from './RuntimeAuthRecoveryScheduler';
import type { ConnectedServiceRuntimeFailureClassification } from './types';

// Incident 2026-12-09: the relay was down 03:13 to 05:11. After it returned, the recoveries of
// runtime-engineer, the orchestrator and inference-engineer picked a replacement member, then waited
// for a provider turn that the recovering server had not yet delivered, and were dead-lettered at 5/5
// attempts (recovery_unproven_awaiting_provider_outcome at 05:34:29; continuation_turn_projection_pending
// at 05:16:45 and 05:30:57). Nothing moved those sessions again.

function usageLimit(groupId: string | null): ConnectedServiceRuntimeFailureClassification {
  return {
    kind: 'usage_limit', serviceId: 'claude-subscription', profileId: 'spent', groupId,
    resetsAtMs: null, planType: null, rateLimits: null, source: 'stable_provider_message',
  } as ConnectedServiceRuntimeFailureClassification;
}

const switchedAwaitingTurn = {
  status: 'switch_attempted',
  result: { status: 'switched', activeProfileId: 'fresh', generation: 3, mode: 'restart_resume' },
};

function continuationNotYetProjected(): Error {
  return Object.assign(new Error('continuation turn not yet projected'), {
    code: 'connected_service_continuation_turn_projection_pending',
  });
}

function connectionRefused(): Error {
  return Object.assign(new Error('connect ECONNREFUSED 127.0.0.1:3005'), { code: 'ECONNREFUSED' });
}

async function wakeRepeatedly(input: Readonly<{
  scheduler: RuntimeAuthRecoveryScheduler;
  sessionId: string;
  clock: { now: number };
  times: number;
}>): Promise<void> {
  for (let index = 0; index < input.times; index += 1) {
    input.clock.now += 120_000;
    await input.scheduler.wake({ sessionId: input.sessionId, reason: 'manual' });
  }
}

function deadLetters(diagnostics: ReadonlyArray<RuntimeAuthRecoveryDiagnostic>): ReadonlyArray<RuntimeAuthRecoveryDiagnostic> {
  return diagnostics.filter((event) => event.event === 'runtime_auth_recovery_dead_letter'
    || event.event === 'runtime_auth_recovery_terminal');
}

describe('a pool usage-limit recovery has no attempt ceiling', () => {
  it('keeps waiting while its switch awaits a provider turn, past the attempt budget', async () => {
    const clock = { now: 1_000 };
    const diagnostics: RuntimeAuthRecoveryDiagnostic[] = [];
    let attempts = 0;
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => clock.now, maxAttempts: 2, baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      providerOutcomePendingWaitMs: 60_000,
      recover: async () => { attempts += 1; return switchedAwaitingTurn; },
      recordDiagnostic: (event) => { diagnostics.push(event); },
    });
    try {
      await scheduler.beginClassifiedFailure({ sessionId: 'runtime-engineer', switchesThisTurn: 0, classification: usageLimit('claude-all') });
      await wakeRepeatedly({ scheduler, sessionId: 'runtime-engineer', clock, times: 6 });
      expect(attempts).toBeGreaterThan(2);
      expect(scheduler.read('runtime-engineer')?.status).not.toBe('exhausted');
      expect(deadLetters(diagnostics)).toEqual([]);
    } finally {
      scheduler.dispose();
    }
  });

  it('keeps waiting while the resumed turn is not yet projected by the server', async () => {
    const clock = { now: 1_000 };
    const diagnostics: RuntimeAuthRecoveryDiagnostic[] = [];
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => clock.now, maxAttempts: 2, baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      recover: async () => { throw continuationNotYetProjected(); },
      recordDiagnostic: (event) => { diagnostics.push(event); },
    });
    try {
      await scheduler.beginClassifiedFailure({ sessionId: 'orchestrator', switchesThisTurn: 0, classification: usageLimit('claude-all') });
      await wakeRepeatedly({ scheduler, sessionId: 'orchestrator', clock, times: 6 });
      expect(scheduler.read('orchestrator')).toMatchObject({
        status: 'waiting', lastError: 'connected_service_continuation_turn_projection_pending',
      });
      expect(deadLetters(diagnostics)).toEqual([]);
    } finally {
      scheduler.dispose();
    }
  });

  it('keeps waiting through a server outage longer than the degraded-retry budget', async () => {
    const clock = { now: 1_000 };
    const diagnostics: RuntimeAuthRecoveryDiagnostic[] = [];
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => clock.now, maxAttempts: 2, maxDegradedAttempts: 2, baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      recover: async () => { throw connectionRefused(); },
      recordDiagnostic: (event) => { diagnostics.push(event); },
    });
    try {
      await scheduler.beginClassifiedFailure({ sessionId: 'renderer-designer', switchesThisTurn: 0, classification: usageLimit('claude-all') });
      await wakeRepeatedly({ scheduler, sessionId: 'renderer-designer', clock, times: 6 });
      expect(scheduler.read('renderer-designer')?.status).toBe('waiting');
      expect(deadLetters(diagnostics)).toEqual([]);
    } finally {
      scheduler.dispose();
    }
  });

  it('leaves the attempt budget of a recovery outside a pool as it was', async () => {
    const clock = { now: 1_000 };
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => clock.now, maxAttempts: 2, baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      recover: async () => { throw continuationNotYetProjected(); },
    });
    try {
      await scheduler.beginClassifiedFailure({ sessionId: 'direct', switchesThisTurn: 0, classification: usageLimit(null) });
      await wakeRepeatedly({ scheduler, sessionId: 'direct', clock, times: 6 });
      expect(scheduler.read('direct')?.status).toBe('exhausted');
    } finally {
      scheduler.dispose();
    }
  });
});

describe('the server connection returning wakes armed pool recovery waits', () => {
  it('draws again for a scheduled wait and leaves an initial in-band attempt to its owner', async () => {
    const clock = { now: 1_000 };
    const draws: string[] = [];
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => clock.now, baseBackoffMs: 100, maxBackoffMs: 1_000, jitterMs: () => 0,
      providerOutcomePendingWaitMs: 10 * 60_000,
      recover: async ({ sessionId }) => { draws.push(sessionId); return switchedAwaitingTurn; },
    });
    try {
      await scheduler.beginClassifiedFailure({ sessionId: 'scheduled', switchesThisTurn: 0, classification: usageLimit('claude-all') });
      await scheduler.wake({ sessionId: 'scheduled', reason: 'manual' });
      expect(scheduler.read('scheduled')).toMatchObject({ status: 'resumed_awaiting_proof' });
      expect(scheduler.read('scheduled')?.nextRetryAtMs).not.toBeNull();
      // Reported in band and not yet attempted: its control route owns the first attempt.
      await scheduler.beginClassifiedFailure({ sessionId: 'in-band', switchesThisTurn: 0, classification: usageLimit('claude-all') });
      expect(scheduler.read('in-band')).toMatchObject({ status: 'waiting', nextRetryAtMs: null });

      draws.length = 0;
      clock.now += 1_000;
      await expect(scheduler.wakeArmedPoolWaitsAfterServerReconnect()).resolves.toEqual(['scheduled']);
      expect(draws).toEqual(['scheduled']);
    } finally {
      scheduler.dispose();
    }
  });
});
