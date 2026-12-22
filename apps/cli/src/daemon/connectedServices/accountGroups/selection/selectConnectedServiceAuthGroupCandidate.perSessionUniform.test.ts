import { describe, expect, it } from 'vitest';

import { ConnectedServiceAuthGroupPolicyV1Schema } from '@happier-dev/protocol';

import {
  NO_CONNECTED_SERVICE_MEMBER_HOLDS,
  type ConnectedServiceMemberHold,
} from '../holds/connectedServiceMemberHolds';
import {
  selectConnectedServiceAuthGroupCandidate,
  type ConnectedServiceAuthGroupMemberRuntimeState,
  type ConnectedServiceAuthGroupQuotaMeterSnapshot,
} from './selectConnectedServiceAuthGroupCandidate';

const NOW = 1_000_000;
const policy = ConnectedServiceAuthGroupPolicyV1Schema.parse({ strategy: 'per_session_uniform' });

function meter(meterId: string, remainingPct: number, providerLimitId: string | null = null): ConnectedServiceAuthGroupQuotaMeterSnapshot {
  return { meterId, limitCategory: 'usage_limit', remainingPct, resetAtMs: NOW + 3_600_000, providerLimitId };
}

function withMeters(...meters: ConnectedServiceAuthGroupQuotaMeterSnapshot[]): ConnectedServiceAuthGroupMemberRuntimeState {
  return { quotaSnapshot: { capturedAtMs: NOW - 1_000, meters } };
}

function select(input: Readonly<{
  members: string[];
  requiredModelIds?: string[];
  states?: Record<string, ConnectedServiceAuthGroupMemberRuntimeState>;
  disabled?: string[];
  held?: string[];
  currentProfileId?: string | null;
  uniformSample?: number;
  switchReason?: string;
  counts?: Record<string, number>;
  failures?: Record<string, number>;
}>) {
  const holds = new Map<string, ConnectedServiceMemberHold>((input.held ?? []).map((profileId) => [profileId, {
    serviceId: 'claude-subscription', profileId, reason: 'test', source: 'test', heldAtMs: 0, lifetime: { kind: 'until_released' },
  }]));
  return selectConnectedServiceAuthGroupCandidate({
    nowMs: NOW,
    quotaFreshnessMs: 300_000,
    activeProfileId: input.currentProfileId ?? null,
    policy,
    requiredModelIds: input.requiredModelIds ?? [],
    members: input.members.map((profileId, index) => ({
      profileId, priority: index + 1, createdAtMs: index + 1, enabled: !(input.disabled ?? []).includes(profileId),
    })),
    memberStatesByProfileId: new Map(Object.entries(input.states ?? {})),
    memberHolds: holds.size > 0 ? { status: 'readable', modelHolds: [], holdsByProfileId: holds } : NO_CONNECTED_SERVICE_MEMBER_HOLDS,
    ...(input.switchReason ? { switchReason: input.switchReason } : {}),
    perSession: { reservationCountsByProfileId: new Map(Object.entries(input.counts ?? {})), recentFailedAttemptCountsByProfileId: new Map(Object.entries(input.failures ?? {})), uniformSample: input.uniformSample ?? 0, degraded: false },
  });
}

