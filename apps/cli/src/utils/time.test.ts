import { afterEach, expect, it, vi } from 'vitest';

import { createBackoff, DEFAULT_BACKOFF_MAX_DELAY_MS, DEFAULT_BACKOFF_MAX_FAILURE_COUNT } from './time';

afterEach(() => { vi.useRealTimers(); });

it('keeps a server retry floor beyond the native timer ceiling without an early request', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setTimeout', 'clearTimeout'] });
    const serverDelayMs = 2_147_483_647 + 60_000;
    const unavailable = Object.assign(new Error('synthetic permission read unavailable'), { retryAfterMs: serverDelayMs });
    const read = vi.fn(async () => {
        if (read.mock.calls.length === 1) throw unavailable;
        return 'authoritative response';
    });
    const retry = createBackoff({ retryAfterMs: (error) => error === unavailable ? unavailable.retryAfterMs : undefined });
    const response = retry(read);
    try {
        await vi.advanceTimersByTimeAsync(serverDelayMs - 1);
        expect(read).toHaveBeenCalledTimes(1);
        await vi.advanceTimersByTimeAsync(1);
        await expect(response).resolves.toBe('authoritative response');
        expect(read).toHaveBeenCalledTimes(2);
    } finally {
        await vi.runAllTimersAsync();
        await response;
    }
});

it('grows the default retry delay exponentially and stops after the default attempt bound', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setTimeout', 'clearTimeout'] });
    vi.spyOn(Math, 'random').mockReturnValue(1);
    const failure = new Error('synthetic transient failure');
    const startedAt: number[] = [];
    const read = vi.fn(async () => {
        startedAt.push(Date.now());
        throw failure;
    });
    const response = createBackoff()(read);
    const settled = response.catch((error: unknown) => error);
    await vi.runAllTimersAsync();
    await expect(settled).resolves.toBe(failure);
    expect(read).toHaveBeenCalledTimes(DEFAULT_BACKOFF_MAX_FAILURE_COUNT);
    const gaps = startedAt.slice(1).map((at, index) => at - startedAt[index]!);
    expect(gaps).toEqual([250, 500, 1_000, 2_000, 4_000, 8_000, 16_000]);
    vi.restoreAllMocks();
});

it('caps a long retry run at the back-off ceiling', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setTimeout', 'clearTimeout'] });
    vi.spyOn(Math, 'random').mockReturnValue(1);
    const startedAt: number[] = [];
    const read = vi.fn(async () => {
        startedAt.push(Date.now());
        if (read.mock.calls.length < 12) throw new Error('synthetic transient failure');
        return 'done';
    });
    const response = createBackoff({ maxFailureCount: 20 })(read);
    await vi.runAllTimersAsync();
    await expect(response).resolves.toBe('done');
    const gaps = startedAt.slice(1).map((at, index) => at - startedAt[index]!);
    expect(Math.max(...gaps)).toBe(DEFAULT_BACKOFF_MAX_DELAY_MS);
    expect(gaps.slice(-3)).toEqual([DEFAULT_BACKOFF_MAX_DELAY_MS, DEFAULT_BACKOFF_MAX_DELAY_MS, DEFAULT_BACKOFF_MAX_DELAY_MS]);
    vi.restoreAllMocks();
});
