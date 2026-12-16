import { describe, expect, it } from 'vitest';

import { ConnectedServiceAuthGroupPolicyV1Schema } from '@happier-dev/protocol';

import type { ConnectedServiceMemberHoldView } from '../holds/connectedServiceMemberHolds';
import { buildObservedFailureMemberRuntimeState } from '../memberRuntimeState';
import type { ConnectedServiceAuthGroupMemberRuntimeState } from '../selection/selectConnectedServiceAuthGroupCandidate';
import { normalizeConnectedServiceAuthGroupPolicy } from '../switching/buildConnectedServiceAuthGroupSwitchState';
import type { ConnectedServiceAuthGroupSwitchState } from '../switching/pipeline/switchPipeline';
import { decidePerSessionGroupMember, type PerSessionAssignmentProposal } from './decidePerSessionGroupMember';
import { isPerSessionMemberEligible } from './resolvePerSessionGroupMemberForSpawn';

/**
 * A Codex member whose usage-limit failure named its reset (the provider's own reset, taken from the
 * runner's rate-limit snapshot) is spent until then; a held member is out while held. Neither is ever
 * drawn, under either per-session strategy, and no score data is needed for either.
 */
const NOW = 7_000_000;
const RESET_AT_MS = NOW + 6 * 24 * 60 * 60 * 1000;
const QUOTA_FRESHNESS_MS = 300_000;
const STRATEGIES = ['per_session_softmax', 'per_session_uniform'] as const;
const SAMPLES = Array.from({ length: 20 }, (_, index) => index / 20);

function policyOf(strategy: (typeof STRATEGIES)[number]) {
  return ConnectedServiceAuthGroupPolicyV1Schema.parse({ v: 1, strategy, autoSwitch: true, recoveryMode: 'switch_then_resume' });
}

function spentState(policy: ReturnType<typeof policyOf>, resetsAtMs: number | null): ConnectedServiceAuthGroupMemberRuntimeState {
  // The daemon's own recording of a usage-limit failure (recordObservedFailureState): with a reset,
  // retryAtMs is the reset (resolveRetryAtMs) and providerResetsAtMs is the reset.
  return buildObservedFailureMemberRuntimeState({
    existing: null,
    policy,
    reason: 'usage_limit',
    limitCategory: 'usage_limit',
    retryAtMs: resetsAtMs,
    providerResetsAtMs: resetsAtMs,
    planType: 'pro',
    observedAtMs: NOW - 1_000,
  });
}

const heldC: ConnectedServiceMemberHoldView = {
  status: 'readable',
  modelHolds: [],
  holdsByProfileId: new Map([['c', {
    serviceId: 'openai-codex', profileId: 'c', reason: 'operator hold', source: 'test', heldAtMs: NOW - 1,
    lifetime: { kind: 'until_released' as const },
  }]]),
};

function pool(strategy: (typeof STRATEGIES)[number], resetsAtMs: number | null) {
  const policy = policyOf(strategy);
  const members = ['a', 'b', 'c', 'd'].map((profileId, index) => ({ profileId, priority: index + 1, createdAtMs: index, enabled: true }));
  // The spent member has no usage snapshot (the Codex quota path reports none): only its recorded
  // failure marks it spent. per_session_softmax draws only scored members, so the others carry a
  // score; per_session_uniform ignores scores.
  const scored = (score: number): ConnectedServiceAuthGroupMemberRuntimeState => ({
    quotaSnapshot: { capturedAtMs: NOW - 1, effectiveRemainingPercent: score },
  });
  const memberStatesByProfileId = new Map<string, ConnectedServiceAuthGroupMemberRuntimeState>([
    ['a', scored(60)], ['b', spentState(policy, resetsAtMs)], ['c', scored(90)], ['d', scored(40)],
  ]);
  return { policy, members, memberStatesByProfileId, memberHolds: heldC };
}

function switchState(strategy: (typeof STRATEGIES)[number], resetsAtMs: number | null): ConnectedServiceAuthGroupSwitchState {
  const { policy, members, memberStatesByProfileId, memberHolds } = pool(strategy, resetsAtMs);
  return {
    serviceId: 'openai-codex', groupId: 'codex-all', activeProfileId: 'a',
    lastSwitchReason: null, lastSwitchAt: null, generation: 1, runtimeStateRevision: 0,
    policy: normalizeConnectedServiceAuthGroupPolicy(policy),
    members, memberStatesByProfileId, memberHolds,
  } as ConnectedServiceAuthGroupSwitchState;
}

