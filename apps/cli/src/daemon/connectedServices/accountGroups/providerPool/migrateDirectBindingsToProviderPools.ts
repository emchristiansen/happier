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
import { readAppliedGroupProfileId, readLiveConnectedServiceBinding } from '../../trackedSessionConnectedServiceBindings';

import {
  ConnectedServiceProviderPoolError,
  listDirectConnectedServiceBindings,
  resolveProviderPool,
  rewriteDirectBindingsOntoPools,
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
  /**
   * The session's bindings as its server-stored metadata holds them; null when it holds none. Read
   * for every session with an id. It is the only record of the binding of a runner the daemon did
   * not spawn and that has not reported yet (2026-12-08: 13 Claude role sessions stayed
   * single-account), and it can stay single-account while the daemon's own copies are pools: on
   * 2026-12-08 Claude sessions on ericchristiansen-holdmod showed `groupId: null` in /v2/sessions
   * while the daemon held pool bindings, and the repair, which then skipped the server copy, left it.
   */
  readStoredSessionBindings: (sessionId: string) => Promise<unknown>;
  /**
   * Rewrites a session's server-stored bindings inside the server's metadata update: `rewrite` is
   * handed the stored copy the update read and returns its replacement, or null to leave it. So a
   * switch that rewrote the stored binding meanwhile is never overwritten from an older copy.
   */
  rewriteStoredSessionBindings: (input: Readonly<{
    sessionId: string;
    rewrite: (storedBindingsRaw: unknown) => ConnectedServiceBindingsV1 | null;
  }>) => Promise<void>;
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
    // Every copy is read, the server's too: the copies diverge, and the server's is the one
    // /v2/sessions reports and a runner's next webhook brings back.
    const stored = sessionId ? await input.readStoredSessionBindings(sessionId) : null;
    const direct = [
      ...listDirectConnectedServiceBindings(tracked.spawnOptions?.connectedServices),
      ...listDirectConnectedServiceBindings(tracked.happySessionMetadataFromLocalWebhook?.connectedServices),
    ];
    direct.push(...listDirectConnectedServiceBindings(stored));
    if (direct.length === 0) continue;
    // Pool reads (network) happen before the lock; inside it every lookup is answered from the cache.
    try {
      for (const binding of direct) await cachedPools({ serviceId: binding.serviceId });
    } catch (error) {
      poolsByServiceId.clear();
      throw error;
    }
    const rewriteUnderLock = async (): Promise<DirectBindingPoolMigrationOutcome | null> => {
      let pools: Map<ConnectedServiceId, ConnectedServiceAuthGroupV1>;
      try {
        // Every lookup here is answered from the cache filled before the lock.
        pools = new Map();
        for (const binding of direct) {
          pools.set(binding.serviceId, await resolveProviderPool({ serviceId: binding.serviceId, listConnectedServiceAuthGroups: cachedPools }));
        }
      } catch (error) {
        if (!(error instanceof ConnectedServiceProviderPoolError)) throw error;
        return { kind: 'refused', sessionId, pid: tracked.pid, error };
      }
      const rewrittenServiceIds = new Set<string>();
      const spawnOptions = tracked.spawnOptions;
      const spawnRewrite = spawnOptions ? rewriteDirectBindingsOntoPools(spawnOptions.connectedServices, pools) : null;
      if (spawnOptions && spawnRewrite?.kind === 'rewritten') {
        tracked.spawnOptions = { ...spawnOptions, connectedServices: spawnRewrite.bindings };
        await input.persistSpawnOptions(tracked);
        spawnRewrite.rewrittenServiceIds.forEach((serviceId) => rewrittenServiceIds.add(serviceId));
      }
      const metadata = tracked.happySessionMetadataFromLocalWebhook;
      const metadataRewrite = metadata ? rewriteDirectBindingsOntoPools(metadata.connectedServices, pools) : null;
      if (metadata && metadataRewrite?.kind === 'rewritten') {
        tracked.happySessionMetadataFromLocalWebhook = { ...metadata, connectedServices: metadataRewrite.bindings };
        metadataRewrite.rewrittenServiceIds.forEach((serviceId) => rewrittenServiceIds.add(serviceId));
      }
      if (sessionId) {
        // The server's copy is rewritten from the copy its own update reads, never from ours.
        await input.rewriteStoredSessionBindings({
          sessionId,
          rewrite: (storedBindingsRaw) => {
            const storedRewrite = rewriteDirectBindingsOntoPools(storedBindingsRaw, pools);
            if (storedRewrite.kind !== 'rewritten') return null;
            for (const serviceId of storedRewrite.rewrittenServiceIds) {
              rewrittenServiceIds.add(serviceId);
              const local = readLiveConnectedServiceBinding(tracked, serviceId);
              const repaired = storedRewrite.bindings.bindingsByServiceId[serviceId];
              if (local?.source === 'connected' && local.selection === 'group'
                  && repaired?.source === 'connected' && repaired.selection === 'group'
                  && local.groupId === repaired.groupId && repaired.initialProfileId
                  && readAppliedGroupProfileId(local) === repaired.initialProfileId) {
                storedRewrite.bindings.bindingsByServiceId[serviceId] = local;
              }
            }
            return storedRewrite.bindings;
          },
        });
      }
      return rewrittenServiceIds.size > 0
        ? { kind: 'rebound', sessionId, pid: tracked.pid, rewrittenServiceIds: [...rewrittenServiceIds] }
        : null;
    };
    const outcome = sessionId
      ? await input.runExclusiveForSession(sessionId, rewriteUnderLock)
      : await rewriteUnderLock();
    if (outcome) outcomes.push(outcome);
  }
  if (outcomes.some((outcome) => outcome.kind === 'rebound')) input.registerCurrentTargets();
  return outcomes;
}