describe('per_session_uniform selection', () => {
  it('keeps stale weekly exhaustion without a reset out of draws and failover restarts', () => {
    for (const meterId of ['seven_day', 'gemini-weekly']) {
      const states = { spent: { quotaSnapshot: { capturedAtMs: NOW - 400_000,
        meters: [meter('five_hour', 80), { ...meter(meterId, 0), resetAtMs: null }] } } };
      for (const switchReason of [undefined, 'usage_limit']) {
        expect(select({ members: ['spent', 'held'], held: ['held'], states, switchReason }).reason).toBe('no_eligible_members');
      }
    }
  });

  it('honors a model week only for its model and releases it exactly at reset', () => {
    const pick = (model: string, resetAtMs: number) => select({
      members: ['a'], requiredModelIds: [model],
      states: { a: { quotaSnapshot: { capturedAtMs: NOW - 10, meters: [meter('five_hour', 80)],
        modelScopedMeters: [{ modelScope: 'fable', meter: { ...meter('weekly_scoped', 0), resetAtMs } }] } } },
    }).selected;
    expect(pick('claude-fable-5', NOW + 1)).toBeNull();
    expect(pick('claude-opus-5', NOW + 1)?.profileId).toBe('a');
    expect(pick('claude-fable-5', NOW)?.profileId).toBe('a');
  });

  it("counts the session's recent failed attempts as load, so a member that fails every session is not the favourite", () => {
    const states = { a: withMeters(meter('five_hour', 90)), b: withMeters(meter('five_hour', 90)) };
    // b holds no reservation because every session it gets fails at once.
    expect(select({ members: ['a', 'b'], states, counts: { a: 1 }, uniformSample: 0.99 }).selected?.profileId).toBe('b');
    expect(select({ members: ['a', 'b'], states, counts: { a: 1 }, failures: { b: 2 }, uniformSample: 0.99 }).selected?.profileId).toBe('a');
  });

  it('spreads sessions: only the eligible members carrying the fewest live sessions are drawn', () => {
    // 2026-12-05: about ten sessions landed on one member and filled its 5-hour window.
    const states = { a: withMeters(meter('five_hour', 90)), b: withMeters(meter('five_hour', 90)), c: withMeters(meter('five_hour', 90)) };
    const pick = (uniformSample: number) => select({ members: ['a', 'b', 'c'], states, counts: { a: 3, b: 1, c: 1 }, uniformSample }).selected?.profileId;
    expect([0, 0.49, 0.5, 0.999].map(pick)).toEqual(['b', 'b', 'c', 'c']);
    expect(select({ members: ['a', 'b', 'c'], states, counts: { a: 3, b: 1, c: 1 } }).perSessionDecision?.selectedProbability).toBeCloseTo(1 / 2, 12);
  });

  it('draws uniformly: each of N members owns an equal slice of the sample, with no weighting', () => {
    const states = { a: withMeters(meter('five_hour', 100)), b: withMeters(meter('five_hour', 5)), c: withMeters(meter('five_hour', 60)) };
    const pick = (uniformSample: number) => select({ members: ['a', 'b', 'c'], states, uniformSample }).selected?.profileId;
    expect([0, 0.33, 0.34, 0.66, 0.67, 0.999].map(pick)).toEqual(['a', 'a', 'b', 'b', 'c', 'c']);
    const decision = select({ members: ['a', 'b', 'c'], states }).perSessionDecision;
    expect(decision?.tier).toBe('uniform');
    expect(decision?.selectedProbability).toBeCloseTo(1 / 3, 12);
    expect([...decision!.probabilityByProfileId.values()].every((p) => Math.abs(p - 1 / 3) < 1e-12)).toBe(true);
  });

  it('distinguishes missing quota from a stale zero balance', () => {
    const selection = select({ members: ['a', 'b'], uniformSample: 0.9 });
    expect(selection.selected?.profileId).toBe('b');
    expect(selection.reason).toBe('selected');
    const stale = select({
      members: ['a', 'b'], uniformSample: 0.9,
      states: { a: { quotaSnapshot: { capturedAtMs: NOW - 10_000_000, effectiveRemainingPercent: 0 } } },
    });
    expect(stale.selected?.profileId).toBe('b');
    expect(stale.excluded).toEqual([expect.objectContaining({ profileId: 'a', reason: 'quota_exhausted' })]);
  });

  it('keeps a known-quota member and an unknown-quota member in the same draw', () => {
    const states = { a: withMeters(meter('five_hour', 50)) };
    expect(select({ members: ['a', 'b'], states, uniformSample: 0.99 }).selected?.profileId).toBe('b');
    expect(select({ members: ['a', 'b'], states, uniformSample: 0 }).selected?.profileId).toBe('a');
  });

  it('excludes a member whose five-hour window alone is spent', () => {
    const selection = select({
      members: ['spent', 'ok'], uniformSample: 0,
      states: { spent: withMeters(meter('five_hour', 0), meter('seven_day', 80)) },
    });
    expect(selection.selected?.profileId).toBe('ok');
    expect(selection.excluded).toEqual([expect.objectContaining({ profileId: 'spent', reason: 'quota_exhausted' })]);
  });

  it('excludes a member whose seven-day window alone is spent', () => {
    const selection = select({
      members: ['spent', 'ok'], uniformSample: 0,
      states: { spent: withMeters(meter('five_hour', 80), meter('seven_day', 0)) },
    });
    expect(selection.selected?.profileId).toBe('ok');
    expect(selection.excluded).toEqual([expect.objectContaining({ profileId: 'spent', reason: 'quota_exhausted' })]);
  });

  it('excludes a member whose per-model limits[] entry alone is spent', () => {
    const selection = select({
      members: ['spent', 'ok'], uniformSample: 0,
      states: { spent: withMeters(meter('five_hour', 80), meter('seven_day', 80), meter('model_limit', 0, 'model-x')) },
    });
    expect(selection.selected?.profileId).toBe('ok');
    expect(selection.excluded).toEqual([expect.objectContaining({ profileId: 'spent', reason: 'quota_exhausted' })]);
  });

  it('leaves no eligible member only when every member is excluded', () => {
    const selection = select({
      members: ['a', 'b'],
      states: { a: withMeters(meter('five_hour', 0)), b: withMeters(meter('seven_day', 0)) },
    });
    expect(selection.selected).toBeNull();
    expect(selection.reason).toBe('no_eligible_members');
  });

  it('excludes disabled and held members', () => {
    const selection = select({ members: ['off', 'held', 'ok'], disabled: ['off'], held: ['held'], uniformSample: 0 });
    expect(selection.selected?.profileId).toBe('ok');
    expect(selection.excluded.map((entry) => [entry.profileId, entry.reason])).toEqual([['off', 'disabled'], ['held', 'held']]);
  });

  it('failover draws among the eligible members other than the session\'s current one', () => {
    for (const uniformSample of [0, 0.5, 0.99]) {
      const selection = select({
        members: ['mine', 'b', 'c'], currentProfileId: 'mine', switchReason: 'usage_limit', uniformSample,
      });
      expect(['b', 'c']).toContain(selection.selected?.profileId);
    }
    const picks = [0, 0.99].map((uniformSample) => select({ members: ['mine', 'b', 'c'], currentProfileId: 'mine', uniformSample }).selected?.profileId);
    expect(picks).toEqual(['b', 'c']);
  });

  it('behaves like manual for shared-group callers that supply no per-session input', () => {
    const selection = selectConnectedServiceAuthGroupCandidate({
      nowMs: NOW, quotaFreshnessMs: 300_000, activeProfileId: 'a', policy,
      members: [{ profileId: 'a', priority: 1, createdAtMs: 1, enabled: true }],
      memberStatesByProfileId: new Map(), memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
    });
    expect(selection.reason).toBe('manual_strategy');
  });
});

