import { describe, expect, it, vi } from 'vitest';

import type { TrackedSession } from '@/daemon/types';
import { classifyCodexConnectedServiceAuthFailure } from '@/backends/codex/connectedServices/classifyCodexConnectedServiceAuthFailure';

import {
  HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY,
  type ConnectedServiceChildSelection,
} from '../connectedServiceChildEnvironment';
import type { ConnectedServiceRuntimeAuthApplyCapability } from '../credentials/lifecycleTypes';
import { handleConnectedServiceRuntimeAuthFailureForSession } from './handleConnectedServiceRuntimeAuthFailureForSession';
import {
  resolvePerSessionMemberHomeGroupId,
  withPerSessionMemberHomeReport,
} from './markPerSessionMemberHomeFailureReport';
import type { ConnectedServiceRuntimeFailureClassification } from './types';

/**
 * Incident 2026-12-03: twelve Codex workers sat on two spent accounts because the Codex runner
 * reported a member-home usage limit without its group, the daemon answered source_tuple_mismatch
 * ("Connected-service account already updated; the old turn was interrupted."), and no failover ran.
 * Every runner now reports a member-home failure through the one shared path.
 */
const CREDENTIAL_REVISION = 'csr_aaaaaaaaaaaaaaaaaaaaaa';

const launchSelection: ConnectedServiceChildSelection = {
  kind: 'profile', serviceId: 'openai-codex', profileId: 'b', credentialRevision: CREDENTIAL_REVISION,
};

function bindings(binding: Record<string, unknown>) {
  return { v: 1, bindingsByServiceId: { 'openai-codex': binding } };
}

const memberHome = bindings({
  source: 'connected', selection: 'group', groupId: 'codex-all',
  member: { assignment: 'per_session', profileId: 'b', decisionId: 'spawn-1', reason: 'initial_sampled', appliedAtMs: 1 },
});

function sessionWith(connectedServices: unknown) {
  return { getMetadataSnapshot: () => ({ connectedServices }) };
}

/** What the Codex app-server runner classifies for `usageLimitExceeded` on its member home. */
function codexUsageLimit(): ConnectedServiceRuntimeFailureClassification {
  const classification = classifyCodexConnectedServiceAuthFailure({
    providerErrorPath: true,
    error: { codexErrorInfo: 'usageLimitExceeded', message: 'You have hit your usage limit.' },
    serviceId: 'openai-codex',
    profileId: 'b',
    groupId: null,
    sourceAccountIdentity: { providerAccountId: 'acct-b', accountLabel: null, credentialRevision: CREDENTIAL_REVISION },
  });
  if (!classification) throw new Error('expected a usage-limit classification');
  return classification;
}

describe('withPerSessionMemberHomeReport', () => {
  it('marks a Codex member-home usage limit with its group and the member-home flag, as Claude does', () => {
    const observed = codexUsageLimit();
    expect(observed).toMatchObject({ kind: 'usage_limit', profileId: 'b', groupId: null });
    const reported = withPerSessionMemberHomeReport({ session: sessionWith(memberHome), launchSelection, classification: observed });
    expect(reported).toMatchObject({
      kind: 'usage_limit', serviceId: 'openai-codex', profileId: 'b', groupId: 'codex-all',
      credentialRevision: CREDENTIAL_REVISION, perSessionMemberHome: true,
    });
    expect(reported.groupGeneration ?? null).toBeNull();
  });

  it('marks a failure of the still-applied member while another member-home target is pending', () => {
    const pending = bindings({
      source: 'connected', selection: 'group', groupId: 'codex-all',
      member: { assignment: 'per_session', profileId: 'b', decisionId: 'spawn-1', reason: 'initial_sampled', appliedAtMs: 1 },
      materializedAssignment: { profileId: 'c', decisionId: 'recovery-1', reason: 'failover', fromProfileId: 'b', materializedAtMs: 2 },
    });
    expect(resolvePerSessionMemberHomeGroupId({ session: sessionWith(pending), launchSelection })).toBe('codex-all');
  });

  it.each([
    ['a direct-profile binding', bindings({ source: 'connected', selection: 'profile', profileId: 'b' })],
    ['a group binding with no per-session member', bindings({ source: 'connected', selection: 'group', groupId: 'codex-all' })],
    ['a group-home pending target', bindings({
      source: 'connected', selection: 'group', groupId: 'codex-all',
      materializedAssignment: { profileId: 'b', decisionId: 'r-1', reason: 'failover', materializedAtMs: 2, home: 'group' },
    })],
  ])('leaves the report unchanged for %s', (_label, connectedServices) => {
    const observed = codexUsageLimit();
    expect(withPerSessionMemberHomeReport({ session: sessionWith(connectedServices), launchSelection, classification: observed }))
      .toBe(observed);
  });

  // Incident 2026-12-06 (brain-designer): a runner launched on a new member by a failover whose
  // decision was still proposed read a binding that named the previous member; its Fable-limit
  // notice was dropped with no report. The launch member is reported; the daemon checks it.
  it.each([
    ['an applied member', { member: { assignment: 'per_session', profileId: 'previous', decisionId: 'spawn-1', reason: 'initial_sampled', appliedAtMs: 1 } }],
    ['a pending member-home target', { materializedAssignment: { profileId: 'next', decisionId: 'r-1', reason: 'failover', materializedAtMs: 2 } }],
  ])('reports the launch member when the binding still names another member as %s', (_label, ownership) => {
    const observed = codexUsageLimit();
    const drifted = bindings({ source: 'connected', selection: 'group', groupId: 'codex-all', ...ownership });
    expect(withPerSessionMemberHomeReport({ session: sessionWith(drifted), launchSelection, classification: observed }))
      .toMatchObject({ profileId: 'b', groupId: 'codex-all', perSessionMemberHome: true });
  });

  it('leaves a report that names a group, or another profile, unchanged', () => {
    const grouped = { ...codexUsageLimit(), groupId: 'codex-all', groupGeneration: 3 };
    expect(withPerSessionMemberHomeReport({ session: sessionWith(memberHome), launchSelection, classification: grouped })).toBe(grouped);
    const other = { ...codexUsageLimit(), profileId: 'other' };
    expect(withPerSessionMemberHomeReport({ session: sessionWith(memberHome), launchSelection, classification: other })).toBe(other);
  });

  it('leaves a report from a group-home launch unchanged', () => {
    const groupLaunch: ConnectedServiceChildSelection = {
      kind: 'group', serviceId: 'openai-codex', groupId: 'codex-all', activeProfileId: 'b', fallbackProfileId: 'b',
      generation: 3, credentialRevision: CREDENTIAL_REVISION,
    };
    const observed = codexUsageLimit();
    expect(withPerSessionMemberHomeReport({ session: sessionWith(memberHome), launchSelection: groupLaunch, classification: observed }))
      .toBe(observed);
  });
});

