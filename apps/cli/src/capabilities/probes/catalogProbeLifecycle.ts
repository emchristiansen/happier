export type CatalogProbeLifecycle = Readonly<{
  timeoutMs: number;
  deadlineAt?: number;
  signal?: AbortSignal;
}>;

/** A coalesced discovery is cancelled by its last waiter. */
export type CatalogDiscoveryLifecycle = CatalogProbeLifecycle | Readonly<{
  signal: AbortSignal;
  timeoutMs?: undefined;
  deadlineAt?: undefined;
}>;

export function discoveryBudgetMs(params: CatalogDiscoveryLifecycle): number | undefined {
  params.signal?.throwIfAborted();
  return params.timeoutMs === undefined ? undefined : remainingCatalogProbeMs(params);
}

export async function withDiscoveryLifecycle<T>(
  params: CatalogDiscoveryLifecycle,
  run: (lifecycle: CatalogDiscoveryLifecycle & { signal: AbortSignal }) => Promise<T>,
  cleanup: NativeCatalogCleanup,
): Promise<T> {
  if (params.timeoutMs !== undefined) return withCatalogProbeLifecycle(params, run, cleanup);
  try {
    params.signal.throwIfAborted();
    return await run(params);
  } finally {
    await cleanup();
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
