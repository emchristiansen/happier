import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it, vi } from 'vitest';
import { NO_CONNECTED_SERVICE_MEMBER_HOLDS } from '../holds/connectedServiceMemberHolds';
import { listConnectedServicePerSessionPoolServiceIds } from '@happier-dev/agents';

import {
  ConnectedServiceAuthGroupPolicyV1Schema,
  type ConnectedServiceAssignmentReservationV1,
  type ConnectedServiceAuthGroupV1,
} from '@happier-dev/protocol';

import type { ConnectedServiceAuthGroupMemberRuntimeState } from '../selection/selectConnectedServiceAuthGroupCandidate';
import { normalizeConnectedServiceAuthGroupPolicy } from '../switching/buildConnectedServiceAuthGroupSwitchState';
import type { ConnectedServiceAuthGroupSwitchState } from '../switching/pipeline/switchPipeline';
import type { ConnectedServiceAssignmentReservationApi } from '@/api/connectedServices/connectedServiceAssignmentReservationApi';
import { PerSessionAssignmentLedger } from './PerSessionAssignmentLedger';
import { PerSessionFailoverCoordinator, PerSessionFailoverDaemonState, type PerSessionApplyResult, type PerSessionSessionBinding } from './PerSessionFailoverCoordinator';

const NOW = 2_000_000;

function group(policy: Record<string, unknown> = { strategy: 'per_session_softmax', autoSwitch: true, recoveryMode: 'switch_then_resume' }): ConnectedServiceAuthGroupV1 {
  const member = (profileId: string, priority: number) => ({
    v: 1 as const, serviceId: 'claude-subscription' as const, groupId: 'pool', profileId,
    enabled: true, priority, state: { v: 1 as const }, createdAt: priority, updatedAt: priority,
  });
  return {
    v: 1, serviceId: 'claude-subscription', groupId: 'pool', displayName: null,
    activeProfileId: 'a', generation: 4, runtimeStateRevision: 0,
    policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ v: 1, ...policy }),
    state: { v: 1 }, members: [member('a', 1), member('b', 2), member('c', 3)], createdAt: 1, updatedAt: 1,
  };
}

function stateFor(
  source: ConnectedServiceAuthGroupV1,
  scores: Record<string, number | null>,
  requiredModelIds?: ReadonlyArray<string>,
  modelBlocked?: Readonly<Record<string, string>>,
): ConnectedServiceAuthGroupSwitchState {
  const memberStatesByProfileId = new Map<string, ConnectedServiceAuthGroupMemberRuntimeState>();
  for (const [profileId, score] of Object.entries(scores)) {
    if (score !== null) memberStatesByProfileId.set(profileId, { quotaSnapshot: { capturedAtMs: NOW - 1, effectiveRemainingPercent: score } });
  }
  for (const [profileId, modelId] of Object.entries(modelBlocked ?? {})) {
    const existing = memberStatesByProfileId.get(profileId) ?? {};
    memberStatesByProfileId.set(profileId, { ...existing, modelUnavailableUntilMsByModelId: { [modelId]: NOW + 60_000 } });
  }
  return {
    serviceId: source.serviceId, groupId: source.groupId, activeProfileId: source.activeProfileId,
    lastSwitchReason: null, lastSwitchAt: null, generation: source.generation, runtimeStateRevision: 0,
    policy: normalizeConnectedServiceAuthGroupPolicy(source.policy),
    members: source.members.map((member) => ({ profileId: member.profileId, priority: member.priority, enabled: member.enabled, createdAtMs: member.createdAt })),
    memberStatesByProfileId,
    memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
    ...(requiredModelIds ? { requiredModelIds } : {}),
  } as ConnectedServiceAuthGroupSwitchState;
}

