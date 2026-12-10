import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

// Eric, 2026-12-09: timeouts are at least 60 s, and a retry loop is bounded and backs off so retries never multiply load.
// Was base 1_000 ms doubling to a 30_000 ms cap, unjittered, with no attempt limit: a failing server got a sync every
// 30 s for ever. The delay now grows to the 60 s floor with equal jitter, and retained failed work is dropped after
// DEFAULT_PROJECTION_RETRY_MAX_ATTEMPTS consecutive failures (up to about 7 minutes of back-off plus the attempts
// themselves); the next live signal, connect or reconnect schedules fresh work. Twelve matches the session-mutation
// outbox bound (api/session/mutations/sessionMutationBackoff.ts). Re-measure the server's recovery time before changing.
const DEFAULT_PROJECTION_RETRY_BASE_DELAY_MS = 1_000;
const DEFAULT_PROJECTION_RETRY_MAX_DELAY_MS = TIMEOUT_FLOOR_MS;
const DEFAULT_PROJECTION_RETRY_MAX_ATTEMPTS = 12;

export type ProjectionRetryAttemptsExhausted = Readonly<{ attempts: number; error: unknown }>;

type ProjectionWork = (signal: AbortSignal) => Promise<void>;

export type ConnectedServicesProjectionRetryScheduler = Readonly<{
  schedule(work: ProjectionWork, options?: Readonly<{ runImmediately?: boolean }>): void;
  cancel(): void;
  close(): void;
  waitForIdle(): Promise<void>;
  hasPendingWork(): boolean;
}>;

export function createConnectedServicesProjectionRetryScheduler(options: Readonly<{
  baseDelayMs?: number;
  maxDelayMs?: number;
  maxAttempts?: number;
  random?: () => number;
  onAttemptsExhausted?: (event: ProjectionRetryAttemptsExhausted) => void;
  setTimer?: (callback: () => void, delayMs: number) => ReturnType<typeof setTimeout>;
  clearTimer?: (timer: ReturnType<typeof setTimeout>) => void;
}> = {}): ConnectedServicesProjectionRetryScheduler {
  const baseDelayMs = Math.max(1, Math.trunc(options.baseDelayMs ?? DEFAULT_PROJECTION_RETRY_BASE_DELAY_MS));
  const maxDelayMs = Math.max(baseDelayMs, Math.trunc(options.maxDelayMs ?? DEFAULT_PROJECTION_RETRY_MAX_DELAY_MS));
  const maxAttempts = Math.max(1, Math.trunc(options.maxAttempts ?? DEFAULT_PROJECTION_RETRY_MAX_ATTEMPTS));
  const random = options.random ?? Math.random;
  const setTimer = options.setTimer ?? ((callback, delayMs) => setTimeout(callback, delayMs));
  const clearTimer = options.clearTimer ?? ((timer) => clearTimeout(timer));
  let timer: ReturnType<typeof setTimeout> | null = null;
  let immediateRunQueued = false;
  let inFlight: Readonly<{
    epoch: number;
    controller: AbortController;
    promise: Promise<void>;
  }> | null = null;
  let attempt = 0;
  let epoch = 0;
  let latestWork: ProjectionWork | null = null;
  let latestWorkRunsImmediately = false;
  let closed = false;
  const idleWaiters = new Set<() => void>();

  const hasPendingWork = (): boolean => (
    timer !== null || immediateRunQueued || inFlight !== null || latestWork !== null
  );

  const resolveIdleWaiters = (): void => {
    if (hasPendingWork()) return;
    for (const resolve of idleWaiters) resolve();
    idleWaiters.clear();
  };

  const runLatest = (): void => {
    immediateRunQueued = false;
    if (inFlight || !latestWork) {
      resolveIdleWaiters();
      return;
    }

    const work = latestWork;
    latestWork = null;
    latestWorkRunsImmediately = false;
    const capturedEpoch = epoch;
    const controller = new AbortController();
    const promise = Promise.resolve().then(async () => await work(controller.signal));
    const currentRun = { epoch: capturedEpoch, controller, promise } as const;
    inFlight = currentRun;

    void promise.then(() => {
      if (capturedEpoch === epoch) attempt = 0;
    }).catch((error: unknown) => {
      if (capturedEpoch !== epoch || controller.signal.aborted) return;
      attempt += 1;
      if (attempt >= maxAttempts) {
        // Give up on the failed work; newer work scheduled meanwhile is a fresh trigger and starts a new count.
        const attempts = attempt;
        attempt = 0;
        latestWorkRunsImmediately = false;
        options.onAttemptsExhausted?.({ attempts, error });
        return;
      }
      if (!latestWork) latestWork = work;
      latestWorkRunsImmediately = false;
    }).finally(() => {
      if (inFlight === currentRun) inFlight = null;
      arm();
      resolveIdleWaiters();
    });
  };

  const arm = (): void => {
    if (closed || timer || immediateRunQueued || inFlight || !latestWork) return;
    if (latestWorkRunsImmediately && attempt === 0) {
      immediateRunQueued = true;
      queueMicrotask(runLatest);
      return;
    }
    const cappedDelayMs = Math.min(maxDelayMs, baseDelayMs * (2 ** Math.min(attempt, 20)));
    // Equal jitter: somewhere in the upper half of the capped delay, so many clients do not retry in step.
    const delayMs = Math.max(1, Math.trunc((cappedDelayMs / 2) + (random() * (cappedDelayMs / 2))));
    const capturedEpoch = epoch;
    timer = setTimer(() => {
      timer = null;
      if (capturedEpoch !== epoch) {
        resolveIdleWaiters();
        return;
      }
      runLatest();
    }, delayMs);
    timer.unref?.();
  };

  return Object.freeze({
    schedule(work, scheduleOptions): void {
      if (closed) return;
      latestWork = work;
      latestWorkRunsImmediately ||= scheduleOptions?.runImmediately === true;
      arm();
    },
    cancel(): void {
      epoch += 1;
      if (timer) clearTimer(timer);
      timer = null;
      immediateRunQueued = false;
      latestWork = null;
      latestWorkRunsImmediately = false;
      attempt = 0;
      inFlight?.controller.abort();
      resolveIdleWaiters();
    },
    close(): void {
      closed = true;
      epoch += 1;
      if (timer) clearTimer(timer);
      timer = null;
      immediateRunQueued = false;
      latestWork = null;
      latestWorkRunsImmediately = false;
      attempt = 0;
      inFlight?.controller.abort();
      resolveIdleWaiters();
    },
    waitForIdle(): Promise<void> {
      if (!hasPendingWork()) return Promise.resolve();
      return new Promise((resolve) => idleWaiters.add(resolve));
    },
    hasPendingWork,
  });
}
