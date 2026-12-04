import { describe, expect, it } from 'vitest';

import { classifyCodexConnectedServiceAuthFailure } from './classifyCodexConnectedServiceAuthFailure';
import {
  resolveCodexSpentUsageWindowResetAtMs,
  withCodexUsageLimitResetFromRateLimits,
  type CodexRateLimitObservation,
} from './resolveCodexUsageLimitResetFromRateLimits';

const NOW = 1_796_354_090_000;
const WEEKLY_RESET_S = 1_796_887_628;
const FIVE_HOUR_RESET_S = 1_796_360_000;

/** The shape of an app-server `account/rateLimits/updated` notification. */
function snapshot(weeklyUsedPercent: number, fiveHourUsedPercent: number | null) {
  return {
    rateLimits: {
      primary: { usedPercent: weeklyUsedPercent, windowDurationMins: 7 * 24 * 60, resetsAt: WEEKLY_RESET_S },
      secondary: fiveHourUsedPercent === null
        ? null
        : { usedPercent: fiveHourUsedPercent, windowDurationMins: 300, resetsAt: FIVE_HOUR_RESET_S },
    },
  };
}

const account = { profileId: 'b', activeAccountId: 'acct-b' };

function observation(rawSnapshot: unknown, observedAccount = account): CodexRateLimitObservation {
  return { rawSnapshot, observedAtMs: NOW - 60_000, account: observedAccount };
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

describe('resolveCodexSpentUsageWindowResetAtMs', () => {
  it('reads the reset of the spent window', () => {
    expect(resolveCodexSpentUsageWindowResetAtMs(observation(snapshot(100, null)), NOW)).toBe(WEEKLY_RESET_S * 1000);
  });

  it('takes the latest reset when several windows are spent', () => {
    expect(resolveCodexSpentUsageWindowResetAtMs(observation(snapshot(100, 100)), NOW)).toBe(WEEKLY_RESET_S * 1000);
  });

  it('ignores windows with allowance left, and resets already past', () => {
    expect(resolveCodexSpentUsageWindowResetAtMs(observation(snapshot(92, null)), NOW)).toBeNull();
    expect(resolveCodexSpentUsageWindowResetAtMs(observation(snapshot(100, null)), WEEKLY_RESET_S * 1000 + 1)).toBeNull();
  });
});

describe('withCodexUsageLimitResetFromRateLimits', () => {
  it('gives a usage-limit failure the reset of the account it was serving', () => {
    const observed = usageLimit();
    expect(observed.resetsAtMs).toBeNull();
    expect(withCodexUsageLimitResetFromRateLimits({
      classification: observed, failedAccount: account, observation: observation(snapshot(100, 40)), nowMs: NOW,
    })).toMatchObject({ kind: 'usage_limit', resetsAtMs: WEEKLY_RESET_S * 1000 });
  });

  it('never takes a reset from a snapshot of another account', () => {
    const observed = usageLimit();
    for (const other of [{ profileId: 'c', activeAccountId: 'acct-b' }, { profileId: 'b', activeAccountId: 'acct-c' }]) {
      expect(withCodexUsageLimitResetFromRateLimits({
        classification: observed, failedAccount: account, observation: observation(snapshot(100, null), other), nowMs: NOW,
      })).toBe(observed);
    }
    expect(withCodexUsageLimitResetFromRateLimits({
      classification: observed, failedAccount: null, observation: observation(snapshot(100, null)), nowMs: NOW,
    })).toBe(observed);
  });

  it('keeps a reset the provider error already named, and leaves other failures alone', () => {
    const named = { ...usageLimit(), resetsAtMs: NOW + 1_000 };
    expect(withCodexUsageLimitResetFromRateLimits({
      classification: named, failedAccount: account, observation: observation(snapshot(100, null)), nowMs: NOW,
    })).toBe(named);
    const capacity = { ...usageLimit(), kind: 'capacity' as const };
    expect(withCodexUsageLimitResetFromRateLimits({
      classification: capacity, failedAccount: account, observation: observation(snapshot(100, null)), nowMs: NOW,
    })).toBe(capacity);
    expect(withCodexUsageLimitResetFromRateLimits({
      classification: null, failedAccount: account, observation: observation(snapshot(100, null)), nowMs: NOW,
    })).toBeNull();
  });

  it('leaves the reset unknown without a spent window in the snapshot', () => {
    const observed = usageLimit();
    expect(withCodexUsageLimitResetFromRateLimits({
      classification: observed, failedAccount: account, observation: null, nowMs: NOW,
    })).toBe(observed);
    expect(withCodexUsageLimitResetFromRateLimits({
      classification: observed, failedAccount: account, observation: observation(snapshot(64, null)), nowMs: NOW,
    })).toBe(observed);
  });
});
