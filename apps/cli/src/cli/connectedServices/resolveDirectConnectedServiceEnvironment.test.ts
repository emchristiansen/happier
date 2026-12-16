import { describe, expect, it, vi } from 'vitest';

import type { AccountSettings } from '@happier-dev/protocol';

import { ConnectedServiceProviderPoolError } from '@/daemon/connectedServices/accountGroups/providerPool/providerPool';
import type { Credentials } from '@/persistence';

import {
  resolveDirectConnectedServiceEnvironment,
  resolveDirectConnectedServiceMaterializationIdentity,
} from './resolveDirectConnectedServiceEnvironment';

const { syntheticApi } = vi.hoisted(() => ({ syntheticApi: { current: null as unknown } }));
vi.mock('@/api/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/api/api')>();
  return { ...actual, ApiClient: { ...actual.ApiClient, create: async () => syntheticApi.current } };
});

describe('resolveDirectConnectedServiceMaterializationIdentity', () => {
  it('creates a stable materialization identity for a fresh direct connected-service launch', () => {
    const identity = resolveDirectConnectedServiceMaterializationIdentity(null);

    expect(identity).toEqual({
      v: 1,
      id: expect.stringMatching(/^csm_[0-9a-f]{32}$/),
      createdAtMs: expect.any(Number),
    });
  });

  it('preserves the persisted identity for a direct resume', () => {
    const persisted = {
      v: 1 as const,
      id: 'csm_0123456789abcdef0123456789abcdef',
      createdAtMs: 1_786_000_000_000,
    };

    expect(resolveDirectConnectedServiceMaterializationIdentity({
      connectedServiceMaterializationIdentityV1: persisted,
    })).toEqual(persisted);
  });
});

describe('resolveDirectConnectedServiceEnvironment provider pools', () => {
  it('refuses a direct launch on a single account when the service has no pool', async () => {
    const getConnectedServiceCredentialPlain = vi.fn(async () => { throw new Error('a single account must not be read directly'); });
    syntheticApi.current = { listConnectedServiceAuthGroups: async () => [], getConnectedServiceCredentialPlain };
    await expect(resolveDirectConnectedServiceEnvironment({
      agentId: 'codex',
      credentials: { token: 'synthetic', encryption: null } as unknown as Credentials,
      accountSettings: {} as AccountSettings,
      directory: '/nonexistent/direct-launch',
      sessionId: 'sess_direct',
      connectedServices: { v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'profile', profileId: 'work' } } },
    })).rejects.toMatchObject({
      constructor: ConnectedServiceProviderPoolError, errorCode: 'provider_pool_missing', serviceId: 'openai-codex',
    });
    expect(getConnectedServiceCredentialPlain).not.toHaveBeenCalled();
  });
});
