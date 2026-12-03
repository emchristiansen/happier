import { afterEach, describe, expect, it, vi } from 'vitest';
import { FeaturesResponseSchema, type ConnectedServiceUsageSourceV1 } from '@happier-dev/protocol';

import { activateConnectedServiceQuotaAutomationAfterProviderAccountUsageHydration } from '@/daemon/connectedServices/accountUsage/startupActivation';
import { resolveConnectedServicesQuotasDaemonFeatureState } from '@/daemon/connectedServices/quotas/resolveConnectedServicesQuotasDaemonEnabled';
import { createDaemonServerWorkBudget } from '@/daemon/serverWork/createDaemonServerWorkBudget';
import { createDaemonServerWorkScheduler } from '@/daemon/serverWork/createDaemonServerWorkScheduler';
import { forgetServerFeaturesErrorSnapshot, resetServerFeaturesClientForTests } from '@/features/serverFeaturesClient';

import { createServerConnectedStartupSteps } from './serverConnectedStartupSteps';

const SERVER_URL = 'http://127.0.0.1:3005';
const QUOTA_FEATURE_ENV = {
  HAPPIER_FEATURE_CONNECTED_SERVICES__ENABLED: '1',
  HAPPIER_FEATURE_CONNECTED_SERVICES_QUOTAS__ENABLED: '1',
  HAPPIER_FEATURE_CONNECTED_SERVICES_SUBSCRIPTION__ENABLED: '1',
};

function connectionClosed(): Error {
  return Object.assign(new Error('The socket connection was closed unexpectedly.'), { code: 'ECONNRESET' });
}

/** The relay at SERVER_URL: closes connections until it is up, then answers. */
function createRelay() {
  let up = false;
  const features = FeaturesResponseSchema.parse({
    features: {
      connectedServices: { enabled: true, quotas: { enabled: true }, subscription: { enabled: true } },
    },
    capabilities: {},
  });
  const fetchMock = vi.fn(async () => {
    if (!up) throw connectionClosed();
    return { ok: true, status: 200, json: async () => features };
  });
  return {
    fetchMock,
    bringUp: () => { up = true; },
    isUp: () => up,
  };
}

describe('createServerConnectedStartupSteps', () => {
  afterEach(() => {
    resetServerFeaturesClientForTests();
    vi.unstubAllGlobals();
  });

  it('runs the group home reconciliation and starts quota automation (usage-source linking) on the server connection after an unreachable startup', async () => {
    const relay = createRelay();
    vi.stubGlobal('fetch', relay.fetchMock as unknown as typeof fetch);
    const steps = createServerConnectedStartupSteps({ logDebug: () => {} });

    const reconcileDeletedGroupHomes = vi.fn(async () => {
      if (!relay.isUp()) throw connectionClosed();
    });
    const linkedSource: ConnectedServiceUsageSourceV1 = {
      serviceId: 'claude-subscription',
      profileId: 'profile-a',
      bindingKind: 'profile',
    };
    const scheduleCurrentSourceRefresh = vi.fn();
    const startLoop = vi.fn(() => ({ stop: () => {} }));
    const activations: Array<Promise<unknown>> = [];
    const activateQuotaAutomation = (flags: Readonly<{ quotas: boolean; subscription: boolean }>) => {
      activations.push(activateConnectedServiceQuotaAutomationAfterProviderAccountUsageHydration({
        enabled: flags.quotas || flags.subscription,
        serverWorkScheduler: createDaemonServerWorkScheduler({
          budget: createDaemonServerWorkBudget({ maxConcurrentWrites: 1 }),
        }),
        retry: { signal: new AbortController().signal, baseDelayMs: 0, maxDelayMs: 0, jitterMs: 0 },
        quotaFetchers: [{ serviceId: 'claude-subscription' }],
        awaitReadiness: async () => {},
        hydrate: async () => ({ refreshSources: [linkedSource] }),
        createCoordinator: () => ({ scheduleCurrentSourceRefresh }),
        startLoop,
        onActivationError: (error) => { throw error; },
      }));
    };

    await steps.runAtStartup({
      name: 'connectedServiceGroupHomeReconciliation',
      run: async () => {
        try {
          await reconcileDeletedGroupHomes();
          return 'settled';
        } catch {
          return 'awaiting_server';
        }
      },
    });
    await steps.runAtStartup({
      name: 'connectedServiceQuotaAutomation',
      run: async (trigger) => {
        if (trigger === 'server_connected') forgetServerFeaturesErrorSnapshot(SERVER_URL);
        const quotas = await resolveConnectedServicesQuotasDaemonFeatureState({ env: QUOTA_FEATURE_ENV, serverUrl: SERVER_URL });
        const subscription = await resolveConnectedServicesQuotasDaemonFeatureState({
          env: QUOTA_FEATURE_ENV,
          serverUrl: SERVER_URL,
          featureId: 'connectedServices.subscription',
        });
        if (quotas === 'unknown' || subscription === 'unknown') return 'awaiting_server';
        activateQuotaAutomation({ quotas: quotas === 'enabled', subscription: subscription === 'enabled' });
        return 'settled';
      },
    });

    // Server unreachable at startup: the reconciliation failed and the quota features are unknown.
    expect(reconcileDeletedGroupHomes).toHaveBeenCalledTimes(1);
    expect(activations).toHaveLength(0);
    expect(startLoop).not.toHaveBeenCalled();
    expect(steps.listAwaitingServer()).toEqual([
      'connectedServiceGroupHomeReconciliation',
      'connectedServiceQuotaAutomation',
    ]);

    // The relay comes up and the machine connection reports it connected (within the
    // features client's transient-error cache window: the connection supersedes it).
    relay.bringUp();
    await steps.onServerConnected();
    await Promise.all(activations);

    expect(reconcileDeletedGroupHomes).toHaveBeenCalledTimes(2);
    expect(activations).toHaveLength(1);
    expect(scheduleCurrentSourceRefresh).toHaveBeenCalledWith([linkedSource]);
    expect(startLoop).toHaveBeenCalledTimes(1);
    expect(steps.listAwaitingServer()).toEqual([]);

    // Settled steps do not run again on later connections.
    await steps.onServerConnected();
    expect(reconcileDeletedGroupHomes).toHaveBeenCalledTimes(2);
    expect(activations).toHaveLength(1);
  });

  it('runs a step again when the server connects while its failing startup run is still in flight', async () => {
    const steps = createServerConnectedStartupSteps({ logDebug: () => {} });
    let releaseStartupRun!: () => void;
    const triggers: string[] = [];
    const startup = steps.runAtStartup({
      name: 'accountSettings',
      run: async (trigger) => {
        triggers.push(trigger);
        if (trigger === 'startup') {
          await new Promise<void>((resolve) => { releaseStartupRun = resolve; });
          return 'awaiting_server';
        }
        return 'settled';
      },
    });

    const connected = steps.onServerConnected();
    releaseStartupRun();
    await startup;
    await connected;

    expect(triggers).toEqual(['startup', 'server_connected']);
    expect(steps.listAwaitingServer()).toEqual([]);
  });

  it('treats a thrown step as awaiting the server', async () => {
    const steps = createServerConnectedStartupSteps({ logDebug: () => {} });
    const outcome = await steps.runAtStartup({
      name: 'thrower',
      run: async () => { throw connectionClosed(); },
    });
    expect(outcome).toBe('awaiting_server');
    expect(steps.listAwaitingServer()).toEqual(['thrower']);
  });
});