describe('per_session_uniform with provider credits', () => {
  const spentWithCredits: ConnectedServiceAuthGroupMemberRuntimeState = {
    quotaSnapshot: { capturedAtMs: NOW - 1_000, creditsAvailable: true, meters: [meter('five_hour', 0), meter('seven_day', 80)] },
  };

  it('excludes a member spent on any window even when provider credits remain', () => {
    const selection = select({ members: ['credits', 'ok'], states: { credits: spentWithCredits }, uniformSample: 0 });
    expect(selection.selected?.profileId).toBe('ok');
    expect(selection.excluded).toEqual([expect.objectContaining({ profileId: 'credits', reason: 'quota_exhausted' })]);
  });

  it('keeps the credits_only behaviour for other strategies', () => {
    const selection = selectConnectedServiceAuthGroupCandidate({
      nowMs: NOW, quotaFreshnessMs: 300_000, activeProfileId: null,
      policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ strategy: 'priority' }),
      members: [{ profileId: 'credits', priority: 1, createdAtMs: 1, enabled: true }],
      memberStatesByProfileId: new Map([['credits', spentWithCredits]]),
      memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
    });
    expect(selection.selected?.profileId).toBe('credits');
  });
});

describe('per_session_uniform never draws a credit-backed member', () => {
  const credits: ConnectedServiceAuthGroupMemberRuntimeState = {
    quotaSnapshot: { capturedAtMs: NOW - 1_000, creditsAvailable: true, meters: [meter('seven_day', 0)] },
  };
  // Reset already passed: the reading is unknown, so the member may be drawn when every other is out.
  const spent: ConnectedServiceAuthGroupMemberRuntimeState = { quotaSnapshot: { capturedAtMs: NOW - 2_000, meters: [{ ...meter('five_hour', 0), resetAtMs: NOW - 1_000 }] } };

  it('redraw (failover): skips the credit-backed member while another is eligible', () => {
    for (const uniformSample of [0, 0.5, 0.99]) {
      const selection = select({ members: ['mine', 'credits', 'ok'], currentProfileId: 'mine', switchReason: 'usage_limit', states: { credits }, uniformSample });
      expect(selection.selected?.profileId).toBe('ok');
    }
  });

  it('fallback set: restarts from spent members but never from the credit-backed one', () => {
    for (const uniformSample of [0, 0.5, 0.99]) {
      const selection = select({ members: ['mine', 'credits', 'spent'], currentProfileId: 'mine', switchReason: 'usage_limit', states: { credits, spent }, uniformSample });
      expect(selection.selected?.profileId).toBe('spent');
    }
    const onlyCredits = select({ members: ['mine', 'credits'], currentProfileId: 'mine', switchReason: 'usage_limit', states: { credits } });
    expect(onlyCredits.selected).toBeNull();
    expect(onlyCredits.reason).toBe('no_eligible_members');
  });
});