async function fixture(options: Readonly<{
  policy?: Record<string, unknown>;
  groupId?: string;
  metersByProfile?: ReadonlyMap<string, ConnectedServiceAuthGroupMemberRuntimeState>;
  scores?: Record<string, number | null>;
  binding?: PerSessionSessionBinding;
  modelsBySessionId?: Readonly<Record<string, ReadonlyArray<string>>>;
  modelBlocked?: Readonly<Record<string, string>>;
  activeProfileId?: string;
  sharedSwitchResult?: Awaited<ReturnType<PerSessionFailoverCoordinator['switchAfterClassifiedFailure']>>;
  heldModel?: string;
  heldProfileIds?: ReadonlyArray<string>;
  clock?: { now: number };
  uniformSample?: () => number;
}> = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'per-session-failover-'));
  const ledger = new PerSessionAssignmentLedger(join(dir, 'ledger.json'));
  const source = { ...group(options.policy), ...(options.groupId ? { groupId: options.groupId } : {}), ...(options.activeProfileId ? { activeProfileId: options.activeProfileId } : {}) };
  let binding: PerSessionSessionBinding = options.binding ?? {
    subjectId: 'csm_1',
    member: { assignment: 'per_session', profileId: 'a', decisionId: 'spawn-1', reason: 'initial_sampled', appliedAtMs: 1 },
    currentProfileId: 'a',
  };
  const applyAssignment = vi.fn(async (input: Parameters<ConstructorParameters<typeof PerSessionFailoverCoordinator>[0]['applyAssignment']>[0]): Promise<PerSessionApplyResult> => {
    binding = { ...binding, materializedAssignment: input.binding.materializedAssignment };
    return { ok: true, action: 'restart_requested' };
  });
  const recordFailure = vi.fn(async () => {});
  const switchSharedGroup = vi.fn(async () => options.sharedSwitchResult ?? { status: 'switched' as const, activeProfileId: 'c', generation: 5 });
  const daemonState = new PerSessionFailoverDaemonState();
  const deps: ConstructorParameters<typeof PerSessionFailoverCoordinator>[0] = {
    loadGroup: async () => source,
    buildState: async (loaded, sessionId) => ({
      ...stateFor(loaded, options.scores ?? { a: 0, b: 80, c: 40 }, options.modelsBySessionId?.[sessionId], options.modelBlocked),
      ...(options.metersByProfile ? { memberStatesByProfileId: options.metersByProfile } : {}),
      ...(options.heldProfileIds ? {
        memberHolds: {
          status: 'readable' as const,
          modelHolds: options.heldModel ? [{
            serviceId: 'claude-subscription', profileId: 'b', model: options.heldModel, reason: 'spent', source: 'test',
            heldAtMs: NOW - 1, lifetime: { kind: 'until_released' as const },
          }] : [],
          holdsByProfileId: new Map(options.heldProfileIds.map((profileId) => [profileId, {
            serviceId: 'claude-subscription', profileId, reason: 'operator hold', source: 'test', heldAtMs: NOW - 1,
            lifetime: { kind: 'until_released' as const },
          }])),
        },
      } : {}),
    }),
    switchSharedGroup,
    recordFailure,
    readSessionBinding: () => binding,
    applyAssignment,
    ledger,
    daemonState,
    releaseUnappliedDecision: async (decisionId) => { await ledger.remove(decisionId); },
    ownerMachineId: 'machine-1',
    reservationApi: null,
    quotaFreshnessMs: 300_000,
    nowMs: () => options.clock?.now ?? NOW,
    deadlineMs: 30_000,
    uniformSample: options.uniformSample ?? (() => 0.5),
  };
  const coordinator = new PerSessionFailoverCoordinator(deps);
  // The daemon builds a coordinator for each failure call, sharing one daemon state.
  const freshCoordinator = () => new PerSessionFailoverCoordinator(deps);
  return { deps, coordinator, freshCoordinator, ledger, applyAssignment, recordFailure, switchSharedGroup, getBinding: () => binding };
}

const failure = { sessionId: 's-1', serviceId: 'claude-subscription', groupId: 'pool', reason: 'usage_limit', observedProfileId: 'a' } as const;

