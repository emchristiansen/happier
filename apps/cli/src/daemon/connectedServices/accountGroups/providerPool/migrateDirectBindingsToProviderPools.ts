/**
 * One-off development repair: sessions bound directly to a single account before every session was
 * bound to its provider's pool are rebound to that pool. Not a compatibility shim: once no tracked
 * session carries a direct binding, this repair finds nothing to do.
 *
 * A tracked session's binding is read from two copies: `tracked.spawnOptions.connectedServices`
 * (persisted in the session marker's respawn descriptor) and the session metadata the daemon holds
 * (`tracked.happySessionMetadataFromLocalWebhook.connectedServices`), which per-session recovery
 * prefers (readPerSessionSessionBinding). Both are rewritten here, and the session's bindings stored on
 * the server (the copy the metadata mirrors, which the runner's next webhook brings back) are
 * rewritten too, so the repair is durable and not only in the daemon's memory.
 *
 * Each session is rewritten under its switch lock, from the copy current inside the lock, so a
 * switch, failover or restart that changed the binding meanwhile is never overwritten. The pool
 * lookups are made once per service for the whole pass, before any lock is taken.
 */

import type { ConnectedServiceAuthGroupV1, ConnectedServiceBindingsV1, ConnectedServiceId } from '@happier-dev/protocol';

import type { TrackedSession } from '@/daemon/types';

import {
  bindConnectedServicesToProviderPools,
  ConnectedServiceProviderPoolError,
  listDirectConnectedServiceBindings,
  type ListProviderPools,
} from './providerPool';

export type DirectBindingPoolMigrationOutcome =
  | Readonly<{ kind: 'rebound'; sessionId: string | null; pid: number; rewrittenServiceIds: readonly string[] }>
  | Readonly<{ kind: 'refused'; sessionId: string | null; pid: number; error: ConnectedServiceProviderPoolError }>;

/** Runs `operation` holding the session's switch lock (ConnectedServiceSessionAuthSwitchLockRegistry.runExclusive). */
export type RunExclusiveForSession = <T>(sessionId: string, operation: () => Promise<T>) => Promise<T>;

export async function migrateDirectBindingsToProviderPools(input: Readonly<{
  sessions: ReadonlyArray<TrackedSession>;
  listConnectedServiceAuthGroups: ListProviderPools;
  runExclusiveForSession: RunExclusiveForSession;
  /** Persists the rewritten spawn options (the session marker's respawn descriptor). */
  persistSpawnOptions: (tracked: TrackedSession) => Promise<void>;
  /** Persists a session's rewritten bindings to its server-stored metadata. */
  persistSessionBindings: (input: Readonly<{ sessionId: string; bindings: ConnectedServiceBindingsV1 }>) => Promise<void>;
  /** Re-registers the tracked sessions' runtime targets after at least one binding changed. */
  registerCurrentTargets: () => void;
}>): Promise<ReadonlyArray<DirectBindingPoolMigrationOutcome>> {
  const poolsByServiceId = new Map<ConnectedServiceId, Promise<readonly ConnectedServiceAuthGroupV1[]>>();
  const cachedPools: ListProviderPools = (lookup) => {
    const cached = poolsByServiceId.get(lookup.serviceId);
    if (cached) return cached;
    const read = input.listConnectedServiceAuthGroups(lookup);
    poolsByServiceId.set(lookup.serviceId, read);
    return read;
  };

  const outcomes: DirectBindingPoolMigrationOutcome[] = [];
  for (const tracked of input.sessions) {
    const sessionId = tracked.happySessionId ?? null;
    const direct = [
      ...listDirectConnectedServiceBindings(tracked.spawnOptions?.connectedServices),
      ...listDirectConnectedServiceBindings(tracked.happySessionMetadataFromLocalWebhook?.connectedServices),
    ];
    if (direct.length === 0) continue;
    // Pool reads (network) happen before the lock; inside it every lookup is answered from the cache.
    try {
      for (const binding of direct) await cachedPools({ serviceId: binding.serviceId });
    } catch (error) {
      poolsByServiceId.clear();
      throw error;
    }
    const rewriteUnderLock = async (): Promise<DirectBindingPoolMigrationOutcome | null> => {
      try {
        const spawnOptions = tracked.spawnOptions;
        const spawnRewrite = spawnOptions
          ? await bindConnectedServicesToProviderPools({ bindingsRaw: spawnOptions.connectedServices, listConnectedServiceAuthGroups: cachedPools })
          : { kind: 'unchanged' as const };
        const metadata = tracked.happySessionMetadataFromLocalWebhook;
        const metadataRewrite = metadata
          ? await bindConnectedServicesToProviderPools({ bindingsRaw: metadata.connectedServices, listConnectedServiceAuthGroups: cachedPools })
          : { kind: 'unchanged' as const };
        if (spawnRewrite.kind === 'rewritten' && spawnOptions) {
          tracked.spawnOptions = { ...spawnOptions, connectedServices: spawnRewrite.bindings };
          await input.persistSpawnOptions(tracked);
        }
        if (metadataRewrite.kind === 'rewritten' && metadata) {
          tracked.happySessionMetadataFromLocalWebhook = { ...metadata, connectedServices: metadataRewrite.bindings };
        }
        // The server's copy: the metadata's rewrite, or the spawn options' when no metadata is held.
        const storedBindings = metadataRewrite.kind === 'rewritten'
          ? metadataRewrite.bindings
          : !metadata && spawnRewrite.kind === 'rewritten' ? spawnRewrite.bindings : null;
        if (sessionId && storedBindings) {
          await input.persistSessionBindings({ sessionId, bindings: storedBindings });
        }
        const rewrittenServiceIds = [...new Set([
          ...(spawnRewrite.kind === 'rewritten' ? spawnRewrite.rewrittenServiceIds : []),
          ...(metadataRewrite.kind === 'rewritten' ? metadataRewrite.rewrittenServiceIds : []),
        ])];
        return rewrittenServiceIds.length > 0
          ? { kind: 'rebound', sessionId, pid: tracked.pid, rewrittenServiceIds }
          : null;
      } catch (error) {
        if (!(error instanceof ConnectedServiceProviderPoolError)) throw error;
        return { kind: 'refused', sessionId, pid: tracked.pid, error };
      }
    };
    const outcome = sessionId
      ? await input.runExclusiveForSession(sessionId, rewriteUnderLock)
      : await rewriteUnderLock();
    if (outcome) outcomes.push(outcome);
  }
  if (outcomes.some((outcome) => outcome.kind === 'rebound')) input.registerCurrentTargets();
  return outcomes;
}
