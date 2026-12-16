import { AbortedExeption } from "./aborted";
import { delay } from "./delay";
import { warn } from "../logging/log";

// The first retry delay.
const DEFAULT_BACKOFF_MIN_DELAY_MS = 250;
// Eric, 2026-12-09: a retry loop backs off so that retries never multiply load. Was 10 s, and the failure
// count never grew, so every retry came about 250 ms after the last failure; the delay now doubles to 60 s.
const DEFAULT_BACKOFF_MAX_DELAY_MS = 60_000;
// Each delay is drawn within this fraction of its step, so loops that failed together do not retry together.
const DEFAULT_BACKOFF_JITTER_FACTOR = 0.5;

function exponentialRandomizedBackoffDelay(failureCount: number, minDelay: number, maxDelay: number, factor: number) {
    const exponentialDelay = Math.min(maxDelay, minDelay * Math.pow(2, failureCount));
    const jitterRange = exponentialDelay * factor;
    const randomJitter = (Math.random() * 2 - 1) * jitterRange;
    const delayWithJitter = exponentialDelay + randomJitter;
    return Math.floor(Math.max(minDelay, Math.min(maxDelay, delayWithJitter)));
}

type BackoffFunc = <T>(callback: () => Promise<T>, signal?: AbortSignal) => Promise<T>;

/**
 * Retries `callback` until it succeeds or `signal` aborts, waiting longer after each failure.
 * It has no bound on attempts: its one caller is `forever`, whose background loops must keep running;
 * the growing delay is what keeps a failing dependency from being hit more than once a minute.
 * The count lives in one call: `forever` makes one call per iteration, so a success ends the failures.
 */
export function createBackoff(
    opts?: {
        minDelay?: number,
        maxDelay?: number,
        factor?: number
    }): BackoffFunc {
    return async <T>(callback: () => Promise<T>, signal?: AbortSignal): Promise<T> => {
        let currentFailureCount = 0;
        const minDelay = opts && opts.minDelay !== undefined ? opts.minDelay : DEFAULT_BACKOFF_MIN_DELAY_MS;
        const maxDelay = opts && opts.maxDelay !== undefined ? opts.maxDelay : DEFAULT_BACKOFF_MAX_DELAY_MS;
        const factor = opts && opts.factor !== undefined ? opts.factor : DEFAULT_BACKOFF_JITTER_FACTOR;
        while (true) {
            try {
                return await callback();
            } catch (e: any) {
                // Check if error is due to abort
                if (AbortedExeption.isAborted(e)) {
                    throw e;
                }
                warn(e);
                let waitForRequest = exponentialRandomizedBackoffDelay(currentFailureCount, minDelay, maxDelay, factor);
                currentFailureCount += 1;
                await delay(waitForRequest, signal);
            }
        }
    };
}

export let backoff = createBackoff();
