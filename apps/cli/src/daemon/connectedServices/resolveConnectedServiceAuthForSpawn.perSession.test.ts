import { createTestMetadata } from '@/testkit/backends/sessionMetadata';
import { createPerSessionStaleQuotaRefresher } from './accountGroups/perSession/refreshStaleMemberQuotaBeforeDraw';
import { resolveCodexConnectedServiceSwitchContinuity } from '@/backends/codex/connectedServices/resolveCodexConnectedServiceSwitchContinuity';
import type { TrackedSession } from '@/daemon/types';
import type { ConnectedServiceBindingsV1 } from '@happier-dev/protocol';
import { parseConnectedServiceBindingSelections } from './parseConnectedServicesBindings';
import { prepareSessionSwitchAccount } from './sessionAuthSwitch/prepareSessionSwitchAccount';
import { switchSessionConnectedServiceAuth } from './sessionAuthSwitch/switchSessionConnectedServiceAuth';
import { ConnectedServiceSessionAuthSwitchLockRegistry, createConnectedServiceSessionAuthSwitchCore } from './runtimeAuth/connectedServiceSessionAuthSwitchCore';
import { mkdir, mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';

import { describe, expect, it, vi } from 'vitest';

import {
  buildConnectedServiceCredentialRecord,
  ConnectedServiceAuthGroupPolicyV1Schema,
  sealAccountScopedBlobCiphertext,
  type ConnectedServiceAuthGroupV1,
} from '@happier-dev/protocol';

import type { Credentials } from '@/persistence';
import type { ApiClient } from '@/api/api';
import { resolveClaudeCodeCredentialsFilePath } from '@/backends/claude/connectedServices/nativeAuth/claudeCodeCredentialFile';
import { NEW_CALLER_SPAWN_NATIVE_SOURCE } from '@/daemon/connectedServices/connectedServiceSpawnNativeSource';
import { ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore } from './accountGroups/quotas/ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore';
import { PerSessionAssignmentLedger, resolvePerSessionAssignmentLedgerPath } from './accountGroups/perSession/PerSessionAssignmentLedger';
import { PerSessionAssignmentRuntime } from './accountGroups/perSession/PerSessionAssignmentRuntime';
import { CLAUDE_SUBSCRIPTION_OAUTH_SCOPE } from './descriptors/connectedAccountDescriptors';
import { resolveConnectedServiceSelectionHomeDir } from './homes/resolveConnectedServiceHomeDir';
import { resolveConnectedServiceAuthForSpawnOfExactBindings, resolveSessionAccountSwitchBinding } from './resolveConnectedServiceAuthForSpawn';
import { ConnectedServicePerSessionSpawnError } from './accountGroups/perSession/resolvePerSessionGroupMemberForSpawn';
import {
  ConnectedServiceGroupMemberHeldForSpawnError,
  NO_CONNECTED_SERVICE_MEMBER_HOLDS,
  type ConnectedServiceMemberHoldView,
} from './accountGroups/holds/connectedServiceMemberHolds';

const NOW = 1_000_000;

const credentials = {
  token: 'happy-token',
  encryption: { type: 'legacy', secret: new Uint8Array(32).fill(9) },
} satisfies Credentials;

function sealedFor(profileId: string) {
  if (credentials.encryption.type !== 'legacy') throw new Error('legacy fixture');
  const record = buildConnectedServiceCredentialRecord({
    now: NOW,
    serviceId: 'claude-subscription',
    profileId,
    kind: 'oauth',
    expiresAt: NOW + 3_600_000,
    oauth: {
      accessToken: `${profileId}-access`,
      refreshToken: `${profileId}-refresh`,
      idToken: null,
      scope: CLAUDE_SUBSCRIPTION_OAUTH_SCOPE,
      tokenType: 'Bearer',
      providerAccountId: `${profileId}-acct`,
      providerEmail: null,
    },
  });
  return {
    sealed: {
      format: 'account_scoped_v1',
      ciphertext: sealAccountScopedBlobCiphertext({
        kind: 'connected_service_credential',
        material: { type: 'legacy', secret: credentials.encryption.secret },
        payload: record,
        randomBytes: (length) => randomBytes(length),
      }),
    },
    metadata: { kind: 'oauth', providerEmail: null, providerAccountId: `${profileId}-acct`, expiresAt: record.expiresAt },
  };
}

function perSessionGroup(strategy: 'per_session_softmax' | 'per_session_uniform' | 'priority' = 'per_session_softmax', groupId = 'pool'): ConnectedServiceAuthGroupV1 {
  const member = (profileId: string, priority: number) => ({
    v: 1 as const, serviceId: 'claude-subscription' as const, groupId, profileId,
    enabled: true, priority, state: { v: 1 as const }, createdAt: priority, updatedAt: priority,
  });
  return {
    v: 1,
    serviceId: 'claude-subscription',
    groupId,
    displayName: null,
    activeProfileId: 'a',
    generation: 3,
    runtimeStateRevision: 0,
    policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ v: 1, strategy }),
    state: { v: 1 },
    members: [member('a', 1), member('b', 2)],
    createdAt: 1,
    updatedAt: 1,
  };
}

