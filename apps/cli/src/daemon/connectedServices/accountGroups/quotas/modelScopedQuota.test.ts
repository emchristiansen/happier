import { describe, expect, it } from 'vitest';

import { ConnectedServiceAuthGroupPolicyV1Schema, type ConnectedServiceQuotaMeterV1 } from '@happier-dev/protocol';

import { NO_CONNECTED_SERVICE_MEMBER_HOLDS } from '../holds/connectedServiceMemberHolds';
import { buildObservedFailureMemberRuntimeState } from '../memberRuntimeState';
import { selectConnectedServiceAuthGroupCandidate } from '../selection/selectConnectedServiceAuthGroupCandidate';
import { buildConnectedServiceAuthGroupRuntimeStateFromMeters } from './projection';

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
    expect(buildObservedFailureMemberRuntimeState({ ...base, quotaScope: 'model' }).quotaExhaustedUntilMs ?? null).toBeNull();
    expect(buildObservedFailureMemberRuntimeState({ ...base, quotaScope: 'account' }).quotaExhaustedUntilMs).toBe(WEEK_RESET);
  });
});
