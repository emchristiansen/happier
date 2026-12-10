import { describe, expect, it } from 'vitest';

import {
  CODEX_CANCEL_STARTUP_RETRY_WINDOW_MS,
  CODEX_STATE_RUNTIME_ATTACH_MAX_ATTEMPTS,
  CODEX_STATE_RUNTIME_ATTACH_RETRY_BASE_DELAY_MS,
  CODEX_STATE_RUNTIME_ATTACH_RETRY_MAX_DELAY_MS,
  resolveCodexCancelStartupRetryDelayMs,
  resolveCodexStateRuntimeAttachRetryDelayMs,
} from './codexAppServerRetryBackoff';

describe('resolveCodexStateRuntimeAttachRetryDelayMs', () => {
  it('doubles from the base delay up to the 60 s cap without jitter', () => {
    const delays = Array.from(
      { length: CODEX_STATE_RUNTIME_ATTACH_MAX_ATTEMPTS - 1 },
      (_, index) => resolveCodexStateRuntimeAttachRetryDelayMs(index + 1, () => 0),
    );
    expect(delays.slice(0, 4)).toEqual([250, 500, 1_000, 2_000]);
    expect(CODEX_STATE_RUNTIME_ATTACH_RETRY_BASE_DELAY_MS).toBe(250);
    expect(CODEX_STATE_RUNTIME_ATTACH_RETRY_MAX_DELAY_MS).toBe(60_000);
    expect(delays[delays.length - 1]).toBe(60_000);
    for (let index = 1; index < delays.length; index += 1) {
      expect(delays[index]!).toBeGreaterThanOrEqual(delays[index - 1]!);
    }
  });

  it('adds at most half the delay as jitter', () => {
    expect(resolveCodexStateRuntimeAttachRetryDelayMs(1, () => 0.999_999)).toBe(250 + 125);
    expect(resolveCodexStateRuntimeAttachRetryDelayMs(11, () => 0.999_999)).toBe(60_000 + 30_000);
  });

  it('gives up once the attempts are spent', () => {
    expect(resolveCodexStateRuntimeAttachRetryDelayMs(CODEX_STATE_RUNTIME_ATTACH_MAX_ATTEMPTS - 1, () => 0)).not.toBeNull();
    expect(resolveCodexStateRuntimeAttachRetryDelayMs(CODEX_STATE_RUNTIME_ATTACH_MAX_ATTEMPTS, () => 0)).toBeNull();
    expect(resolveCodexStateRuntimeAttachRetryDelayMs(CODEX_STATE_RUNTIME_ATTACH_MAX_ATTEMPTS + 3, () => 0)).toBeNull();
  });
});

describe('resolveCodexCancelStartupRetryDelayMs', () => {
  it('keeps retrying a starting turn for 60 s with a pause that doubles from 50 ms to 2 s', () => {
    expect(CODEX_CANCEL_STARTUP_RETRY_WINDOW_MS).toBe(60_000);
    expect([1, 2, 3, 4, 5, 6].map((answers) => resolveCodexCancelStartupRetryDelayMs(answers, () => 0)))
      .toEqual([50, 100, 200, 400, 800, 1_600]);
    expect(resolveCodexCancelStartupRetryDelayMs(7, () => 0)).toBe(2_000);
    expect(resolveCodexCancelStartupRetryDelayMs(40, () => 0)).toBe(2_000);
    expect(resolveCodexCancelStartupRetryDelayMs(40, () => 0.999_999)).toBe(3_000);
  });

  it('spends at most a few dozen requests across the whole window', () => {
    let elapsedMs = 0;
    let requests = 0;
    while (elapsedMs < CODEX_CANCEL_STARTUP_RETRY_WINDOW_MS) {
      requests += 1;
      elapsedMs += resolveCodexCancelStartupRetryDelayMs(requests, () => 0);
    }
    expect(requests).toBeLessThan(40);
  });
});