describe('PerSessionFailoverCoordinator', () => {
  it.each(['conflict', 'reserved', 'new alias'] as const)('checks account identity again after reservation (%s)', async (stage) => {
    const { deps, applyAssignment } = await fixture({ uniformSample: () => 0 });
    const { api } = reservationService();
    const draws: string[] = [];
    const coordinator = new PerSessionFailoverCoordinator({
      ...deps,
      buildState: async (loaded, sessionId) => {
        const state = await deps.buildState(loaded, sessionId);
        if (stage !== 'new alias' || !draws.length) return state;
        return {
          ...state,
          members: state.members.map(member => member.profileId === 'b' ? { ...member, profileId: 'alias' } : member),
          memberStatesByProfileId: new Map(state.memberStatesByProfileId).set('alias', state.memberStatesByProfileId.get('b')!),
        };
      },
      resolveProviderAccountId: async (_, profile) =>
        profile === 'alias' || (profile === 'b' && draws.length > 0) ? 'acct-a' : `acct-${profile}`,
      reservationApi: {
        ...api,
        putAssignmentReservation: async request => {
          draws.push(request.body.profileId);
          if (draws.length === 1 && stage !== 'reserved') {
            return { kind: 'conflict', reservationRevision: 1, reservations: [] };
          }
          return api.putAssignmentReservation(request);
        },
      },
    });
    const result = await coordinator.switchAfterClassifiedFailure({
      ...failure, memberHomeQuotaHandoff: { registeredProfileId: 'a', failedProviderAccountId: 'acct-a' },
    });
    expect(draws).toEqual(['b', 'c']);
    expect(result).toMatchObject({ status: 'switched', activeProfileId: 'c' });
    expect(applyAssignment).toHaveBeenCalledTimes(1);
  });

  it('owns sessions in per_session_softmax groups and sessions that still carry their own assignment', async () => {
    expect(await (await fixture()).coordinator.owns(failure)).toBe(true);
    // A shared (never-assigned) session in a non-per-session group belongs to the shared pipeline.
    expect(await (await fixture({ policy: { strategy: 'priority' }, binding: { subjectId: 'csm_1', currentProfileId: 'a' } })).coordinator.owns(failure)).toBe(false);
    expect(await (await fixture()).coordinator.owns({ ...failure, sessionId: undefined })).toBe(false);
  });

  it('chooses the later weekly reset when the earlier replacement has insufficient room', async () => {
    const weekly = (remainingPct: number, resetAtMs: number) => ({
      quotaSnapshot: { capturedAtMs: NOW, effectiveRemainingPercent: remainingPct, meters: [{
        meterId: 'seven_day', providerLimitId: 'seven_day', limitCategory: 'usage_limit' as const, remainingPct, resetAtMs,
      }] },
    });
    const groupId = 'claude-all';
    const f = await fixture({ groupId, metersByProfile: new Map([
      ['a', weekly(0, NOW + 100)], ['b', weekly(4, NOW + 200)], ['c', weekly(12, NOW + 300)],
    ]) });
    const result = await f.coordinator.switchAfterClassifiedFailure({ ...failure, groupId });
    expect(result.status).toBe('switched');
    expect(f.applyAssignment.mock.calls[0]?.[0].profileId).toBe('c');
  });

  it.each([
    { fiveHourRoom: 80, measuredAlternative: false, expected: 'b' },
    { fiveHourRoom: 4, measuredAlternative: false, expected: 'b' },
    { fiveHourRoom: 80, measuredAlternative: true, expected: 'c' },
  ])('handles partial quota during usage-limit failover: %o', async ({ fiveHourRoom, measuredAlternative, expected }) => {
    const groupId = 'claude-all';
    const meter = (meterId: string, remainingPct: number | null) => ({
      meterId, providerLimitId: meterId, limitCategory: 'usage_limit' as const, remainingPct, resetAtMs: null,
    });
    const f = await fixture({
      groupId,
      heldProfileIds: measuredAlternative ? [] : ['c'],
      metersByProfile: new Map([
        ['b', { quotaSnapshot: { capturedAtMs: NOW, effectiveRemainingPercent: fiveHourRoom, meters: [meter('five_hour', fiveHourRoom), meter('seven_day', null)] } }],
        ['c', { quotaSnapshot: { capturedAtMs: NOW, effectiveRemainingPercent: 20, meters: [meter('seven_day', 20)] } }],
      ]),
    });
    const result = await f.coordinator.switchAfterClassifiedFailure({ ...failure, groupId });
    expect(result.status).toBe('switched');
    expect(f.applyAssignment.mock.calls.map(([assignment]) => assignment.profileId)).toEqual([expected]);
  });

  it.each([
    { earlyRoom: 4, expected: 'c' },
    { earlyRoom: 5, expected: 'b' },
  ])('orders transient uniform replacements by reset and room at $earlyRoom', async ({ earlyRoom, expected }) => {
    const limited = (remainingPct: number, resetAtMs: number) => ({
      capacityLimitedUntilMs: NOW + 1_000,
      quotaSnapshot: { capturedAtMs: NOW, effectiveRemainingPercent: remainingPct, meters: [{
        meterId: 'seven_day', providerLimitId: 'seven_day', limitCategory: 'usage_limit' as const, remainingPct, resetAtMs,
      }] },
    });
    const groupId = 'claude-all';
    const f = await fixture({
      groupId,
      policy: { strategy: 'per_session_uniform', autoSwitch: true, recoveryMode: 'switch_then_resume' },
      uniformSample: () => expected === 'b' ? 0.99 : 0,
      metersByProfile: new Map([['b', limited(earlyRoom, NOW + 200)], ['c', limited(90, NOW + 300)]]),
    });
    const result = await f.coordinator.switchAfterClassifiedFailure({ ...failure, groupId });
    expect(result.status).toBe('switched');
    expect(f.applyAssignment.mock.calls.map(([assignment]) => assignment.profileId)).toEqual([expected]);
  });

  it.each([
    { capturedAtMs: NOW - 400_000, resetAtMs: NOW - 1, expected: ['b'] },
    { capturedAtMs: NOW, resetAtMs: NOW + 1_000, expected: ['b'] },
  ])('judges the sole replacement by its current weekly window: %o', async ({ capturedAtMs, resetAtMs, expected }) => {
    const groupId = 'claude-all';
    const f = await fixture({
      groupId, heldProfileIds: ['c'],
      policy: { strategy: 'per_session_uniform', autoSwitch: true, recoveryMode: 'switch_then_resume' },
      metersByProfile: new Map([['b', {
        capacityLimitedUntilMs: NOW + 1_000,
        quotaSnapshot: { capturedAtMs, meters: [{
          meterId: 'seven_day', providerLimitId: 'seven_day', limitCategory: 'usage_limit', remainingPct: 4, resetAtMs,
        }] },
      }]]),
    });
    await f.coordinator.switchAfterClassifiedFailure({ ...failure, groupId });
    expect(f.applyAssignment.mock.calls.map(([assignment]) => assignment.profileId)).toEqual(expected);
  });

  it('moves only the failing session onto its own replacement, keeping the applied member until adoption', async () => {
    const f = await fixture();
    const result = await f.coordinator.switchAfterClassifiedFailure(failure);
    expect(f.recordFailure).toHaveBeenCalledWith(expect.objectContaining({ observedProfileId: 'a', reason: 'usage_limit' }));
    expect(result).toMatchObject({ status: 'switched', generation: 4, mode: 'restart_resume' });
    const applied = f.applyAssignment.mock.calls[0]![0];
    expect(applied.profileId).not.toBe('a');
    expect(applied.generation).toBe(4);
    expect(applied.binding).toMatchObject({
      selection: 'group', groupId: 'pool',
      member: { profileId: 'a' },
      materializedAssignment: { profileId: applied.profileId, reason: 'failover', fromProfileId: 'a' },
    });
    expect(f.ledger.list()).toEqual([expect.objectContaining({ origin: 'recovery', sessionId: 'csm_1', state: 'pending' })]);
  });

  it('does not repeat the effect when the same failure is replayed after application', async () => {
    const f = await fixture();
    await f.coordinator.switchAfterClassifiedFailure(failure);
    const second = await f.coordinator.switchAfterClassifiedFailure(failure);
    expect(second).toMatchObject({ status: 'switched' });
    expect(f.applyAssignment).toHaveBeenCalledTimes(1);
  });

  it('treats a report for an account the session no longer serves on as superseded', async () => {
    const f = await fixture();
    const result = await f.coordinator.switchAfterClassifiedFailure({ ...failure, observedProfileId: 'c' });
    expect(result).toMatchObject({ status: 'observed_generation', activeProfileId: 'a' });
    expect(f.applyAssignment).not.toHaveBeenCalled();
  });

  // Incident 2026-12-09 (runtime-engineer): the binding held only a failover target drawn away from
  // holdmod, with no applied member. The runner still served holdmod; holdmod's usage limit was judged
  // to be about an account the session did not serve (observed_generation), so it never moved.
  it('treats a failure of the account a pending failover target replaces as the session\'s own', async () => {
    const f = await fixture({
      binding: {
        subjectId: 'csm_1',
        materializedAssignment: { profileId: 'b', decisionId: 'recovery-old', reason: 'failover', fromProfileId: 'a', materializedAtMs: 2 },
        currentProfileId: null,
      },
    });
    const result = await f.coordinator.switchAfterClassifiedFailure({ ...failure, observedProfileId: 'a' });
    expect(result).not.toMatchObject({ status: 'observed_generation' });
    expect(result).toMatchObject({ status: 'switched', activeProfileId: 'b' });
    expect(f.recordFailure).toHaveBeenCalledWith(expect.objectContaining({ observedProfileId: 'a' }));
  });

  it('still supersedes a failure of an account neither served, replaced nor targeted, keeping the pending target recorded', async () => {
    const f = await fixture({
      binding: {
        subjectId: 'csm_1',
        materializedAssignment: { profileId: 'b', decisionId: 'recovery-old', reason: 'failover', fromProfileId: 'a', materializedAtMs: 2 },
        currentProfileId: null,
      },
    });
    const result = await f.coordinator.switchAfterClassifiedFailure({ ...failure, observedProfileId: 'c' });
    // The result's active account is what the recovery records as its proof target: it stays the
    // pending replacement b, never its predecessor a.
    expect(result).toMatchObject({ status: 'observed_generation', activeProfileId: 'b' });
    expect(f.applyAssignment).not.toHaveBeenCalled();
  });

  it('respects autoSwitch:false without choosing or applying', async () => {
    const f = await fixture({ policy: { strategy: 'per_session_softmax', autoSwitch: false, recoveryMode: 'switch_then_resume' } });
    const result = await f.coordinator.switchAfterClassifiedFailure(failure);
    expect(result).toEqual({ status: 'auto_switch_disabled', generation: 4 });
    expect(f.applyAssignment).not.toHaveBeenCalled();
    expect(f.ledger.list()).toHaveLength(0);
  });

  it('returns no_eligible_member with no effect when every other member is exhausted', async () => {
    const f = await fixture({ scores: { a: 0, b: 0, c: 0 } });
    const result = await f.coordinator.switchAfterClassifiedFailure(failure);
    expect(result).toMatchObject({ status: 'no_eligible_member', groupExhausted: true });
    expect(f.applyAssignment).not.toHaveBeenCalled();
  });

  it('keeps a failed pending target in custody until the replacement is adopted (T20)', async () => {
    const f = await fixture({
      binding: {
        subjectId: 'csm_1',
        member: { assignment: 'per_session', profileId: 'a', decisionId: 'spawn-1', reason: 'initial_sampled', appliedAtMs: 1 },
        materializedAssignment: { profileId: 'b', decisionId: 'recovery-old', reason: 'failover', materializedAtMs: 2 },
        currentProfileId: 'a',
      },
      scores: { a: 60, b: 0, c: 50 },
    });
    await f.ledger.recordProposal({
      decisionId: 'recovery-old', sessionId: 'csm_1', serviceId: 'claude-subscription', groupId: 'pool', origin: 'recovery', nowMs: 1,
      proposal: {
        decisionId: 'recovery-old', proposalRevision: 1, profileId: 'b', reason: 'failover', fromProfileId: 'a',
        temperature: 1.5, offsetPercent: 10, probability: 0.5, decidedAtMs: 1, custody: 'local_degraded', observedReservationRevision: null,
      },
    });
    const result = await f.coordinator.switchAfterClassifiedFailure({ ...failure, observedProfileId: 'b' });
    expect(result).toMatchObject({ status: 'switched' });
    const applied = f.applyAssignment.mock.calls[0]![0];
    expect(applied.profileId).not.toBe('b');
    // No release before the replacement's restart retires the target runner and is adopted.
    const replacementId = applied.binding.materializedAssignment.decisionId;
    expect(f.ledger.get('recovery-old')).toMatchObject({ state: 'pending', proposal: { profileId: 'b' } });
    // The replacement records which target it replaces; the failed entry itself is not rewritten.
    expect(f.ledger.get(replacementId)?.replacesDecisionIds).toEqual(['recovery-old']);
    // The previously applied member remains the session's proved identity.
    expect(applied.binding.member).toMatchObject({ profileId: 'a' });
  });

  it.each(['fable', 'opus'])('checks a family hold during %s failover', async model => {
    const f = await fixture({ heldProfileIds: ['c'], heldModel: 'fable', modelsBySessionId: { 's-1': [model] } });
    await f.coordinator.switchAfterClassifiedFailure(failure);
    expect(f.applyAssignment.mock.calls.map(([input]) => input.profileId)).toEqual(model === 'fable' ? [] : ['b']);
  });

  it('never moves a session onto a held member (composition with t_1b770ae5 holds)', async () => {
    const f = await fixture({ scores: { a: 0, b: 80, c: 40 }, heldProfileIds: ['b'] });
    for (let attempt = 0; attempt < 3; attempt += 1) {
      await f.coordinator.switchAfterClassifiedFailure(failure);
    }
    expect(f.applyAssignment.mock.calls.map((call) => call[0].profileId)).not.toContain('b');
    const g = await fixture({ scores: { a: 0, b: 80, c: 40 }, heldProfileIds: ['b', 'c'] });
    expect(await g.coordinator.switchAfterClassifiedFailure(failure)).toMatchObject({ status: 'no_eligible_member' });
    expect(g.applyAssignment).not.toHaveBeenCalled();
  });

  it('draws for the session\'s own model only: another session\'s model never excludes a destination (T13)', async () => {
    const f = await fixture({
      scores: { a: 0, b: 80, c: 40 },
      modelBlocked: { b: 'claude-opus-x' },
      modelsBySessionId: { 's-1': ['claude-sonnet-y'], 's-other': ['claude-opus-x'] },
    });
    await f.coordinator.switchAfterClassifiedFailure(failure);
    // b is blocked only for opus-x, which this session does not use; both b and c stay eligible.
    expect(f.applyAssignment).toHaveBeenCalledTimes(1);

    const g = await fixture({ scores: { a: 0, b: 80, c: 0 }, modelBlocked: { b: 'claude-opus-x' }, modelsBySessionId: { 's-1': ['claude-opus-x'] } });
    const result = await g.coordinator.switchAfterClassifiedFailure(failure);
    expect(result).toMatchObject({ status: 'no_eligible_member' });
    expect(g.applyAssignment).not.toHaveBeenCalled();
  });

  it('rechecks a reserved replay at application and supersedes a newly ineligible target (C3)', async () => {
    const f = await fixture({ scores: { a: 0, b: 0, c: 40 } });
    await f.ledger.recordProposal({
      decisionId: 'reserved-b', sessionId: 'csm_1', serviceId: 'claude-subscription', groupId: 'pool', origin: 'recovery', nowMs: 1,
      proposal: {
        decisionId: 'reserved-b', proposalRevision: 1, profileId: 'b', reason: 'failover', fromProfileId: 'a',
        temperature: 1.5, offsetPercent: 10, probability: 0.5, decidedAtMs: 1, custody: 'reserved', observedReservationRevision: 3,
      },
    });
    await f.coordinator.switchAfterClassifiedFailure(failure);
    const applied = f.applyAssignment.mock.calls[0]![0];
    expect(applied.profileId).toBe('c');
    expect(f.ledger.get(applied.binding.materializedAssignment.decisionId)?.replacesDecisionIds).toContain('reserved-b');
  });

  it('records member_revoked and moves the session even when that failure kind is not switch-enabled (T10)', async () => {
    const f = await fixture({ policy: { strategy: 'per_session_softmax', autoSwitch: true, recoveryMode: 'switch_then_resume' } });
    const revokedGroup = group();
    const disabled = { ...revokedGroup, members: revokedGroup.members.map((member) => member.profileId === 'a' ? { ...member, enabled: false } : member) };
    const coordinator = new PerSessionFailoverCoordinator({
      ...(f.coordinator as unknown as { deps: ConstructorParameters<typeof PerSessionFailoverCoordinator>[0] }).deps,
      loadGroup: async () => disabled,
    });
    const result = await coordinator.switchAfterClassifiedFailure({ ...failure, reason: 'account_disabled' });
    expect(result).toMatchObject({ status: 'switched' });
    expect(f.applyAssignment.mock.calls[0]![0].binding.materializedAssignment).toMatchObject({ reason: 'member_revoked', fromProfileId: 'a' });
  });

  describe('after a policy rollback (T12)', () => {
    const owned: PerSessionSessionBinding = {
      subjectId: 'csm_1',
      member: { assignment: 'per_session', profileId: 'b', decisionId: 'spawn-1', reason: 'initial_sampled', appliedAtMs: 1 },
      currentProfileId: 'b',
    };

    it('still owns a session that carries its own member', async () => {
      const f = await fixture({ policy: { strategy: 'priority', autoSwitch: true, recoveryMode: 'switch_then_resume' }, binding: owned });
      expect(await f.coordinator.owns(failure)).toBe(true);
    });

    it('converts at the next failure to the group\'s member through the group home, keeping the member until adoption', async () => {
      const f = await fixture({ policy: { strategy: 'priority', autoSwitch: true, recoveryMode: 'switch_then_resume' }, binding: owned });
      const result = await f.coordinator.switchAfterClassifiedFailure({ ...failure, observedProfileId: 'b' });
      expect(result).toMatchObject({ status: 'switched', activeProfileId: 'a', generation: 4 });
      expect(f.switchSharedGroup).not.toHaveBeenCalled();
      expect(f.applyAssignment.mock.calls[0]![0].binding).toMatchObject({
        member: { profileId: 'b' },
        materializedAssignment: { profileId: 'a', reason: 'policy_conversion', home: 'group', fromProfileId: 'b' },
      });
      expect(f.ledger.list()).toHaveLength(0);
    });

    it('moves the shared pointer without this session first when the shared member is the failed one', async () => {
      const f = await fixture({
        policy: { strategy: 'priority', autoSwitch: true, recoveryMode: 'switch_then_resume' },
        binding: { ...owned, member: { ...owned.member!, profileId: 'a' }, currentProfileId: 'a' },
      });
      const result = await f.coordinator.switchAfterClassifiedFailure(failure);
      expect(f.switchSharedGroup).toHaveBeenCalledWith(expect.objectContaining({ sessionId: undefined }));
      expect(result).toMatchObject({ status: 'switched', activeProfileId: 'c', generation: 5 });
      expect(f.applyAssignment.mock.calls[0]![0].binding.materializedAssignment).toMatchObject({ profileId: 'c', home: 'group' });
    });
  });
});

