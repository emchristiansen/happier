import { describe, expect, it } from 'vitest';

import type { ConnectedServiceBindingsV1 } from '@happier-dev/protocol';

import type { TrackedSession } from '@/daemon/types';

import { HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY } from '../connectedServiceChildEnvironment';
import { ConnectedServiceRuntimeRegistry } from '../runtimeRegistry/registry';
import { registerConnectedServiceTrackedSessionTargetsForDaemon } from '../startup/runtimeTargetRegistration';
import {
  createRegisteredRuntimeAuthFailureSourceResolver,
  type RuntimeAuthFailureSourceBindingRestoration,
  type RuntimeAuthFailureSourceBindingRestorationFailure,
} from './registeredRuntimeAuthFailureSourceResolver';
import type { ConnectedServiceRuntimeFailureClassification } from './types';

// Incident 2026-12-01: resumes of running role sessions dropped their connected-service selections;
// each registration then had no binding and every limit switch was refused with 503
// registered_binding_absent / service_unbound. These cases pin the backstop's source order.

const serviceId = 'claude-subscription';
const revision = 'csr_aaaaaaaaaaaaaaaaaaaaaa';
const poolBindings: ConnectedServiceBindingsV1 = {
  v: 1,
  bindingsByServiceId: { [serviceId]: { source: 'connected', selection: 'group', groupId: 'claude-all' } },
};
const groupSelectionsJson = JSON.stringify([{
  kind: 'group', serviceId, groupId: 'claude-all', activeProfileId: 'member-a', fallbackProfileId: 'member-a',
  generation: 3, credentialRevision: revision,
}]);

function limitReport(overrides: Partial<ConnectedServiceRuntimeFailureClassification> = {}): ConnectedServiceRuntimeFailureClassification {
  return {
    kind: 'usage_limit', serviceId, profileId: 'member-a', groupId: 'claude-all', groupGeneration: 3,
    credentialRevision: revision, resetsAtMs: null, planType: null, rateLimits: null,
    source: 'structured_provider_error',
    ...overrides,
  } as ConnectedServiceRuntimeFailureClassification;
}

function harness(input: Readonly<{
  spawnOptions: TrackedSession['spawnOptions'];
  accountDefaults?: ConnectedServiceBindingsV1 | null;
}>) {
  const runtimeRegistry = new ConnectedServiceRuntimeRegistry();
  const tracked: TrackedSession = {
    pid: 4321, startedBy: 'daemon', happySessionId: 'session-1',
    ...(input.spawnOptions ? { spawnOptions: input.spawnOptions } : {}),
  };
  const register = (candidate: TrackedSession) => registerConnectedServiceTrackedSessionTargetsForDaemon({
    runtimeRegistry, tracked: candidate,
  });
  // The registration as the resume left it: the registry holds the session without a binding.
  register({ ...tracked, spawnOptions: { ...tracked.spawnOptions!, environmentVariables: {} } });
  const restorations: RuntimeAuthFailureSourceBindingRestoration[] = [];
  const failures: RuntimeAuthFailureSourceBindingRestorationFailure[] = [];
  const resolve = createRegisteredRuntimeAuthFailureSourceResolver({
    getTargetBySessionId: (sessionId) => runtimeRegistry.getBySessionId(sessionId),
    registerTrackedSession: register,
    isGroupMember: async (_service, group, profile) => group === 'claude-all' && ['member-a', 'member-b'].includes(profile),
    resolveAccountDefaultBindings: async () => input.accountDefaults ?? null,
    onBindingRestored: (restoration) => restorations.push(restoration),
    onBindingRestorationFailed: (failure) => failures.push(failure),
  });
  return { tracked, resolve, restorations, failures, runtimeRegistry };
}

