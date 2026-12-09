export type CatalogProbeLifecycle = Readonly<{
  timeoutMs: number;
  deadlineAt?: number;
  signal?: AbortSignal;
}>;

/**
 * What a discovery is handed: one caller's own budget, or the lifetime of a shared discovery
 * (`shareCatalogProbe`), whose signal ends at the latest deadline among its live waiters or when
 * the last of them leaves.
 */
export type CatalogDiscoveryLifecycle = CatalogProbeLifecycle | DiscoveryLifetime;

/**
 * The one deadline of a running discovery. Every operation the discovery drives (server or
 * session start, initialization, HTTP and native RPC calls, skills/list, command discovery)
 * stops when this signal aborts and applies no timer of its own.
 */
export type DiscoveryLifetime = Readonly<{
  signal: AbortSignal;
  timeoutMs?: undefined;
  deadlineAt?: undefined;
}>;

/** Throw if the discovery may no longer run: its lifetime ended or its own budget is spent. */
export function assertDiscoveryLive(params: CatalogDiscoveryLifecycle): void {
  if (params.timeoutMs === undefined) params.signal.throwIfAborted();
  else remainingCatalogProbeMs(params);
}

/** The error a discovery ends with when its lifetime ends before the provider replies. */
export function discoveryLifetimeEnded(lifetime: DiscoveryLifetime): Error {
  const reason: unknown = lifetime.signal.reason;
  return reason instanceof Error ? reason : new Error('Native catalog discovery was cancelled');
}

/** Turn either kind of lifecycle into one lifetime, run the discovery under it and clean up after. */
export async function withDiscoveryLifecycle<T>(
  params: CatalogDiscoveryLifecycle,
  run: (lifetime: DiscoveryLifetime) => Promise<T>,
  cleanup?: NativeCatalogCleanup,
): Promise<T> {
  if (params.timeoutMs !== undefined) {
    return withCatalogProbeLifecycle(params, ({ signal }) => run({ signal }), cleanup);
  }
  const lifetime: DiscoveryLifetime = { signal: params.signal };
  let stop: (() => void) | undefined;
  try {
    lifetime.signal.throwIfAborted();
    const ended = new Promise<never>((_, reject) => {
      stop = () => reject(discoveryLifetimeEnded(lifetime));
      lifetime.signal.addEventListener('abort', stop, { once: true });
    });
    return await Promise.race([run(lifetime), ended]);
  } finally {
    if (stop) lifetime.signal.removeEventListener('abort', stop);
    await cleanup?.();
  }
}

export type NativeCatalogCleanup = () => Promise<void> | void;
export type RegisterNativeCatalogCleanup = (cleanup: NativeCatalogCleanup) => void;

// RPC deadlines use their own clock, independent of provider startup and shutdown.
export const catalogRequestClock = {
  now: () => Date.now(),
  schedule: (expire: () => void, delay: number) => {
    const timer = setTimeout(expire, delay);
    return () => clearTimeout(timer);
  },
};

export function remainingCatalogProbeMs(params: CatalogProbeLifecycle): number {
  params.signal?.throwIfAborted();
  const remainingMs = params.deadlineAt === undefined ? params.timeoutMs : params.deadlineAt - catalogRequestClock.now();
  if (!Number.isFinite(remainingMs) || remainingMs <= 0) throw new Error('Native catalog probe timed out');
  return remainingMs;
}

/** Each phase consumes the same containing deadline; preparation never grants a new budget. */
export async function withCatalogProbeLifecycle<T>(
  params: CatalogProbeLifecycle,
  run: (lifecycle: Required<CatalogProbeLifecycle>) => Promise<T>,
  cleanup?: () => Promise<void> | void,
): Promise<T> {
  const controller = new AbortController();
  const deadlineAt = params.deadlineAt ?? catalogRequestClock.now() + params.timeoutMs;
  const onAbort = () => controller.abort(params.signal?.reason);
  params.signal?.addEventListener('abort', onAbort, { once: true });
  if (params.signal?.aborted) onAbort();
  let cancelDeadline: (() => void) | undefined;
  let stop: (() => void) | undefined;
  try {
    const timeoutMs = remainingCatalogProbeMs({ ...params, deadlineAt, signal: controller.signal });
    const stopped = new Promise<never>((_, reject) => {
      stop = () => reject(controller.signal.reason);
      controller.signal.addEventListener('abort', stop, { once: true });
      cancelDeadline = catalogRequestClock.schedule(() => controller.abort(new Error('Native catalog probe timed out')), timeoutMs);
    });
    return await Promise.race([run({ timeoutMs, deadlineAt, signal: controller.signal }), stopped]);
  } finally {
    cancelDeadline?.();
    if (stop) controller.signal.removeEventListener('abort', stop);
    params.signal?.removeEventListener('abort', onAbort);
    controller.abort();
    await cleanup?.();
  }
}
