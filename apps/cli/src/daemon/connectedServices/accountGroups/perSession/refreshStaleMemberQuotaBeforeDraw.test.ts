import { describe, expect, it } from 'vitest';

import { NO_CONNECTED_SERVICE_MEMBER_HOLDS } from '../holds/connectedServiceMemberHolds';
import {
  DEFAULT_CONNECTED_SERVICE_AUTH_GROUP_POLICY_V1,
  selectConnectedServiceAuthGroupCandidate,
  type ConnectedServiceAuthGroupMemberRuntimeState,
} from '../selection/selectConnectedServiceAuthGroupCandidate';
import type { ConnectedServiceAuthGroupSwitchState } from '../switching/ConnectedServiceAuthGroupSwitchCoordinator';
import { createPerSessionStaleQuotaRefresher } from './refreshStaleMemberQuotaBeforeDraw';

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

describe('createPerSessionStaleQuotaRefresher', () => {
  const noFailures = () => { throw new Error('no probe failure expected'); };

  it('re-reads a member last seen spent once that reading is stale, so a provider reset is seen on the next draw', async () => {
    // 2026-12-05: Eric reset accounts; the per-session draws kept the old spent readings until a
    // manual `happier connect quota-refresh` at 18:58.
    const probed: string[][] = [];
    let store = stateWith({ reset: spentAt(NOW - FRESHNESS_MS - 1), fresh: spentAt(NOW - 1_000) });
    const refresh = createPerSessionStaleQuotaRefresher({
      probe: async ({ profileIds }) => {
        probed.push([...profileIds]);
        store = stateWith({ reset: roomyAt(NOW), fresh: spentAt(NOW - 1_000) });
      },
      logProbeFailure: noFailures,
    });
    const state = await refresh({
      serviceId: 'claude-subscription', state: store, nowMs: NOW, quotaFreshnessMs: FRESHNESS_MS, reason: 'usage_limit',
      rebuildState: async () => store,
    });
    expect(probed).toEqual([['reset']]);
    const selection = selectConnectedServiceAuthGroupCandidate({
      nowMs: NOW, quotaFreshnessMs: FRESHNESS_MS, activeProfileId: null, policy: state.policy, members: state.members,
      memberStatesByProfileId: state.memberStatesByProfileId, memberHolds: state.memberHolds, switchReason: 'usage_limit',
    });
    expect(selection.selected?.profileId).toBe('reset');
  });

  it('draws on the state it has when every reading is fresh', async () => {
    const fresh = stateWith({ a: roomyAt(NOW - 1_000) });
    const refresh = createPerSessionStaleQuotaRefresher({ probe: async () => { throw new Error('must not probe'); }, logProbeFailure: noFailures });
    await expect(refresh({
      serviceId: 'claude-subscription', state: fresh, nowMs: NOW, quotaFreshnessMs: FRESHNESS_MS, reason: 'usage_limit',
      rebuildState: async () => { throw new Error('must not rebuild'); },
    })).resolves.toBe(fresh);
  });

  it('logs a failed probe with its cause and shares one running probe between concurrent draws', async () => {
    // #130 read, follow-up 5.
    const stale = stateWith({ a: spentAt(NOW - FRESHNESS_MS - 1) });
    const failures: unknown[] = [];
    let probes = 0;
    let fail: (error: Error) => void = () => {};
    const refresh = createPerSessionStaleQuotaRefresher({
      probe: () => { probes += 1; return new Promise((_resolve, reject) => { fail = reject; }); },
      logProbeFailure: (detail) => { failures.push(detail); },
    });
    const draw = () => refresh({
      serviceId: 'claude-subscription', state: stale, nowMs: NOW, quotaFreshnessMs: FRESHNESS_MS, reason: 'usage_limit',
      rebuildState: async () => stale,
    });
    const first = draw();
    const second = draw();
    await Promise.resolve();
    fail(new Error('usage endpoint unreachable'));
    await expect(Promise.all([first, second])).resolves.toEqual([stale, stale]);
    expect(probes).toBe(1);
    expect(failures).toEqual([expect.objectContaining({ groupId: 'pool', profileIds: ['a'], cause: expect.any(Error) })]);
  });
});
