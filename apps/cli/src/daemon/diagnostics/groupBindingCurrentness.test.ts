import { describe, it, expect } from 'vitest';
import { createGroupBindingObserver } from './groupBindingObserver';
import { ConnectedServiceRuntimeRegistry } from '../connectedServices/runtimeRegistry/registry';
import { createRuntimeGenerationApplicationProofResolver } from '../connectedServices/accountGroups/generation/createRuntimeGenerationApplicationProofResolver';
import { createDaemonControlApp } from '../controlServer';

describe('reviewer post-await provider proof currentness', () => {
  it.each(['unchanged', 'replace', 'remove-child', 'adopt-next-generation', 'adopt-same-profile'] as const)('checks %s at actual control route', async mode => {
    const query = { serviceId: 'claude-subscription' as const, groupId: 'pool' };
    const registry = new ConnectedServiceRuntimeRegistry();
    const child = { startedBy: 'daemon' as const, pid: 12, happySessionId: 's' };
    let children = [child];
    const target = registry.registerTarget({ pid: 12, sessionId: 's', agentId: 'claude', connectedServicesBindingsRaw: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool' } } }, connectedServiceSelectionsEnv: { HAPPIER_CONNECTED_SERVICE_SELECTIONS_JSON: JSON.stringify([{ kind: 'group', serviceId: 'claude-subscription', groupId: 'pool', activeProfileId: 'actual', fallbackProfileId: 'actual', generation: 7 }]) } });
    const observer = createGroupBindingObserver({ getChildren: () => children, registry, readAccountId: async () => 'a', identity: { machineId: 'm', daemonId: 'd', daemonVersion: 'test', daemonPid: process.pid, serverUrl: 'http://127.0.0.1' },
      resolveProofs: createRuntimeGenerationApplicationProofResolver({
        getCurrentGroup: async () => ({ ...query, activeProfileId: 'actual', generation: 7 }),
        resolveLifecycleDescriptor: async () => ({ verifyGenerationApplication: async () => {
          await Promise.resolve();
          if (mode === 'replace') registry.updateTarget({ pid: 12, sessionId: 'replacement' });
          if (mode === 'remove-child') children = [];
          if (mode === 'adopt-next-generation' || mode === 'adopt-same-profile') registry.adoptExactGroupApplicationForSession({ sessionId: 's', ...query, profileId: mode === 'adopt-same-profile' ? 'actual' : 'next', generation: 8, credentialRevision: null });
          return { status: 'verified' as const, source: 'shared_surface' as const, sharedAuthSurfaceId: 'pool', credentialRevision: 'csr_7123456789ABCDEFGHJKMNPQRS' as any, credentialFingerprint: 'sha256:abcdef12' };
        } }),
      }),
    });
    const app = createDaemonControlApp({ machineId: 'm', getChildren: () => children, observeGroupBindings: observer, controlToken: 'test-token', stopSession: async () => ({status: 'not_found' as const}), spawnSession: async () => ({type: 'success' as const, sessionId: 'unused'}), requestShutdown: () => {}, onHappySessionWebhook: () => {} });
    try {
      const response = await app.inject({ method: 'POST', url: '/connected-service-auth/group-bindings', payload: query, headers: { 'x-happier-daemon-token': 'test-token' } });
      expect(response.statusCode).toBe(200);
      const output = response.json();
      if (mode === 'adopt-next-generation' || mode === 'adopt-same-profile') {
        expect(registry.isCurrentTargetRegistration({ key: { kind: 'session', pid: 12 }, target })).toBe(true);
      }
      if (mode === 'unchanged') expect(output.children[0]).toMatchObject({status: 'verified', currentProfileId: 'actual', generation: 7});
      else expect(output.children[0]).toMatchObject({status: 'unknown', currentProfileId: null, generation: null});
    } finally { await app.close(); }
  });
});
