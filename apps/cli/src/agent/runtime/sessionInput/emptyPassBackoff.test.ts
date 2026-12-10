import { describe, expect, it } from 'vitest';

import {
    EMPTY_PASS_BACKOFF_BASE_MS,
    EMPTY_PASS_BACKOFF_MAX_MS,
    EMPTY_PASS_STORM_THRESHOLD,
    EmptyPassBackoff,
} from './emptyPassBackoff';

describe('EmptyPassBackoff', () => {
    it('pauses only past the storm threshold, doubling up to the cap, and resets on a real change', () => {
        const backoff = new EmptyPassBackoff(() => 1);
        const delays = Array.from({ length: EMPTY_PASS_STORM_THRESHOLD + 7 }, () => backoff.nextDelayMs());
        expect(delays.slice(0, EMPTY_PASS_STORM_THRESHOLD)).toEqual(Array(EMPTY_PASS_STORM_THRESHOLD).fill(0));
        expect(delays.slice(EMPTY_PASS_STORM_THRESHOLD)).toEqual([50, 100, 200, 400, 800, 1_000, 1_000]);
        expect(delays[EMPTY_PASS_STORM_THRESHOLD]).toBe(EMPTY_PASS_BACKOFF_BASE_MS);
        expect(Math.max(...delays)).toBe(EMPTY_PASS_BACKOFF_MAX_MS);
        backoff.reset();
        expect(backoff.nextDelayMs()).toBe(0);
    });

    it('jitters each pause to between half and all of its step', () => {
        const low = new EmptyPassBackoff(() => 0);
        const lowDelays = Array.from({ length: EMPTY_PASS_STORM_THRESHOLD + 1 }, () => low.nextDelayMs());
        expect(lowDelays[EMPTY_PASS_STORM_THRESHOLD]).toBe(EMPTY_PASS_BACKOFF_BASE_MS / 2);
    });
});
