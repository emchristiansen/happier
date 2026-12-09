import type { ConnectedServiceAuthGroupV1, ConnectedServiceId } from '@happier-dev/protocol';
import { isPerSessionConnectedServiceAuthGroupStrategy } from '@happier-dev/protocol';

import {
  hasRecordedUsageLimitAwaitingReset,
  reconcileMemberRuntimeStateWithFreshQuotaEvidence,
  type ConnectedServiceAuthGroupMemberRuntimeState,
} from '../selection/selectConnectedServiceAuthGroupCandidate';
import type { ConnectedServiceAuthGroupSwitchState } from '../switching/ConnectedServiceAuthGroupSwitchCoordinator';
import type { PerSessionMemberQuotaProbe } from './refreshStaleMemberQuotaBeforeDraw';

/**
 * How often an account held by a usage limit that named no reset is read again.
 *
 * Such a hold ends only by evidence: a fresh quota read that shows room
 * (hasRecordedUsageLimitAwaitingReset). An account held out of the pool gets no turns, so nothing else
 * reads it, and the hold would never end. This period only triggers a read; it never releases.
 *
 * Chosen (runtime-engineer, 2026-12-08) as the Claude quota fetcher's own read cadence
 * (`pollPolicy.minPollIntervalMs`, 30 min, in backends/claude/connectedServices/quotaFetcher.ts): the
 * cadence the usage endpoint, which is heavily 429-limited, already tolerates for an account in use.
 * So a held account is read as often as a working one, and a recovered account rejoins the pool at
 * most about half an hour after its window ends. A shorter 5-hour window is the shortest Claude
 * window this has to catch. Before changing it, re-measure how many usage reads return 429 per hour
 * and how long held accounts stay held after their window resets (the hold log below records both).
 */
export const HELD_ACCOUNT_REREAD_PERIOD_MS = 30 * 60_000;

/** Why an account is held out of its pool. Only a usage-limit hold exists today. */
export type HeldAccountReason =
  | Readonly<{ kind: 'usage_limit_until_declared_reset'; resetsAtMs: number }>
  | Readonly<{ kind: 'usage_limit_until_evidence' }>;

/** One structured line per change of a member's hold, and one per re-read. */
export type HeldAccountEvent =
  | Readonly<{ event: 'held_account_hold_started'; serviceId: ConnectedServiceId; groupId: string; profileId: string; reason: HeldAccountReason }>
  | Readonly<{ event: 'held_account_hold_ended'; serviceId: ConnectedServiceId; groupId: string; profileId: string; previousReason: HeldAccountReason }>
  | Readonly<{ event: 'held_account_reread'; serviceId: ConnectedServiceId; groupId: string; profileId: string; outcome: 'released' | 'still_held' }>
  | Readonly<{ event: 'held_account_reread_failed'; serviceId: ConnectedServiceId; groupId: string; profileIds: ReadonlyArray<string>; cause: unknown }>;

/** The member's hold, read from its state reconciled with its fresh quota (as every draw reads it). */
export function resolveHeldAccountReason(input: Readonly<{
  state: ConnectedServiceAuthGroupMemberRuntimeState | null;
  policy: ConnectedServiceAuthGroupSwitchState['policy'];
  quotaFreshnessMs: number;
  nowMs: number;
}>): HeldAccountReason | null {
  const snapshot = input.state?.quotaSnapshot ?? null;
  const fresh = snapshot !== null && input.nowMs - snapshot.capturedAtMs <= input.quotaFreshnessMs ? snapshot : null;
  const effective = reconcileMemberRuntimeStateWithFreshQuotaEvidence({
    state: input.state, quotaSnapshot: fresh, quotaFreshnessMs: input.quotaFreshnessMs, policy: input.policy, nowMs: input.nowMs,
  });
  if (!hasRecordedUsageLimitAwaitingReset(effective, input.nowMs)) return null;
  const resetsAtMs = effective?.providerResetsAtMs;
  return typeof resetsAtMs === 'number' && Number.isFinite(resetsAtMs)
    ? { kind: 'usage_limit_until_declared_reset', resetsAtMs }
    : { kind: 'usage_limit_until_evidence' };
}