async function fixture(strategy: 'per_session_softmax' | 'per_session_uniform' | 'priority' = 'per_session_softmax', groupId = 'pool') {
  const baseDir = await mkdtemp(join(tmpdir(), 'happier-per-session-spawn-base-'));
  const activeServerDir = await mkdtemp(join(tmpdir(), 'happier-per-session-spawn-server-'));
  const home = await mkdtemp(join(tmpdir(), 'happier-per-session-spawn-home-'));
  await mkdir(join(home, '.claude', 'projects'), { recursive: true });
  const processEnv = { HOME: home, USER: 'happier-test-user', CLAUDE_CONFIG_DIR: join(home, '.claude') };
  const updateConnectedServiceAuthGroupActiveProfile = vi.fn(async () => {
    throw new Error('per-session spawn must never move the shared pointer');
  });
  const api = {
    readConnectedServiceCredentialHealth: vi.fn(async () => ({ kind: 'found' as const, status: 'connected' as const, health: null })),
    getConnectedServiceAuthGroup: vi.fn(async () => perSessionGroup(strategy, groupId)),
    updateConnectedServiceAuthGroupActiveProfile,
    getConnectedServiceCredentialSealed: vi.fn(async (params: { serviceId: string; profileId: string }) =>
      params.serviceId === 'claude-subscription' ? sealedFor(params.profileId) : null),
  } as unknown as ApiClient;
  const runtimeQuotaSnapshots = new ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore();
  const ledger = new PerSessionAssignmentLedger(resolvePerSessionAssignmentLedgerPath(activeServerDir));
  const runtime = new PerSessionAssignmentRuntime({
    ledger, ownerMachineId: 'machine-1', reservationApi: null, nowMs: () => NOW,
    listLiveDecisions: () => [], listLiveSubjectIds: () => new Set(), probeRunnerPresence: async () => 'present',
  });
  const deps = (uniformSample?: () => number) => ({ ...runtime.spawnDeps, ...(uniformSample ? { uniformSample } : {}) });
  return { baseDir, activeServerDir, processEnv, api, runtimeQuotaSnapshots, ledger, deps, updateConnectedServiceAuthGroupActiveProfile };
}

function recordScores(store: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore, scores: Record<string, number>) {
  recordServiceScores(store, scores, 'claude-subscription', 'pool');
}

function recordServiceScores(store: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore, scores: Record<string, number>, serviceId: 'openai-codex' | 'claude-subscription', groupId: string, fetchedAt = NOW - 1, meterId = 'weekly') {
  for (const [profileId, remaining] of Object.entries(scores)) {
    store.recordSnapshot({
      serviceId,
      groupId,
      profileId,
      snapshot: {
        v: 1, serviceId, profileId, fetchedAt, staleAfterMs: 300_000,
        planLabel: 'Max', accountLabel: `${profileId}@example.test`,
        meters: [{
          meterId, label: 'Weekly', used: null, limit: null, unit: 'unknown',
          utilizationPct: 100 - remaining, remainingPct: remaining, resetsAt: NOW + 600_000, status: 'ok', details: {},
        }],
      },
    });
  }
}

