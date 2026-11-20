import { describe, expect, it } from 'vitest';
import { createDaemonControlApp } from '../controlServer';
import { ConnectedServiceRuntimeRegistry } from '../connectedServices/runtimeRegistry/registry';
import { createRuntimeGenerationApplicationProofResolver } from '../connectedServices/accountGroups/generation/createRuntimeGenerationApplicationProofResolver';
import { createGroupBindingObserver } from './groupBindingObserver';
import type { TrackedSession } from '../types';

const query = { serviceId: 'claude-subscription' as const, groupId: 'pool' };
describe('daemon group observation at authenticated control route', () => {
  async function read(mode: 'verified' | 'stale-group' | 'failed' | 'race' | 'metadata-only') {
    const registry = new ConnectedServiceRuntimeRegistry();
    const metadata = { path: '/', host: 'h', homeDir: '/', happyHomeDir: '/', happyLibDir: '/', happyToolsDir: '/', connectedServices: { v: 1 as const, bindingsByServiceId: { 'claude-subscription': { source: 'connected' as const, selection: 'group' as const, groupId: 'pool', appliedProfileId: 'restored', member: { assignment: 'per_session' as const, profileId: 'restored', decisionId: 'old', reason: 'initial_sampled' as const, appliedAtMs: 999999 }, materializedAssignment: { profileId: 'pending', decisionId: 'new', reason: 'failover' as const, materializedAtMs: 9999999 } } } } };
    const children: TrackedSession[] = [{ startedBy: 'daemon', pid: 12, happySessionId: 's', happySessionMetadataFromLocalWebhook: metadata }, { startedBy: 'daemon', pid: 13, happySessionId: 'legacy' }];
    if (mode !== 'metadata-only') registry.registerTarget({ pid: 12, sessionId: 's', agentId: 'claude', connectedServicesBindingsRaw: metadata.connectedServices,
      connectedServiceSelectionsEnv: { HAPPIER_CONNECTED_SERVICE_SELECTIONS_JSON: JSON.stringify([{ kind: 'group', serviceId: 'claude-subscription', groupId: 'pool', activeProfileId: 'actual', fallbackProfileId: 'actual', generation: 7 }]) } });
    const resolveProofs = createRuntimeGenerationApplicationProofResolver({
      getCurrentGroup: async () => ({ ...query, activeProfileId: 'actual', generation: mode === 'stale-group' ? 8 : 7 }),
      resolveLifecycleDescriptor: async () => ({ verifyGenerationApplication: async () => {
        if (mode === 'failed') throw new Error('provider unavailable');
        if (mode === 'race') registry.unregisterPid(12);
        return { status: 'verified' as const, source: 'shared_surface', sharedAuthSurfaceId: 'pool', credentialRevision: 'csr_7123456789ABCDEFGHJKMNPQRS', credentialFingerprint: 'sha256:abcdef12' };
      } }),
    });
    const observeGroupBindings = createGroupBindingObserver({ getChildren: () => children, registry, resolveProofs, readAccountId: async () => 'account', identity: { machineId: 'machine', daemonId: 'daemon', daemonVersion: 'test', daemonPid: process.pid, serverUrl: 'http://server' } });
    const app = createDaemonControlApp({ getChildren: () => children, machineId: 'machine', observeGroupBindings, controlToken: 'test-token', stopSession: async () => ({ status: 'not_found' as const }), spawnSession: async () => ({ type: 'success', sessionId: 'unused' }), requestShutdown: () => {}, onHappySessionWebhook: () => {} });
    try {
      const denied = await app.inject({ method: 'POST', url: '/connected-service-auth/group-bindings', payload: query });
      expect(denied.statusCode).toBe(401);
      const response = await app.inject({ method: 'POST', url: '/connected-service-auth/group-bindings', payload: query, headers: { 'x-happier-daemon-token': 'test-token' } });
      expect(response.statusCode).toBe(200);
      return response.json();
    } finally { await app.close(); }
  }
  it('joins actual current-group provider proof, not restored metadata or launch selections', async () => {
    const result = await read('verified');
    expect(result).toMatchObject({ v: 2, accountId: 'account', machineId: 'machine', daemonId: 'daemon', coverage: 'tracked-sessions-only' });
    expect(result.children[0]).toMatchObject({ currentProfileId: 'actual', pendingProfileId: 'pending', trackedProfileId: 'restored', status: 'verified', generation: 7, proofSource: 'shared_surface' });
    expect(result.children[1]).toMatchObject({ status: 'unknown', currentProfileId: null, generation: null });
  });
  it.each(['stale-group', 'failed', 'race', 'metadata-only'] as const)('keeps %s explicit unknown', async mode => {
    const result = await read(mode);
    expect(result.children[0]).toMatchObject({ currentProfileId: null, generation: null, status: 'unknown', trackedProfileId: 'restored' });
  });
});

