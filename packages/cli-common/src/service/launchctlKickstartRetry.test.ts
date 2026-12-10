import { describe, expect, it } from 'vitest';

import {
  LAUNCHCTL_KICKSTART_RETRY_BUDGET_MS,
  launchctlKickstartRetryDelayMs,
} from './launchctlKickstartRetry.js';

describe('launchctlKickstartRetryDelayMs', () => {
  it('doubles from 200 ms and stops growing at 5 s', () => {
    expect(Array.from({ length: 8 }, (_, retryIndex) => launchctlKickstartRetryDelayMs(retryIndex)))
      .toEqual([200, 400, 800, 1_600, 3_200, 5_000, 5_000, 5_000]);
  });

  it('fits a bounded number of retries into the 60 s budget', () => {
    let elapsedMs = 0;
    let retries = 0;
    while (elapsedMs + launchctlKickstartRetryDelayMs(retries) <= LAUNCHCTL_KICKSTART_RETRY_BUDGET_MS) {
      elapsedMs += launchctlKickstartRetryDelayMs(retries);
      retries += 1;
    }
    expect(LAUNCHCTL_KICKSTART_RETRY_BUDGET_MS).toBe(60_000);
    expect(retries).toBe(15);
  });
});
