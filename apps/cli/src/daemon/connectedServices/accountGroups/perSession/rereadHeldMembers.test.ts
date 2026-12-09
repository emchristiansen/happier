import { describe, expect, it } from 'vitest';

import { ConnectedServiceAuthGroupPolicyV1Schema, ConnectedServiceAuthGroupV1Schema } from '@happier-dev/protocol';

import { NO_CONNECTED_SERVICE_MEMBER_HOLDS } from '../holds/connectedServiceMemberHolds';
import type {
  ConnectedServiceAuthGroupMemberRuntimeState,
  ConnectedServiceAuthGroupQuotaMeterSnapshot,
} from '../selection/selectConnectedServiceAuthGroupCandidate';
import { normalizeConnectedServiceAuthGroupPolicy } from '../switching/buildConnectedServiceAuthGroupSwitchState';
import type { ConnectedServiceAuthGroupSwitchState } from '../switching/ConnectedServiceAuthGroupSwitchCoordinator';
import {
  createHeldAccountRereader,
  HELD_ACCOUNT_REREAD_PERIOD_MS,
  HeldAccountRereadProbeError,
  type HeldAccountEvent,
  type HeldAccountProbeResult,
} from './rereadHeldMembers';

/**
 * A Claude account held by a usage limit that named no reset (its weekly window, `seven_day`) is
 * read again every HELD_ACCOUNT_REREAD_PERIOD_MS and released only by a read that shows room.
 */
const NOW = 50_000_000;
const QUOTA_FRESHNESS_MS = 300_000;
const FAILED_AT = NOW - 2 * HELD_ACCOUNT_REREAD_PERIOD_MS;

const policyV1 = ConnectedServiceAuthGroupPolicyV1Schema.parse({ v: 1, strategy: 'per_session_uniform', autoSwitch: true });
const group = ConnectedServiceAuthGroupV1Schema.parse({
  v: 1, serviceId: 'claude-subscription', groupId: 'claude-all', displayName: null, policy: policyV1,
  activeProfileId: 'healthy', generation: 1, runtimeStateRevision: 0, state: {}, createdAt: 1, updatedAt: 1,
  members: ['healthy', 'held'].map((profileId) => ({
    v: 1, serviceId: 'claude-subscription', groupId: 'claude-all', profileId, priority: 100, enabled: true, state: {}, createdAt: 1, updatedAt: 1,
  })),
});

const window = (meterId: string, remainingPct: number | null, resetAtMs: number | null): ConnectedServiceAuthGroupQuotaMeterSnapshot => ({
  meterId, limitCategory: 'usage_limit', remainingPct, resetAtMs, providerLimitId: meterId,
  ...(remainingPct === null ? { reliable: false } : {}),
});

/** The held member's runtime state as the daemon records a Claude weekly usage limit (no reset). */
function heldState(capturedAtMs: number, meters: ReadonlyArray<ConnectedServiceAuthGroupQuotaMeterSnapshot>): ConnectedServiceAuthGroupMemberRuntimeState {
  return {
    lastFailureKind: 'usage_limit',
    lastFailureProviderLimitId: 'seven_day',
    lastObservedAtMs: FAILED_AT,
    quotaSnapshot: { capturedAtMs, effectiveRemainingPercent: null, meters },
  };
}

function harness(input: Readonly<{
  heldCapturedAtMs: number;
  /** What the provider answers when the held account is read again. */
  answer: ReadonlyArray<ConnectedServiceAuthGroupQuotaMeterSnapshot>;
  /** What the probe reports; by default it read every member it was asked for. */
  probeResult?: (profileIds: ReadonlyArray<string>) => HeldAccountProbeResult | null | 'throws';
}>) {
  const spent = [window('five_hour', 100, null), window('seven_day', 0, null)];
  const states = new Map<string, ConnectedServiceAuthGroupMemberRuntimeState>([
    ['healthy', { quotaSnapshot: { capturedAtMs: NOW - 1_000, effectiveRemainingPercent: 50, meters: [window('five_hour', 50, NOW + 3_600_000)] } }],
    ['held', heldState(input.heldCapturedAtMs, spent)],
  ]);
  const probes: string[][] = [];
  const events: HeldAccountEvent[] = [];
  const rereader = createHeldAccountRereader({
    listGroups: async () => [group],
    buildState: async () => ({
      serviceId: 'claude-subscription', groupId: 'claude-all', activeProfileId: 'healthy',
      lastSwitchReason: null, lastSwitchAt: null, generation: 1, runtimeStateRevision: 0,
      policy: normalizeConnectedServiceAuthGroupPolicy(policyV1),
      members: group.members.map((member, index) => ({ profileId: member.profileId, priority: index, createdAtMs: index, enabled: true })),
      memberStatesByProfileId: new Map(states), memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
    }) as ConnectedServiceAuthGroupSwitchState,
    probe: async ({ profileIds }) => {
      probes.push([...profileIds]);
      const result = input.probeResult ? input.probeResult(profileIds) : { completedProfileIds: profileIds };
      if (result === 'throws') throw new Error('usage endpoint refused the connection');
      if (result?.completedProfileIds.includes('held')) states.set('held', heldState(NOW - 1_000, input.answer));
      return result;
    },
    quotaFreshnessMs: QUOTA_FRESHNESS_MS,
    nowMs: () => NOW,
    log: (event) => { events.push(event); },
  });
  return { rereader, probes, events };
}

