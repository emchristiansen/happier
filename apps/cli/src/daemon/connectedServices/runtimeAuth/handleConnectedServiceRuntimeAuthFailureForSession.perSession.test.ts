import { describe, expect, it, vi } from 'vitest';

import { createClaudeRefreshRestartGate, type ClaudeRefreshRejection } from '../refresh/claudeRefreshRestart';
import { ConnectedServiceRuntimeRegistry } from '../runtimeRegistry/registry';
import { registerConnectedServiceTrackedSessionTargetsForDaemon } from '../startup/runtimeTargetRegistration';
import { buildTrackedSessionRespawnEnvironmentVariables } from '@/daemon/processSupervision/sessionRunnerRespawnDescriptor';
import type { TrackedSession } from '@/daemon/types';
import { HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY } from '../connectedServiceChildEnvironment';
import { authorizeConnectedServiceRuntimeAuthFailureSource, handleConnectedServiceRuntimeAuthFailureForSession } from './handleConnectedServiceRuntimeAuthFailureForSession';
import type { ConnectedServiceRuntimeFailureClassification } from './types';

/**
 * Spec A.4/A.5 (HPI-10, HPI-16): a per-session-owned session runs in its member's own home, so its
 * child selection is profile-kind, while recovery belongs to its logical group binding.
 */
const memberBinding = (overrides: Record<string, unknown> = {}) => ({
  v: 1,
  bindingsByServiceId: {
    'claude-subscription': {
      source: 'connected', selection: 'group', groupId: 'pool',
      member: { assignment: 'per_session', profileId: 'b', decisionId: 'spawn-1', reason: 'initial_sampled', appliedAtMs: 1 },
      ...overrides,
    },
  },
});

function trackedOnMemberHome(connectedServices: unknown): TrackedSession {
  return {
    startedBy: 'daemon',
    happySessionId: 'sess-owned',
    pid: 4242,
    spawnOptions: {
      directory: '/tmp/project',
      connectedServices: connectedServices as never,
      environmentVariables: {
        [HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY]: JSON.stringify([
          { kind: 'profile', serviceId: 'claude-subscription', profileId: 'b', credentialRevision: null },
        ]),
      },
    },
  } as TrackedSession;
}

function classification(overrides: Partial<ConnectedServiceRuntimeFailureClassification> = {}): ConnectedServiceRuntimeFailureClassification {
  return {
    kind: 'usage_limit', serviceId: 'claude-subscription', profileId: 'b', groupId: null,
    resetsAtMs: null, retryAfterMs: null, planType: null, rateLimits: null, source: 'structured_provider_error',
    ...overrides,
  };
}

async function intake(tracked: TrackedSession, report: ConnectedServiceRuntimeFailureClassification) {
  const switchAfterClassifiedFailure = vi.fn(async (_input: Record<string, unknown>) => ({
    status: 'switched' as const, activeProfileId: 'c', generation: 3, mode: 'restart_resume' as const,
  }));
  const result = await handleConnectedServiceRuntimeAuthFailureForSession({
    getChildren: () => [tracked],
    sessionId: tracked.happySessionId!,
    switchesThisTurn: 0,
    classification: report,
    switchCoordinator: { switchAfterClassifiedFailure } as never,
    restartSession: vi.fn(async () => {}),
    continueAfterRuntimeAuthSwitch: vi.fn(async () => {}),
    emitSessionEvent: vi.fn(),
  } as never);
  return { result, switchAfterClassifiedFailure };
}