describe('a Codex usage limit on a member home starts the per-session failover', () => {
  const tracked = {
    startedBy: 'daemon',
    happySessionId: 'sess-codex',
    pid: 4242,
    spawnOptions: {
      directory: '/tmp/project',
      connectedServices: memberHome as never,
      environmentVariables: { [HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY]: JSON.stringify([launchSelection]) },
    },
  } as TrackedSession;
  const registryOnly = { directLiveHotAuth: 'unsupported' } satisfies ConnectedServiceRuntimeAuthApplyCapability;

  async function intake(report: ConnectedServiceRuntimeFailureClassification) {
    const switchAfterClassifiedFailure = vi.fn(async (_input: Record<string, unknown>) => ({
      status: 'switched' as const, activeProfileId: 'c', generation: 3, mode: 'restart_resume' as const,
    }));
    const result = await handleConnectedServiceRuntimeAuthFailureForSession({
      getChildren: () => [tracked],
      sessionId: 'sess-codex',
      switchesThisTurn: 0,
      classification: report,
      // The daemon's registration of this runner: its member home (isPerSessionMemberHomeRegistration).
      resolveRegisteredRuntimeAuthFailureSource: () => ({
        status: 'bound',
        binding: { serviceId: 'openai-codex', groupId: 'codex-all', profileId: 'b', generation: null, credentialRevision: CREDENTIAL_REVISION },
        perSessionMemberHome: true,
      }),
      runtimeAuthApply: registryOnly,
      switchCoordinator: { switchAfterClassifiedFailure } as never,
      restartSession: vi.fn(async () => {}),
      continueAfterRuntimeAuthSwitch: vi.fn(async () => {}),
      emitSessionEvent: vi.fn(),
    } as never);
    return { result, switchAfterClassifiedFailure };
  }

  it('was refused as source_tuple_mismatch while the Codex report left out its group', async () => {
    const { result, switchAfterClassifiedFailure } = await intake(codexUsageLimit());
    expect(result).toMatchObject({ status: 'recovery_superseded', reason: 'source_tuple_mismatch' });
    expect(switchAfterClassifiedFailure).not.toHaveBeenCalled();
  });

  it('moves the session to another member once the report carries its member home', async () => {
    const reported = withPerSessionMemberHomeReport({
      session: sessionWith(memberHome), launchSelection, classification: codexUsageLimit(),
    });
    const { result, switchAfterClassifiedFailure } = await intake(reported);
    expect(switchAfterClassifiedFailure).toHaveBeenCalledTimes(1);
    expect(switchAfterClassifiedFailure.mock.calls[0]![0]).toMatchObject({
      sessionId: 'sess-codex', serviceId: 'openai-codex', groupId: 'codex-all', reason: 'usage_limit', observedProfileId: 'b',
    });
    expect(result).not.toMatchObject({ status: 'recovery_superseded' });
  });
});
