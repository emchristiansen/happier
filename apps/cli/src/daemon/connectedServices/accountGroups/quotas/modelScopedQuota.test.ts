import { describe, expect, it, vi } from 'vitest';

import { ConnectedServiceAuthGroupPolicyV1Schema, type ConnectedServiceQuotaMeterV1 } from '@happier-dev/protocol';

import { mapClaudeProviderFailureToUsageDetails } from '@/backends/claude/connectedServices/mapClaudeRateLimitEventToUsageDetails';
import { NO_CONNECTED_SERVICE_MEMBER_HOLDS } from '../holds/connectedServiceMemberHolds';
import { buildObservedFailureMemberRuntimeState } from '../memberRuntimeState';
import { selectConnectedServiceAuthGroupCandidate } from '../selection/selectConnectedServiceAuthGroupCandidate';
import { buildConnectedServiceAuthGroupRuntimeStateFromMeters } from './projection';
import { isPerSessionMemberEligible } from '../perSession/resolvePerSessionGroupMemberForSpawn';

const NOW = 1_000_000;
const WEEK_RESET = NOW + 3 * 24 * 60 * 60_000;

function meter(input: Readonly<{ meterId: string; utilizationPct: number; modelDisplayName?: string }>): ConnectedServiceQuotaMeterV1 {
  return {
    meterId: input.meterId,
    label: input.meterId,
    used: null,
    limit: null,
    unit: 'unknown',
    utilizationPct: input.utilizationPct,
    remainingPct: 100 - input.utilizationPct,
    providerLimitId: input.meterId,
    resetsAt: WEEK_RESET,
    status: 'ok',
    details: input.modelDisplayName
      ? { rawScope: 'weekly_scoped', modelDisplayName: input.modelDisplayName }
      : {},
  } as ConnectedServiceQuotaMeterV1;
}

// The usage read of 2026-12-05: `limits[].kind = "weekly_scoped"`, `scope.model.display_name = "Fable"`,
// spent, while the account's 5-hour and weekly windows have room.
const fableSpent = buildConnectedServiceAuthGroupRuntimeStateFromMeters({
  capturedAtMs: NOW - 1_000,
  meters: [
    meter({ meterId: 'five_hour', utilizationPct: 20 }),
    meter({ meterId: 'seven_day', utilizationPct: 40 }),
    meter({ meterId: 'seven_day_fable', utilizationPct: 100, modelDisplayName: 'Fable' }),
  ],
});
const roomy = buildConnectedServiceAuthGroupRuntimeStateFromMeters({
  capturedAtMs: NOW - 1_000,
  meters: [
    meter({ meterId: 'five_hour', utilizationPct: 90 }),
    meter({ meterId: 'seven_day', utilizationPct: 90 }),
    meter({ meterId: 'seven_day_fable', utilizationPct: 50, modelDisplayName: 'Fable' }),
  ],
});

function select(requiredModelIds: ReadonlyArray<string>) {
  return selectConnectedServiceAuthGroupCandidate({
    nowMs: NOW,
    quotaFreshnessMs: 300_000,
    activeProfileId: 'spent-account',
    policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({}),
    members: [
      { profileId: 'spent-account', priority: 0, createdAtMs: 0, enabled: true },
      { profileId: 'fable-spent', priority: 1, createdAtMs: 1, enabled: true },
      { profileId: 'roomy', priority: 2, createdAtMs: 2, enabled: true },
    ],
    memberStatesByProfileId: new Map([['fable-spent', fableSpent], ['roomy', roomy]]),
    memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
    switchReason: 'usage_limit',
    requiredModelIds,
  });
}

