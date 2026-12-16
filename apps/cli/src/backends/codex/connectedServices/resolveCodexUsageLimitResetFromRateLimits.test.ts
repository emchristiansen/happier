import { describe, expect, it } from 'vitest';

import { classifyCodexConnectedServiceAuthFailure } from './classifyCodexConnectedServiceAuthFailure';
import {
  isCodexRateLimitReadProvenForAccount,
  resolveCodexSpentUsageWindowResetAtMs,
  withCodexUsageLimitResetFromRateLimits,
} from './resolveCodexUsageLimitResetFromRateLimits';

const NOW = 1_796_354_090_000;
const WEEKLY_RESET_S = 1_796_887_628;
const FIVE_HOUR_RESET_S = 1_796_360_000;
const weeklySpent = { usedPercent: 100, windowDurationMins: 7 * 24 * 60, resetsAt: WEEKLY_RESET_S };
const fiveHourSpent = { usedPercent: 100, windowDurationMins: 300, resetsAt: FIVE_HOUR_RESET_S };

function read(windows: Readonly<{ primary?: unknown; secondary?: unknown }>) {
  return { rateLimits: windows };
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

describe('isCodexRateLimitReadProvenForAccount', () => {
  const proven = {
    turnAccountId: 'acct-a',
    liveAccountIdBeforeRead: 'acct-a',
    liveAccountIdAfterRead: 'acct-a',
    appliedAccountIdBeforeRead: 'acct-a',
    appliedAccountIdAfterRead: 'acct-a',
    identityGenerationBeforeRead: 4,
    identityGenerationAfterRead: 4,
  };

  it('holds only when the live and applied account are the turn account before and after the read', () => {
    expect(isCodexRateLimitReadProvenForAccount(proven)).toBe(true);
  });

  it.each([
    ['no live account id before the read', { liveAccountIdBeforeRead: null }],
    ['an empty live account id after the read', { liveAccountIdAfterRead: '  ' }],
    ['live account B before the read', { liveAccountIdBeforeRead: 'acct-b' }],
    ['a switch to B answered after the read', { liveAccountIdAfterRead: 'acct-b' }],
    ['an applied switch before the read', { appliedAccountIdBeforeRead: 'acct-b' }],
    ['an applied switch during the read', { appliedAccountIdAfterRead: null }],
    ['an A-to-B-to-A round trip during the read (both ends A)', { identityGenerationAfterRead: 6 }],
    ['a re-apply of the same account during the read', { identityGenerationAfterRead: 5 }],
  ])('fails for %s', (_label, change) => {
    expect(isCodexRateLimitReadProvenForAccount({ ...proven, ...change })).toBe(false);
  });
});

describe('resolveCodexSpentUsageWindowResetAtMs', () => {
  it('reads the reset of the spent window, the latest when several are spent', () => {
    expect(resolveCodexSpentUsageWindowResetAtMs({ rawSnapshot: read({ primary: weeklySpent }), receivedAtMs: NOW, nowMs: NOW }))
      .toBe(WEEKLY_RESET_S * 1000);
    expect(resolveCodexSpentUsageWindowResetAtMs({ rawSnapshot: read({ primary: weeklySpent, secondary: fiveHourSpent }), receivedAtMs: NOW, nowMs: NOW }))
      .toBe(WEEKLY_RESET_S * 1000);
  });

  it('reads a relative reset against the time the read was answered', () => {
    const receivedAtMs = NOW - 60_000;
    expect(resolveCodexSpentUsageWindowResetAtMs({
      rawSnapshot: read({ primary: { usedPercent: 100, windowDurationMins: 10080, resetsInSeconds: 86_400 } }), receivedAtMs, nowMs: NOW,
    })).toBe(receivedAtMs + 86_400_000);
  });

  it('ignores windows with allowance left, and resets already past', () => {
    expect(resolveCodexSpentUsageWindowResetAtMs({ rawSnapshot: read({ primary: { ...weeklySpent, usedPercent: 92 } }), receivedAtMs: NOW, nowMs: NOW }))
      .toBeNull();
    expect(resolveCodexSpentUsageWindowResetAtMs({ rawSnapshot: read({ primary: weeklySpent }), receivedAtMs: NOW, nowMs: WEEKLY_RESET_S * 1000 + 1 }))
      .toBeNull();
  });
});

describe('withCodexUsageLimitResetFromRateLimits', () => {
  it('gives a usage-limit failure the proven reset', () => {
    const observed = usageLimit();
    expect(observed.resetsAtMs).toBeNull();
    expect(withCodexUsageLimitResetFromRateLimits({ classification: observed, provenResetAtMs: WEEKLY_RESET_S * 1000 }))
      .toMatchObject({ kind: 'usage_limit', resetsAtMs: WEEKLY_RESET_S * 1000 });
  });

  it('reports the failure unchanged without a proven reset', () => {
    const observed = usageLimit();
    expect(withCodexUsageLimitResetFromRateLimits({ classification: observed, provenResetAtMs: null })).toBe(observed);
  });

  it('keeps a reset the provider error already named, and leaves other failures alone', () => {
    const named = { ...usageLimit(), resetsAtMs: NOW + 1_000 };
    expect(withCodexUsageLimitResetFromRateLimits({ classification: named, provenResetAtMs: WEEKLY_RESET_S * 1000 })).toBe(named);
    const capacity = { ...usageLimit(), kind: 'capacity' as const };
    expect(withCodexUsageLimitResetFromRateLimits({ classification: capacity, provenResetAtMs: WEEKLY_RESET_S * 1000 })).toBe(capacity);
    expect(withCodexUsageLimitResetFromRateLimits({ classification: null, provenResetAtMs: WEEKLY_RESET_S * 1000 })).toBeNull();
  });
});