describe('createRegisteredRuntimeAuthFailureSourceResolver', () => {
  it('rejects a foreign member reporting the correct group', async () => {
    const { tracked, resolve, failures } = harness({ spawnOptions: { directory: '/repo', connectedServices: poolBindings } });
    await expect(resolve({ sessionId: 'session-1', tracked, classification: limitReport({ profileId: 'foreign' }) }))
      .resolves.toMatchObject({ status: 'absent' });
    expect(failures).toEqual([{ sessionId: 'session-1', serviceId, reason: 'reported_member_not_in_group' }]);
  });

  it('keeps registration-only options out of the respawn record', async () => {
    const { tracked, resolve } = harness({ spawnOptions: undefined, accountDefaults: poolBindings });
    tracked.happySessionMetadataFromLocalWebhook = {
      path: '/repo', host: 'test', homeDir: '/home/test', happyHomeDir: '/h', happyLibDir: '/h/lib', happyToolsDir: '/h/tools',
    };
    await expect(resolve({ sessionId: 'session-1', tracked, classification: limitReport() }))
      .resolves.toMatchObject({ status: 'bound' });
    expect(tracked.spawnOptions).toBeUndefined();
  });

  it('restores once when two failures race to recover the same binding', async () => {
    const { tracked, resolve, restorations } = harness({ spawnOptions: { directory: '/repo' }, accountDefaults: poolBindings });
    const failure = { sessionId: 'session-1', tracked, classification: limitReport() };
    const results = await Promise.all([resolve(failure), resolve(failure)]);
    expect(results.map(result => result.status)).toEqual(['bound', 'bound']);
    expect(restorations).toHaveLength(1);
  });

  it('re-establishes a stale registration from the tracked session selections first', async () => {
    const { tracked, resolve, restorations } = harness({ spawnOptions: {
      directory: '/repo', connectedServices: poolBindings,
      environmentVariables: { [HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY]: groupSelectionsJson },
    } });
    await expect(resolve({ sessionId: 'session-1', tracked, classification: limitReport({ profileId: 'other' }) }))
      .resolves.toEqual({ status: 'bound', binding: {
        serviceId, groupId: 'claude-all', profileId: 'member-a', generation: 3, credentialRevision: revision,
      } });
    expect(restorations).toEqual([{ sessionId: 'session-1', serviceId, source: 'tracked_selections' }]);
  });

  it('re-establishes a lost selection from the session pool binding and the runner-reported member', async () => {
    const { tracked, resolve, restorations, runtimeRegistry } = harness({ spawnOptions: {
      directory: '/repo', connectedServices: poolBindings, environmentVariables: { UNRELATED: 'kept' },
    } });
    await expect(resolve({ sessionId: 'session-1', tracked, classification: limitReport() })).resolves.toEqual({
      status: 'bound',
      binding: { serviceId, groupId: 'claude-all', profileId: 'member-a', generation: 3, credentialRevision: revision },
    });
    expect(restorations).toEqual([{ sessionId: 'session-1', serviceId, source: 'session_pool_binding' }]);
    expect(tracked.spawnOptions?.environmentVariables).toEqual({
      UNRELATED: 'kept', [HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY]: groupSelectionsJson,
    });
    expect(runtimeRegistry.getBySessionId('session-1')?.activeBindings).toHaveLength(1);
  });

  it('re-establishes a per-session member home from the session pool binding', async () => {
    const memberBindings: ConnectedServiceBindingsV1 = { v: 1, bindingsByServiceId: { [serviceId]: {
      source: 'connected', selection: 'group', groupId: 'claude-all',
      member: { assignment: 'per_session', profileId: 'member-a', decisionId: 'd-1', reason: 'initial_sampled', appliedAtMs: 1 },
    } } } as ConnectedServiceBindingsV1;
    const { tracked, resolve } = harness({ spawnOptions: { directory: '/repo', connectedServices: memberBindings } });
    await expect(resolve({
      sessionId: 'session-1', tracked,
      classification: limitReport({ groupGeneration: null, perSessionMemberHome: true }),
    })).resolves.toEqual({
      status: 'bound', perSessionMemberHome: true,
      binding: { serviceId, groupId: 'claude-all', profileId: 'member-a', generation: null, credentialRevision: revision },
    });
  });

  // Incident 2026-12-06 (explainer, queue-owner): the live runner was launched on one member while the
  // session's recorded binding had drifted to another. The backstop refused the runner's own member
  // and said nothing; every limit report got 503 registered_binding_absent.
  it('re-establishes a per-session member home on the launched member when the recorded member drifted', async () => {
    const memberBindings: ConnectedServiceBindingsV1 = { v: 1, bindingsByServiceId: { [serviceId]: {
      source: 'connected', selection: 'group', groupId: 'claude-all',
      member: { assignment: 'per_session', profileId: 'member-a', decisionId: 'd-1', reason: 'initial_sampled', appliedAtMs: 1 },
    } } } as ConnectedServiceBindingsV1;
    const { tracked, resolve, restorations, failures } = harness({ spawnOptions: { directory: '/repo', connectedServices: memberBindings } });
    await expect(resolve({
      sessionId: 'session-1', tracked,
      classification: limitReport({ profileId: 'member-b', groupGeneration: null, perSessionMemberHome: true }),
    })).resolves.toEqual({
      status: 'bound', perSessionMemberHome: true,
      binding: { serviceId, groupId: 'claude-all', profileId: 'member-b', generation: null, credentialRevision: revision },
    });
    expect(restorations).toEqual([{ sessionId: 'session-1', serviceId, source: 'session_pool_binding' }]);
    expect(failures).toEqual([]);
  });

  it('falls back to the account default pool when the session records no binding for the service', async () => {
    const { tracked, resolve, restorations } = harness({
      spawnOptions: { directory: '/repo' },
      accountDefaults: poolBindings,
    });
    await expect(resolve({ sessionId: 'session-1', tracked, classification: limitReport() })).resolves.toMatchObject({
      status: 'bound', binding: { groupId: 'claude-all', profileId: 'member-a', generation: 3 },
    });
    expect(restorations).toEqual([{ sessionId: 'session-1', serviceId, source: 'account_default_pool' }]);
    expect(tracked.spawnOptions?.connectedServices).toEqual(poolBindings);
  });

  it('keeps the absence when no source names the reported pool', async () => {
    const { tracked, resolve, restorations, failures: harnessFailures } = harness({
      spawnOptions: { directory: '/repo', connectedServices: poolBindings },
    });
    await expect(resolve({
      sessionId: 'session-1', tracked, classification: limitReport({ groupId: 'another-pool' }),
    })).resolves.toEqual({ status: 'absent', reason: 'service_unbound', registeredServiceIds: [] });
    const unrecorded = harness({ spawnOptions: { directory: '/repo' }, accountDefaults: null });
    await expect(unrecorded.resolve({
      sessionId: 'session-1', tracked: unrecorded.tracked, classification: limitReport(),
    })).resolves.toMatchObject({ status: 'absent' });
    expect([...restorations, ...unrecorded.restorations]).toEqual([]);
    expect(harnessFailures.map(({ reason }) => reason)).toEqual(['reported_selection_outside_pool']);
    expect(unrecorded.failures.map(({ reason }) => reason)).toEqual(['no_pool']);
    expect(tracked.spawnOptions?.environmentVariables).toBeUndefined();
  });
});