describe('independent batch completion currentness', () => {
 it.each(['unchanged', 'adopt-same-profile', 'adopt-next-profile', 'replace', 'remove'] as const)('revalidates earlier child after slower sibling: %s', async mode => {
  const query = { serviceId: 'claude-subscription' as const, groupId: 'pool' };
  const registry = new ConnectedServiceRuntimeRegistry();
  let children = [{ startedBy: 'daemon' as const, pid: 12, happySessionId: 's1' }, { startedBy: 'daemon' as const, pid: 13, happySessionId: 's2' }];
  for (const c of children) registry.registerTarget({ pid: c.pid, sessionId: c.happySessionId, agentId: 'claude', connectedServicesBindingsRaw: {v:1,bindingsByServiceId:{'claude-subscription':{source:'connected',selection:'group',groupId:'pool'}}}, connectedServiceSelectionsEnv: {HAPPIER_CONNECTED_SERVICE_SELECTIONS_JSON:JSON.stringify([{kind:'group',serviceId:'claude-subscription',groupId:'pool',activeProfileId:'actual',fallbackProfileId:'actual',generation:7}])} });
  let finishFirst!: () => void;
  const firstFinished = new Promise<void>(resolve => { finishFirst = resolve; });
  let providerCall = 0;
  const resolver = createRuntimeGenerationApplicationProofResolver({
   getCurrentGroup: async () => ({...query,activeProfileId:'actual',generation:7}),
   resolveLifecycleDescriptor: async () => ({verifyGenerationApplication:async () => {
    providerCall++;
    if (providerCall === 1) setImmediate(finishFirst);
    else {
     // The first child's genuine resolver and observer settle before this sibling's provider returns.
     await firstFinished;
     if (mode === 'adopt-same-profile' || mode === 'adopt-next-profile') registry.adoptExactGroupApplicationForSession({sessionId:'s1',...query,profileId:mode === 'adopt-same-profile' ? 'actual' : 'next',generation:8,credentialRevision:null});
     if (mode === 'replace') registry.updateTarget({pid:12,sessionId:'replacement'});
     if (mode === 'remove') children = children.filter(c => c.pid !== 12);
    }
    return {status:'verified' as const,source:'shared_surface' as const,sharedAuthSurfaceId:'pool',credentialRevision:'csr_7123456789ABCDEFGHJKMNPQRS',credentialFingerprint:'sha256:abcdef12'};
   }})
  });
  const observe = createGroupBindingObserver({getChildren:()=>children,registry,resolveProofs:resolver,readAccountId:async ()=>'a',identity:{machineId:'m',daemonId:'d',daemonVersion:'test',daemonPid:process.pid,serverUrl:'http://127.0.0.1'}});
  const app = createDaemonControlApp({machineId:'m',getChildren:()=>children,observeGroupBindings:observe,controlToken:'test-token',stopSession:async()=>({status:'not_found' as const}),spawnSession:async()=>({type:'success' as const,sessionId:'unused'}),requestShutdown:()=>{},onHappySessionWebhook:()=>{}});
  try {
   const res = await app.inject({method:'POST',url:'/connected-service-auth/group-bindings',payload:query,headers:{'x-happier-daemon-token':'test-token'}});
   expect(res.statusCode).toBe(200);
   const output = res.json();
   if (mode === 'unchanged') expect(output.children[0]).toMatchObject({status:'verified',currentProfileId:'actual',generation:7});
   else expect(output.children[0]).toMatchObject({status:'unknown',currentProfileId:null,generation:null});
  } finally {await app.close();}
 });
});