describe('resolveConnectedServiceAuthForSpawn per_session_softmax', () => {
  it('materializes the drawn member through its own member home without moving the shared pointer (T1, T2)', async () => {
    const f = await fixture();
    recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
    const result = await resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
      agentId: 'claude',
      connectedServicesBindingsRaw: {
        v: 1,
        bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool' } },
      },
      materializationKey: 'session-1',
      activeServerDir: f.activeServerDir,
      baseDir: f.baseDir,
      credentials,
      api: f.api,
      processEnv: f.processEnv,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
      quotaFreshnessMs: 300_000,
      nowMs: () => NOW,
      sessionId: 'session-1',
      perSessionAssignment: f.deps(() => 0.0001),
    });

    const binding = result!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, unknown>;
    const drawn = (binding.materializedAssignment as { profileId: string }).profileId;
    expect(['a', 'b']).toContain(drawn);
    expect(binding).toMatchObject({
      source: 'connected', selection: 'group', groupId: 'pool',
      // No reservation resource: local degraded selection at 2τ.
      materializedAssignment: { profileId: drawn, reason: 'initial_sampled', temperature: 3, offsetPercent: 10 },
    });
    expect(binding.member).toBeUndefined();
    expect(f.updateConnectedServiceAuthGroupActiveProfile).not.toHaveBeenCalled();

    const memberHome = resolveConnectedServiceSelectionHomeDir({
      activeServerDir: f.activeServerDir, serviceId: 'claude-subscription', agentId: 'claude', fallbackProfileId: drawn,
      selection: { kind: 'profile', profileId: drawn },
    });
    expect(result!.env.CLAUDE_CONFIG_DIR!.startsWith(memberHome)).toBe(true);
    const credential = JSON.parse(await readFile(resolveClaudeCodeCredentialsFilePath(result!.env.CLAUDE_CONFIG_DIR!), 'utf8'));
    expect(credential.claudeAiOauth.accessToken).toBe(`${drawn}-access`);

    const entries = f.ledger.list();
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({ sessionId: 'session-1', origin: 'spawn', state: 'pending', proposal: { profileId: drawn } });
  });

  it.each([
    ['resume', 'b'], ['named start', 'b'], ['direct resume', 'b'],
    ['resume', 'a'], ['named start', 'a'],
  ] as const)('ranks the full pool on %s when only %s has measured room', async (mode, measured) => {
    const groupId = 'claude-all';
    const serviceId = 'claude-subscription';
    const f = await fixture('per_session_uniform', groupId);
    const direct = mode === 'direct resume';
    recordServiceScores(f.runtimeQuotaSnapshots, { [measured]: 60 }, serviceId, groupId, NOW - 1, 'seven_day_opus');
    const target = mode !== 'named start'
      ? { member: { assignment: 'per_session', profileId: 'a', decisionId: 'prior', reason: 'initial_sampled', appliedAtMs: 1 } }
      : { initialProfileId: 'a' };
    const result = await resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
      agentId: 'claude', modelId: 'claude-opus-5-5', sessionId: 'pool-session', materializationKey: 'pool-session',
      connectedServicesBindingsRaw: { v: 1, bindingsByServiceId: {
        [serviceId]: { source: 'connected', selection: 'group', groupId, ...target },
      } },
      activeServerDir: f.activeServerDir, baseDir: f.baseDir, credentials, api: f.api, processEnv: f.processEnv,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots, nowMs: () => NOW,
      ...(direct ? { resumingPersistedAssignment: true } : { perSessionAssignment: f.deps(() => 0) }),
    });
    expect(result!.connectedServicesBindings.bindingsByServiceId[serviceId]).toMatchObject({
      materializedAssignment: { profileId: measured, reason: 'initial_sampled', probability: 1 },
    });
  });

  it.each([[45, 'a'], [0, 'b']] as const)('credential restart reuses a with %i percent left only while usable', async (remaining, expected) => {
    const groupId = 'claude-all';
    const serviceId = 'claude-subscription';
    const f = await fixture('per_session_uniform', groupId);
    recordServiceScores(f.runtimeQuotaSnapshots, { a: remaining, b: 90 }, serviceId, groupId, NOW - 1, 'seven_day');
    const result = await resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
      agentId: 'claude', sessionId: 'pool-session', materializationKey: 'pool-session',
      connectedServicesBindingsRaw: { v: 1, bindingsByServiceId: {
        [serviceId]: { source: 'connected', selection: 'group', groupId,
          member: { assignment: 'per_session', profileId: 'a', decisionId: 'prior', reason: 'initial_sampled', appliedAtMs: 1 } },
      } },
      activeServerDir: f.activeServerDir, baseDir: f.baseDir, credentials, api: f.api, processEnv: f.processEnv,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots, nowMs: () => NOW,
      perSessionAssignment: { ...f.deps(() => 0.99), credentialRestart: { serviceId, profileId: 'a' } },
    });
    expect(result!.connectedServicesBindings.bindingsByServiceId[serviceId]).toMatchObject(
      expected === 'a' ? { member: { profileId: 'a', decisionId: 'prior' } } : { materializedAssignment: { profileId: 'b' } },
    );
    if (expected === 'a') expect(result!.perSessionSpawnDecisionIds ?? []).toEqual([]);
  });

  it('keeps custody when a bound pending launch becomes ineligible before replay', async () => {
    const groupId = 'claude-all';
    const serviceId = 'claude-subscription';
    const f = await fixture('per_session_uniform', groupId);
    recordServiceScores(f.runtimeQuotaSnapshots, { a: 60 }, serviceId, groupId, NOW - 1, 'seven_day');
    const spawn = (connectedServicesBindingsRaw: unknown, now: number) => resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
      agentId: 'claude', sessionId: 'pending-session', materializationKey: 'pending-session',
      connectedServicesBindingsRaw,
      activeServerDir: f.activeServerDir, baseDir: f.baseDir, credentials, api: f.api, processEnv: f.processEnv,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots, nowMs: () => now, perSessionAssignment: f.deps(() => 0),
    });
    const first = await spawn({ v: 1, bindingsByServiceId: {
      [serviceId]: { source: 'connected', selection: 'group', groupId },
    } }, NOW);
    const [entry] = f.ledger.list();
    expect(entry.proposal.profileId).toBe('a');
    await f.ledger.markLaunchAttempted([entry.decisionId], NOW);
    recordServiceScores(f.runtimeQuotaSnapshots, { a: 0, b: 60 }, serviceId, groupId, NOW, 'seven_day');
    await expect(spawn(first!.connectedServicesBindings, NOW + 1)).rejects.toMatchObject({
      code: 'per_session_launch_unsettled',
    });
    expect(f.ledger.list().map(item => item.decisionId)).toEqual([entry.decisionId]);
  });

  it('starts an explicitly named member (T8) and replays the same decision on a retried spawn', async () => {
    const f = await fixture();
    recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
    const spawn = () => resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
      agentId: 'claude',
      connectedServicesBindingsRaw: {
        v: 1,
        bindingsByServiceId: {
          'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool', initialProfileId: 'a' },
        },
      },
      materializationKey: 'session-2',
      activeServerDir: f.activeServerDir,
      baseDir: f.baseDir,
      credentials,
      api: f.api,
      processEnv: f.processEnv,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
      quotaFreshnessMs: 300_000,
      nowMs: () => NOW,
      sessionId: 'session-2',
      perSessionAssignment: f.deps(() => 0.99),
    });
    const first = await spawn();
    const firstBinding = first!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>;
    expect(firstBinding.materializedAssignment).toMatchObject({ profileId: 'a', reason: 'initial_requested' });
    expect(firstBinding.initialProfileId).toBe('a');
    const second = await spawn();
    const secondBinding = second!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>;
    expect(f.ledger.list()).toHaveLength(1);
    expect(secondBinding.materializedAssignment.decisionId).toBe(firstBinding.materializedAssignment.decisionId);
  });

  it('never replays a spawn decision a later decision of the session replaced, so its switch is not refused as superseded (2026-12-08)', async () => {
    const f = await fixture();
    recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
    const spawn = (now: number) => resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
      agentId: 'claude',
      connectedServicesBindingsRaw: {
        v: 1,
        bindingsByServiceId: {
          'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool', initialProfileId: 'a' },
        },
      },
      materializationKey: 'session-3',
      activeServerDir: f.activeServerDir,
      baseDir: f.baseDir,
      credentials,
      api: f.api,
      processEnv: f.processEnv,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
      quotaFreshnessMs: 300_000,
      nowMs: () => now,
      sessionId: 'session-3',
      perSessionAssignment: f.deps(() => 0.99),
    });
    const first = await spawn(NOW);
    const firstDecisionId = (first!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>)
      .materializedAssignment.decisionId as string;
    // A recovery replaced that pending target (its application failed); the spawn entry stays pending.
    const replacing = f.ledger.get(firstDecisionId)!;
    await f.ledger.recordProposal({
      decisionId: 'recovery-session-3-x', sessionId: 'session-3', serviceId: 'claude-subscription', groupId: 'pool',
      origin: 'recovery', proposal: { ...replacing.proposal, decisionId: 'recovery-session-3-x' },
      replacesDecisionIds: [firstDecisionId], nowMs: NOW,
    });
    const second = await spawn(NOW + 1_000);
    const secondBinding = second!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>;
    // Before: the replaced decision was replayed, and readPerSessionCommittedTargetProfileId (null for a
    // replaced decision) made every switch's currentness check fail as credential_revision_superseded.
    expect(secondBinding.materializedAssignment.decisionId).not.toBe(firstDecisionId);
    expect(f.ledger.isReplaced(secondBinding.materializedAssignment.decisionId)).toBe(false);
  });

  describe('member holds (composition with t_1b770ae5 HOLD-01/02)', () => {
    const heldView = (...profileIds: string[]): ConnectedServiceMemberHoldView => ({
      status: 'readable',
      modelHolds: [],
      holdsByProfileId: new Map(profileIds.map((profileId) => [profileId, {
        serviceId: 'claude-subscription', profileId, reason: 'operator hold', source: 'test', heldAtMs: NOW - 1,
        lifetime: { kind: 'until_released' as const },
      }])),
    });
    const spawnWith = (f: Awaited<ReturnType<typeof fixture>>, readMemberHolds: () => Promise<ConnectedServiceMemberHoldView>, binding: Record<string, unknown> = {}) =>
      resolveConnectedServiceAuthForSpawnOfExactBindings({
        nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
        agentId: 'claude',
        connectedServicesBindingsRaw: {
          v: 1,
          bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool', ...binding } },
        },
        materializationKey: 'session-held',
        activeServerDir: f.activeServerDir,
        baseDir: f.baseDir,
        credentials,
        api: f.api,
        processEnv: f.processEnv,
        runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
        quotaFreshnessMs: 300_000,
        nowMs: () => NOW,
        sessionId: 'session-held',
        perSessionAssignment: f.deps(() => 0.0001),
        readMemberHolds,
      });

    it.each([
      ['codex', 'openai-codex', 'codex-all', 'fixed'],
      ['claude', 'claude-subscription', 'claude-all', 'fixed'],
      ['claude', 'claude-subscription', 'claude-all', 'held'],
    ] as const)('switches %s (%s, %s) from a %s account to an unheld member and preserves it on resume', async (agentId, serviceId, groupId, prior) => {
      const f = await fixture();
      recordServiceScores(f.runtimeQuotaSnapshots, { a: 90, b: 80 }, serviceId, groupId);
      const source = perSessionGroup(prior === 'held' ? 'per_session_uniform' : 'per_session_softmax');
      const group = { ...source, serviceId, groupId, members: source.members.map(member => ({ ...member, serviceId, groupId })) };
      const api = Object.assign(f.api, {
        getConnectedServiceAuthGroup: async () => group,
        listConnectedServiceProfiles: async () => ({ profiles: group.members.map(({ profileId }) => ({ profileId, status: 'connected' })) }),
      });
      const sessionId = 'existing-session';
      const resume = agentId === 'claude' ? 'existing-vendor-transcript' : undefined;
      const target: ConnectedServiceBindingsV1 = { v: 1, bindingsByServiceId: {
        [serviceId]: { source: 'connected', selection: 'group', groupId },
      } };
      const tracked: TrackedSession = {
        happySessionId: sessionId, pid: 123, startedBy: 'daemon', vendorResumeId: resume,
        spawnOptions: { backendTarget: { kind: 'builtInAgent', agentId }, directory: f.baseDir, resume,
          connectedServices: { v: 1, bindingsByServiceId: { [serviceId]: { source: 'connected', selection: 'profile', profileId: 'a' } } } },
      };
      if (prior === 'held') {
        // The launch copy names b, but the webhook confirms the runner switched to a since then.
        tracked.spawnOptions!.connectedServices = { v: 1, bindingsByServiceId: {
          [serviceId]: { source: 'connected', selection: 'group', groupId, profileId: 'b' },
        } };
        tracked.happySessionMetadataFromLocalWebhook = createTestMetadata({ connectedServices: {
          v: 1, bindingsByServiceId: { [serviceId]: { source: 'connected', selection: 'group', groupId,
            member: { assignment: 'per_session', profileId: 'a', decisionId: 'prior', reason: 'initial_sampled', appliedAtMs: NOW - 5 },
          } },
        } });
      }
      const spawn = {
        api, accountUsageStore: null, runtimeQuotaSnapshots: f.runtimeQuotaSnapshots, quotaFreshnessMs: 300_000,
        nowMs: NOW, sessionId, predictiveSoftSwitchMode: 'unsupported' as const, perSessionAssignment: f.deps(() => 0),
        perSessionSubjectId: sessionId, clock: () => NOW, perSessionDeadlineAtMs: NOW + 30_000,
        perSessionRequiredModelIds: [], readMemberHolds: async () => heldView('a'),
      };
      const persistSessionBindings = vi.fn();
      const restartSession = vi.fn();
      const hotApply = vi.fn(async () => ({ ok: true as const }));
      const result = await switchSessionConnectedServiceAuth({
        core: createConnectedServiceSessionAuthSwitchCore({ locks: new ConnectedServiceSessionAuthSwitchLockRegistry() }),
        request: { sessionId, agentId, bindings: target }, getChildren: () => [tracked], api,
        prepareAccountSwitch: async () => prepareSessionSwitchAccount({ serviceId, bindings: target, spawn, tracked }),
        postSwitchVerificationMode: { kind: 'disabled_for_test_only', reason: 'fixture observes persistence and runtime handoff' },
        resolveContinuity: async (input) => {
          if (agentId === 'claude') return { mode: 'restart_rematerialize', checkedReplacementContext: { sessionDirectory: f.baseDir, vendorResumeId: resume } };
          const continuity = await resolveCodexConnectedServiceSwitchContinuity({
            sessionId, agentId, serviceId, previousBinding: input.previous, nextBinding: input.next,
            fromBindings: input.previousBindings, toBindings: input.normalizedBindings, vendorResumeId: resume,
          });
          if (continuity.mode === 'hot_apply') return { mode: 'hot_apply' };
          throw new Error('Expected native Codex account adoption');
        },
        hotApply, registerHotApplyTargets: vi.fn(), emitSessionEvent: vi.fn(), persistSessionBindings, restartSession,
      });
      if (!result.ok) throw new Error(result.errorCode);
      if (agentId === 'codex') {
        expect(result.action).toBe('hot_applied');
        expect(hotApply).toHaveBeenCalledWith(expect.objectContaining({ tracked }));
        expect(restartSession).not.toHaveBeenCalled();
      } else {
        expect(result.action).toBe('restart_requested');
        expect(restartSession).toHaveBeenCalledWith(tracked);
      }
      expect(tracked.happySessionId).toBe(sessionId);
      expect(tracked.spawnOptions?.resume).toBe(resume);
      const saved = persistSessionBindings.mock.calls[0]?.[0];
      expect(saved).toMatchObject({ sessionId, normalizedBindings: { bindingsByServiceId: { [serviceId]: {
        selection: 'group', groupId, profileId: 'b', materializedAssignment: { profileId: 'b' },
      } } } });
      const selections = parseConnectedServiceBindingSelections(saved.normalizedBindings);
      const resumed = await resolveSessionAccountSwitchBinding({ ...spawn, selections });
      expect(resumed.bindings.bindingsByServiceId[serviceId]).toMatchObject({ selection: 'group', groupId, materializedAssignment: { profileId: 'b' } });
      expect(f.ledger.list()).toHaveLength(1);
    });

    it.each([0, 80])('revalidates a same-group member with %i percent remaining', async remaining => {
      const f = await fixture('per_session_uniform');
      recordScores(f.runtimeQuotaSnapshots, { a: 80, b: remaining });
      const serviceId = 'claude-subscription';
      const result = await prepareSessionSwitchAccount({
        serviceId, bindings: { v: 1, bindingsByServiceId: { [serviceId]: { source: 'connected', selection: 'group', groupId: 'pool' } } },
        tracked: { happySessionId: 'switch', pid: 123, startedBy: 'daemon',
          happySessionMetadataFromLocalWebhook: createTestMetadata({ connectedServices: {
            v: 1, bindingsByServiceId: { [serviceId]: { source: 'connected', selection: 'group', groupId: 'pool',
              member: { assignment: 'per_session', profileId: 'b', decisionId: 'prior', reason: 'initial_sampled', appliedAtMs: NOW - 5 },
            } },
          } }),
        },
        spawn: {
          api: f.api, accountUsageStore: null, runtimeQuotaSnapshots: f.runtimeQuotaSnapshots, quotaFreshnessMs: 300_000,
          nowMs: NOW, sessionId: 'switch', predictiveSoftSwitchMode: 'unsupported', perSessionAssignment: f.deps(() => 0),
          perSessionSubjectId: 'switch', clock: () => NOW, perSessionDeadlineAtMs: NOW + 60_000,
          readMemberHolds: async () => heldView(),
        },
      });
      expect(result).toMatchObject({ ok: true, bindings: { bindingsByServiceId: {
        [serviceId]: remaining ? { member: { profileId: 'b' } } : { materializedAssignment: { profileId: 'a' } },
      } } });
      expect(f.ledger.list()).toHaveLength(remaining ? 0 : 1);
    });

    it.each(['claude-fable-5', 'claude-opus-5'])('checks the live %s model after launching on Opus', async modelId => {
      const f = await fixture('per_session_uniform');
      const serviceId = 'claude-subscription';
      f.runtimeQuotaSnapshots.recordSnapshot({
        serviceId, groupId: 'pool', profileId: 'b',
        snapshot: {
          v: 1, serviceId, profileId: 'b', fetchedAt: NOW - 1, staleAfterMs: 300_000,
          planLabel: 'Max', accountLabel: 'b@example.test',
          meters: [{ meterId: 'weekly_scoped', label: 'Fable', used: null, limit: null, unit: 'unknown',
            utilizationPct: 100, remainingPct: 0, resetsAt: NOW + 600_000, status: 'ok', details: { modelDisplayName: 'Fable' } }],
        },
      });
      const tracked: TrackedSession = {
        happySessionId: 'switch', pid: 123, startedBy: 'daemon',
        spawnOptions: { directory: f.baseDir, modelId: 'claude-opus-5', modelUpdatedAt: 1 },
        happySessionMetadataFromLocalWebhook: createTestMetadata({
          modelOverrideV1: { v: 1, modelId, updatedAt: 2 },
          connectedServices: { v: 1, bindingsByServiceId: { [serviceId]: { source: 'connected', selection: 'group', groupId: 'pool',
            member: { assignment: 'per_session', profileId: 'b', decisionId: 'prior', reason: 'initial_sampled', appliedAtMs: NOW - 5 },
          } } },
        }),
      };
      const result = await prepareSessionSwitchAccount({
        serviceId, tracked, bindings: { v: 1, bindingsByServiceId: { [serviceId]: { source: 'connected', selection: 'group', groupId: 'pool' } } },
        spawn: {
          api: f.api, accountUsageStore: null, runtimeQuotaSnapshots: f.runtimeQuotaSnapshots, quotaFreshnessMs: 300_000,
          nowMs: NOW, sessionId: 'switch', predictiveSoftSwitchMode: 'unsupported', perSessionAssignment: f.deps(() => 0),
          perSessionSubjectId: 'switch', clock: () => NOW, perSessionDeadlineAtMs: NOW + 60_000,
          readMemberHolds: async () => heldView('a'),
        },
      });
      expect(result).toMatchObject(modelId === 'claude-fable-5' ? { ok: false, errorCode: 'no_eligible_member' } : { ok: true });
      expect(f.ledger.list()).toEqual([]);
    });

    it('refreshes the unheld candidate before switch-account and refuses without reserving when spent', async () => {
      const f = await fixture('per_session_uniform');
      recordServiceScores(f.runtimeQuotaSnapshots, { b: 90 }, 'claude-subscription', 'pool', NOW - 400_000);
      const tracked: TrackedSession = { happySessionId: 'switch', pid: 123, startedBy: 'daemon' };
      const probe = vi.fn(async () => recordScores(f.runtimeQuotaSnapshots, { b: 0 }));
      const serviceId = 'claude-subscription';
      const result = await prepareSessionSwitchAccount({
        serviceId, tracked, bindings: { v: 1, bindingsByServiceId: { [serviceId]: { source: 'connected', selection: 'group', groupId: 'pool' } } },
        spawn: {
          api: f.api, accountUsageStore: null, runtimeQuotaSnapshots: f.runtimeQuotaSnapshots, quotaFreshnessMs: 300_000,
          nowMs: NOW, sessionId: 'switch', predictiveSoftSwitchMode: 'unsupported',
          perSessionAssignment: { ...f.deps(() => 0), refreshStaleQuota: createPerSessionStaleQuotaRefresher({ probe, logProbeFailure: vi.fn() }) },
          perSessionSubjectId: 'switch', clock: () => NOW, perSessionDeadlineAtMs: NOW + 60_000,
          readMemberHolds: async () => heldView('a'),
        },
      });
      expect(probe).toHaveBeenCalledWith(expect.objectContaining({ profileIds: ['b'], deadlineAtMs: NOW + 60_000 }));
      expect(result).toEqual({ ok: false, errorCode: 'no_eligible_member' });
      expect(f.ledger.list()).toEqual([]);
    });

    it('never draws a held member', async () => {
      for (const sample of [0.0001, 0.5, 0.9999]) {
        const f = await fixture();
        recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
        const result = await resolveConnectedServiceAuthForSpawnOfExactBindings({
          nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE, agentId: 'claude',
          connectedServicesBindingsRaw: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool' } } },
          materializationKey: 'session-held', activeServerDir: f.activeServerDir, baseDir: f.baseDir, credentials, api: f.api,
          processEnv: f.processEnv, runtimeQuotaSnapshots: f.runtimeQuotaSnapshots, quotaFreshnessMs: 300_000, nowMs: () => NOW,
          sessionId: 'session-held', perSessionAssignment: f.deps(() => sample), readMemberHolds: async () => heldView('b'),
        });
        const binding = result!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>;
        expect(binding.materializedAssignment.profileId).toBe('a');
      }
    });

    it('names every excluded member and its reason in the log and the refusal message', async () => {
      const f = await fixture();
      recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
      const log = vi.fn();
      const error = await resolveConnectedServiceAuthForSpawnOfExactBindings({
        nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
        agentId: 'claude',
        connectedServicesBindingsRaw: {
          v: 1,
          bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool' } },
        },
        materializationKey: 'session-reasons',
        activeServerDir: f.activeServerDir,
        baseDir: f.baseDir,
        credentials,
        api: f.api,
        processEnv: f.processEnv,
        runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
        quotaFreshnessMs: 300_000,
        nowMs: () => NOW,
        sessionId: 'session-reasons',
        perSessionAssignment: { ...f.deps(), log },
        readMemberHolds: async () => heldView('a', 'b'),
      }).then(() => null, (caught: unknown) => caught);
      expect(error).toBeInstanceOf(ConnectedServicePerSessionSpawnError);
      expect((error as ConnectedServicePerSessionSpawnError).code).toBe('no_eligible_member');
      const excludedMembers = log.mock.calls.find(([event]) => event === 'per_session_spawn_no_eligible_member')?.[1].excludedMembers as Array<{ profileId: string; reason: string }>;
      expect(excludedMembers.length).toBeGreaterThan(0);
      for (const member of excludedMembers) {
        expect((error as Error).message).toContain(`${member.profileId}: ${member.reason}`);
      }
    });

    it('fails a named start on a held member over to an eligible one', async () => {
      const f = await fixture();
      recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
      const result = await spawnWith(f, async () => heldView('b'), { initialProfileId: 'b' });
      const binding = result!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>;
      expect(binding.materializedAssignment).toMatchObject({ profileId: 'a', reason: 'initial_unavailable_failover' });
    });

    it('refuses at final admission when the drawn member became held meanwhile, releasing the never-launched decision', async () => {
      const f = await fixture();
      recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
      let reads = 0;
      // The draw and its post-custody revalidation see no holds; the admission read just before
      // launch sees every member held.
      const readMemberHolds = async () => (reads++ < 2 ? NO_CONNECTED_SERVICE_MEMBER_HOLDS : heldView('a', 'b'));
      await expect(spawnWith(f, readMemberHolds)).rejects.toBeInstanceOf(ConnectedServiceGroupMemberHeldForSpawnError);
      expect(f.ledger.list()).toHaveLength(0);
    });

    it.each([
      ['becomes unavailable for the exact model', 'exact', 'b', 'initial_unavailable_failover'],
      ['control: is blocked only for another model', 'other', 'a', 'initial_requested'],
    ])('rechecks an acknowledged named start that %s while its reservation is acknowledged (C3, HPI-09)', async (_label, blockedModel, expected, reason) => {
      const f = await fixture();
      recordScores(f.runtimeQuotaSnapshots, { a: 90, b: 60 });
      const blocked = perSessionGroup();
      (blocked.members[0] as any).state = { v: 1, modelUnavailableUntilMsByModelId: { [blockedModel]: NOW + 60_000 } };
      const reservationApi = {
        listAssignmentReservations: async () => ({ kind: 'ok' as const, reservationRevision: 0, reservations: [] }),
        putAssignmentReservation: async (put: any) => {
          vi.mocked(f.api.getConnectedServiceAuthGroup).mockResolvedValue(blocked);
          return { kind: 'reserved' as const, reservationRevision: 1, reservation: { decisionId: put.decisionId, ...put.body, createdAtMs: NOW } };
        },
        deleteAssignmentReservation: async () => ({ kind: 'ok' as const, reservationRevision: 2, deleted: true }),
      };
      const result = await resolveConnectedServiceAuthForSpawnOfExactBindings({
        nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE, agentId: 'claude',
        connectedServicesBindingsRaw: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool', initialProfileId: 'a' } } },
        materializationKey: 'session-ack', activeServerDir: f.activeServerDir, baseDir: f.baseDir, credentials, api: f.api,
        processEnv: f.processEnv, runtimeQuotaSnapshots: f.runtimeQuotaSnapshots, quotaFreshnessMs: 300_000, nowMs: () => NOW,
        sessionId: 'session-ack', modelId: 'exact', perSessionAssignment: { ...f.deps(() => 0), reservationApi: reservationApi as any },
        readMemberHolds: async () => NO_CONNECTED_SERVICE_MEMBER_HOLDS,
      });
      const binding = result!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>;
      expect(binding.materializedAssignment).toMatchObject({ profileId: expected, reason });
      expect(f.ledger.list().map((entry) => entry.proposal.profileId)).toEqual([expected]);
    });

    it('redraws when the reserved member became held before the post-custody revalidation (C3)', async () => {
      const f = await fixture();
      recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
      let reads = 0;
      // The draw sees no holds and lands on the named start b; by revalidation b is held.
      const readMemberHolds = async () => (reads++ === 0 ? NO_CONNECTED_SERVICE_MEMBER_HOLDS : heldView('b'));
      const result = await spawnWith(f, readMemberHolds, { initialProfileId: 'b' });
      const binding = result!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>;
      expect(binding.materializedAssignment).toMatchObject({ profileId: 'a', reason: 'initial_unavailable_failover' });
      expect(f.ledger.list().map((entry) => entry.proposal.profileId)).toEqual(['a']);
    });

    it('refuses when holds cannot be read rather than treating them as empty', async () => {
      const f = await fixture();
      recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
      await expect(spawnWith(f, async () => ({ status: 'unreadable', error: 'corrupt hold file' })))
        .rejects.toBeTruthy();
      expect(f.ledger.list().filter((entry) => entry.state === 'applied')).toHaveLength(0);
    });

    it('does not keep an owned member that became held after a rollback; it converts through the group home', async () => {
      const f = await fixture('priority');
      recordScores(f.runtimeQuotaSnapshots, { a: 90, b: 60 });
      const result = await spawnWith(f, async () => heldView('b'), {
        member: { assignment: 'per_session', profileId: 'b', decisionId: 'spawn-owned', reason: 'initial_sampled', appliedAtMs: 1 },
      });
      const binding = result!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>;
      expect(binding.materializedAssignment).toMatchObject({ reason: 'policy_conversion', home: 'group', profileId: 'a' });
    });
  });

  it('refuses a spawn when no member has a known score instead of imputing quota', async () => {
    const f = await fixture();
    await expect(resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
      agentId: 'claude',
      connectedServicesBindingsRaw: {
        v: 1,
        bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool' } },
      },
      materializationKey: 'session-3',
      activeServerDir: f.activeServerDir,
      baseDir: f.baseDir,
      credentials,
      api: f.api,
      processEnv: f.processEnv,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
      quotaFreshnessMs: 300_000,
      nowMs: () => NOW,
      sessionId: 'session-3',
      perSessionAssignment: f.deps(),
    })).rejects.toBeInstanceOf(ConnectedServicePerSessionSpawnError);
    expect(f.updateConnectedServiceAuthGroupActiveProfile).not.toHaveBeenCalled();
  });

  it('releases the decision a spawn created when the attempt fails before launching anything (T17 definite pre-launch failure)', async () => {
    const f = await fixture();
    recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
    // Credential read fails after the decision was made: nothing can have launched.
    vi.mocked((f.api as unknown as { getConnectedServiceCredentialSealed: () => unknown }).getConnectedServiceCredentialSealed)
      .mockRejectedValue(new Error('credential store unavailable'));
    await expect(resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
      agentId: 'claude',
      connectedServicesBindingsRaw: {
        v: 1,
        bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool' } },
      },
      materializationKey: 'session-5',
      activeServerDir: f.activeServerDir,
      baseDir: f.baseDir,
      credentials,
      api: f.api,
      processEnv: f.processEnv,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
      quotaFreshnessMs: 300_000,
      nowMs: () => NOW,
      sessionId: 'session-5',
      perSessionAssignment: f.deps(() => 0.5),
    })).rejects.toThrow();
    expect(f.ledger.list()).toHaveLength(0);
  });

  describe('after the group strategy is rolled back (T12)', () => {
    const ownedBinding = (member: string) => ({
      v: 1,
      bindingsByServiceId: {
        'claude-subscription': {
          source: 'connected', selection: 'group', groupId: 'pool',
          member: { assignment: 'per_session', profileId: member, decisionId: 'spawn-owned', reason: 'initial_sampled', appliedAtMs: 1 },
        },
      },
    });
    const spawnOwned = async (f: Awaited<ReturnType<typeof fixture>>, member: string) => await resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
      agentId: 'claude',
      connectedServicesBindingsRaw: ownedBinding(member),
      materializationKey: 'session-owned',
      activeServerDir: f.activeServerDir,
      baseDir: f.baseDir,
      credentials,
      api: f.api,
      processEnv: f.processEnv,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
      quotaFreshnessMs: 300_000,
      nowMs: () => NOW,
      sessionId: 'session-owned',
      perSessionAssignment: f.deps(),
    });

    it('resumes a session on its own member and member home while the shared pointer stays elsewhere', async () => {
      const f = await fixture('priority');
      recordScores(f.runtimeQuotaSnapshots, { a: 90, b: 60 });
      const result = await spawnOwned(f, 'b');
      const binding = result!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>;
      expect(binding.member).toMatchObject({ profileId: 'b', decisionId: 'spawn-owned' });
      const memberHome = resolveConnectedServiceSelectionHomeDir({
        activeServerDir: f.activeServerDir, serviceId: 'claude-subscription', agentId: 'claude', fallbackProfileId: 'b',
        selection: { kind: 'profile', profileId: 'b' },
      });
      expect(result!.env.CLAUDE_CONFIG_DIR!.startsWith(memberHome)).toBe(true);
      expect(result!.perSessionSpawnDecisionIds ?? []).toEqual([]);
      expect(f.ledger.list()).toHaveLength(0);
      expect(f.updateConnectedServiceAuthGroupActiveProfile).not.toHaveBeenCalled();
    });

    it('converts to the shared group path when the owned member can no longer serve', async () => {
      const f = await fixture('priority');
      recordScores(f.runtimeQuotaSnapshots, { a: 90, b: 0 });
      const result = await spawnOwned(f, 'b');
      const binding = result!.connectedServicesBindings.bindingsByServiceId['claude-subscription'] as Record<string, any>;
      // Ownership ends only when the provider proves the group account (spec A.4 Migration): the launch
      // keeps the applied member and records a pending conversion to the group's shared home.
      expect(binding.member).toMatchObject({ profileId: 'b' });
      expect(binding.materializedAssignment).toMatchObject({ reason: 'policy_conversion', home: 'group', fromProfileId: 'b', profileId: 'a' });
      const memberHome = resolveConnectedServiceSelectionHomeDir({
        activeServerDir: f.activeServerDir, serviceId: 'claude-subscription', agentId: 'claude', fallbackProfileId: 'b',
        selection: { kind: 'profile', profileId: 'b' },
      });
      expect(result!.env.CLAUDE_CONFIG_DIR!.startsWith(memberHome)).toBe(false);
    });
  });

  it('fails closed when the daemon supplies no per-session facilities', async () => {
    const f = await fixture();
    recordScores(f.runtimeQuotaSnapshots, { a: 30, b: 90 });
    await expect(resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
      agentId: 'claude',
      connectedServicesBindingsRaw: {
        v: 1,
        bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'pool' } },
      },
      materializationKey: 'session-4',
      activeServerDir: f.activeServerDir,
      baseDir: f.baseDir,
      credentials,
      api: f.api,
      processEnv: f.processEnv,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
      nowMs: () => NOW,
      sessionId: 'session-4',
    })).rejects.toMatchObject({ code: 'per_session_assignment_host_unsupported' });
  });
});
