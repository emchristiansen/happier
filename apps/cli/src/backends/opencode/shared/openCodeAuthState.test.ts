import { afterEach, describe, expect, it, vi } from 'vitest';

import { probeOpenAiCodexOauthRefreshToken } from './openCodeAuthState';

describe('probeOpenAiCodexOauthRefreshToken', () => {
  const previousTimeout = process.env.HAPPIER_OPENCODE_OAUTH_REFRESH_TOKEN_PROBE_TIMEOUT_MS;

  afterEach(() => {
    if (typeof previousTimeout === 'string') {
      process.env.HAPPIER_OPENCODE_OAUTH_REFRESH_TOKEN_PROBE_TIMEOUT_MS = previousTimeout;
    } else {
      delete process.env.HAPPIER_OPENCODE_OAUTH_REFRESH_TOKEN_PROBE_TIMEOUT_MS;
    }
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('returns unknown when the token probe times out', async () => {
    vi.useFakeTimers();
    // Overrides are floored at TIMEOUT_FLOOR_MS (Eric, 2026-12-09: timeouts are at least 60 s).
    process.env.HAPPIER_OPENCODE_OAUTH_REFRESH_TOKEN_PROBE_TIMEOUT_MS = '25';
    const fetchMock = vi.fn((_input: unknown, init?: RequestInit) => new Promise<Response>((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => {
        reject(new Error('aborted'));
      }, { once: true });
    }));
    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch);

    const probe = probeOpenAiCodexOauthRefreshToken('refresh-token');
    await vi.advanceTimersByTimeAsync(59_999);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    await expect(probe).resolves.toBe('unknown');
  });

  it('clears pending timeout handles after a successful probe', async () => {
    vi.useFakeTimers();
    process.env.HAPPIER_OPENCODE_OAUTH_REFRESH_TOKEN_PROBE_TIMEOUT_MS = '25';
    const fetchMock = vi.fn(async () => new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch);

    await expect(probeOpenAiCodexOauthRefreshToken('refresh-token')).resolves.toBe('valid');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });
});