describe('model-scoped quota: a meter limits exactly the sessions in its scope', () => {
  const hour = 60 * 60_000;
  type Reading = { room: number; hours: number; shortRoom?: number };
  function draw(readings: (number | Reading | null | undefined)[], sample: number, model = 'fable', switchReason?: string, meterId = `seven_day_${model}`) {
    const group = { serviceId: 'claude-subscription', groupId: 'claude-all' };
    return selectConnectedServiceAuthGroupCandidate({
      group, nowMs: NOW, quotaFreshnessMs: 300_000, activeProfileId: null, switchReason,
      policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ strategy: 'per_session_uniform', softSwitchRemainingPercent: 15 }),
      members: readings.map((_, i) => ({ profileId: String(i), priority: i, createdAtMs: i, enabled: true })),
      requiredModelIds: [`claude-${model}-${model === 'opus' ? '5-5' : '5-2'}`], memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
      memberStatesByProfileId: new Map(readings.map((reading, i) => {
        if (reading === undefined) return [String(i), {}];
        const { room, hours, shortRoom } = typeof reading === 'object' && reading !== null
          ? reading : { room: reading, hours: 72, shortRoom: undefined };
        return [String(i), buildConnectedServiceAuthGroupRuntimeStateFromMeters({
          group, capturedAtMs: NOW - 1, meters: [
            meter({ meterId: 'seven_day', utilizationPct: i * 20 }),
            meter({ meterId: 'seven_day_overage_included', utilizationPct: 0 }),
            ...(room === null ? [] : [{ ...meter({ meterId, utilizationPct: 100 - room }), resetsAt: NOW + hours * hour }]),
            ...(shortRoom === undefined ? [] : [{
              ...meter({ meterId: 'five_hour', utilizationPct: 100 - shortRoom }), resetsAt: NOW + hour,
            }]),
          ],
        })];
      })),
      perSession: { reservationCountsByProfileId: new Map([['1', 2]]), recentFailedAttemptCountsByProfileId: new Map(),
        uniformSample: sample, degraded: false },
    }).selected?.profileId;
  }

  it.each([undefined, 'usage_limit'])('uses the earliest usable week on draw or redraw (%s)', reason => {
    const later = [{ room: 80, hours: 12 }, { room: 35, hours: 8 }];
    expect(draw([...later, { room: 32, hours: 5 }], 0, 'opus', reason)).toBe('2');
    expect(draw([...later, { room: 0, hours: 5 }], 0, 'opus', reason)).toBe('1');
    expect(draw([...later, { room: 4, hours: 5 }], 0, 'opus', reason)).toBe('1');
  });

  it('compares headroom within one hour of the earliest reset without chaining ties', () => {
    expect(draw([{ room: 30, hours: 5 }, { room: 50, hours: 6 }, { room: 90, hours: 7 }], 0)).toBe('1');
  });

  it('counts an earlier five-hour reset only when that window binds', () => {
    const early = { room: 70, hours: 4 };
    expect(draw([early, { room: 30, hours: 8, shortRoom: 20 }], 0)).toBe('1');
    expect(draw([early, { room: 30, hours: 8, shortRoom: 40 }], 0)).toBe('0');
    expect(draw([early, { room: 90, hours: 8, shortRoom: 0 }], 0)).toBe('0');
  });

  it('prefers measured model room, then unknown model quota, then an unmetered profile', () => {
    expect(draw([undefined, null, 20], 0)).toBe('2');
    expect(draw([undefined, null], 0)).toBe('1');
    expect(draw([undefined], 0)).toBe('0');
  });

  it.each(['fable', 'opus'])('draws uniformly among the most remaining %s weeks despite load and general quota', model => {
    expect(draw([94, 98, 98], 0, model)).toBe('1');
    expect(draw([94, 98, 98], 0.9, model, 'usage_limit')).toBe('2');
  });

  it('ranks versioned Opus weeks but ignores overage meters', () => {
    expect(draw([null, 60], 0, 'opus', undefined, 'seven_day_opus_5_5')).toBe('1');
    expect(draw([null, 60], 0, 'opus', undefined, 'seven_day_opus_overage')).toBe('0');
  });

  it('prefers even low measured room to overage alone and falls back when only unmeasured accounts remain', () => {
    expect(draw([null, 2], 0, 'fable', 'usage_limit')).toBe('1');
    expect(draw([null, 0], 0)).toBe('0');
  });

  it('holds an unmetered profile for Fable until the local reset in the limit notice', () => {
    const now = new Date(2026, 11, 19, 10).getTime();
    const reset = new Date(2026, 11, 19, 14).getTime();
    const message = { type: 'result', subtype: 'error_during_execution', is_error: true, result: "You've hit your Fable limit · resets 2pm" };
    vi.useFakeTimers({ now });
    let details;
    try {
      details = mapClaudeProviderFailureToUsageDetails(message)!;
    } finally {
      vi.useRealTimers();
    }
    const state = buildObservedFailureMemberRuntimeState({
      existing: {}, policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({}), reason: 'usage_limit',
      limitCategory: details.limitCategory, quotaScope: details.quotaScope, providerLimitId: details.providerLimitId,
      retryAtMs: null, providerResetsAtMs: details.resetAtMs, planType: null, observedAtMs: now,
    });
    expect(state.modelUnavailableUntilMsByModelId).toEqual({ fable: reset });
    expect(state.quotaExhaustedUntilMs ?? null).toBeNull();
  });

  it('treats a session of unknown model as every model, so it is never drawn onto a spent model week', () => {
    // #130 read, follow-up 2: an empty or `default` model dropped every model meter.
    for (const models of [[], ['default']]) {
      expect(select(models).excluded).toContainEqual(expect.objectContaining({ profileId: 'fable-spent', reason: 'quota_exhausted' }));
    }
  });

  it('keeps a Fable session off an account blocked for Fable by a failure, and an Opus session on it', () => {
    const blocked = buildObservedFailureMemberRuntimeState({
      existing: roomy, policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({}), reason: 'usage_limit', limitCategory: 'usage_limit',
      quotaScope: 'model', providerLimitId: 'seven_day_fable', retryAtMs: WEEK_RESET, providerResetsAtMs: WEEK_RESET,
      planType: null, observedAtMs: NOW,
    });
    const pick = (requiredModelIds: ReadonlyArray<string>) => selectConnectedServiceAuthGroupCandidate({
      nowMs: NOW, quotaFreshnessMs: 300_000, activeProfileId: null, policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({}),
      members: [{ profileId: 'blocked', priority: 0, createdAtMs: 0, enabled: true }],
      memberStatesByProfileId: new Map([['blocked', blocked]]), memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
      switchReason: 'usage_limit', requiredModelIds,
    }).selected?.profileId ?? null;
    expect(pick(['claude-fable-5-2'])).toBeNull();
    expect(pick(['claude-opus-5-5'])).toBe('blocked');
  });

  it('judges a per-session target by the same model-scoped quota outside the selector', () => {
    // #130 read, follow-up 4: the uniform fallback read the unscoped snapshot and kept a Fable-spent target.
    const state = {
      serviceId: 'claude-subscription', groupId: 'pool', activeProfileId: null, generation: 1, runtimeStateRevision: 0,
      policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ strategy: 'per_session_uniform' }),
      members: [{ profileId: 'fable-spent', priority: 0, createdAtMs: 0, enabled: true }],
      memberStatesByProfileId: new Map([['fable-spent', fableSpent]]), memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
    } as unknown as Parameters<typeof isPerSessionMemberEligible>[0];
    expect(isPerSessionMemberEligible(state, 'fable-spent', NOW, 300_000, ['claude-fable-5-2'], true)).toBe(false);
    expect(isPerSessionMemberEligible(state, 'fable-spent', NOW, 300_000, ['claude-opus-5-5'], true)).toBe(true);
  });

  it('keeps a Fable session off an account whose Fable week is spent', () => {
    const selection = select(['claude-fable-5-2']);
    expect(selection.selected?.profileId).toBe('roomy');
    expect(selection.excluded).toContainEqual(expect.objectContaining({ profileId: 'fable-spent', reason: 'quota_exhausted' }));
  });

  it('keeps an account whose Fable week is spent eligible for an Opus session', () => {
    const selection = select(['claude-opus-5-5']);
    expect(selection.excluded.map((entry) => entry.profileId)).not.toContain('fable-spent');
    expect(selection.selected?.profileId).toBe('fable-spent');
  });

  it('never marks the whole account exhausted for a model-scoped usage-limit failure', () => {
    const policy = ConnectedServiceAuthGroupPolicyV1Schema.parse({});
    const base = { existing: null, policy, reason: 'usage_limit', limitCategory: 'usage_limit', providerLimitId: 'seven_day_fable',
      retryAtMs: WEEK_RESET, providerResetsAtMs: WEEK_RESET, planType: null, observedAtMs: NOW } as const;
    const modelScoped = buildObservedFailureMemberRuntimeState({ ...base, quotaScope: 'model' });
    expect(modelScoped.quotaExhaustedUntilMs ?? null).toBeNull();
    // It blocks its own model on the account until the reset (#130 read, follow-up 2).
    expect(modelScoped.modelUnavailableUntilMsByModelId).toEqual({ fable: WEEK_RESET });
    // A model-scoped limit whose name names no known model is treated as account-wide (follow-up 3).
    expect(buildObservedFailureMemberRuntimeState({ ...base, quotaScope: 'model', providerLimitId: 'seven_day_monthly' }).quotaExhaustedUntilMs).toBe(WEEK_RESET);
    expect(buildObservedFailureMemberRuntimeState({ ...base, quotaScope: 'account' }).quotaExhaustedUntilMs).toBe(WEEK_RESET);
  });
});