describe('per_session_uniform first draw with a stale credit-backed reading', () => {
  const staleCredits: ConnectedServiceAuthGroupMemberRuntimeState = {
    quotaSnapshot: { capturedAtMs: NOW - 10_000_000, creditsAvailable: true, meters: [meter('five_hour', 0)] },
  };

  it('keeps a member last seen spent-with-credits out at a first spawn, whatever the reading age', () => {
    for (const uniformSample of [0, 0.5, 0.99]) {
      const selection = select({ members: ['credits', 'ok'], states: { credits: staleCredits }, uniformSample });
      expect(selection.selected?.profileId).toBe('ok');
      expect(selection.excluded).toEqual([expect.objectContaining({ profileId: 'credits', reason: 'quota_exhausted' })]);
    }
  });

  it('admits it again once a fresh reading shows headroom', () => {
    const fresh = withMeters(meter('five_hour', 70));
    expect(select({ members: ['credits'], states: { credits: fresh } }).selected?.profileId).toBe('credits');
  });

  it('still treats a stale spent reading without credits as unknown (eligible)', () => {
    const staleSpent: ConnectedServiceAuthGroupMemberRuntimeState = {
      quotaSnapshot: { capturedAtMs: NOW - 10_000_000, meters: [{ ...meter('five_hour', 0), resetAtMs: NOW - 1_000 }] },
    };
    expect(select({ members: ['spent'], states: { spent: staleSpent } }).selected?.profileId).toBe('spent');
  });
});

describe('per_session_uniform with a stale spent window', () => {
  const stale = (resetAtMs: number | null): ConnectedServiceAuthGroupMemberRuntimeState => ({
    quotaSnapshot: { capturedAtMs: NOW - 10_000_000, meters: [{ ...meter('seven_day', 0), resetAtMs }] },
  });

  it('excludes a member whose stale spent window resets in the future, in the first draw and the redraw', () => {
    for (const uniformSample of [0, 0.5, 0.99]) {
      const first = select({ members: ['spent', 'ok'], states: { spent: stale(NOW + 3_600_000) }, uniformSample });
      expect(first.selected?.profileId).toBe('ok');
      const redraw = select({ members: ['mine', 'spent', 'ok'], currentProfileId: 'mine', switchReason: 'usage_limit', states: { spent: stale(NOW + 3_600_000) }, uniformSample });
      expect(redraw.selected?.profileId).toBe('ok');
    }
  });

  it('keeps it out of the fallback set too', () => {
    const selection = select({ members: ['mine', 'spent'], currentProfileId: 'mine', switchReason: 'usage_limit', states: { spent: stale(NOW + 3_600_000) } });
    expect(selection.selected).toBeNull();
  });

  it('treats a stale spent window whose reset has passed as unknown (eligible)', () => {
    expect(select({ members: ['spent'], states: { spent: stale(NOW - 1_000) } }).selected?.profileId).toBe('spent');
  });

  it('treats a member with no snapshot as eligible', () => {
    expect(select({ members: ['none'] }).selected?.profileId).toBe('none');
  });
});
