import { isConnectedServicePerSessionPoolSupported } from '@happier-dev/agents';
import {
  type ConnectedServiceGroupMaterializedAssignmentV1,
  type ConnectedServiceGroupMemberAssignmentV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';

import type { ConnectedServiceAssignmentReservationApi } from '@/api/connectedServices/connectedServiceAssignmentReservationApi';
import type { ConnectedServiceBindingSelection } from '../../parseConnectedServicesBindings';
import { resolvePerSessionTargetProfileId } from '../../parseConnectedServicesBindings';
import type { ConnectedServiceAuthGroupSwitchState } from '../switching/ConnectedServiceAuthGroupSwitchCoordinator';
import {
  hasRecordedUsageLimitAwaitingReset,
  reconcileMemberRuntimeStateWithFreshQuotaEvidence,
  hasSpentUsageWindowAwaitingReset,
  selectConnectedServiceAuthGroupCandidate,
} from '../selection/selectConnectedServiceAuthGroupCandidate';
import type { PerSessionStaleQuotaRefresher } from './refreshStaleMemberQuotaBeforeDraw';
import { scopeConnectedServiceAuthGroupQuotaSnapshotToModels } from '../quotas/modelScopedQuota';
import { createCryptoUniformSample } from '../selection/perSessionOffsetOddsSelection';
import { usesPoolHeadroom, type PerSessionAssignmentProposal } from './decidePerSessionGroupMember';
import { decidePerSessionGroupMemberUntilSettled } from './decidePerSessionGroupMemberUntilSettled';
import type { PerSessionAssignmentLedger } from './PerSessionAssignmentLedger';

/** Daemon facilities for reserving and tracking spawn decisions. */
export type PerSessionSpawnAssignmentDeps = Readonly<{
  credentialRestart?: Readonly<{ serviceId: string; profileId: string }>;
  refreshStaleQuota?: PerSessionStaleQuotaRefresher;
  ledger: PerSessionAssignmentLedger;
  ownerMachineId: string;
  reservationApi: ConnectedServiceAssignmentReservationApi | null;
  /** Releases a decision this spawn created when the attempt fails before any runner exists. */
  releaseAfterDefinitePreLaunchFailure: (decisionId: string) => Promise<boolean>;
  /**
   * Releases an earlier attempt's unusable decision only on positive evidence that none of its
   * children can still own the session; false means custody stays and no new draw may happen.
   */
  releaseReplayedSpawnDecision: (decisionId: string) => Promise<boolean>;
  uniformSample?: () => number;
  log?: (event: string, detail: Record<string, unknown>) => void;
}>;

export class ConnectedServicePerSessionSpawnError extends Error {
  constructor(
    readonly code:
      | 'connect_group_strategy_unsupported_for_service'
      | 'per_session_assignment_host_unsupported'
      | 'per_session_assignment_session_required'
      | 'initial_profile_requires_per_session_group'
      | 'initial_profile_not_member'
      | 'initial_profile_disabled'
      | 'no_eligible_member'
      | 'per_session_launch_unsettled'
      | 'per_session_target_revalidation_unavailable',
    message: string,
    readonly retryAtMs: number | null = null,
  ) {
    super(message);
    this.name = 'ConnectedServicePerSessionSpawnError';
  }
}

export type PerSessionSpawnAssignment = Readonly<{
  profileId: string;
  decisionId: string;
  /**
   * True when this spawn attempt owns the decision (new draw, resumed proposal or replayed attempt);
   * false for a reused session target or a direct resume with no daemon reservation.
   */
  ownedByAttempt: boolean;
  /** What the canonical binding records: the reused applied member, or a new pending target. */
  binding:
    | Readonly<{ kind: 'member'; member: ConnectedServiceGroupMemberAssignmentV1 }>
    | Readonly<{ kind: 'materialized'; materializedAssignment: ConnectedServiceGroupMaterializedAssignmentV1 }>;
}>;

/** Draws a spawn makes when a reserved target turns out ineligible on fresh state (spec A.5 C3). */
const PER_SESSION_SPAWN_ADMISSION_ATTEMPTS = 3;

function toMaterialized(proposal: PerSessionAssignmentProposal, nowMs: number): ConnectedServiceGroupMaterializedAssignmentV1 {
  return {
    profileId: proposal.profileId,
    decisionId: proposal.decisionId,
    reason: proposal.reason,
    ...(proposal.fromProfileId ? { fromProfileId: proposal.fromProfileId } : {}),
    materializedAtMs: nowMs,
    ...(Number.isFinite(proposal.temperature) ? { temperature: proposal.temperature } : {}),
    ...(Number.isFinite(proposal.offsetPercent) ? { offsetPercent: proposal.offsetPercent } : {}),
    ...(proposal.probability === null ? {} : { probability: proposal.probability }),
  };
}

/** Whether one member can serve this session now: membership, enablement, health, quota and exact model. */
export function isPerSessionMemberEligible(
  state: ConnectedServiceAuthGroupSwitchState,
  profileId: string,
  nowMs: number,
  quotaFreshnessMs: number,
  requiredModelIds: ReadonlyArray<string>,
  /** per_session_uniform failover: a transient exclusion (cooldown, deferred probe, capacity) is a hint, not a refusal. */
  transientExclusionsAllowed = false,
): boolean {
  const member = state.members.find((candidate) => candidate.profileId === profileId);
  if (!member) return false;
  const selection = selectConnectedServiceAuthGroupCandidate({
    group: state,
    nowMs,
    quotaFreshnessMs,
    activeProfileId: profileId,
    allowCurrentProfileRetry: true,
    policy: { ...state.policy, strategy: 'priority' },
    members: [member],
    memberStatesByProfileId: state.memberStatesByProfileId,
    memberHolds: state.memberHolds,
    ...(state.policy.strategy === 'per_session_uniform' ? { creditsDoNotCountAsQuota: true } : {}),
    ...(requiredModelIds.length > 0 ? { requiredModelIds } : {}),
  });
  if (selection.selected?.profileId === profileId) return true;
  const reason = selection.excluded.find((entry) => entry.profileId === profileId)?.reason;
  // The fallback reads the same model-scoped quota the selector judged (#130 read, follow-up 4): a
  // target whose Fable week is spent is not kept for a Fable session.
  const rawSnapshot = state.memberStatesByProfileId.get(profileId)?.quotaSnapshot;
  const snapshot = rawSnapshot ? scopeConnectedServiceAuthGroupQuotaSnapshotToModels(rawSnapshot, requiredModelIds) : rawSnapshot;
  if (hasSpentUsageWindowAwaitingReset(snapshot, nowMs)) return false;
  // A recorded usage limit is known exhaustion, not a transient hint: no strategy may draw the member
  // while it stands (hasRecordedUsageLimitAwaitingReset: until its declared reset, or, with none, until
  // fresh quota proves room), whichever blocker the selection happened to report first (a capacity
  // limit can overlap it). Only fresh positive quota evidence clears it, as the selection reconciles it.
  const effectiveState = reconcileMemberRuntimeStateWithFreshQuotaEvidence({
    state: state.memberStatesByProfileId.get(profileId) ?? null,
    quotaSnapshot: snapshot ?? null,
    quotaFreshnessMs,
    policy: state.policy,
    nowMs,
  });
  if (hasRecordedUsageLimitAwaitingReset(effectiveState, nowMs)) {
    return false;
  }
  return transientExclusionsAllowed && (reason === 'cooldown' || reason === 'quota_exhausted' || reason === 'capacity_limited' || reason === 'quota_probe_deferred');
}

/** Whether the session's own persisted member/pending target is still usable for this launch. */
export function isPerSessionOwnedTargetUsable(input: Readonly<{
  state: ConnectedServiceAuthGroupSwitchState;
  selection: Extract<ConnectedServiceBindingSelection, { kind: 'group' }>;
  nowMs: number;
  quotaFreshnessMs: number;
  requiredModelIds: ReadonlyArray<string>;
}>): boolean {
  const target = resolvePerSessionTargetProfileId(input.selection);
  return target !== null && isPerSessionMemberEligible(input.state, target, input.nowMs, input.quotaFreshnessMs, input.requiredModelIds);
}

/**
 * Resolves the member a per_session_softmax spawn materializes on (spec A.4):
 * - resume of the same session reuses its own pending/applied member after revalidation;
 * - an eligible explicit `initialProfileId` starts there; an ineligible one fails over;
 * - otherwise one offset-odds draw with shared reservations.
 * Replayed spawns reuse their unadopted ledger decision instead of drawing again.
 */
export async function resolvePerSessionGroupMemberForSpawn(input: Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string;
  selection: Extract<ConnectedServiceBindingSelection, { kind: 'group' }>;
  state: ConnectedServiceAuthGroupSwitchState;
  sessionId: string | undefined;
  quotaFreshnessMs: number;
  nowMs: () => number;
  deadlineAtMs: number;
  deps: PerSessionSpawnAssignmentDeps | null;
  resumingPersistedAssignment?: boolean;
  /** This session's exact model (spec A.2, T13); empty when it runs the provider default. */
  requiredModelIds: ReadonlyArray<string>;
  /** Fresh group state for re-evaluating eligibility after a definite reservation conflict. */
  reloadState?: () => Promise<ConnectedServiceAuthGroupSwitchState | null>;
}>): Promise<PerSessionSpawnAssignment> {
  if (!isConnectedServicePerSessionPoolSupported(input.serviceId)) {
    throw new ConnectedServicePerSessionSpawnError('connect_group_strategy_unsupported_for_service',
      `no agent declares per-session pools for this service (${input.serviceId}/${input.groupId})`);
  }
  if (!input.sessionId) {
    throw new ConnectedServicePerSessionSpawnError('per_session_assignment_session_required',
      'a per-session assignment requires the spawned session id');
  }
  const sessionId = input.sessionId;
  // Refresh before replay and resume too, since both can return without making a new reservation.
  let state = input.state;
  if (state.policy.strategy === 'per_session_uniform' && input.deps?.refreshStaleQuota && input.reloadState) {
    const reload = input.reloadState;
    state = await input.deps.refreshStaleQuota({
      serviceId: input.serviceId, state, nowMs: input.nowMs(), quotaFreshnessMs: input.quotaFreshnessMs,
      reason: 'spawn', deadlineAtMs: input.deadlineAtMs,
      rebuildState: async () => {
        const fresh = await reload();
        if (!fresh) throw new ConnectedServicePerSessionSpawnError('per_session_target_revalidation_unavailable',
          `group state for ${input.serviceId}/${input.groupId} could not be re-read after probing quota`);
        return fresh;
      },
    });
  }
  const nowMs = input.nowMs();

  // Revalidate the target before reusing an assignment or replaying a pending decision.
  const eligible = (profileId: string) => isPerSessionMemberEligible(state, profileId, nowMs, input.quotaFreshnessMs, input.requiredModelIds);
  // A decision a later one replaced is no session's target (PerSessionAssignmentLedger.isReplaced):
  // reusing it made every switch's currentness check refuse it as superseded, without end.
  const replaced = (decisionId: string | undefined) => Boolean(decisionId && input.deps?.ledger.isReplaced(decisionId));
  const ownDecisionId = input.selection.materializedAssignment?.decisionId ?? input.selection.member?.decisionId;
  // A stopped session draws from the entire pool, including its former member. An in-flight
  // decision still owns its launch until the runtime proves it can be released.
  const pending = ownDecisionId && input.deps?.ledger.get(ownDecisionId)?.state === 'pending';
  // Credential rotation replaces a running process. Keep only its exact assignment,
  // subject to the same replacement and eligibility checks as any other reuse.
  const restart = input.deps?.credentialRestart;
  const refreshing = restart?.serviceId === input.serviceId
    && restart.profileId === resolvePerSessionTargetProfileId(input.selection);
  const redraw = !pending && !refreshing && usesPoolHeadroom(input, state.policy);
  const ownTarget = redraw || replaced(ownDecisionId) ? null : resolvePerSessionTargetProfileId(input.selection);
  if ((input.deps || input.resumingPersistedAssignment) && ownTarget && eligible(ownTarget)) {
    if (input.selection.materializedAssignment) {
      return {
        profileId: ownTarget,
        decisionId: input.selection.materializedAssignment.decisionId,
        ownedByAttempt: false,
        binding: { kind: 'materialized', materializedAssignment: input.selection.materializedAssignment },
      };
    }
    return {
      profileId: ownTarget,
      decisionId: input.selection.member!.decisionId,
      ownedByAttempt: false,
      binding: { kind: 'member', member: input.selection.member! },
    };
  }

  // Direct pool resumes use the same local draw with the available quota and no ledger counts.
  const deps = input.deps;
  if (!deps && !(input.resumingPersistedAssignment && (redraw || input.selection.initialProfileId))) {
    throw new ConnectedServicePerSessionSpawnError('per_session_assignment_host_unsupported',
      `this daemon cannot host per-session assignments (${input.serviceId}/${input.groupId})`);
  }

  // Replay of an unadopted spawn decision for this session and group.
  const replay = deps?.ledger.list().find((entry) => entry.origin === 'spawn' && entry.sessionId === sessionId
    && entry.serviceId === input.serviceId && entry.groupId === input.groupId && entry.state === 'pending'
    && !deps.ledger.isReplaced(entry.decisionId));
  const replayEligible = replay && eligible(replay.proposal.profileId);
  if (replayEligible && replay.proposal.custody !== 'proposed') {
    return {
      profileId: replay.proposal.profileId,
      decisionId: replay.decisionId,
      ownedByAttempt: true,
      binding: { kind: 'materialized', materializedAssignment: toMaterialized(replay.proposal, nowMs) },
    };
  }

  // A durable C1 proposal resumes at C2 under its own ID; otherwise this is a new decision.
  let resumeProposal = replayEligible && replay.proposal.custody === 'proposed' ? replay.proposal : null;
  if (deps && replay && !replayEligible) {
    // Actual target ineligibility supersedes the unadopted decision, but only once no child of that
    // earlier attempt can still own the session (spec A.4, T17); otherwise nothing new is drawn.
    if (!await deps.releaseReplayedSpawnDecision(replay.decisionId)) {
      throw new ConnectedServicePerSessionSpawnError('per_session_launch_unsettled',
        `an earlier launch of this session on ${replay.proposal.profileId} is unsettled (${input.serviceId}/${input.groupId}, decision ${replay.decisionId}); `
        + 'it keeps custody until its child registers or is proved gone');
    }
  }
  for (let attempt = 1; ; attempt += 1) {
    const decisionId = resumeProposal?.decisionId ?? `spawn-${sessionId}-${input.nowMs().toString(36)}${attempt > 1 ? `-${attempt}` : ''}`;
    const decision = await decidePerSessionGroupMemberUntilSettled({
      serviceId: input.serviceId,
      groupId: input.groupId,
      sessionId,
      ownerMachineId: deps?.ownerMachineId ?? 'direct',
      decisionId,
      policy: state.policy,
      members: state.members,
      memberStatesByProfileId: state.memberStatesByProfileId,
      memberHolds: state.memberHolds,
      quotaFreshnessMs: input.quotaFreshnessMs,
      nowMs: input.nowMs,
      currentProfileId: ownTarget,
      initialProfileId: ownTarget ? null : (input.selection.initialProfileId ?? null),
      ...(input.requiredModelIds.length > 0 ? { requiredModelIds: input.requiredModelIds } : {}),
      reservationApi: deps?.reservationApi ?? null,
      // A spawn has made no attempt on any member yet.
      recentFailedAttemptCountsByProfileId: new Map(),
      resumeProposal,
      localReservationCountsByProfileId: () => deps?.ledger.localCounts(input.serviceId, input.groupId, decisionId) ?? new Map(),
      uniformSample: deps?.uniformSample ?? createCryptoUniformSample,
      persistProposal: async (proposal) => {
        await deps?.ledger.recordProposal({
          decisionId, sessionId, serviceId: input.serviceId, groupId: input.groupId, origin: 'spawn', proposal, nowMs: input.nowMs(),
        });
      },
      deadlineAtMs: input.deadlineAtMs,
      ...(input.reloadState ? {
        reloadMemberState: async () => {
          const fresh = await input.reloadState!();
          return fresh
            ? { members: fresh.members, memberStatesByProfileId: fresh.memberStatesByProfileId, memberHolds: fresh.memberHolds }
            : null;
        },
      } : {}),
      ...(deps?.log ? { log: deps.log } : {}),
    });
    if (decision.kind === 'initial_profile_invalid') {
      throw new ConnectedServicePerSessionSpawnError(decision.code,
        `initialProfileId ${decision.profileId} is not usable in ${input.serviceId}/${input.groupId} (${decision.exclusionReason ?? decision.code})`);
    }
    if (decision.kind === 'no_candidate') {
      const retryAtMs = decision.selection.excluded
        .map((entry) => entry.retryAtMs)
        .filter((value): value is number => typeof value === 'number' && Number.isFinite(value))
        .sort((left, right) => left - right)[0] ?? null;
      const excludedMembers = decision.selection.excluded.map((entry) => ({
        profileId: entry.profileId, reason: entry.reason, retryAtMs: entry.retryAtMs ?? null,
      }));
      deps?.log?.('per_session_spawn_no_eligible_member', {
        serviceId: input.serviceId, groupId: input.groupId, decisionId, excludedMembers,
      });
      const reasons = excludedMembers.length === 0
        ? 'no members'
        : excludedMembers
          .map((entry) => `${entry.profileId}: ${entry.reason}${entry.retryAtMs === null ? '' : ` (retry at ${entry.retryAtMs})`}`)
          .join('; ');
      throw new ConnectedServicePerSessionSpawnError('no_eligible_member',
        `no eligible member for a per-session assignment in ${input.serviceId}/${input.groupId}: ${reasons}`, retryAtMs);
    }
    const assignment: PerSessionSpawnAssignment = {
      profileId: decision.proposal.profileId,
      decisionId,
      ownedByAttempt: deps !== null,
      binding: { kind: 'materialized', materializedAssignment: toMaterialized(decision.proposal, input.nowMs()) },
    };
    if (!input.reloadState) return assignment;

    // C3: custody is resolved (acknowledged or conflict-resolved); the target's complete eligibility
    // (membership, enablement, health, quota, holds, exact model) is rechecked on fresh state before
    // any credential or provider application. Nothing has launched, so an ineligible target's
    // decision is released and the draw repeats on that fresh state, where a named start fails over
    // or is refused by the same classification as at proposal time.
    const fresh = await input.reloadState();
    if (!fresh) {
      await deps?.releaseAfterDefinitePreLaunchFailure(decisionId);
      throw new ConnectedServicePerSessionSpawnError('per_session_target_revalidation_unavailable',
        `group state for ${input.serviceId}/${input.groupId} could not be re-read to admit ${assignment.profileId}`);
    }
    if (isPerSessionMemberEligible(fresh, assignment.profileId, input.nowMs(), input.quotaFreshnessMs, input.requiredModelIds)) return assignment;
    deps?.log?.('per_session_spawn_target_ineligible_at_admission', { decisionId, profileId: assignment.profileId, attempt });
    if (deps && !await deps.releaseAfterDefinitePreLaunchFailure(decisionId)) {
      // A resumed decision an earlier attempt already launched keeps custody; never draw beside it.
      throw new ConnectedServicePerSessionSpawnError('per_session_launch_unsettled',
        `decision ${decisionId} on ${assignment.profileId} became ineligible but an earlier launch of it is unsettled (${input.serviceId}/${input.groupId})`);
    }
    if (attempt >= PER_SESSION_SPAWN_ADMISSION_ATTEMPTS) {
      throw new ConnectedServicePerSessionSpawnError('no_eligible_member',
        `no member stayed eligible through admission for a per-session assignment in ${input.serviceId}/${input.groupId}`);
    }
    state = fresh;
    resumeProposal = null;
  }
}
