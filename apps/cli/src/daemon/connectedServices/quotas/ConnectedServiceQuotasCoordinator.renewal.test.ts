import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildConnectedServiceCredentialRecord, type ConnectedServiceQuotaSnapshotV1 } from '@happier-dev/protocol';
import { invalidateConnectedServiceAccountMode } from '@/cloud/connectedServices/resolveConnectedServiceAccountMode';
import { ConnectedServiceQuotasCoordinator } from './ConnectedServiceQuotasCoordinator';
import type { ConnectedServiceQuotaFetcher } from './types';

type QuotaApi = ConstructorParameters<typeof ConnectedServiceQuotasCoordinator>[0]['api'];
type RefreshHook = NonNullable<ConstructorParameters<typeof ConnectedServiceQuotasCoordinator>[0]['refreshConnectedServiceCredentialForQuota']>;

const NOW = 1_000_000_000;

function claudeRecord(accessToken: string, expiresAt: number) {
  return buildConnectedServiceCredentialRecord({ now: NOW, serviceId: 'claude-subscription', profileId: 'work',
    kind: 'oauth', expiresAt, oauth: { accessToken, refreshToken: 'test-refresh', idToken: null, tokenType: null,
      scope: null, providerAccountId: 'account', providerEmail: null,
      // An admitted account context, so no provider-context refresh is involved.
      raw: { claudeAiOauth: { organizationUuid: 'org' } } } });
}

function setup(storedExpiresAt: number) {
  const stored = claudeRecord('stored-access', storedExpiresAt);
  const renewed = claudeRecord('renewed-access', NOW + 8 * 3_600_000);
  const api = {
    getAccountEncryptionMode: vi.fn(async () => 'plain' as const),
    getConnectedServiceQuotaSnapshotPlain: vi.fn(async () => null),
    getConnectedServiceCredentialPlain: vi.fn(async () => ({ content: { t: 'plain' as const, v: stored } })),
    getConnectedServiceQuotaSnapshotSealed: vi.fn(async () => null),
    getConnectedServiceCredentialSealed: vi.fn(async () => null),
    registerProviderAccountUsageSnapshotPlain: vi.fn(async () => {}),
    registerProviderAccountUsageSnapshotSealed: vi.fn(async () => {}),
  };
  const refresh = vi.fn<RefreshHook>(async () => ({ record: renewed, reauthRequired: false }));
  const fetchedWith: string[] = [];
  const fetcher: ConnectedServiceQuotaFetcher = {
    serviceId: 'claude-subscription',
    fetch: vi.fn(async ({ record }): Promise<ConnectedServiceQuotaSnapshotV1 | null> => {
      fetchedWith.push(record.kind === 'oauth' ? record.oauth.accessToken : '');
      return { v: 1, serviceId: record.serviceId, profileId: record.profileId, fetchedAt: NOW, staleAfterMs: 300_000,
        planLabel: null, accountLabel: null, meters: [] };
    }),
  };
  const coordinator = new ConnectedServiceQuotasCoordinator({
    // The HTTP client and the refresh owner are the system boundaries.
    api: api as unknown as QuotaApi,
    credentials: { token: 'test', encryption: { type: 'legacy', secret: new Uint8Array(32) } },
    quotaFetchers: [fetcher],
    now: () => NOW, randomBytes: (length) => new Uint8Array(length),
    refreshConnectedServiceCredentialForQuota: refresh,
  });
  coordinator.registerSpawnTarget({ pid: 123, connectedServicesBindingsRaw: {
    v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', profileId: 'work' } },
  } });
  return { coordinator, refresh, fetchedWith };
}

describe('Claude credential renewal at the quota poll', () => {
  afterEach(() => { invalidateConnectedServiceAccountMode(); });

  it('renews an expired credential through the refresh owner before fetching', async () => {
    const fixture = setup(NOW - 60_000);
    await fixture.coordinator.tickOnce();
    expect(fixture.refresh).toHaveBeenCalledWith(expect.objectContaining({
      serviceId: 'claude-subscription', profileId: 'work', force: false, reason: 'near_expiry',
    }));
    expect(fixture.fetchedWith).toEqual(['renewed-access']);
  });

  it.each([['about to expire', NOW + 30_000], ['far from expiry', NOW + 3_600_000]])('never rotates a still-valid credential (%s) from the poll', async (_label, expiresAt) => {
    const fixture = setup(expiresAt);
    await fixture.coordinator.tickOnce();
    // Other owners may still ask for provider context; the poll itself asks for no renewal.
    expect(fixture.refresh).not.toHaveBeenCalledWith(expect.objectContaining({ reason: 'near_expiry' }));
    expect(fixture.fetchedWith).toEqual(['stored-access']);
  });
});