async function drawAt(strategy: (typeof STRATEGIES)[number], sample: number, switchReason: 'usage_limit' | null) {
  const decision = await decidePerSessionGroupMember({
    serviceId: 'openai-codex',
    groupId: 'codex-all',
    sessionId: 'session-1',
    ownerMachineId: 'machine-1',
    decisionId: `decision-${sample}`,
    ...pool(strategy, RESET_AT_MS),
    quotaFreshnessMs: QUOTA_FRESHNESS_MS,
    nowMs: () => NOW,
    currentProfileId: switchReason ? 'a' : null,
    reservationApi: null,
    localReservationCountsByProfileId: () => new Map<string, number>(),
    recentFailedAttemptCountsByProfileId: new Map<string, number>(),
    uniformSample: () => sample,
    persistProposal: async (_proposal: PerSessionAssignmentProposal) => {},
    deadlineAtMs: NOW + 60_000,
    ...(switchReason ? { switchReason } : {}),
  });
  if (decision.kind !== 'assigned') throw new Error(`expected an assignment, got ${decision.kind} ${JSON.stringify(decision)}`);
  return decision.proposal.profileId;
}

describe('a spent or held member is never drawn', () => {
  it.each(STRATEGIES)('%s: no spawn draw and no failover draw picks the spent member or the held member', async (strategy) => {
    const spawnPicks = new Set<string>();
    const failoverPicks = new Set<string>();
    for (const sample of SAMPLES) {
      spawnPicks.add(await drawAt(strategy, sample, null));
      failoverPicks.add(await drawAt(strategy, sample, 'usage_limit'));
    }
    expect([...spawnPicks].sort()).toEqual(['a', 'd']);
    expect([...failoverPicks]).toEqual(['d']);
  });

  it.each(STRATEGIES)('%s: the spent member is ineligible until its reset, even where transient exclusions are hints', (strategy) => {
    const state = switchState(strategy, RESET_AT_MS);
    for (const transientExclusionsAllowed of [false, true]) {
      expect(isPerSessionMemberEligible(state, 'b', NOW, QUOTA_FRESHNESS_MS, [], transientExclusionsAllowed)).toBe(false);
      expect(isPerSessionMemberEligible(state, 'c', NOW, QUOTA_FRESHNESS_MS, [], transientExclusionsAllowed)).toBe(false);
      expect(isPerSessionMemberEligible(state, 'a', NOW, QUOTA_FRESHNESS_MS, [], transientExclusionsAllowed)).toBe(true);
    }
    // After the reset the member serves again; nobody released a hold.
    expect(isPerSessionMemberEligible(state, 'b', RESET_AT_MS + 1, QUOTA_FRESHNESS_MS, [], false)).toBe(true);
  });

  it.each(STRATEGIES)('%s: a capacity limit overlapping the spent interval does not turn it into a hint', (strategy) => {
    const state = switchState(strategy, RESET_AT_MS);
    const memberStatesByProfileId = new Map(state.memberStatesByProfileId);
    // The capacity blocker is the exclusion the selection reports first; the spent interval still holds.
    memberStatesByProfileId.set('b', { ...memberStatesByProfileId.get('b'), capacityLimitedUntilMs: NOW + 60_000 });
    const overlapping = { ...state, memberStatesByProfileId } as ConnectedServiceAuthGroupSwitchState;
    expect(isPerSessionMemberEligible(overlapping, 'b', NOW, QUOTA_FRESHNESS_MS, [], true)).toBe(false);
    // After the capacity limit ends, the spent interval alone still refuses the member until its reset.
    expect(isPerSessionMemberEligible(overlapping, 'b', NOW + 120_000, QUOTA_FRESHNESS_MS, [], true)).toBe(false);
    expect(isPerSessionMemberEligible(overlapping, 'b', RESET_AT_MS + 1, QUOTA_FRESHNESS_MS, [], true)).toBe(true);
  });

  it.each(STRATEGIES)('%s: a usage-limit failure with no reset stands after the cooldown, until fresh quota proves room', (strategy) => {
    // 2026-12-08: Claude names no reset for a spent weekly window; the member was drawn again 30 s
    // (cooldownMs) after each usage limit.
    const state = switchState(strategy, null);
    const afterCooldown = NOW + 24 * 60 * 60 * 1000;
    for (const transientExclusionsAllowed of [false, true]) {
      expect(isPerSessionMemberEligible(state, 'b', afterCooldown, QUOTA_FRESHNESS_MS, [], transientExclusionsAllowed)).toBe(false);
    }
    // A quota read after the failure that shows room on every window ends it.
    const memberStatesByProfileId = new Map(state.memberStatesByProfileId);
    memberStatesByProfileId.set('b', {
      ...memberStatesByProfileId.get('b'),
      quotaSnapshot: {
        capturedAtMs: afterCooldown - 1_000,
        effectiveRemainingPercent: 40,
        meters: [
          { meterId: 'five_hour', limitCategory: 'usage_limit', remainingPct: 80, resetAtMs: afterCooldown + 3_600_000, providerLimitId: null },
          { meterId: 'seven_day', limitCategory: 'usage_limit', remainingPct: 40, resetAtMs: afterCooldown + 86_400_000, providerLimitId: null },
        ],
      },
    });
    const proved = { ...state, memberStatesByProfileId } as ConnectedServiceAuthGroupSwitchState;
    expect(isPerSessionMemberEligible(proved, 'b', afterCooldown, QUOTA_FRESHNESS_MS, [], false)).toBe(true);
  });

  it.each(STRATEGIES)('%s: a read ends a usage limit from the windows it can read; an unreadable window does not block (n1489)', (strategy) => {
    const state = switchState(strategy, null);
    const afterCooldown = NOW + 60_000;
    const memberStatesByProfileId = new Map(state.memberStatesByProfileId);
    memberStatesByProfileId.set('b', {
      ...memberStatesByProfileId.get('b'),
      quotaSnapshot: {
        capturedAtMs: afterCooldown - 1_000,
        effectiveRemainingPercent: 80,
        meters: [
          { meterId: 'five_hour', limitCategory: 'usage_limit', remainingPct: 80, resetAtMs: afterCooldown + 3_600_000, providerLimitId: null },
          { meterId: 'seven_day', limitCategory: 'usage_limit', remainingPct: null, resetAtMs: null, providerLimitId: null, reliable: false },
        ],
      },
    });
    const unknownWeek = { ...state, memberStatesByProfileId } as ConnectedServiceAuthGroupSwitchState;
    expect(isPerSessionMemberEligible(unknownWeek, 'b', afterCooldown, QUOTA_FRESHNESS_MS, [], false)).toBe(true);
    // A window it can read that is spent still holds it.
    const spentStates = new Map(memberStatesByProfileId);
    spentStates.set('b', {
      ...spentStates.get('b'),
      quotaSnapshot: {
        capturedAtMs: afterCooldown - 1_000,
        effectiveRemainingPercent: 0,
        meters: [
          { meterId: 'five_hour', limitCategory: 'usage_limit', remainingPct: 0, resetAtMs: afterCooldown + 3_600_000, providerLimitId: null },
          { meterId: 'seven_day', limitCategory: 'usage_limit', remainingPct: null, resetAtMs: null, providerLimitId: null, reliable: false },
        ],
      },
    });
    expect(isPerSessionMemberEligible({ ...state, memberStatesByProfileId: spentStates } as ConnectedServiceAuthGroupSwitchState, 'b', afterCooldown, QUOTA_FRESHNESS_MS, [], false)).toBe(false);
  });

  it('per_session_uniform failover never restarts its hop onto a member whose usage limit stands', async () => {
    // a just failed; b hit a usage limit that named no reset a day ago and nothing has proved room
    // since; c is held. Before this rule b was drawn once its 30 s cooldown had passed.
    const policy = policyOf('per_session_uniform');
    const members = ['a', 'b', 'c'].map((profileId, index) => ({ profileId, priority: index + 1, createdAtMs: index, enabled: true }));
    const memberStatesByProfileId = new Map<string, ConnectedServiceAuthGroupMemberRuntimeState>([
      ['a', {}], ['b', spentState(policy, null)],
    ]);
    const decision = await decidePerSessionGroupMember({
      serviceId: 'openai-codex', groupId: 'codex-all', sessionId: 'session-1', ownerMachineId: 'machine-1',
      decisionId: 'decision-restart', policy, members, memberStatesByProfileId, memberHolds: heldC,
      quotaFreshnessMs: QUOTA_FRESHNESS_MS, nowMs: () => NOW + 24 * 60 * 60 * 1000, currentProfileId: 'a',
      reservationApi: null, localReservationCountsByProfileId: () => new Map<string, number>(),
      recentFailedAttemptCountsByProfileId: new Map<string, number>(),
      uniformSample: () => 0, persistProposal: async (_proposal: PerSessionAssignmentProposal) => {},
      deadlineAtMs: NOW + 24 * 60 * 60 * 1000 + 60_000, switchReason: 'usage_limit',
    });
    expect(decision.kind).not.toBe('assigned');
  });
});
