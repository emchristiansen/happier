import { afterEach, describe, expect, it, vi } from 'vitest';

const watchCalls: number[] = [];

vi.mock('node:fs/promises', async (importOriginal) => {
  const actual = await importOriginal<typeof import('node:fs/promises')>();
  return {
    ...actual,
    stat: vi.fn(async () => ({})),
    watch: vi.fn(() => {
      watchCalls.push(Date.now());
      throw Object.assign(new Error('synthetic watch failure'), { code: 'EMFILE' });
    }),
  };
});

import { logger } from '@/ui/logger';
import { startFileWatcher } from './startFileWatcher';

describe('startFileWatcher restart back-off', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    watchCalls.length = 0;
  });

  it('doubles the restart delay after each consecutive failure and stops after the bound', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setTimeout', 'clearTimeout'] });
    vi.spyOn(Math, 'random').mockReturnValue(1);
    vi.spyOn(logger, 'debug').mockImplementation(() => undefined);
    let calls = 0;

    const stop = startFileWatcher('/synthetic/dir/file.output', () => {
      calls += 1;
    });
    await vi.advanceTimersByTimeAsync(10 * 60_000);

    const gaps = watchCalls.slice(1).map((at, index) => at - watchCalls[index]!);
    expect(watchCalls).toHaveLength(8);
    expect(gaps).toEqual([1_000, 2_000, 4_000, 8_000, 16_000, 32_000, 60_000]);
    expect(calls).toBe(8);

    await vi.advanceTimersByTimeAsync(10 * 60_000);
    expect(watchCalls).toHaveLength(8);
    await stop();
  });
});