const rereadOutcomes = (events: ReadonlyArray<HeldAccountEvent>) => events
  .filter((event) => event.event === 'held_account_reread')
  .map((event) => event.event === 'held_account_reread' ? event.outcome : null);
const dueCapturedAtMs = NOW - HELD_ACCOUNT_REREAD_PERIOD_MS;

describe('held accounts are re-read every HELD_ACCOUNT_REREAD_PERIOD_MS and released only by a read that shows room', () => {
  it('releases a recovered Claude account whose seven_day window has room, though another window is unreadable', async () => {
    const answer = [window('five_hour', null, null), window('seven_day', 40, NOW + 86_400_000)];
    const { rereader, probes, events } = harness({ heldCapturedAtMs: dueCapturedAtMs, answer });
    await rereader.rereadOnce();
    expect(probes).toEqual([['held']]);
    expect(rereadOutcomes(events)).toEqual([{ kind: 'released' }]);
    expect(events).toContainEqual({
      event: 'held_account_hold_started', serviceId: 'claude-subscription', groupId: 'claude-all', profileId: 'held',
      reason: { kind: 'usage_limit_until_evidence' },
    });
    expect(events).toContainEqual(expect.objectContaining({ event: 'held_account_hold_ended', profileId: 'held' }));
  });

  it('keeps a still-spent account held after the read', async () => {
    const { rereader, events } = harness({
      heldCapturedAtMs: NOW - HELD_ACCOUNT_REREAD_PERIOD_MS,
      answer: [window('five_hour', 90, NOW + 3_600_000), window('seven_day', 0, null)],
    });
    await rereader.rereadOnce();
    expect(rereadOutcomes(events)).toEqual([{ kind: 'still_held', reason: { kind: 'usage_limit_until_evidence' } }]);
    expect(events.some((event) => event.event === 'held_account_hold_ended')).toBe(false);
  });

  it.each([
    ['unreadable', [window('five_hour', 70, NOW + 3_600_000), window('seven_day', null, null)]],
    ['missing', [window('five_hour', 70, NOW + 3_600_000)]],
  ] as const)('keeps the account held, and says why, while the read finds its seven_day window %s', async (_label, answer) => {
    // Other windows with room do not release it: only the window the failure named can.
    const { rereader, events } = harness({ heldCapturedAtMs: dueCapturedAtMs, answer });
    await rereader.rereadOnce();
    expect(rereadOutcomes(events)).toEqual([{ kind: 'limit_window_unreadable', limitId: 'seven_day' }]);
    expect(events.some((event) => event.event === 'held_account_hold_ended')).toBe(false);
  });

  it.each([
    ['no probe owner', (): HeldAccountProbeResult | null => null, { kind: 'probe_owner_unavailable' }],
    ['a deferral', (): HeldAccountProbeResult => ({ completedProfileIds: [], deferredProfiles: [{ profileId: 'held', retryAtMs: NOW + 900_000 }] }), { kind: 'deferred', retryAtMs: NOW + 900_000 }],
    ['an unavailable probe', (): HeldAccountProbeResult => ({ completedProfileIds: [], reason: 'probe_unavailable' as const, retryAtMs: NOW + 60_000 }), { kind: 'probe_unavailable', retryAtMs: NOW + 60_000 }],
    ['a deadline', (): HeldAccountProbeResult => ({ completedProfileIds: [], reason: 'deadline_exceeded' as const }), { kind: 'deadline_exceeded' }],
  ] as const)('reports a read that did not happen (%s) as not_read, never as still held', async (_label, probeResult, reason) => {
    const { rereader, events } = harness({ heldCapturedAtMs: dueCapturedAtMs, answer: [window('seven_day', 80, null)], probeResult });
    await rereader.rereadOnce();
    expect(rereadOutcomes(events)).toEqual([{ kind: 'not_read', reason }]);
  });

  it('reports a probe that threw as a typed error', async () => {
    const { rereader, events } = harness({ heldCapturedAtMs: dueCapturedAtMs, answer: [], probeResult: () => 'throws' });
    await rereader.rereadOnce();
    const failed = events.find((event) => event.event === 'held_account_reread_failed');
    expect(failed?.event === 'held_account_reread_failed' && failed.error).toBeInstanceOf(HeldAccountRereadProbeError);
    expect(failed?.event === 'held_account_reread_failed' && failed.error.profileIds).toEqual(['held']);
  });

  it('re-reads only once the last read is a full period old; time alone releases nothing', async () => {
    const recent = harness({ heldCapturedAtMs: NOW - HELD_ACCOUNT_REREAD_PERIOD_MS + 1, answer: [window('seven_day', 80, null)] });
    await recent.rereader.rereadOnce();
    expect(recent.probes).toEqual([]);
    // Not read, so still held, though its last read is far past the policy cooldown.
    expect(recent.events).toEqual([expect.objectContaining({ event: 'held_account_hold_started', profileId: 'held' })]);

    const due = harness({ heldCapturedAtMs: NOW - HELD_ACCOUNT_REREAD_PERIOD_MS, answer: [window('seven_day', 80, null)] });
    await due.rereader.rereadOnce();
    expect(due.probes).toEqual([['held']]);
  });
});