describe('Claude subscription windows at admission', () => {
  const group = { serviceId: 'claude-subscription', groupId: 'claude-all' };
  function eligible(spent: string, model: string, selected: boolean) {
    const state = buildConnectedServiceAuthGroupRuntimeStateFromMeters({
      group, capturedAtMs: NOW - 600_000,
      selection: selected ? { mode: 'selected', providerLimitIds: ['seven_day'] } : undefined,
      meters: ['five_hour', 'seven_day', 'seven_day_fable', 'seven_day_sonnet'].map(meterId =>
        meter({ meterId, utilizationPct: meterId === spent ? 100 : 58 })),
    });
    return isPerSessionMemberEligible({
      ...group, activeProfileId: null, generation: 1, runtimeStateRevision: 0,
      lastSwitchReason: null, lastSwitchAt: null,
      policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ strategy: 'per_session_uniform' }),
      members: [{ profileId: 'mcortex', priority: 0, createdAtMs: 0, enabled: true }],
      memberStatesByProfileId: new Map([['mcortex', state]]), memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
    }, 'mcortex', NOW, 300_000, [model], true);
  }
  it.each([true, false])('keeps stale spent windows out until reset, weekly selection only = %s', selected => {
    expect(eligible('seven_day_fable', 'claude-fable-5-2', selected)).toBe(false);
    expect(eligible('seven_day_fable', 'claude-opus-5-5', selected)).toBe(true);
    expect(eligible('seven_day_sonnet', 'claude-sonnet-4-6', selected)).toBe(false);
    expect(eligible('seven_day_sonnet', 'claude-fable-5-2', selected)).toBe(true);
    expect(eligible('five_hour', 'claude-opus-5-5', selected)).toBe(false);
    expect(eligible('seven_day', 'claude-fable-5-2', selected)).toBe(false);
  });
});
