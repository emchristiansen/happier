/**
 * One-off development repair: sessions bound directly to a single account before every session was
 * bound to its provider's pool are rebound to that pool. Not a compatibility shim: once no tracked
 * session carries a direct binding, this repair finds nothing to do.
 *
 * The binding a tracked session runs under is `tracked.spawnOptions.connectedServices`, and the
 * daemon persists it in the session marker's respawn descriptor; both are rewritten here.
 */

import type { TrackedSession } from '@/daemon/types';

import {
  bindConnectedServicesToProviderPools,
  ConnectedServiceProviderPoolError,
  type ListProviderPools,
} from './providerPool';

export type DirectBindingPoolMigrationOutcome =
  | Readonly<{ kind: 'rebound'; sessionId: string | null; pid: number; rewrittenServiceIds: readonly string[] }>
  | Readonly<{ kind: 'refused'; sessionId: string | null; pid: number; error: ConnectedServiceProviderPoolError }>;

export async function migrateDirectBindingsToProviderPools(input: Readonly<{
  sessions: ReadonlyArray<TrackedSession>;
  listConnectedServiceAuthGroups: ListProviderPools;
  /** Persists the rewritten spawn options (the session marker's respawn descriptor). */
  persistSpawnOptions: (tracked: TrackedSession) => Promise<void>;
}>): Promise<ReadonlyArray<DirectBindingPoolMigrationOutcome>> {
  const outcomes: DirectBindingPoolMigrationOutcome[] = [];
  for (const tracked of input.sessions) {
    const spawnOptions = tracked.spawnOptions;
    if (!spawnOptions) continue;
    const sessionId = tracked.happySessionId ?? null;
    let rewrite: Awaited<ReturnType<typeof bindConnectedServicesToProviderPools>>;
    try {
      rewrite = await bindConnectedServicesToProviderPools({
        bindingsRaw: spawnOptions.connectedServices,
        listConnectedServiceAuthGroups: input.listConnectedServiceAuthGroups,
      });
    } catch (error) {
      if (!(error instanceof ConnectedServiceProviderPoolError)) throw error;
      outcomes.push({ kind: 'refused', sessionId, pid: tracked.pid, error });
      continue;
    }
    if (rewrite.kind === 'unchanged') continue;
    tracked.spawnOptions = { ...spawnOptions, connectedServices: rewrite.bindings };
    await input.persistSpawnOptions(tracked);
    outcomes.push({ kind: 'rebound', sessionId, pid: tracked.pid, rewrittenServiceIds: rewrite.rewrittenServiceIds });
  }
  return outcomes;
}