describe('PerSessionFailoverCoordinator under per_session_uniform', () => {
  const uniformPolicy = { strategy: 'per_session_uniform', autoSwitch: true, recoveryMode: 'switch_then_resume' };

  it('stays put when every member reports zero remaining without a reset', async () => {
    const f = await fixture({ policy: uniformPolicy, scores: { a: 0, b: 0, c: 0 } });
    expect(await f.coordinator.switchAfterClassifiedFailure(failure)).toMatchObject({ status: 'no_eligible_member' });
    expect(f.applyAssignment).not.toHaveBeenCalled();
  });

  it('hops many times in one turn, ignoring the 1-per-turn and 3-per-hour limits, and starts over once every member has failed', async () => {
    const clock = { now: NOW };
    let sample = 0;
    const f = await fixture({ policy: uniformPolicy, scores: { a: 80, b: 80, c: 80 }, clock, uniformSample: () => (sample = (sample + 0.37) % 1) });
    let failed = 'a';
    const visited: string[] = [];
    for (let hop = 0; hop < 20; hop += 1) {
      clock.now += 1_000;
      const result = await f.coordinator.switchAfterClassifiedFailure({
        ...failure, observedProfileId: failed, switchesThisTurn: hop, sessionSwitchesThisHour: hop,
      });
      expect(result).toMatchObject({ status: 'switched' });
      const target = f.applyAssignment.mock.calls.at(-1)![0].profileId;
      expect(target).not.toBe(failed);
      visited.push(target);
      failed = target;
    }
    expect(f.applyAssignment).toHaveBeenCalledTimes(20);
    // More hops than members: the draw restarted from the full set rather than giving up.
    expect(new Set(visited)).toEqual(new Set(['a', 'b', 'c']));
  });

  it('stops only at the generous per-turn hop cap, and softmax keeps its own 1-per-turn limit', async () => {
    const uniform = await fixture({ policy: uniformPolicy });
    expect(await uniform.coordinator.switchAfterClassifiedFailure({ ...failure, switchesThisTurn: 63, sessionSwitchesThisHour: 500 }))
      .toMatchObject({ status: 'switched' });
    const capped = await fixture({ policy: uniformPolicy });
    expect(await capped.coordinator.switchAfterClassifiedFailure({ ...failure, switchesThisTurn: 64 }))
      .toMatchObject({ status: 'switch_limit_reached' });
    const softmax = await fixture();
    expect(await softmax.coordinator.switchAfterClassifiedFailure({ ...failure, switchesThisTurn: 1 }))
      .toMatchObject({ status: 'switch_limit_reached' });
  });
it('never retries a refused application as the same target: the next recovery draws another member', async () => {
    const f = await fixture({ policy: uniformPolicy, scores: { a: 0, b: 80, c: 80 } });
    f.applyAssignment.mockImplementationOnce(async () => ({ ok: false, errorCode: 'credential_revision_superseded' }));
    const refused = await f.coordinator.switchAfterClassifiedFailure(failure);
    expect(refused).toMatchObject({ status: 'generation_apply_failed', errorCode: 'credential_revision_superseded' });
    const refusedTarget = f.applyAssignment.mock.calls[0]![0].profileId;
    // A later failure call, on a new coordinator as the daemon builds one per call.
    const retried = await f.freshCoordinator().switchAfterClassifiedFailure(failure);
    expect(retried).toMatchObject({ status: 'switched' });
    const retriedTarget = f.applyAssignment.mock.calls[1]![0].profileId;
    expect(retriedTarget).not.toBe(refusedTarget);
    expect(retriedTarget).not.toBe('a');
  });

  // Every provider that declares per-session pools, antigravity included: the next one needs no code here.
  it.each(listConnectedServicePerSessionPoolServiceIds())('places five %s sessions that hit their limits at once each on its own draw, spread over the members with room', async (serviceId) => {
    const dir = await mkdtemp(join(tmpdir(), 'per-session-failover-five-'));
    const ledger = new PerSessionAssignmentLedger(join(dir, 'ledger.json'));
    const source: ConnectedServiceAuthGroupV1 = {
      ...group(uniformPolicy),
      serviceId,
      members: ['spent', 'm1', 'm2', 'm3', 'm4'].map((profileId, priority) => ({
        v: 1 as const, serviceId, groupId: 'pool', profileId,
        enabled: true, priority, state: { v: 1 as const }, createdAt: priority, updatedAt: priority,
      })),
      activeProfileId: 'spent',
    };
    const bindings = new Map<string, PerSessionSessionBinding>();
    const sessionIds = ['s-0', 's-1', 's-2', 's-3', 's-4'];
    for (const sessionId of sessionIds) {
      bindings.set(sessionId, {
        subjectId: `csm_${sessionId}`,
        member: { assignment: 'per_session', profileId: 'spent', decisionId: `spawn-${sessionId}`, reason: 'initial_sampled', appliedAtMs: 1 },
        currentProfileId: 'spent',
      });
    }
    const targets = new Map<string, string>();
    const daemonState = new PerSessionFailoverDaemonState();
    const deps: ConstructorParameters<typeof PerSessionFailoverCoordinator>[0] = {
      loadGroup: async () => source,
      buildState: async (loaded) => stateFor(loaded, { spent: 0, m1: 80, m2: 80, m3: 80, m4: 80 }),
      switchSharedGroup: async () => ({ status: 'switched' as const, activeProfileId: 'm1', generation: 5 }),
      recordFailure: async () => {},
      readSessionBinding: ({ sessionId }) => bindings.get(sessionId) ?? null,
      applyAssignment: async (input) => {
        // The application takes time, as a real restart does; the draws overlap.
        await new Promise((resolve) => setTimeout(resolve, 5));
        targets.set(input.sessionId, input.profileId);
        bindings.set(input.sessionId, { ...bindings.get(input.sessionId)!, materializedAssignment: input.binding.materializedAssignment });
        return { ok: true, action: 'restart_requested' };
      },
      ledger,
      daemonState,
      releaseUnappliedDecision: async (decisionId) => { await ledger.remove(decisionId); },
      ownerMachineId: 'machine-1',
      reservationApi: null,
      quotaFreshnessMs: 300_000,
      nowMs: () => NOW,
      deadlineMs: 30_000,
      // The same sample for every draw: only the state each draw sees can spread them.
      uniformSample: () => 0,
    };
    // One coordinator per failure call, as the daemon builds them, sharing the daemon state.
    const results = await Promise.all(sessionIds.map((sessionId) => new PerSessionFailoverCoordinator(deps).switchAfterClassifiedFailure({
      sessionId, serviceId, groupId: 'pool', reason: 'usage_limit', observedProfileId: 'spent',
    })));
    expect(results.every((result) => result.status === 'switched')).toBe(true);
    const placed = [...targets.values()];
    expect(placed).toHaveLength(5);
    expect(placed).not.toContain('spent');
    // Four members with room, five sessions: every member is used and none takes more than two.
    expect(new Set(placed)).toEqual(new Set(['m1', 'm2', 'm3', 'm4']));
    const counts = new Map<string, number>();
    for (const profileId of placed) counts.set(profileId, (counts.get(profileId) ?? 0) + 1);
    expect(Math.max(...counts.values())).toBe(2);
  });
});

