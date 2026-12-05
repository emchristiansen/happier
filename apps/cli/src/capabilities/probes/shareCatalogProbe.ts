import type { CapabilitiesInvokeResponse } from '@/capabilities/types';
import type { CatalogProbeLifecycle, NativeCatalogCleanup, RegisterNativeCatalogCleanup } from './catalogProbeLifecycle';

// Only share an active launch. The composer lifecycle owns its settled catalog snapshot.
type CatalogProbeOperation = {
    controller: AbortController;
    promise: Promise<CapabilitiesInvokeResponse>;
    waiters: number;
    cleanup: NativeCatalogCleanup | null;
};
const catalogProbeRequests = new Map<string, CatalogProbeOperation>();

export async function shareCatalogProbe(
    key: string,
    lifecycle: Required<CatalogProbeLifecycle>,
    run: (lifecycle: { signal: AbortSignal }, registerCleanup?: RegisterNativeCatalogCleanup) => Promise<CapabilitiesInvokeResponse>,
    registerCleanup?: RegisterNativeCatalogCleanup,
): Promise<CapabilitiesInvokeResponse> {
    lifecycle.signal.throwIfAborted();
    let operation = catalogProbeRequests.get(key);
    if (operation?.controller.signal.aborted) operation = undefined;
    if (!operation) {
        const controller = new AbortController();
        const created: CatalogProbeOperation = {
            controller,
            waiters: 0,
            cleanup: null,
            promise: Promise.resolve().then(() => run(
                { signal: controller.signal },
                (cleanup) => { created.cleanup = cleanup; },
            )),
        };
        operation = created;
        catalogProbeRequests.set(key, created);
        void created.promise.finally(() => {
            if (catalogProbeRequests.get(key) === created) catalogProbeRequests.delete(key);
        }).catch(() => undefined);
    }
    const shared = operation;
    registerCleanup?.(() => shared.controller.signal.aborted ? shared.cleanup?.() : undefined);
    shared.waiters += 1;
    let released = false;
    const release = () => {
        if (released) return;
        released = true;
        shared.waiters -= 1;
        if (shared.waiters === 0) {
            if (catalogProbeRequests.get(key) === shared) catalogProbeRequests.delete(key);
            shared.controller.abort(lifecycle.signal.reason);
        }
    };
    lifecycle.signal.addEventListener('abort', release, { once: true });
    try {
        return await shared.promise;
    } finally {
        lifecycle.signal.removeEventListener('abort', release);
        release();
    }
}
