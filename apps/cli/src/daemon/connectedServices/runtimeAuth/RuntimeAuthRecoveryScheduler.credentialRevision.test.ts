import { describe, expect, it } from 'vitest';

import { RuntimeAuthRecoveryScheduler, type RuntimeAuthRecoveryDiagnostic } from './RuntimeAuthRecoveryScheduler';

describe('runtime-auth credential revision recovery', () => {
  it.each(['credential_revision_missing', 'credential_revision_superseded'])(
    'retries %s apply failures through intake and recovery instead of terminalizing',
    async (errorCode) => {
      const diagnostics: RuntimeAuthRecoveryDiagnostic[] = [];
      let nowMs = 1_000;
      const result = { status: 'generation_apply_failed', errorCode };
      const scheduler = new RuntimeAuthRecoveryScheduler({
        nowMs: () => nowMs,
        // Past the attempt budget: these failures wait without limit and never dead-letter.
        maxAttempts: 1,
        baseBackoffMs: 100,
        maxBackoffMs: 1_000,
        jitterMs: () => 0,
        recover: async () => ({ status: 'switch_attempted', result }),
        recordDiagnostic: (event) => { diagnostics.push(event); },
      });
      try {
        await expect(scheduler.enqueueApplyFailure({
          sessionId: 'revision-recovery', switchesThisTurn: 0,
          classification: {
            kind: 'usage_limit', serviceId: 'openai-codex', profileId: 'primary', groupId: 'team',
            resetsAtMs: null, planType: null, rateLimits: null, source: 'structured_provider_error',
          },
          result,
        })).resolves.toMatchObject({ status: 'scheduled', retryable: true });
        nowMs = 2_000;
        await expect(scheduler.wake({ sessionId: 'revision-recovery', reason: 'manual' }))
          .resolves.toEqual({ status: 'waiting' });
        for (const attemptAtMs of [3_000, 4_000, 5_000]) {
          nowMs = attemptAtMs;
          await expect(scheduler.wake({ sessionId: 'revision-recovery', reason: 'manual' }))
            .resolves.toEqual({ status: 'waiting' });
        }
        expect(scheduler.read('revision-recovery')).toMatchObject({ status: 'waiting', lastError: errorCode });
        expect(diagnostics.map((event) => event.event)).not.toContain('runtime_auth_recovery_terminal');
      } finally {
        scheduler.dispose();
      }
    },
  );
});

describe('runtime-auth credential revision error first returned at the attempt ceiling', () => {
  it.each(['credential_revision_missing', 'credential_revision_superseded'])(
    'keeps waiting when %s replaces a different retryable error on the last permitted attempt',
    async (errorCode) => {
      const diagnostics: RuntimeAuthRecoveryDiagnostic[] = [];
      let nowMs = 1_000;
      let attempts = 0;
      // A retryable apply failure that is not a credential revision: it keeps the attempt ceiling.
      const differentError = {
        status: 'generation_apply_failed', errorCode: 'post_switch_verification_failed',
        diagnostics: { retryable: true },
      };
      const credentialError = { status: 'generation_apply_failed', errorCode };
      const scheduler = new RuntimeAuthRecoveryScheduler({
        nowMs: () => nowMs,
        maxAttempts: 2,
        baseBackoffMs: 100,
        maxBackoffMs: 1_000,
        jitterMs: () => 0,
        recover: async () => {
          attempts += 1;
          return { status: 'switch_attempted', result: attempts === 1 ? differentError : credentialError };
        },
        recordDiagnostic: (event) => { diagnostics.push(event); },
      });
      try {
        await scheduler.beginClassifiedFailure({
          sessionId: 'ceiling-recovery', switchesThisTurn: 0,
          classification: {
            kind: 'usage_limit', serviceId: 'openai-codex', profileId: 'primary', groupId: 'team',
            resetsAtMs: null, planType: null, rateLimits: null, source: 'structured_provider_error',
          },
        });
        nowMs = 2_000;
        await expect(scheduler.wake({ sessionId: 'ceiling-recovery', reason: 'manual' }))
          .resolves.toEqual({ status: 'waiting' });
        expect(scheduler.read('ceiling-recovery')).toMatchObject({
          status: 'waiting', attemptCount: 1, lastError: 'post_switch_verification_failed',
        });
        // The second attempt is the last the ceiling permits; it returns the credential error.
        for (const attemptAtMs of [3_000, 4_000, 5_000]) {
          nowMs = attemptAtMs;
          await expect(scheduler.wake({ sessionId: 'ceiling-recovery', reason: 'manual' }))
            .resolves.toEqual({ status: 'waiting' });
          expect(scheduler.read('ceiling-recovery')).toMatchObject({ status: 'waiting', lastError: errorCode });
        }
        expect(attempts).toBe(4);
        expect(diagnostics.map((event) => event.event)).not.toContain('runtime_auth_recovery_dead_letter');
        expect(diagnostics.map((event) => event.event)).not.toContain('runtime_auth_recovery_terminal');
      } finally {
        scheduler.dispose();
      }
    },
  );
});
