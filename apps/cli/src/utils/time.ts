import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

export async function delay(ms: number): Promise<void> {
    return new Promise<void>(resolve => setTimeout(resolve, ms));
}

/**
 * Like {@link delay}, but calls `.unref()` on the timer so it does not keep
 * the Node.js event loop alive.  Useful in daemon/shutdown code paths where a
 * pending timer should not prevent process exit.
 */
export function delayUnref(ms: number): Promise<void> {
    return new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, ms);
        timer.unref?.();
    });
}

/**
 * Like {@link delayUnref}, but additionally resolves early (without throwing) when the given
 * signal aborts. For poll loops that re-check their abort/dispose state after every wait: the
 * pending timer neither keeps the event loop alive nor outlives an aborted session.
 */
export function delayUnrefAbortable(ms: number, abortSignal: AbortSignal): Promise<void> {
    if (abortSignal.aborted) return Promise.resolve();
    return new Promise<void>((resolve) => {
        const onAbort = () => {
            clearTimeout(timer);
            resolve();
        };
        const timer = setTimeout(() => {
            abortSignal.removeEventListener('abort', onAbort);
            resolve();
        }, ms);
        timer.unref?.();
        abortSignal.addEventListener('abort', onAbort, { once: true });
    });
}

export function exponentialBackoffDelay(currentFailureCount: number, minDelay: number, maxDelay: number, maxFailureCount: number) {
    const safeMaxFailureCount = Number.isFinite(maxFailureCount) ? Math.max(maxFailureCount, 1) : 50;
    const clampedFailureCount = Math.min(Math.max(currentFailureCount, 0), safeMaxFailureCount);
    const maxDelayRet = minDelay + ((maxDelay - minDelay) / safeMaxFailureCount) * clampedFailureCount;
    const jittered = Math.random() * maxDelayRet;
    return Math.max(minDelay, Math.round(jittered));
}

const MAX_BACKOFF_TIMER_DELAY_MS = 2_147_483_647;

/** First retry delay of {@link createBackoff} when the caller names none; each later failure doubles it. */
export const DEFAULT_BACKOFF_MIN_DELAY_MS = 250;
/**
 * Ceiling of a {@link createBackoff} retry delay when the caller names none.
 * Eric, 2026-12-09: timeouts are at least 60 s, and retries must never multiply load ("things that ... time out and then retry").
 * Was 1 s with a linear ramp, so a failing dependency was retried about once a second; the delay now doubles up to TIMEOUT_FLOOR_MS.
 */
export const DEFAULT_BACKOFF_MAX_DELAY_MS = TIMEOUT_FLOOR_MS;
/** Attempts (the first one included) before {@link createBackoff} gives up when the caller names none. */
export const DEFAULT_BACKOFF_MAX_FAILURE_COUNT = 8;
/** Exponent cap so that the doubling never overflows to Infinity or NaN. */
const MAX_BACKOFF_DOUBLINGS = 52;

/**
 * Full-jitter exponential delay: the upper bound starts at `minDelay` on the first failure, doubles with each
 * further failure and never exceeds `maxDelay`; the delay is uniform below that bound and never under `minDelay`.
 */
export function cappedExponentialJitterDelay(currentFailureCount: number, minDelay: number, maxDelay: number): number {
    const doublings = Math.min(Math.max(currentFailureCount - 1, 0), MAX_BACKOFF_DOUBLINGS);
    const upper = Math.min(maxDelay, minDelay * 2 ** doublings);
    return Math.max(minDelay, Math.round(Math.random() * upper));
}

export type BackoffFunc = <T>(callback: () => Promise<T>) => Promise<T>;

export function createBackoff(
    opts?: {
        onError?: (e: any, failuresCount: number) => void,
        shouldRetry?: (e: any, failuresCount: number) => boolean,
        minDelay?: number,
        maxDelay?: number,
        maxFailureCount?: number,
        /** Optional server floor for this failed attempt; never capped by local jitter. */
        retryAfterMs?: (error: unknown) => number | undefined
    }): BackoffFunc {
    return async <T>(callback: () => Promise<T>): Promise<T> => {
        let currentFailureCount = 0;
        let serverNotBeforeMs = 0;
        const minDelay = opts && opts.minDelay !== undefined ? opts.minDelay : DEFAULT_BACKOFF_MIN_DELAY_MS;
        const maxDelay = opts && opts.maxDelay !== undefined ? opts.maxDelay : DEFAULT_BACKOFF_MAX_DELAY_MS;
        const maxFailureCount = opts && opts.maxFailureCount !== undefined ? opts.maxFailureCount : DEFAULT_BACKOFF_MAX_FAILURE_COUNT;
        const shouldRetry = opts && opts.shouldRetry
            ? opts.shouldRetry
            : (e: any) => {
                if (e && typeof e === 'object') {
                    if ((e as any).retryable === false) {
                        return false;
                    }
                    if (typeof (e as any).canTryAgain === 'boolean' && (e as any).canTryAgain === false) {
                        return false;
                    }
                }
                return true;
            };
        while (true) {
            // A bounded timer wake cannot waive a longer server floor.
            const serverRemainingMs = serverNotBeforeMs - Date.now();
            if (serverRemainingMs > 0) {
                await delay(Math.min(MAX_BACKOFF_TIMER_DELAY_MS, serverRemainingMs));
                continue;
            }
            try {
                return await callback();
            } catch (e) {
                currentFailureCount++;
                if (!shouldRetry(e, currentFailureCount)) {
                    throw e;
                }
                if (currentFailureCount >= maxFailureCount) {
                    throw e;
                }
                if (opts && opts.onError) {
                    opts.onError(e, currentFailureCount);
                }
                const localDelay = cappedExponentialJitterDelay(currentFailureCount, minDelay, maxDelay);
                const retryAfterMs = opts?.retryAfterMs?.(e);
                const serverDelay = typeof retryAfterMs === 'number' && Number.isFinite(retryAfterMs)
                    ? Math.max(0, Math.ceil(retryAfterMs))
                    : 0;
                if (serverDelay > 0) serverNotBeforeMs = Math.max(serverNotBeforeMs, Date.now() + serverDelay);
                const waitForRequest = Math.max(localDelay, serverDelay);
                await delay(serverDelay > MAX_BACKOFF_TIMER_DELAY_MS ? MAX_BACKOFF_TIMER_DELAY_MS : waitForRequest);
            }
        }
    };
}

export let backoff = createBackoff();
