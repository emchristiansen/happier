import { TIMEOUT_FLOOR_MS, type ConnectedServiceId } from '@happier-dev/protocol';

import { resolveConnectedServiceAuthGroupPreTurnQuotaProbeProfileIds } from '../selection/resolveConnectedServiceAuthGroupPreTurnQuotaProbeProfileIds';
import type { ConnectedServiceAuthGroupSwitchState } from '../switching/ConnectedServiceAuthGroupSwitchCoordinator';

type ProbeInput = Readonly<{
  deadlineAtMs: number;
  serviceId: ConnectedServiceId;
  groupId: string;
  profileIds: ReadonlyArray<string>;
  reason: string;
}>;

export type PerSessionMemberQuotaProbe = (input: ProbeInput) => Promise<unknown>;

export type PerSessionStaleQuotaRefreshInput = Readonly<{
  /** The group's service, as the caller's own typed group carries it. */
  serviceId: ConnectedServiceId;
  state: ConnectedServiceAuthGroupSwitchState;
  nowMs: number;
  quotaFreshnessMs: number;
  reason: string;
  deadlineAtMs?: number;
  rebuildState: () => Promise<ConnectedServiceAuthGroupSwitchState>;
}>;

export type PerSessionStaleQuotaRefresher = (input: PerSessionStaleQuotaRefreshInput) => Promise<ConnectedServiceAuthGroupSwitchState>;

/**
 * A per-session draw reads fresh quota for every member whose reading is stale, exactly as the
 * shared switch does before it selects (`probeQuotaSnapshotsBeforeSelection`, same population
 * rule), and then draws from the state rebuilt on that evidence.
 *
 * Without it a per-session failover drew from whatever reading it last had: a member last seen
 * spent stayed out until its window's reset, however old the reading, so a provider reset, a plan
 * change or a re-sign-in did nothing until someone ran `happier connect quota-refresh` by hand
 * (2026-12-05 18:58). Probing the stale members turns each of those into fresh evidence on the very
 * next draw, and every redraw of a waiting recovery repeats it.
 *
 * One refresher serves the whole daemon. Draws that need the same members probed while a probe for
 * them is running wait for that probe instead of starting another, so a down usage endpoint costs
 * one probe per member set at a time, not one per waiting session (#130 read, follow-up 5). A probe
 * that fails is logged with its cause and leaves the evidence as it was; the draw proceeds on it.
 */
export function createPerSessionStaleQuotaRefresher(deps: Readonly<{
  probe: PerSessionMemberQuotaProbe;
  logProbeFailure: (detail: Readonly<{ serviceId: ConnectedServiceId; groupId: string; profileIds: ReadonlyArray<string>; cause: unknown }>) => void;
}>): PerSessionStaleQuotaRefresher {
  const inFlight = new Map<string, Promise<void>>();
  const probeOnce = (input: ProbeInput): Promise<void> => {
    const key = JSON.stringify([input.serviceId, input.groupId, [...input.profileIds].sort()]);
    const running = inFlight.get(key);
    if (running) return running;
    const started = deps.probe(input)
      .then(() => undefined, (cause: unknown) => {
        deps.logProbeFailure({ serviceId: input.serviceId, groupId: input.groupId, profileIds: input.profileIds, cause });
      })
      .finally(() => { inFlight.delete(key); });
    inFlight.set(key, started);
    return started;
  };
  return async (input) => {
    const profileIds = resolveConnectedServiceAuthGroupPreTurnQuotaProbeProfileIds({
      // A per-session draw moves no shared pointer; every member is a candidate.
      activeProfileId: null,
      members: input.state.members,
      memberStatesByProfileId: input.state.memberStatesByProfileId,
      policy: input.state.policy,
      nowMs: input.nowMs,
      quotaFreshnessMs: input.quotaFreshnessMs,
      allowCurrentProfileRetry: false,
      memberHolds: input.state.memberHolds,
    });
    if (profileIds.length === 0) return input.state;
    await probeOnce({
      serviceId: input.serviceId, groupId: input.state.groupId, profileIds, reason: input.reason,
      deadlineAtMs: input.deadlineAtMs ?? input.nowMs + TIMEOUT_FLOOR_MS,
    });
    // A partial probe still published what it read, so rebuild regardless of its outcome.
    return await input.rebuildState();
  };
}
