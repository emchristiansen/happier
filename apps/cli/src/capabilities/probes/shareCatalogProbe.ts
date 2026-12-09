import type { CapabilitiesInvokeResponse } from '@/capabilities/types';
import {
    catalogRequestClock,
    type CatalogProbeLifecycle,
    type DiscoveryLifetime,
    type NativeCatalogCleanup,
    type RegisterNativeCatalogCleanup,
} from './catalogProbeLifecycle';

/**
 * The shared-discovery primitive. A discovery's lifetime is the latest deadline among its live
 * waiters: a joining waiter extends it, and it ends at that deadline or when the last waiter leaves,
 * whichever comes first. The discovery receives only that lifetime, so every operation it drives
 * takes its deadline from the waiters and never from a default of its own.
 */
type DiscoveryOperation = {
    controller: AbortController;
    promise: Promise<CapabilitiesInvokeResponse>;
    waiters: number;
    deadlineAt: number;
    cancelDeadline: () => void;
    cleanup: NativeCatalogCleanup | null;
};

type RunDiscovery = (
    lifetime: DiscoveryLifetime,
    registerCleanup?: RegisterNativeCatalogCleanup,
) => Promise<CapabilitiesInvokeResponse>;

// Only share an active launch. The composer lifecycle owns its settled catalog snapshot.
const catalogProbeRequests = new Map<string, DiscoveryOperation>();

function startDiscovery(run: RunDiscovery, onSettled: (operation: DiscoveryOperation) => void): DiscoveryOperation {
    const controller = new AbortController();
    const operation: DiscoveryOperation = {
        controller,
        waiters: 0,
        deadlineAt: Number.NEGATIVE_INFINITY,
        cancelDeadline: () => undefined,
        cleanup: null,
        promise: Promise.resolve().then(() => run(
            { signal: controller.signal },
            (cleanup) => { operation.cleanup = cleanup; },
        )),
    };
    void operation.promise.finally(() => {
        operation.cancelDeadline();
        onSettled(operation);
    }).catch(() => undefined);
    return operation;
}

/** A waiter whose deadline is later than the lifetime's moves the lifetime's end to its own. */
function extendLifetime(operation: DiscoveryOperation, deadlineAt: number): void {
    if (deadlineAt <= operation.deadlineAt) return;
    operation.cancelDeadline();
    operation.deadlineAt = deadlineAt;
    operation.cancelDeadline = catalogRequestClock.schedule(
        () => operation.controller.abort(new Error('Native catalog probe timed out')),
        Math.max(0, deadlineAt - catalogRequestClock.now()),
    );
}

async function awaitDiscovery(
    operation: DiscoveryOperation,
    waiter: Required<CatalogProbeLifecycle>,
    onLastWaiterLeft: () => void,
    registerCleanup?: RegisterNativeCatalogCleanup,
): Promise<CapabilitiesInvokeResponse> {
    registerCleanup?.(() => operation.controller.signal.aborted ? operation.cleanup?.() : undefined);
    operation.waiters += 1;
    extendLifetime(operation, waiter.deadlineAt);
    let released = false;
    const release = () => {
        if (released) return;
        released = true;
        operation.waiters -= 1;
        if (operation.waiters === 0) {
            onLastWaiterLeft();
            operation.cancelDeadline();
            operation.controller.abort(waiter.signal.reason);
        }
    };
    waiter.signal.addEventListener('abort', release, { once: true });
    try {
        return await operation.promise;
    } finally {
        waiter.signal.removeEventListener('abort', release);
        release();
    }
}

/** Join the live discovery for `key`, or start one, and wait for its reply within this waiter's deadline. */
export async function shareCatalogProbe(
    key: string,
    waiter: Required<CatalogProbeLifecycle>,
    run: RunDiscovery,
    registerCleanup?: RegisterNativeCatalogCleanup,
): Promise<CapabilitiesInvokeResponse> {
    waiter.signal.throwIfAborted();
    let operation = catalogProbeRequests.get(key);
    if (operation?.controller.signal.aborted) operation = undefined;
    if (!operation) {
        operation = startDiscovery(run, (settled) => {
            if (catalogProbeRequests.get(key) === settled) catalogProbeRequests.delete(key);
        });
        catalogProbeRequests.set(key, operation);
    }
    const shared = operation;
    return await awaitDiscovery(shared, waiter, () => {
        if (catalogProbeRequests.get(key) === shared) catalogProbeRequests.delete(key);
    }, registerCleanup);
}

/** A discovery no later waiter may join (a cache bypass): the same lifetime, with one waiter. */
export async function runPrivateCatalogProbe(
    waiter: Required<CatalogProbeLifecycle>,
    run: RunDiscovery,
    registerCleanup?: RegisterNativeCatalogCleanup,
): Promise<CapabilitiesInvokeResponse> {
    waiter.signal.throwIfAborted();
    return await awaitDiscovery(startDiscovery(run, () => undefined), waiter, () => undefined, registerCleanup);
}