/** A reservation service with the server's revision check, recording every refused PUT. */
function reservationService() {
  let revision = 1;
  const rows = new Map<string, ConnectedServiceAssignmentReservationV1>();
  const refusedPuts: string[] = [];
  // Each call answers later, as a network call does; a PUT takes longer than a listing.
  const settle = () => new Promise((resolve) => setTimeout(resolve, 1));
  const settlePut = () => new Promise((resolve) => setTimeout(resolve, 25));
  const api: ConnectedServiceAssignmentReservationApi = {
    listAssignmentReservations: async () => {
      await settle();
      return { kind: 'ok', reservationRevision: revision, reservations: [...rows.values()] };
    },
    putAssignmentReservation: async ({ decisionId, body }) => {
      await settlePut();
      const existing = rows.get(decisionId);
      // PUT only creates; a decision that exists is answered unchanged.
      if (existing) return { kind: 'reserved', outcome: 'unchanged', reservationRevision: revision, reservation: existing };
      if (body.expectedReservationRevision !== revision) {
        refusedPuts.push(decisionId);
        return { kind: 'conflict', reservationRevision: revision, reservations: [...rows.values()] };
      }
      revision += 1;
      const reservation: ConnectedServiceAssignmentReservationV1 = {
        decisionId, profileId: body.profileId, sessionId: body.sessionId, ownerMachineId: body.ownerMachineId,
        state: body.state, createdAtMs: NOW, leaseUntilMs: body.leaseUntilMs,
      };
      rows.set(decisionId, reservation);
      return { kind: 'reserved', outcome: 'created', reservationRevision: revision, reservation };
    },
    renewAssignmentReservations: async ({ body }) => {
      // A renewal extends live rows only and leaves the revision unchanged.
      const outcomesByDecisionId: Record<string, 'renewed' | 'gone'> = {};
      for (const [decisionId, state] of Object.entries(body.statesByDecisionId)) {
        const row = rows.get(decisionId);
        if (row) rows.set(decisionId, { ...row, state, leaseUntilMs: body.leaseUntilMs });
        outcomesByDecisionId[decisionId] = row ? 'renewed' : 'gone';
      }
      return { kind: 'ok', reservationRevision: revision, outcomesByDecisionId };
    },
    deleteAssignmentReservation: async ({ decisionId }) => {
      rows.delete(decisionId);
      revision += 1;
      return { kind: 'ok', reservationRevision: revision, deleted: true };
    },
  };
  return { api, refusedPuts, rows };
}

