/**
 * Provider pools: a session's connected account is always drawn from its service's one pool.
 *
 * A pool is a connected-service auth group. Every service has exactly one, and a session is only
 * ever bound to that pool, never to a single account (profile). This module is the one owner of
 * "which pool serves this service" and of rewriting a direct (single-account) binding to that pool.
 */

import {
  ConnectedServiceBindingsV1Schema,
  isPerSessionConnectedServiceAuthGroupStrategy,
  type ConnectedServiceAuthGroupV1,
  type ConnectedServiceBindingsV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';

export type ConnectedServiceProviderPoolErrorCode =
  /** The service has no pool, so no session can be bound to it. */
  | 'provider_pool_missing'
  /** The service has more than one pool; which one serves it is undefined. */
  | 'provider_pool_ambiguous';

export class ConnectedServiceProviderPoolError extends Error {
  readonly errorCode: ConnectedServiceProviderPoolErrorCode;
  readonly serviceId: ConnectedServiceId;
  /** The pools found for the service: none for `provider_pool_missing`, all of them otherwise. */
  readonly groupIds: readonly string[];

  constructor(params: Readonly<{
    errorCode: ConnectedServiceProviderPoolErrorCode;
    serviceId: ConnectedServiceId;
    groupIds: readonly string[];
  }>) {
    super(`Connected service ${params.serviceId} has ${params.groupIds.length} account pools; exactly one is required (${params.errorCode})`);
    this.name = 'ConnectedServiceProviderPoolError';
    this.errorCode = params.errorCode;
    this.serviceId = params.serviceId;
    this.groupIds = params.groupIds;
  }
}

export type ListProviderPools = (input: Readonly<{
  serviceId: ConnectedServiceId;
}>) => Promise<readonly ConnectedServiceAuthGroupV1[]>;

/** The one pool of `serviceId`; refuses with a typed error when there is none or more than one. */
export async function resolveProviderPool(input: Readonly<{
  serviceId: ConnectedServiceId;
  listConnectedServiceAuthGroups: ListProviderPools;
}>): Promise<ConnectedServiceAuthGroupV1> {
  const pools = (await input.listConnectedServiceAuthGroups({ serviceId: input.serviceId }))
    .filter((pool) => pool.serviceId === input.serviceId);
  const [pool, ...others] = pools;
  if (!pool) {
    throw new ConnectedServiceProviderPoolError({ errorCode: 'provider_pool_missing', serviceId: input.serviceId, groupIds: [] });
  }
  if (others.length > 0) {
    throw new ConnectedServiceProviderPoolError({
      errorCode: 'provider_pool_ambiguous',
      serviceId: input.serviceId,
      groupIds: pools.map((candidate) => candidate.groupId),
    });
  }
  return pool;
}

export function isEnabledProviderPoolMember(pool: ConnectedServiceAuthGroupV1, profileId: string): boolean {
  return pool.members.some((member) => member.profileId === profileId && member.enabled);
}

/** A connected binding that names one account instead of a pool. */
export type DirectConnectedServiceBinding = Readonly<{
  serviceId: ConnectedServiceId;
  profileId: string;
}>;

/** Every direct (single-account) connected binding in `bindingsRaw`. Native and pool bindings are not direct. */
export function listDirectConnectedServiceBindings(bindingsRaw: unknown): ReadonlyArray<DirectConnectedServiceBinding> {
  const parsed = ConnectedServiceBindingsV1Schema.safeParse(bindingsRaw);
  if (!parsed.success) return [];
  return Object.entries(parsed.data.bindingsByServiceId).flatMap(([serviceId, binding]) => (
    binding.source === 'connected' && binding.selection !== 'group'
      ? [{ serviceId: serviceId as ConnectedServiceId, profileId: binding.profileId }]
      : []
  ));
}

export type ProviderPoolBindingRewrite =
  | Readonly<{ kind: 'unchanged' }>
  | Readonly<{ kind: 'rewritten'; bindings: ConnectedServiceBindingsV1; rewrittenServiceIds: readonly ConnectedServiceId[] }>;

/**
 * Rewrites every direct (single-account) binding in `bindingsRaw` to its service's pool, taken from
 * `poolsByServiceId` (already resolved). Synchronous, so it can run inside a server metadata update on
 * the copy that update is handed. A direct binding whose service has no resolved pool is left as it is
 * (`unresolvedServiceIds`): its pool is resolved and the rewrite run again.
 *
 * The named account is kept as the pool's start member (`initialProfileId`) when the pool assigns
 * members per session and the account is one of its enabled members; a shared pool chooses its own
 * active member, so the name is dropped there.
 */
export function rewriteDirectBindingsOntoPools(
  bindingsRaw: unknown,
  poolsByServiceId: ReadonlyMap<ConnectedServiceId, ConnectedServiceAuthGroupV1>,
): ProviderPoolBindingRewrite & Readonly<{ unresolvedServiceIds: readonly ConnectedServiceId[] }> {
  const direct = listDirectConnectedServiceBindings(bindingsRaw);
  const unresolvedServiceIds = direct.filter((binding) => !poolsByServiceId.has(binding.serviceId)).map((binding) => binding.serviceId);
  const rewritable = direct.filter((binding) => poolsByServiceId.has(binding.serviceId));
  if (rewritable.length === 0) return { kind: 'unchanged', unresolvedServiceIds };
  const parsed = ConnectedServiceBindingsV1Schema.parse(bindingsRaw);
  const bindingsByServiceId: ConnectedServiceBindingsV1['bindingsByServiceId'] = { ...parsed.bindingsByServiceId };
  for (const binding of rewritable) {
    const pool = poolsByServiceId.get(binding.serviceId)!;
    const startsOnNamedMember = isPerSessionConnectedServiceAuthGroupStrategy(pool.policy.strategy)
      && isEnabledProviderPoolMember(pool, binding.profileId);
    bindingsByServiceId[binding.serviceId] = {
      source: 'connected',
      selection: 'group',
      groupId: pool.groupId,
      ...(startsOnNamedMember ? { initialProfileId: binding.profileId } : {}),
    };
  }
  return {
    kind: 'rewritten',
    bindings: { ...parsed, bindingsByServiceId },
    rewrittenServiceIds: rewritable.map((binding) => binding.serviceId),
    unresolvedServiceIds,
  };
}

/**
 * Rewrites every direct (single-account) binding in `bindingsRaw` to its service's one pool (see
 * rewriteDirectBindingsOntoPools). Throws `ConnectedServiceProviderPoolError` when a service with a
 * direct binding has no pool or more than one.
 */
export async function bindConnectedServicesToProviderPools(input: Readonly<{
  bindingsRaw: unknown;
  listConnectedServiceAuthGroups: ListProviderPools;
}>): Promise<ProviderPoolBindingRewrite> {
  const pools = new Map<ConnectedServiceId, ConnectedServiceAuthGroupV1>();
  for (const binding of listDirectConnectedServiceBindings(input.bindingsRaw)) {
    pools.set(binding.serviceId, await resolveProviderPool({
      serviceId: binding.serviceId,
      listConnectedServiceAuthGroups: input.listConnectedServiceAuthGroups,
    }));
  }
  const rewrite = rewriteDirectBindingsOntoPools(input.bindingsRaw, pools);
  return rewrite.kind === 'rewritten'
    ? { kind: 'rewritten', bindings: rewrite.bindings, rewrittenServiceIds: rewrite.rewrittenServiceIds }
    : { kind: 'unchanged' };
}
