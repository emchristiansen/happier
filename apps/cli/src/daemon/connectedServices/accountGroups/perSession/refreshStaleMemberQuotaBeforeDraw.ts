import type { ConnectedServiceId } from '@happier-dev/protocol';

import { resolveConnectedServiceAuthGroupPreTurnQuotaProbeProfileIds } from '../selection/resolveConnectedServiceAuthGroupPreTurnQuotaProbeProfileIds';
import type { ConnectedServiceAuthGroupSwitchState } from '../switching/ConnectedServiceAuthGroupSwitchCoordinator';

export type PerSessionMemberQuotaProbe = (input: Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string;
  profileIds: ReadonlyArray<string>;
  reason: string;
}>) => Promise<unknown>;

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
 */
export async function refreshStaleMemberQuotaBeforePerSessionDraw(input: Readonly<{
  state: ConnectedServiceAuthGroupSwitchState;
  nowMs: number;
  quotaFreshnessMs: number;
  reason: string;
  probe: PerSessionMemberQuotaProbe;
  rebuildState: () => Promise<ConnectedServiceAuthGroupSwitchState>;
}>): Promise<ConnectedServiceAuthGroupSwitchState> {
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
  try {
    await input.probe({
      serviceId: input.state.serviceId as ConnectedServiceId,
      groupId: input.state.groupId,
      profileIds,
      reason: input.reason,
    });
  } catch {
    // A probe that could not run leaves the evidence as it was; the draw proceeds on it, and the
    // next redraw probes again. A partial probe still published what it read, so rebuild regardless.
  }
  return await input.rebuildState();
}
