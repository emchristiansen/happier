import { describe, expect, it } from 'vitest';

import { classifyCodexConnectedServiceAuthFailure } from './classifyCodexConnectedServiceAuthFailure';
import {
  recordCodexRateLimitResetEvidence,
  resolveCodexSpentUsageWindowResetAtMs,
  withCodexUsageLimitResetFromRateLimits,
  type CodexRateLimitResetEvidence,
  type CodexRateLimitUpdateProducer,
} from './resolveCodexUsageLimitResetFromRateLimits';

const NOW = 1_796_354_090_000;
const WEEKLY_RESET_S = 1_796_887_628;
const FIVE_HOUR_RESET_S = 1_796_360_000;

const accountA = { profileId: 'a', activeAccountId: 'acct-a' };
const accountB = { profileId: 'b', activeAccountId: 'acct-b' };
const verified = (account: typeof accountA): CodexRateLimitUpdateProducer => ({ kind: 'verified', account });

/** An app-server rate-limit update: full, or sparse (only the fields given). */
function update(windows: Readonly<{
  primary?: Record<string, unknown> | null;
  secondary?: Record<string, unknown> | null;
}>) {
  return { rateLimits: windows };
}
const weeklySpent = { usedPercent: 100, windowDurationMins: 7 * 24 * 60, resetsAt: WEEKLY_RESET_S };
const fiveHourSpent = { usedPercent: 100, windowDurationMins: 300, resetsAt: FIVE_HOUR_RESET_S };

function fold(steps: ReadonlyArray<Readonly<{ raw: unknown; producer: CodexRateLimitUpdateProducer; receivedAtMs?: number }>>) {
  let evidence: CodexRateLimitResetEvidence | null = null;
  for (const step of steps) {
    evidence = recordCodexRateLimitResetEvidence({
      previous: evidence, rawUpdate: step.raw, receivedAtMs: step.receivedAtMs ?? NOW - 60_000, producer: step.producer,
    });
  }
  return evidence;
}

function usageLimit() {
  const classification = classifyCodexConnectedServiceAuthFailure({
    providerErrorPath: true,
    error: { codexErrorInfo: 'usageLimitExceeded', message: 'You have hit your usage limit.' },
    serviceId: 'openai-codex',
    profileId: 'b',
    groupId: null,
  });
  if (!classification) throw new Error('expected a usage-limit classification');
  return classification;
}

describe('recordCodexRateLimitResetEvidence', () => {
  it('reads the reset of the spent window, the latest when several are spent', () => {
    expect(resolveCodexSpentUsageWindowResetAtMs(fold([{ raw: update({ primary: weeklySpent }), producer: verified(accountB) }])!, NOW))
      .toBe(WEEKLY_RESET_S * 1000);
    expect(resolveCodexSpentUsageWindowResetAtMs(fold([
      { raw: update({ primary: weeklySpent, secondary: fiveHourSpent }), producer: verified(accountB) },
    ])!, NOW)).toBe(WEEKLY_RESET_S * 1000);
  });

  it('never carries account A windows into account B, even through a sparse update on B', () => {
    const evidence = fold([
      { raw: update({ primary: weeklySpent, secondary: fiveHourSpent }), producer: verified(accountA) },
      { raw: update({ primary: { usedPercent: 30 } }), producer: verified(accountB) },
    ]);
    expect(evidence?.account).toEqual(accountB);
    expect(resolveCodexSpentUsageWindowResetAtMs(evidence!, NOW)).toBeNull();
  });

  it('keeps a window, and the time its relative reset was read, across sparse updates of the same account', () => {
    const firstReceivedAtMs = NOW - 3_600_000;
    const evidence = fold([
      { raw: update({ primary: { usedPercent: 90, windowDurationMins: 10080, resetsInSeconds: 86_400 } }), producer: verified(accountB), receivedAtMs: firstReceivedAtMs },
      { raw: update({ primary: { usedPercent: 100 } }), producer: verified(accountB), receivedAtMs: NOW - 1_000 },
    ]);
    expect(resolveCodexSpentUsageWindowResetAtMs(evidence!, NOW)).toBe(firstReceivedAtMs + 86_400_000);
  });

  it('discards the evidence on a contradicted live-account read, and records nothing unattributed', () => {
    const spentB = fold([{ raw: update({ primary: weeklySpent }), producer: verified(accountB) }]);
    expect(recordCodexRateLimitResetEvidence({
      previous: spentB, rawUpdate: update({ primary: weeklySpent }), receivedAtMs: NOW, producer: { kind: 'contradicted' },
    })).toBeNull();
    expect(recordCodexRateLimitResetEvidence({
      previous: null, rawUpdate: update({ primary: weeklySpent }), receivedAtMs: NOW, producer: { kind: 'unattributed' },
    })).toBeNull();
    expect(recordCodexRateLimitResetEvidence({
      previous: spentB, rawUpdate: update({ primary: { usedPercent: 10 } }), receivedAtMs: NOW, producer: { kind: 'unattributed' },
    })).toBe(spentB);
  });

  it('ignores windows with allowance left, and resets already past', () => {
    const evidence = fold([{ raw: update({ primary: { ...weeklySpent, usedPercent: 92 } }), producer: verified(accountB) }]);
    expect(resolveCodexSpentUsageWindowResetAtMs(evidence!, NOW)).toBeNull();
    const spent = fold([{ raw: update({ primary: weeklySpent }), producer: verified(accountB) }]);
    expect(resolveCodexSpentUsageWindowResetAtMs(spent!, WEEKLY_RESET_S * 1000 + 1)).toBeNull();
  });
});

describe('withCodexUsageLimitResetFromRateLimits', () => {
  const spentB = fold([{ raw: update({ primary: weeklySpent }), producer: verified(accountB) }]);

  it('gives a usage-limit failure the reset of the account it ran on', () => {
    const observed = usageLimit();
    expect(observed.resetsAtMs).toBeNull();
    expect(withCodexUsageLimitResetFromRateLimits({ classification: observed, failedAccount: accountB, evidence: spentB, nowMs: NOW }))
      .toMatchObject({ kind: 'usage_limit', resetsAtMs: WEEKLY_RESET_S * 1000 });
  });

  it('never takes a reset from the evidence of another account', () => {
    const observed = usageLimit();
    expect(withCodexUsageLimitResetFromRateLimits({ classification: observed, failedAccount: accountA, evidence: spentB, nowMs: NOW }))
      .toBe(observed);
    expect(withCodexUsageLimitResetFromRateLimits({ classification: observed, failedAccount: null, evidence: spentB, nowMs: NOW }))
      .toBe(observed);
  });

  it('keeps a reset the provider error already named, and leaves other failures alone', () => {
    const named = { ...usageLimit(), resetsAtMs: NOW + 1_000 };
    expect(withCodexUsageLimitResetFromRateLimits({ classification: named, failedAccount: accountB, evidence: spentB, nowMs: NOW })).toBe(named);
    const capacity = { ...usageLimit(), kind: 'capacity' as const };
    expect(withCodexUsageLimitResetFromRateLimits({ classification: capacity, failedAccount: accountB, evidence: spentB, nowMs: NOW })).toBe(capacity);
    expect(withCodexUsageLimitResetFromRateLimits({ classification: null, failedAccount: accountB, evidence: spentB, nowMs: NOW })).toBeNull();
    const observed = usageLimit();
    expect(withCodexUsageLimitResetFromRateLimits({ classification: observed, failedAccount: accountB, evidence: null, nowMs: NOW })).toBe(observed);
  });
});