/**
 * Re-reads every account of the per-session pools that is held until evidence, whose last read is at
 * least `HELD_ACCOUNT_REREAD_PERIOD_MS` old, and logs each hold change. The caller runs `rereadOnce`
 * once per period; a read whose answer shows room releases the account through the ordinary
 * reconcile, and nothing else releases it.
 */
export function createHeldAccountRereader(deps: Readonly<{
  listGroups: () => Promise<ReadonlyArray<ConnectedServiceAuthGroupV1>>;
  buildState: (group: ConnectedServiceAuthGroupV1) => Promise<ConnectedServiceAuthGroupSwitchState>;
  probe: PerSessionMemberQuotaProbe;
  quotaFreshnessMs: number;
  nowMs: () => number;
  log: (event: HeldAccountEvent) => void;
}>): Readonly<{ rereadOnce: () => Promise<void> }> {
  const heldByMemberKey = new Map<string, HeldAccountReason>();
  const reasonsOf = (state: ConnectedServiceAuthGroupSwitchState, nowMs: number) => new Map(state.members.map((member) => [
    member.profileId,
    resolveHeldAccountReason({
      state: state.memberStatesByProfileId.get(member.profileId) ?? null,
      policy: state.policy, quotaFreshnessMs: deps.quotaFreshnessMs, nowMs,
    }),
  ]));
  const recordChanges = (group: ConnectedServiceAuthGroupV1, reasons: ReadonlyMap<string, HeldAccountReason | null>) => {
    const serviceId = group.serviceId as ConnectedServiceId;
    for (const [profileId, reason] of reasons) {
      const key = JSON.stringify([serviceId, group.groupId, profileId]);
      const previous = heldByMemberKey.get(key) ?? null;
      if (reason && (!previous || JSON.stringify(previous) !== JSON.stringify(reason))) {
        heldByMemberKey.set(key, reason);
        deps.log({ event: 'held_account_hold_started', serviceId, groupId: group.groupId, profileId, reason });
      } else if (!reason && previous) {
        heldByMemberKey.delete(key);
        deps.log({ event: 'held_account_hold_ended', serviceId, groupId: group.groupId, profileId, previousReason: previous });
      }
    }
  };

  return {
    rereadOnce: async () => {
      for (const group of await deps.listGroups()) {
        if (!isPerSessionConnectedServiceAuthGroupStrategy(group.policy?.strategy)) continue;
        const serviceId = group.serviceId as ConnectedServiceId;
        const nowMs = deps.nowMs();
        const state = await deps.buildState(group);
        const reasons = reasonsOf(state, nowMs);
        recordChanges(group, reasons);
        const due = [...reasons].filter(([profileId, reason]) => {
          if (reason?.kind !== 'usage_limit_until_evidence') return false;
          const capturedAtMs = state.memberStatesByProfileId.get(profileId)?.quotaSnapshot?.capturedAtMs;
          return capturedAtMs === undefined || nowMs - capturedAtMs >= HELD_ACCOUNT_REREAD_PERIOD_MS;
        }).map(([profileId]) => profileId);
        if (due.length === 0) continue;
        try {
          await deps.probe({ serviceId, groupId: group.groupId, profileIds: due, reason: 'held_account_reread' });
        } catch (cause) {
          deps.log({ event: 'held_account_reread_failed', serviceId, groupId: group.groupId, profileIds: due, cause });
          continue;
        }
        const after = reasonsOf(await deps.buildState(group), deps.nowMs());
        for (const profileId of due) {
          deps.log({
            event: 'held_account_reread', serviceId, groupId: group.groupId, profileId,
            outcome: after.get(profileId) ? 'still_held' : 'released',
          });
        }
        recordChanges(group, after);
      }
    },
  };
}