describe('per-session recovery intake', () => {
  it('recovers the replacement runner’s own launch after registration advances without a waiter', async () => {
    const sessionId = 'cmx7thheftxzjnw01vdun188l';
    const groupId = 'claude-all';
    const profileId = 'ericchristiansen-mcortex';
    const serviceId = 'claude-subscription';
    const previous = 'csr_NWcRy52lPMAILCY4HJCMtrY5KHMi5RPq';
    const launch = 'csr_bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';
    const selection = (credentialRevision: string) => ({
      [HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY]: JSON.stringify([{ kind: 'profile', serviceId, profileId, credentialRevision }]),
    });
    const tracked = trackedOnMemberHome(memberBinding({
      groupId, member: { assignment: 'per_session', profileId, decisionId: 'spawn-2', reason: 'initial_sampled', appliedAtMs: 2 },
    }));
    tracked.happySessionId = sessionId;
    tracked.spawnOptions!.environmentVariables = buildTrackedSessionRespawnEnvironmentVariables({
      expandedEnvironmentVariables: selection(previous), extraEnvForChild: selection(launch),
    });
    const binding = { serviceId, groupId, profileId, generation: null,
      credentialRevision: 'csr_cccccccccccccccccccccccccccccccc' } as const;
    const runtimeRegistry = new ConnectedServiceRuntimeRegistry();
    const retired = { ...tracked, pid: 2320866 };
    registerConnectedServiceTrackedSessionTargetsForDaemon({ tracked: retired, runtimeRegistry });
    runtimeRegistry.adoptProviderObservedGroupAccountForSession({
      sessionId, serviceId, groupId, profileId: 'other-member', observedAtMs: 1,
    });
    const registered = registerConnectedServiceTrackedSessionTargetsForDaemon({ tracked, runtimeRegistry });
    expect(registered?.activeBindings).toContainEqual(expect.objectContaining({ groupId, profileId, credentialRevision: launch }));
    const gate = createClaudeRefreshRestartGate();
    const signal = vi.fn();
    const restart = (owner: TrackedSession, launchRevision: string, rejection?: ClaudeRefreshRejection, authFailed = false) =>
      gate.run<{ signaled: boolean }>({
        owner, profileId, launchRevision, rejection, authFailed, turnInProgress: () => false,
        read: async () => 'active', consumeIdle: () => false, log: vi.fn(), superseded: { signaled: false },
        request: async (probe, check) => {
          expect(await probe()).toBe('auth_failed');
          signal(owner.pid, check());
          return { signaled: true };
        },
      });
    const waiting = restart(retired, previous);
    expect(gate.authFailed(retired, profileId)).toBe(true);
    await waiting;
    expect(gate.matchesLaunch(retired, profileId, previous)).toBe(false);
    const input = {
      getChildren: () => [tracked], sessionId, switchesThisTurn: 0, switchCoordinator: null,
      matchesPendingClaudeRefresh: gate.matchesLaunch, wakePendingRefresh: gate.authFailed,
      classification: classification({ kind: 'auth_expired', groupId, profileId, perSessionMemberHome: true, credentialRevision: launch }),
      resolveRegisteredRuntimeAuthFailureSource: () => ({ status: 'bound', binding, perSessionMemberHome: true } as const),
      restartSession: async (owner: TrackedSession) => { await restart(owner, launch, { credentialRevision: launch }, true); },
      credentialRefreshService: { refreshConnectedServiceCredentialForRuntimeAuthFailure: vi.fn(async () => {
        throw new Error('A retired credential must not rotate its successor');
      }) },
    };
    await expect(handleConnectedServiceRuntimeAuthFailureForSession(input)).resolves.toMatchObject({
      status: 'credential_refreshed', restartRequested: true,
    });
    expect(input.credentialRefreshService.refreshConnectedServiceCredentialForRuntimeAuthFailure).not.toHaveBeenCalled();
    expect(signal.mock.calls).toEqual([[retired.pid, 'auth_failed'], [tracked.pid, 'auth_failed']]);
    expect(tracked.spawnOptions!.environmentVariables).toEqual(selection(launch));
    const successor = { ...tracked, pid: 4243, spawnOptions: { ...tracked.spawnOptions!, environmentVariables: selection(binding.credentialRevision) } };
    const retry = { ...input, getChildren: () => [successor], recoveryInvocationSource: 'scheduler_retry' as const,
      continueAfterRuntimeAuthSwitch: vi.fn(async () => {}) };
    await expect(handleConnectedServiceRuntimeAuthFailureForSession(retry)).resolves.toMatchObject({ status: 'recovery_superseded' });
    await expect(handleConnectedServiceRuntimeAuthFailureForSession({
      ...retry, admittedClaudeLaunchRevision: launch,
    })).resolves.toMatchObject({ status: 'credential_refreshed', pendingProviderOutcome: true });
    expect(retry.continueAfterRuntimeAuthSwitch).toHaveBeenCalledOnce();
    expect(input.credentialRefreshService.refreshConnectedServiceCredentialForRuntimeAuthFailure).not.toHaveBeenCalled();
    await expect(authorizeConnectedServiceRuntimeAuthFailureSource({
      ...input, reportingPid: retired.pid,
    })).resolves.toMatchObject({ status: 'recovery_superseded' });
    await expect(authorizeConnectedServiceRuntimeAuthFailureSource({
      ...input, recoveryInvocationSource: 'scheduler_retry',
    })).resolves.toMatchObject({ status: 'current_credential_revision' });
    for (const recoveryInvocationSource of ['daemon_report', 'scheduler_retry'] as const) {
      await expect(handleConnectedServiceRuntimeAuthFailureForSession({
        ...input, recoveryInvocationSource, classification: { ...input.classification, credentialRevision: previous },
      })).resolves.toMatchObject({ status: 'recovery_superseded' });
    }
  });

  it('joins a deferred rotation only for the busy runner’s exact launch revision and lets only its matching retry continue', async () => {
    const tracked = trackedOnMemberHome(memberBinding());
    const launch = 'csr_aaaaaaaaaaaaaaaaaaaaaa';
    const binding = { serviceId: 'claude-subscription', groupId: 'pool', profileId: 'b', generation: null,
      credentialRevision: 'csr_bbbbbbbbbbbbbbbbbbbbbb' } as const;
    const report = classification({ kind: 'auth_expired', groupId: 'pool', perSessionMemberHome: true, credentialRevision: launch });
    const input = {
      getChildren: () => [tracked], sessionId: 'sess-owned', switchesThisTurn: 0, switchCoordinator: null,
      classification: report,
      resolveRegisteredRuntimeAuthFailureSource: () => ({ status: 'bound', binding, perSessionMemberHome: true } as const),
      matchesPendingClaudeRefresh: (owner: TrackedSession, profile: string, revision: string) =>
        owner === tracked && profile === 'b' && revision === launch,
      wakePendingRefresh: vi.fn(() => true),
    };
    await expect(handleConnectedServiceRuntimeAuthFailureForSession(input)).resolves.toMatchObject({
      status: 'credential_refreshed', pendingProviderOutcome: true,
    });
    expect(input.wakePendingRefresh).toHaveBeenCalledWith(tracked, 'b', { credentialRevision: launch });
    await expect(handleConnectedServiceRuntimeAuthFailureForSession({
      ...input, classification: { ...report, credentialRevision: 'csr_cccccccccccccccccccccc' },
    })).resolves.toMatchObject({ status: 'recovery_superseded' });
    const continueAfterRuntimeAuthSwitch = vi.fn(async () => {});
    await handleConnectedServiceRuntimeAuthFailureForSession({ ...input, recoveryInvocationSource: 'scheduler_retry', continueAfterRuntimeAuthSwitch });
    await expect(handleConnectedServiceRuntimeAuthFailureForSession({
      ...input, recoveryInvocationSource: 'scheduler_retry', continueAfterRuntimeAuthSwitch,
      classification: { ...report, credentialRevision: 'csr_cccccccccccccccccccccc' },
    })).resolves.toMatchObject({ status: 'recovery_superseded' });
    expect(continueAfterRuntimeAuthSwitch).toHaveBeenCalledOnce();
    expect(input.wakePendingRefresh).toHaveBeenCalledOnce();
  });
  it.each(['rate_limit', 'capacity', 'usage_limit'] as const)('does not wake a refresh for %s (429, 529 or usage limit)', async (kind) => {
    const tracked = trackedOnMemberHome(memberBinding());
    const wakePendingRefresh = vi.fn(() => true);
    await handleConnectedServiceRuntimeAuthFailureForSession({
      getChildren: () => [tracked], sessionId: 'sess-owned', switchesThisTurn: 0,
      classification: classification({ kind }), wakePendingRefresh, switchCoordinator: null,
    });
    expect(wakePendingRefresh).not.toHaveBeenCalled();
  });

  it('joins a pending refresh on a live authentication failure without switching pool members', async () => {
    const tracked = trackedOnMemberHome(memberBinding());
    const wakePendingRefresh = vi.fn(() => true);
    const result = await handleConnectedServiceRuntimeAuthFailureForSession({
      getChildren: () => [tracked], sessionId: 'sess-owned', switchesThisTurn: 0,
      classification: classification({ kind: 'auth_expired' }), wakePendingRefresh, switchCoordinator: null,
    });
    expect(wakePendingRefresh).toHaveBeenCalledWith(tracked, 'b', { credentialRevision: null });
    expect(result).toMatchObject({ status: 'credential_refreshed', pendingProviderOutcome: true });
  });

  it('routes an attributed member-home usage limit to the group, not a direct-profile action (HPI-16)', async () => {
    const { result, switchAfterClassifiedFailure } = await intake(trackedOnMemberHome(memberBinding()), classification());
    expect(result).not.toMatchObject({ status: 'recovery_action_required' });
    expect(switchAfterClassifiedFailure).toHaveBeenCalledTimes(1);
    expect(switchAfterClassifiedFailure.mock.calls[0]![0]).toMatchObject({
      sessionId: 'sess-owned', serviceId: 'claude-subscription', groupId: 'pool', reason: 'usage_limit', observedProfileId: 'b',
    });
  });

  it('routes a failover-pending member-home session to the group as well', async () => {
    const tracked = trackedOnMemberHome(memberBinding({
      materializedAssignment: { profileId: 'c', decisionId: 'recovery-1', reason: 'failover', fromProfileId: 'b', materializedAtMs: 2 },
    }));
    const { switchAfterClassifiedFailure } = await intake(tracked, classification());
    expect(switchAfterClassifiedFailure).toHaveBeenCalledTimes(1);
  });

  it('moves a session off a revoked member through the group instead of requiring a reconnect (HPI-10)', async () => {
    const { result, switchAfterClassifiedFailure } = await intake(
      trackedOnMemberHome(memberBinding()),
      classification({ kind: 'account_disabled', groupId: 'pool', source: 'daemon_member_revocation', sourceKey: 'per_session_member_revoked:b' }),
    );
    expect(result).not.toMatchObject({ status: 'recovery_action_required' });
    expect(switchAfterClassifiedFailure).toHaveBeenCalledTimes(1);
    expect(switchAfterClassifiedFailure.mock.calls[0]![0]).toMatchObject({ groupId: 'pool', reason: 'account_disabled', observedProfileId: 'b' });
  });

  it('keeps a genuine direct-profile session on its direct-profile recovery', async () => {
    const tracked = trackedOnMemberHome({
      v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'profile', profileId: 'b' } },
    });
    const usage = await intake(tracked, classification());
    expect(usage.switchAfterClassifiedFailure).not.toHaveBeenCalled();
    const disabled = await intake(tracked, classification({ kind: 'account_disabled' }));
    expect(disabled.switchAfterClassifiedFailure).not.toHaveBeenCalled();
    expect(disabled.result).toMatchObject({ status: 'recovery_action_required', action: { kind: 'reconnect_profile' } });
  });
});