async function fivePoolSessions(reservationApi: ConnectedServiceAssignmentReservationApi | null) {
  const dir = await mkdtemp(join(tmpdir(), 'per-session-failover-turns-'));
  const ledger = new PerSessionAssignmentLedger(join(dir, 'ledger.json'));
  const source: ConnectedServiceAuthGroupV1 = {
    ...group({ strategy: 'per_session_uniform', autoSwitch: true, recoveryMode: 'switch_then_resume' }),
    members: ['spent', 'm1', 'm2', 'm3', 'm4'].map((profileId, priority) => ({
      v: 1 as const, serviceId: 'claude-subscription' as const, groupId: 'pool', profileId,
      enabled: true, priority, state: { v: 1 as const }, createdAt: priority, updatedAt: priority,
    })),
    activeProfileId: 'spent',
  };
  const bindings = new Map<string, PerSessionSessionBinding>();
  const sessionIds = ['s-0', 's-1', 's-2', 's-3', 's-4'];
  for (const sessionId of sessionIds) {
    bindings.set(sessionId, {
      subjectId: `csm_${sessionId}`,
      member: { assignment: 'per_session', profileId: 'spent', decisionId: `spawn-${sessionId}`, reason: 'initial_sampled', appliedAtMs: 1 },
      currentProfileId: 'spent',
    });
  }
  const targets = new Map<string, string>();
  const daemonState = new PerSessionFailoverDaemonState();
  const deps: ConstructorParameters<typeof PerSessionFailoverCoordinator>[0] = {
    loadGroup: async () => source,
    buildState: async (loaded) => stateFor(loaded, { spent: 0, m1: 80, m2: 80, m3: 80, m4: 80 }),
    switchSharedGroup: async () => ({ status: 'switched' as const, activeProfileId: 'm1', generation: 5 }),
    recordFailure: async () => {},
    readSessionBinding: ({ sessionId }) => bindings.get(sessionId) ?? null,
    applyAssignment: async (input) => {
      targets.set(input.sessionId, input.profileId);
      bindings.set(input.sessionId, { ...bindings.get(input.sessionId)!, materializedAssignment: input.binding.materializedAssignment });
      return { ok: true, action: 'restart_requested' };
    },
    ledger,
    daemonState,
    releaseUnappliedDecision: async (decisionId) => { await ledger.remove(decisionId); },
    ownerMachineId: 'machine-1',
    reservationApi,
    quotaFreshnessMs: 300_000,
    nowMs: () => NOW,
    deadlineMs: 30_000,
    uniformSample: () => 0,
  };
  return { deps, daemonState, ledger, sessionIds, targets };
}

