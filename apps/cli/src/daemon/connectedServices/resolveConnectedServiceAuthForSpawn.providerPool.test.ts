import { describe, expect, it, vi } from 'vitest';

import { ConnectedServiceAuthGroupPolicyV1Schema, type ConnectedServiceAuthGroupV1 } from '@happier-dev/protocol';

import type { ApiClient } from '@/api/api';
import type { Credentials } from '@/persistence';

import { ConnectedServiceProviderPoolError } from './accountGroups/providerPool/providerPool';
import { NEW_CALLER_SPAWN_NATIVE_SOURCE } from './connectedServiceSpawnNativeSource';
import { resolveConnectedServiceAuthForSpawn } from './resolveConnectedServiceAuthForSpawn';
import { ConnectedServiceCredentialResolutionError } from '@/cloud/connectedServices/resolveConnectedServiceCredentials';

/**
 * Every caller that binds a session or run (daemon spawn, existing-state handoff, execution-run
 * bridge, direct CLI launch) resolves through it, so a single-account binding is mapped onto the
 * provider's one pool here, or refused with the typed pool error. A capabilities probe binds nothing.
 */
const credentials = { token: 'synthetic', encryption: null } as unknown as Credentials;

function pool(groupId: string): ConnectedServiceAuthGroupV1 {
  return {
    v: 1, serviceId: 'openai-codex', groupId, displayName: null, activeProfileId: 'work', generation: 1,
    runtimeStateRevision: 0, policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ v: 1, strategy: 'priority', autoSwitch: false }),
    state: { v: 1 }, createdAt: 1, updatedAt: 1,
    members: [{ v: 1, serviceId: 'openai-codex', groupId, profileId: 'work', enabled: true, priority: 0, state: { v: 1 }, createdAt: 1, updatedAt: 1 }],
  };
}

class GroupReadReached extends Error {}

function resolveSingleAccount(api: Readonly<Record<string, unknown>>, purpose: 'probe' | 'binding') {
  return resolveConnectedServiceAuthForSpawn({
    agentId: 'codex',
    ...(purpose === 'probe' ? { materializationPurpose: 'probe' as const } : {}),
    connectedServicesBindingsRaw: { v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'profile', profileId: 'work' } } },
    materializationKey: 'provider-pool-test',
    activeServerDir: '/nonexistent/server',
    baseDir: '/nonexistent/materialized',
    credentials,
    api: api as unknown as ApiClient,
    processEnv: {},
    nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
  });
}

describe('resolveConnectedServiceAuthForSpawn provider pools', () => {
  it('refuses a single-account binding whose service has no pool, with the typed pool error', async () => {
    await expect(resolveSingleAccount({ listConnectedServiceAuthGroups: async () => [] }, 'binding')).rejects.toMatchObject({
      constructor: ConnectedServiceProviderPoolError, errorCode: 'provider_pool_missing', serviceId: 'openai-codex',
    });
  });

  it('refuses a single-account binding whose service has more than one pool', async () => {
    await expect(resolveSingleAccount({ listConnectedServiceAuthGroups: async () => [pool('a'), pool('b')] }, 'binding')).rejects.toMatchObject({
      constructor: ConnectedServiceProviderPoolError, errorCode: 'provider_pool_ambiguous', groupIds: ['a', 'b'],
    });
  });

  it('resolves a single-account binding as the provider pool, never as the account', async () => {
    const getConnectedServiceAuthGroup = vi.fn(async () => { throw new GroupReadReached(); });
    const getConnectedServiceCredentialPlain = vi.fn(async () => { throw new Error('a single account must not be read directly'); });
    await expect(resolveSingleAccount({
      listConnectedServiceAuthGroups: async () => [pool('codex-pool')],
      getConnectedServiceAuthGroup,
      getConnectedServiceCredentialPlain,
      getAccountEncryptionMode: async () => 'plain' as const,
    }, 'binding')).rejects.toBeInstanceOf(GroupReadReached);
    expect(getConnectedServiceAuthGroup).toHaveBeenCalledWith(expect.objectContaining({ serviceId: 'openai-codex', groupId: 'codex-pool' }));
    expect(getConnectedServiceCredentialPlain).not.toHaveBeenCalled();
  });

  it('leaves a capabilities probe on the account it names: a probe binds nothing and must not draw from a pool', async () => {
    const listConnectedServiceAuthGroups = vi.fn(async () => [pool('codex-pool')]);
    const getConnectedServiceCredentialPlain = vi.fn(async () => { throw new GroupReadReached(); });
    // Upstream 28c9a474 wraps a failed credential read in its typed resolution error.
    await expect(resolveSingleAccount({
      listConnectedServiceAuthGroups,
      getConnectedServiceCredentialPlain,
      getAccountEncryptionMode: async () => 'plain' as const,
    }, 'probe')).rejects.toMatchObject({
      constructor: ConnectedServiceCredentialResolutionError, serviceId: 'openai-codex', profileId: 'work',
    });
    expect(listConnectedServiceAuthGroups).not.toHaveBeenCalled();
    expect(getConnectedServiceCredentialPlain).toHaveBeenCalledWith(expect.objectContaining({ serviceId: 'openai-codex', profileId: 'work' }));
  });
});
