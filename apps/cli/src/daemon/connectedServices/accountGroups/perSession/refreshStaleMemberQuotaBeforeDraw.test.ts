import { describe, expect, it } from 'vitest';

import { NO_CONNECTED_SERVICE_MEMBER_HOLDS } from '../holds/connectedServiceMemberHolds';
import {
  DEFAULT_CONNECTED_SERVICE_AUTH_GROUP_POLICY_V1,
  selectConnectedServiceAuthGroupCandidate,
  type ConnectedServiceAuthGroupMemberRuntimeState,
} from '../selection/selectConnectedServiceAuthGroupCandidate';
import type { ConnectedServiceAuthGroupSwitchState } from '../switching/ConnectedServiceAuthGroupSwitchCoordinator';
import { refreshStaleMemberQuotaBeforePerSessionDraw } from './refreshStaleMemberQuotaBeforeDraw';

const NOW = 10_000_000;
const FRESHNESS_MS = 300_000;
const WEEK_RESET = NOW + 3 * 24 * 60 * 60_000;

function spentAt(capturedAtMs: number): ConnectedServiceAuthGroupMemberRuntimeState {
  return { quotaSnapshot: {
    capturedAtMs, effectiveMeterId: 'seven_day', effectiveRemainingPercent: 0, exhausted: true,
    meters: [{ meterId: 'seven_day', limitCategory: 'usage_limit', remainingPct: 0, resetAtMs: WEEK_RESET, providerLimitId: 'seven_day' }],
  } };
}
const roomyAt = (capturedAtMs: number): ConnectedServiceAuthGroupMemberRuntimeState => ({ quotaSnapshot: {
  capturedAtMs, effectiveMeterId: 'seven_day', effectiveRemainingPercent: 80, exhausted: false,
  meters: [{ meterId: 'seven_day', limitCategory: 'usage_limit', remainingPct: 80, resetAtMs: WEEK_RESET, providerLimitId: 'seven_day' }],
} });

function stateWith(memberStates: Record<string, ConnectedServiceAuthGroupMemberRuntimeState>): ConnectedServiceAuthGroupSwitchState {
  return {
    serviceId: 'claude-subscription', groupId: 'pool', activeProfileId: null, generation: 1, runtimeStateRevision: 0,
    policy: { ...DEFAULT_CONNECTED_SERVICE_AUTH_GROUP_POLICY_V1, autoSwitch: true },
    members: Object.keys(memberStates).map((profileId, index) => ({ profileId, priority: index, createdAtMs: index, enabled: true })),
    memberStatesByProfileId: new Map(Object.entries(memberStates)),
    memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
  };
}

describe('refreshStaleMemberQuotaBeforePerSessionDraw', () => {
  it('re-reads a member last seen spent once that reading is stale, so a provider reset is seen on the next draw', async () => {
    // 2026-12-05: Eric reset accounts; the per-session draws kept the old spent readings until a
    // manual `happier connect quota-refresh` at 18:58.
    const probed: string[][] = [];
    let store = stateWith({ reset: spentAt(NOW - FRESHNESS_MS - 1), fresh: spentAt(NOW - 1_000) });
    const state = await refreshStaleMemberQuotaBeforePerSessionDraw({
      state: store, nowMs: NOW, quotaFreshnessMs: FRESHNESS_MS, reason: 'usage_limit',
      probe: async ({ profileIds }) => {
        probed.push([...profileIds]);
        store = stateWith({ reset: roomyAt(NOW), fresh: spentAt(NOW - 1_000) });
      },
      rebuildState: async () => store,
    });
    expect(probed).toEqual([['reset']]);
    const selection = selectConnectedServiceAuthGroupCandidate({
      nowMs: NOW, quotaFreshnessMs: FRESHNESS_MS, activeProfileId: null, policy: state.policy, members: state.members,
      memberStatesByProfileId: state.memberStatesByProfileId, memberHolds: state.memberHolds, switchReason: 'usage_limit',
    });
    expect(selection.selected?.profileId).toBe('reset');
  });

  it('draws on the state it has when every reading is fresh, and when the probe cannot run', async () => {
    const fresh = stateWith({ a: roomyAt(NOW - 1_000) });
    await expect(refreshStaleMemberQuotaBeforePerSessionDraw({
      state: fresh, nowMs: NOW, quotaFreshnessMs: FRESHNESS_MS, reason: 'usage_limit',
      probe: async () => { throw new Error('must not probe'); }, rebuildState: async () => { throw new Error('must not rebuild'); },
    })).resolves.toBe(fresh);
    const stale = stateWith({ a: spentAt(NOW - FRESHNESS_MS - 1) });
    await expect(refreshStaleMemberQuotaBeforePerSessionDraw({
      state: stale, nowMs: NOW, quotaFreshnessMs: FRESHNESS_MS, reason: 'usage_limit',
      probe: async () => { throw new Error('provider unreachable'); }, rebuildState: async () => stale,
    })).resolves.toBe(stale);
  });
});