describe('PerSessionFailoverDaemonState pick turns', () => {
  it('keeps the turns of one pool in order and lets another pool go at once', async () => {
    const state = new PerSessionFailoverDaemonState();
    const order: string[] = [];
    let release: () => void = () => {};
    const held = new Promise<void>((resolve) => { release = resolve; });
    const first = state.withPickTurn('pool-a', async () => { await held; order.push('a1'); });
    const second = state.withPickTurn('pool-a', async () => { order.push('a2'); });
    await state.withPickTurn('pool-b', async () => { order.push('b1'); });
    expect(order).toEqual(['b1']);
    release();
    await Promise.all([first, second]);
    expect(order).toEqual(['b1', 'a1', 'a2']);
  });

  it('with a reservation service, each pick sees the reservations of the picks before it: no refused PUT, spread over the members', async () => {
    const service = reservationService();
    const f = await fivePoolSessions(service.api);
    const results = await Promise.all(f.sessionIds.map((sessionId) => new PerSessionFailoverCoordinator(f.deps).switchAfterClassifiedFailure({
      sessionId, serviceId: 'claude-subscription', groupId: 'pool', reason: 'usage_limit', observedProfileId: 'spent',
    })));
    expect(results.every((result) => result.status === 'switched')).toBe(true);
    expect(service.refusedPuts).toEqual([]);
    expect(new Set(f.targets.values())).toEqual(new Set(['m1', 'm2', 'm3', 'm4']));
  });

  it('a replay of a durable proposal makes no fresh pick and does not wait for the pool turn', async () => {
    const service = reservationService();
    const f = await fivePoolSessions(service.api);
    await f.ledger.recordProposal({
      decisionId: 'recovery-replayed', sessionId: 'csm_s-0', serviceId: 'claude-subscription', groupId: 'pool', origin: 'recovery',
      proposal: {
        decisionId: 'recovery-replayed', proposalRevision: 1, profileId: 'm2', reason: 'failover', fromProfileId: 'spent',
        temperature: Number.NaN, offsetPercent: Number.NaN, probability: null, decidedAtMs: NOW, custody: 'proposed',
        observedReservationRevision: 1, reservationLeaseUntilMs: NOW + 300_000,
      },
      nowMs: NOW,
    });
    // Another draw of the pool holds the turn and does not end it during this test.
    let releaseTurn: () => void = () => {};
    const heldTurn = f.daemonState.withPickTurn('claude-subscription\0pool', () => new Promise<void>((resolve) => { releaseTurn = resolve; }));
    const replayed = await new PerSessionFailoverCoordinator(f.deps).switchAfterClassifiedFailure({
      sessionId: 's-0', serviceId: 'claude-subscription', groupId: 'pool', reason: 'usage_limit', observedProfileId: 'spent',
    });
    expect(replayed).toMatchObject({ status: 'switched', activeProfileId: 'm2' });
    releaseTurn();
    await heldTurn;
  });
});
