import type {
  ConnectedServiceAuthGroupV1,
  ConnectedServiceGroupMaterializedAssignmentV1,
  ConnectedServiceGroupMemberAssignmentV1,
  ConnectedServiceId,
} from '@happier-dev/protocol';
import { isPerSessionConnectedServiceAuthGroupStrategy } from '@happier-dev/protocol';

import type { ConnectedServiceAssignmentReservationApi } from '@/api/connectedServices/connectedServiceAssignmentReservationApi';

import {
  buildPolicyWaitUntilResetResult,
  isReasonEnabled,
  resolveEarliestRetryAtMs,
  resolvePolicyRecoveryWaitRetryAtMs,
  SESSION_SWITCH_LIMIT_WINDOW_MS,
  type ConnectedServiceAuthGroupSwitchResult,
  type ConnectedServiceAuthGroupSwitchState,
} from '../switching/pipeline/switchPipeline';
import type { MemberHomeQuotaHandoff } from '../switching/ConnectedServiceAuthGroupSwitchCoordinator';
import { createCryptoUniformSample } from '../selection/perSessionOffsetOddsSelection';
import type { PerSessionAssignmentProposal } from './decidePerSessionGroupMember';
import { decidePerSessionGroupMember, type DecidePerSessionGroupMemberInput } from './decidePerSessionGroupMember';
import {
  decidePerSessionGroupMemberUntilSettled,
  settleUnresolvedPerSessionDecision,
  type SettledPerSessionAssignmentDecision,
} from './decidePerSessionGroupMemberUntilSettled';

/** The pause between reconciliation attempts, as decidePerSessionGroupMemberUntilSettled waits. */
const PER_SESSION_CUSTODY_WAIT = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
import { isPerSessionMemberEligible } from './resolvePerSessionGroupMemberForSpawn';
import { resolveConnectedServiceMemberHoldApplicationRefusal } from '../holds/connectedServiceMemberHolds';
import { isSamePerSessionRunner, type PerSessionAssignmentLedger, type PerSessionAssignmentRunner } from './PerSessionAssignmentLedger';

/** The session's current per-session group binding and the subject its decisions are keyed by. */
export type PerSessionSessionBinding = Readonly<{
  subjectId: string;
  initialProfileId?: string;
  member?: ConnectedServiceGroupMemberAssignmentV1;
  materializedAssignment?: ConnectedServiceGroupMaterializedAssignmentV1;
  /** Proved serving account: the applied member; null for a pending-only target; shared launch selection otherwise. */
  currentProfileId: string | null;
  /** The session's current runner process (its launcher); absent when unknown. */
  runner?: PerSessionAssignmentRunner;
  /** Decisions the current runner was actually launched with; absent when its launch was not observed. */
  runnerLaunchedDecisionIds?: ReadonlyArray<string>;
}>;

/**
 * Mode for a replayed application whose pending target is already committed (spec A.5 T20). Neither
 * metadata nor respawn options prove the deferred restart happened: both name the target before its
 * launch (HPI-21). The restart was performed when the session's current runner either
 * - was launched with the target decision, as its spawn site recorded (the effect owner's readback;
 *   this also covers a launch record that was never written, HPI-31, and a shared conversion, which
 *   has no ledger launch record, HPI-32), or
 * - is the runner spawn custody recorded launching this decision (for a runner reattached from disk,
 *   whose launch bindings were not observed).
 * A performed restart awaits adoption proof (`restart_resume`); otherwise the recovery owner is asked
 * again (`spawn_next_turn`), and the planned-restart owner collapses a request still in flight.
 */
function replayedApplicationMode(
  target: Readonly<{ decisionId: string }>,
  launchedRunner: PerSessionAssignmentRunner | undefined,
  binding: PerSessionSessionBinding,
): 'restart_resume' | 'spawn_next_turn' {
  if (!binding.runner) return 'spawn_next_turn';
  if (binding.runnerLaunchedDecisionIds?.includes(target.decisionId)) return 'restart_resume';
  return launchedRunner && isSamePerSessionRunner(launchedRunner, binding.runner) ? 'restart_resume' : 'spawn_next_turn';
}

/** A per-session group binding handed to the switch FSM: target in `materializedAssignment`. */
export type PerSessionApplyBinding = Readonly<{
  source: 'connected';
  selection: 'group';
  groupId: string;
  initialProfileId?: string;
  member?: ConnectedServiceGroupMemberAssignmentV1;
  materializedAssignment: ConnectedServiceGroupMaterializedAssignmentV1;
}>;

export type PerSessionApplyResult = Readonly<{
  ok: boolean;
  action?: string;
  errorCode?: string;
  diagnostics?: unknown;
}>;

type ClassifiedFailureInput = Readonly<{
  memberHomeQuotaHandoff?: MemberHomeQuotaHandoff;
  sessionId?: string;
  serviceId: string;
  groupId: string;
  reason: string;
  observedProfileId?: string | null;
  retryAtMs?: number | null;
  retryAfterMs?: number | null;
  resetsAtMs?: number | null;
  switchesThisTurn?: number;
  sessionSwitchesThisHour?: number;
}>;

/** Per-session recovery could not read what it recovers: the session and its pool, or its binding. */
export class PerSessionRecoveryInputUnavailableError extends Error {
  constructor(
    readonly code: 'session_or_group_missing' | 'session_binding_unreadable',
    message: string,
  ) {
    super(message);
    this.name = 'PerSessionRecoveryInputUnavailableError';
  }
}

/** Draw → admission rounds before a recovery reports that no application could be admitted. */
const PER_SESSION_APPLICATION_ATTEMPTS = 3;

const WAITABLE_REASONS: ReadonlySet<string> = new Set(['usage_limit', 'rate_limit', 'temporary_throttle']);

/**
 * The switch FSM's action → the recovery result mode, exactly as the shared daemon coordinator maps
 * it: an automatic runtime-failure switch persists the target (`metadata_updated`) and leaves the
 * restart to the recovery owner, which requests it for `spawn_next_turn` (deferred, retirement-proved).
 */
function applyModeOf(action: string | undefined): 'hot_apply' | 'restart_resume' | 'spawn_next_turn' | undefined {
  if (action === 'restart_requested') return 'restart_resume';
  if (action === 'hot_applied') return 'hot_apply';
  if (action === 'metadata_updated') return 'spawn_next_turn';
  return undefined;
}

/**
 * per_session_uniform: hops one turn may make before the coordinator stops and surfaces the failure.
 * This binds only where the caller passes a turn count (`switchesThisTurn`). The Claude backend passes 0
 * (surfaceClaudeRuntimeIssues.ts), so Claude sessions hop without a cap, by Eric's ruling of 11-30
 * ("if it's not easy to track hops, then just don't track hops at all"). No counter is kept for this.
 */
export const PER_SESSION_UNIFORM_MAX_HOPS_PER_TURN = 64;

/**
 * Classified-failure recovery for one per-session-owned session (spec A.4 "Classified failure",
 * A.5). It chooses that session's own replacement member through the shared reservation resource
 * and applies it to that session only: the group's shared `activeProfileId`/`generation` never move.
 *
 * Ordering per decision: durable proposal (ledger, origin `recovery`) → reservation custody →
 * effect through the switch FSM (restart-class, member home) → provider adoption (later, through
 * provider-observed account metadata) → applied member. A replayed failure resumes the same
 * decision rather than drawing again.
 */
/**
 * What per-session recovery keeps across recovery calls, one instance for the daemon's life. The
 * daemon builds a PerSessionFailoverCoordinator for each runtime-auth failure call, so state kept
 * on the coordinator would be lost when the call returns.
 */
export class PerSessionFailoverDaemonState {
  readonly switchTimesBySessionKey = new Map<string, number[]>();
  /** Each session's failed attempts by member, kept for the same window as its switch times. */
  readonly failedAttemptsBySessionKey = new Map<string, Array<Readonly<{ profileId: string; atMs: number }>>>();
  /**
   * Decisions whose application was refused (the switch FSM answered not ok). A refused decision is
   * never resumed as the same target: the next recovery treats it as superseded and draws again
   * without its member. Resuming it made the refused move repeat every minute without end
   * (2026-12-08: 120 codex-all retries of two refused targets). Kept for the daemon's life; a
   * decision id is never reused, so the set grows only by refusals.
   */
  readonly refusedDecisionIds = new Set<string>();
  private readonly pickTurnTailByPoolKey = new Map<string, Promise<void>>();

  /**
   * Gives one draw of a pool its turn: runs `run` after every earlier turn of the pool has ended,
   * and ends this turn when `run` settles. Eric's rule (2026-12-08): "We choose where the first
   * session goes ... and then independent of that, we choose where the second one goes". A turn
   * covers one pick and its reservation (PerSessionFailoverCoordinator.decideInPickTurn), so the next
   * pick sees it; without turns, overlapping draws read the same load and land on one member.
   */
  async withPickTurn<T>(poolKey: string, run: () => Promise<T>): Promise<T> {
    const previous = this.pickTurnTailByPoolKey.get(poolKey) ?? Promise.resolve();
    const current = previous.then(run);
    const tail = current.then(() => undefined, () => undefined);
    this.pickTurnTailByPoolKey.set(poolKey, tail);
    try {
      return await current;
    } finally {
      if (this.pickTurnTailByPoolKey.get(poolKey) === tail) this.pickTurnTailByPoolKey.delete(poolKey);
    }
  }
}

export class PerSessionFailoverCoordinator {
  constructor(private readonly deps: Readonly<{
    resolveProviderAccountId?: (serviceId: ConnectedServiceId, profileId: string) => Promise<string | null>;
    loadGroup: (input: Readonly<{ serviceId: ConnectedServiceId; groupId: string }>) => Promise<ConnectedServiceAuthGroupV1 | null>;
    /** Group state with `requiredModelIds` restricted to this session's own model (spec A.2, T13). */
    /** Score state for this session's draw, including freshly read member holds. */
    buildState: (group: ConnectedServiceAuthGroupV1, sessionId: string) => Promise<ConnectedServiceAuthGroupSwitchState>;
    /**
     * The shared pipeline for a group that is no longer per_session_softmax. Used only to choose the
     * conversion target when the group's current shared member is the one that failed.
     */
    switchSharedGroup: (input: ClassifiedFailureInput) => Promise<ConnectedServiceAuthGroupSwitchResult>;
    /** Records the failed account's health for the whole group (existing runtime-state path). */
    recordFailure: (input: ClassifiedFailureInput & Readonly<{ observedProfileId: string }>) => Promise<void>;
    readSessionBinding: (input: Readonly<{ sessionId: string; serviceId: ConnectedServiceId; groupId: string }>) => PerSessionSessionBinding | null;
    applyAssignment: (input: Readonly<{
      sessionId: string;
      serviceId: ConnectedServiceId;
      groupId: string;
      generation: number;
      profileId: string;
      fromProfileId: string | null;
      reason: string;
      binding: PerSessionApplyBinding;
    }>) => Promise<PerSessionApplyResult>;
    ledger: PerSessionAssignmentLedger;
    /** State that outlives one recovery call: one per daemon (PerSessionFailoverDaemonState). */
    daemonState: PerSessionFailoverDaemonState;
    /** Releases a recovery decision that was never applied (ledger entry and reservation). */
    releaseUnappliedDecision: (decisionId: string) => Promise<void>;
    ownerMachineId: string;
    reservationApi: ConnectedServiceAssignmentReservationApi | null;
    quotaFreshnessMs: number;
    nowMs: () => number;
    deadlineMs: number;
    uniformSample?: () => number;
    log?: (event: string, detail: Record<string, unknown>) => void;
  }>) {}

  private policyResult(
    input: ClassifiedFailureInput,
    state: ConnectedServiceAuthGroupSwitchState,
    memberRevoked: boolean,
  ): ConnectedServiceAuthGroupSwitchResult | null {
    const policy = state.policy;
    const waitable = WAITABLE_REASONS.has(input.reason)
      && (policy.recoveryMode === 'wait_until_reset' || policy.recoveryMode === 'switch_or_wait');
    const waitResult = () => buildPolicyWaitUntilResetResult({
      loaded: state,
      retryAtMs: resolvePolicyRecoveryWaitRetryAtMs(input),
    });
    if (policy.recoveryMode === 'off') return { status: 'auto_switch_disabled', generation: state.generation };
    if (!policy.autoSwitch) return waitable ? waitResult() : { status: 'auto_switch_disabled', generation: state.generation };
    // A revoked member cannot serve whatever the failure kind; per-reason switch toggles do not apply (spec A.4).
    if (!memberRevoked && !isReasonEnabled(policy, input.reason)) {
      return waitable ? waitResult() : { status: 'switch_reason_disabled', generation: state.generation };
    }
    if (policy.recoveryMode === 'wait_until_reset') return waitResult();
    const switchesThisTurn = Math.max(0, Math.trunc(input.switchesThisTurn ?? 0));
    const hourly = typeof input.sessionSwitchesThisHour === 'number' && Number.isFinite(input.sessionSwitchesThisHour)
      ? Math.max(0, Math.trunc(input.sessionSwitchesThisHour))
      : this.recentSwitches(this.sessionKey(input), this.deps.nowMs());
    // The 64-hop cap binds only where the caller supplies `switchesThisTurn`; Claude passes 0, so Claude
    // sessions hop uncapped (Eric, 11-30).
    // per_session_uniform hops on failure almost indefinitely: the shared 1-per-turn and 3-per-hour limits
    // do not apply; only a generous per-turn hop count (cheap, caller-supplied) stops a runaway.
    const limitReached = policy.strategy === 'per_session_uniform'
      ? switchesThisTurn >= PER_SESSION_UNIFORM_MAX_HOPS_PER_TURN
      : switchesThisTurn >= policy.maxSwitchesPerTurn || hourly >= policy.maxSwitchesPerSessionHour;
    if (limitReached) {
      return { status: 'switch_limit_reached', generation: state.generation };
    }
    return null;
  }

  /**
   * One decision of a pool. A fresh pick takes the pool's pick turn for its first pass only: the
   * listing, the pick, the durable proposal and the reservation PUT with its conflict redraws, so the
   * next draw of the pool sees this one's reservation. Retries of an unsettled reservation run after
   * the turn, and a replay of a durable proposal makes no fresh pick and takes no turn. The decision's
   * deadline is read when its first pass begins, so time spent waiting for the turn is not charged to it.
   */
  private async decideInPickTurn(
    poolKey: string,
    resumesDurableProposal: boolean,
    decideInput: (deadlineAtMs: number) => DecidePerSessionGroupMemberInput,
  ): Promise<SettledPerSessionAssignmentDecision> {
    if (resumesDurableProposal) {
      return await decidePerSessionGroupMemberUntilSettled(decideInput(this.deps.nowMs() + this.deps.deadlineMs));
    }
    const firstPass = await this.deps.daemonState.withPickTurn(poolKey, async () => {
      const input = decideInput(this.deps.nowMs() + this.deps.deadlineMs);
      return { input, decision: await decidePerSessionGroupMember(input) };
    });
    return await settleUnresolvedPerSessionDecision(firstPass.input, firstPass.decision, PER_SESSION_CUSTODY_WAIT);
  }

  private sessionKey(input: ClassifiedFailureInput): string {
    return `${input.sessionId ?? ''}\0${input.serviceId}\0${input.groupId}`;
  }

  private recordFailedAttempt(key: string, profileId: string): void {
    const nowMs = this.deps.nowMs();
    this.deps.daemonState.failedAttemptsBySessionKey.set(key, [...this.recentFailedAttempts(key, nowMs), { profileId, atMs: nowMs }]);
  }

  private recentFailedAttempts(key: string, nowMs: number): ReadonlyArray<Readonly<{ profileId: string; atMs: number }>> {
    const kept = (this.deps.daemonState.failedAttemptsBySessionKey.get(key) ?? []).filter((entry) => nowMs - entry.atMs < SESSION_SWITCH_LIMIT_WINDOW_MS);
    this.deps.daemonState.failedAttemptsBySessionKey.set(key, kept);
    return kept;
  }

  private recentFailedAttemptCounts(key: string): ReadonlyMap<string, number> {
    const counts = new Map<string, number>();
    for (const entry of this.recentFailedAttempts(key, this.deps.nowMs())) counts.set(entry.profileId, (counts.get(entry.profileId) ?? 0) + 1);
    return counts;
  }

  private recentSwitches(key: string, nowMs: number): number {
    const kept = (this.deps.daemonState.switchTimesBySessionKey.get(key) ?? []).filter((at) => nowMs - at < SESSION_SWITCH_LIMIT_WINDOW_MS);
    this.deps.daemonState.switchTimesBySessionKey.set(key, kept);
    return kept.length;
  }

  /**
   * True when this coordinator owns recovery for the session's binding in this group: the group is
   * per_session_softmax, or the session still carries its own applied/pending per-session assignment
   * after a policy rollback (spec A.4 Migration, T12) and must be converted through the proved path.
   */
  async owns(input: Readonly<{ sessionId?: string; serviceId: string; groupId: string }>): Promise<boolean> {
    if (!input.sessionId) return false;
    const serviceId = input.serviceId as ConnectedServiceId;
    const binding = this.deps.readSessionBinding({ sessionId: input.sessionId, serviceId, groupId: input.groupId });
    if (binding?.member || binding?.materializedAssignment) return true;
    const group = await this.deps.loadGroup({ serviceId, groupId: input.groupId });
    return isPerSessionConnectedServiceAuthGroupStrategy(group?.policy?.strategy);
  }

  async switchAfterClassifiedFailure(input: ClassifiedFailureInput): Promise<ConnectedServiceAuthGroupSwitchResult> {
    const serviceId = input.serviceId as ConnectedServiceId;
    const sessionId = input.sessionId;
    const group = await this.deps.loadGroup({ serviceId, groupId: input.groupId });
    if (!group || !sessionId) {
      throw new PerSessionRecoveryInputUnavailableError('session_or_group_missing', `per-session recovery requires a session and its group (${input.serviceId}/${input.groupId})`);
    }
    const binding = this.deps.readSessionBinding({ sessionId, serviceId, groupId: input.groupId });
    const pendingTarget = binding?.materializedAssignment ?? null;
    // The account the session's runner serves on: its proved applied member; with only a pending
    // target, the account that target replaces, because the runner keeps serving that account until
    // the target's restart is adopted (incident 2026-12-09, runtime-engineer: a binding holding only a
    // failover target from ericchristiansen-holdmod judged holdmod's own usage limit to be about an
    // account the session did not serve, and never moved it). A pending first spawn names no source
    // and serves on no proved account.
    const servingProfileId = binding?.currentProfileId ?? pendingTarget?.fromProfileId ?? null;
    // The account the report is about: its own observation, else the serving account.
    const failedProfileId = input.observedProfileId?.trim() || servingProfileId || null;
    if (failedProfileId) {
      await this.deps.recordFailure({ ...input, observedProfileId: failedProfileId });
      this.recordFailedAttempt(this.sessionKey(input), failedProfileId);
    }
    const state = await this.deps.buildState((await this.deps.loadGroup({ serviceId, groupId: input.groupId })) ?? group, sessionId);
    const memberRevoked = failedProfileId !== null
      && !state.members.some((member) => member.profileId === failedProfileId && member.enabled);
    const policy = this.policyResult(input, state, memberRevoked);
    if (policy) return policy;
    if (!binding) {
      throw new PerSessionRecoveryInputUnavailableError('session_binding_unreadable', `per-session recovery could not read the session binding (${sessionId})`);
    }

    // The scheduler still owns a stopped turn after a member-home change.
    // Exclude every profile of the exhausted provider account, including aliases
    // and renewed credentials, from both replay and a fresh draw.
    const handoff = input.memberHomeQuotaHandoff;
    let excludedAccount: ((profileId: string) => Promise<boolean>) | undefined;
    if (handoff) {
      const readAccount = this.deps.resolveProviderAccountId;
      const failedAccount = handoff.failedProviderAccountId?.trim()
        || (failedProfileId && await readAccount?.(serviceId, failedProfileId).catch(() => null))?.trim();
      if (!failedProfileId) {
        return { status: 'quota_proof_unavailable', generation: state.generation, activeProfileId: servingProfileId };
      }
      // Freeze the failed identity, never its membership. Credentials can change
      // during a reservation, including on a profile that was eligible at draw.
      excludedAccount = async profileId => {
        if (profileId === failedProfileId) return true;
        // Older runners may have no account evidence left after credential removal.
        // In that case only the failed profile is known to be exhausted.
        if (!failedAccount) return false;
        const account = (await readAccount?.(serviceId, profileId).catch(() => null))?.trim();
        return !account || account === failedAccount;
      };
      if (!pendingTarget && servingProfileId && servingProfileId === handoff.registeredProfileId
        && !(await excludedAccount(servingProfileId))
        && isPerSessionMemberEligible(state, servingProfileId, this.deps.nowMs(), this.deps.quotaFreshnessMs,
          state.requiredModelIds ?? [], state.policy.strategy === 'per_session_uniform')) {
        return { status: 'observed_generation', activeProfileId: servingProfileId, generation: state.generation };
      }
    }

    // A failure for an account the session neither serves on nor targets is superseded (spec A.4).
    if (!handoff && input.observedProfileId
      && input.observedProfileId !== servingProfileId
      && input.observedProfileId !== pendingTarget?.profileId) {
      // The account the session is moving to stays the recorded proof target: a foreign report never
      // replaces the pending target with the account it replaces.
      return {
        status: 'observed_generation',
        activeProfileId: binding.currentProfileId ?? pendingTarget?.profileId ?? null,
        generation: state.generation,
      };
    }

    if (!isPerSessionConnectedServiceAuthGroupStrategy(state.policy.strategy)) {
      return await this.convertToSharedGroup({ input, sessionId, serviceId, binding, state, failedProfileId, excludedAccount });
    }

    // The pending target failed before adoption (spec A.5, T20). Its health is recorded above; its
    // decision is not modified or released here: it keeps custody (ledger entry and reservation)
    // until the replacement is adopted, because only the restart that applies the replacement retires
    // the target's runner. It is excluded from the draw.
    const targetFailed = pendingTarget !== null && failedProfileId === pendingTarget.profileId;
    // A committed member target that has not failed but is no longer eligible (disabled, held, stale or
    // model-ineligible) is superseded exactly like a failed one: never resumed, kept in custody, and
    // replaced by a fresh draw that excludes it (spec A.2, A.5 C3/R1; HPI-42). "Not failed in this
    // report" is not eligibility.
    const targetRefused = pendingTarget !== null && !targetFailed && this.deps.daemonState.refusedDecisionIds.has(pendingTarget.decisionId);
    const targetSuperseded = pendingTarget !== null && !targetFailed && pendingTarget.home !== 'group'
      && (targetRefused || (excludedAccount && await excludedAccount(pendingTarget.profileId)) || !isPerSessionMemberEligible(state, pendingTarget.profileId, this.deps.nowMs(), this.deps.quotaFreshnessMs, state.requiredModelIds ?? [], state.policy.strategy === 'per_session_uniform'));
    if (targetSuperseded) {
      this.deps.log?.(targetRefused ? 'per_session_replay_target_refused' : 'per_session_replay_target_ineligible', { decisionId: pendingTarget.decisionId, profileId: pendingTarget.profileId });
    }
    const targetReplaced = targetFailed || targetSuperseded;

    // Replay: an unsettled recovery decision for this session that no later decision replaces
    // resumes under its own ID.
    const sessionEntries = this.deps.ledger.list().filter((entry) => entry.sessionId === binding.subjectId
      && entry.serviceId === serviceId && entry.groupId === input.groupId);
    const replacedIds = new Set(sessionEntries.flatMap((entry) => entry.replacesDecisionIds ?? []));
    const replay = sessionEntries.find((entry) => entry.origin === 'recovery' && entry.state === 'pending'
      && !replacedIds.has(entry.decisionId) && entry.proposal.profileId !== failedProfileId
      && !this.deps.daemonState.refusedDecisionIds.has(entry.decisionId));
    if (replay && !targetSuperseded && pendingTarget?.decisionId === replay.decisionId) {
      // The decision's metadata is committed. If its runner was started, adoption proof settles it;
      // otherwise the deferred restart is requested again under the same decision.
      return {
        status: 'switched',
        activeProfileId: replay.proposal.profileId,
        generation: state.generation,
        mode: replayedApplicationMode(pendingTarget, replay.launchedRunner, binding),
      };
    }
    // The session's committed pending target is the decision owner's own record of this recovery. When
    // it has not failed it is resumed under its own ID even if the ledger lost its entry or rebuilt it
    // from live bindings (as a spawn-origin, carrier-only entry); drawing again would discard a valid
    // target (HPI-39). A failed target is replaced below as before.
    if (pendingTarget && !targetReplaced && pendingTarget.home !== 'group') {
      const committedEntry = sessionEntries.find((entry) => entry.decisionId === pendingTarget.decisionId);
      if (!committedEntry || (committedEntry.state === 'pending' && !replacedIds.has(committedEntry.decisionId))) {
        this.deps.log?.('per_session_replay_committed_target', { decisionId: pendingTarget.decisionId, ledgerEntry: committedEntry ? committedEntry.origin : 'missing' });
        return {
          status: 'switched',
          activeProfileId: pendingTarget.profileId,
          generation: state.generation,
          mode: replayedApplicationMode(pendingTarget, committedEntry?.launchedRunner, binding),
        };
      }
    }
    // Earlier targets the next decision replaces keep custody, untouched, until it is adopted.
    const replacesDecisionIds = new Set<string>(targetReplaced ? [pendingTarget.decisionId] : []);
    const excluded = new Set<string>();
    if (targetReplaced) excluded.add(pendingTarget.profileId);
    let candidateReplay = replay && !(targetSuperseded && replay.decisionId === pendingTarget.decisionId) ? replay : null;
    let lastRefusal: Readonly<{ profileId: string; errorCode: string; diagnostics: unknown }> | null = null;
    // The state each draw uses; after a refusal it is the fresh state that justified the refusal.
    let drawState = state;
    for (let attempt = 0; attempt < PER_SESSION_APPLICATION_ATTEMPTS; attempt += 1) {
      const nowMs = this.deps.nowMs();
      const eligible = (profileId: string) => isPerSessionMemberEligible(
        drawState, profileId, nowMs, this.deps.quotaFreshnessMs, drawState.requiredModelIds ?? [], drawState.policy.strategy === 'per_session_uniform',
      );
      // C3 recheck: a reserved decision whose target is no longer eligible is replaced, not applied.
      const replayUsable = candidateReplay && !excluded.has(candidateReplay.proposal.profileId)
        && (!excludedAccount || !(await excludedAccount(candidateReplay.proposal.profileId)))
        && (candidateReplay.proposal.custody === 'proposed' || eligible(candidateReplay.proposal.profileId)) ? candidateReplay : null;
      if (candidateReplay && !replayUsable) {
        this.deps.log?.('per_session_replay_target_ineligible', { decisionId: candidateReplay.decisionId, profileId: candidateReplay.proposal.profileId });
        replacesDecisionIds.add(candidateReplay.decisionId);
        excluded.add(candidateReplay.proposal.profileId);
      }
      candidateReplay = null;
      const replaces = [...replacesDecisionIds];
      const resumeProposal = replayUsable?.proposal.custody === 'proposed' ? replayUsable.proposal : null;
      const decisionId = replayUsable?.decisionId ?? `recovery-${binding.subjectId}-${nowMs.toString(36)}${attempt > 0 ? `-${attempt}` : ''}`;
      let proposal: PerSessionAssignmentProposal;
      if (replayUsable && !resumeProposal) {
        proposal = replayUsable.proposal;
      } else {
        const decideInput = (deadlineAtMs: number): DecidePerSessionGroupMemberInput => ({
          serviceId,
          groupId: input.groupId,
          sessionId: binding.subjectId,
          ownerMachineId: this.deps.ownerMachineId,
          decisionId,
          policy: drawState.policy,
          members: drawState.members,
          memberStatesByProfileId: drawState.memberStatesByProfileId,
          memberHolds: drawState.memberHolds,
          quotaFreshnessMs: this.deps.quotaFreshnessMs,
          nowMs: this.deps.nowMs,
          currentProfileId: failedProfileId,
          switchReason: input.reason,
          // The failed account is no longer an enabled member: the session moves because it was revoked (spec A.4).
          ...(memberRevoked ? { replacementReason: 'member_revoked' as const } : {}),
          ...(drawState.requiredModelIds ? { requiredModelIds: drawState.requiredModelIds } : {}),
          ...(excluded.size > 0 ? { additionallyExcludedProfileIds: new Set(excluded) } : {}),
          ...(excludedAccount ? { isAccountExcluded: excludedAccount } : {}),
          reservationApi: this.deps.reservationApi,
          recentFailedAttemptCountsByProfileId: this.recentFailedAttemptCounts(this.sessionKey(input)),
          // A definite conflict re-reads the group so the redraw uses current eligibility (A.5 R2).
          reloadMemberState: async () => {
            const fresh = await this.loadFreshState(serviceId, input.groupId, sessionId);
            return fresh
              ? { members: fresh.members, memberStatesByProfileId: fresh.memberStatesByProfileId, memberHolds: fresh.memberHolds }
              : null;
          },
          resumeProposal,
          localReservationCountsByProfileId: () => this.deps.ledger.localCounts(serviceId, input.groupId, decisionId),
          uniformSample: this.deps.uniformSample ?? createCryptoUniformSample,
          persistProposal: async (next) => {
            await this.deps.ledger.recordProposal({
              decisionId, sessionId: binding.subjectId, serviceId, groupId: input.groupId,
              origin: 'recovery', proposal: next, nowMs: this.deps.nowMs(),
              ...(replaces.length > 0 ? { replacesDecisionIds: replaces } : {}),
            });
          },
          deadlineAtMs,
          ...(this.deps.log ? { log: this.deps.log } : {}),
        });
        const decision = await this.decideInPickTurn(`${serviceId}\0${input.groupId}`, resumeProposal !== null, decideInput);
        if (decision.kind === 'no_candidate') {
          return {
            status: 'no_eligible_member',
            generation: state.generation,
            groupExhausted: true,
            retryAtMs: resolveEarliestRetryAtMs(decision.selection.excluded),
            excluded: decision.selection.excluded,
          };
        }
        if (decision.kind === 'initial_profile_invalid') {
          throw new Error(`per-session recovery produced an initial-profile decision (${decision.code})`);
        }
        proposal = decision.proposal;
      }

      // C3 admission after every awaited custody step and before any application, credential access
      // or persistence: the canonical hold refusal (held or unreadable) and the target's current
      // membership, health, quota and exact-model eligibility (t_1b770ae5 holds; spec A.5 C3).
      const admission = await this.applicationRefusal({
        serviceId, groupId: input.groupId, sessionId, profileId: proposal.profileId, eligibility: true, excludedAccount,
      });
      const refusal = admission.refusal;
      if (refusal) {
        if (admission.fresh) drawState = admission.fresh;
        // Nothing was applied for this decision: it is released and its target excluded; the next
        // decision still replaces the earlier failed target, which keeps custody until adoption.
        this.deps.log?.('per_session_application_refused', { decisionId, profileId: proposal.profileId, errorCode: refusal.errorCode });
        await this.deps.releaseUnappliedDecision(decisionId);
        excluded.add(proposal.profileId);
        this.recordFailedAttempt(this.sessionKey(input), proposal.profileId);
        lastRefusal = { profileId: proposal.profileId, ...refusal };
        continue;
      }

      const fromProfileId = handoff ? servingProfileId : failedProfileId;
      return await this.apply({
        input, sessionId, serviceId, state, failedProfileId: fromProfileId,
        binding,
        materializedAssignment: {
          profileId: proposal.profileId,
          decisionId,
          reason: proposal.reason,
          ...(fromProfileId ? { fromProfileId } : {}),
          materializedAtMs: this.deps.nowMs(),
          ...(Number.isFinite(proposal.temperature) ? { temperature: proposal.temperature } : {}),
          ...(Number.isFinite(proposal.offsetPercent) ? { offsetPercent: proposal.offsetPercent } : {}),
          ...(proposal.probability === null ? {} : { probability: proposal.probability }),
        },
        generation: state.generation,
      });
    }
    return {
      status: 'generation_apply_failed',
      activeProfileId: lastRefusal?.profileId ?? null,
      generation: state.generation,
      errorCode: lastRefusal?.errorCode ?? 'per_session_application_refused',
      ...(lastRefusal?.diagnostics === undefined ? {} : { diagnostics: lastRefusal.diagnostics }),
    };
  }

  private async loadFreshState(serviceId: ConnectedServiceId, groupId: string, sessionId: string): Promise<ConnectedServiceAuthGroupSwitchState | null> {
    const fresh = await this.deps.loadGroup({ serviceId, groupId });
    return fresh ? await this.deps.buildState(fresh, sessionId) : null;
  }

  /**
   * Whether an automatic application of `profileId` to this session must be refused now. Per-session
   * recovery is runtime recovery, never a fresh user action, so holds are always enforced.
   */
  private async applicationRefusal(params: Readonly<{
    serviceId: ConnectedServiceId;
    groupId: string;
    sessionId: string;
    profileId: string;
    eligibility: boolean;
    excludedAccount?: (profileId: string) => Promise<boolean>;
  }>): Promise<Readonly<{
    refusal: Readonly<{ errorCode: string; diagnostics: unknown }> | null;
    /** The state the verdict was made on (null when the group could not be read). */
    fresh: ConnectedServiceAuthGroupSwitchState | null;
  }>> {
    const fresh = await this.loadFreshState(params.serviceId, params.groupId, params.sessionId);
    if (!fresh) return { refusal: { errorCode: 'connected_service_group_missing', diagnostics: { groupId: params.groupId } }, fresh: null };
    const nowMs = this.deps.nowMs();
    const holdRefusal = resolveConnectedServiceMemberHoldApplicationRefusal({ view: fresh.memberHolds, profileId: params.profileId, modelIds: fresh.requiredModelIds ?? [], nowMs });
    if (holdRefusal) return { refusal: holdRefusal, fresh };
    if (params.eligibility && !isPerSessionMemberEligible(
      fresh, params.profileId, nowMs, this.deps.quotaFreshnessMs, fresh.requiredModelIds ?? [], fresh.policy.strategy === 'per_session_uniform',
    )) {
      return { refusal: { errorCode: 'per_session_target_ineligible_at_application', diagnostics: { profileId: params.profileId } }, fresh };
    }
    if (params.excludedAccount && await params.excludedAccount(params.profileId)) {
      return { refusal: { errorCode: 'per_session_target_account_unavailable', diagnostics: { profileId: params.profileId } }, fresh };
    }
    return { refusal: null, fresh };
  }

  /**
   * Policy rollback (spec A.4 Migration, T12): a session that still owns a per-session assignment
   * converts at its next classified failure onto the group's current shared member and the group
   * home. Its applied `member` stays until provider adoption proves the conversion; the shared home
   * is never rewritten to match the session. If the shared member is itself the failed account, the
   * shared pipeline (without this session) moves the group pointer first.
   */
  private async convertToSharedGroup(params: Readonly<{
    input: ClassifiedFailureInput;
    sessionId: string;
    serviceId: ConnectedServiceId;
    binding: PerSessionSessionBinding;
    state: ConnectedServiceAuthGroupSwitchState;
    failedProfileId: string | null;
    excludedAccount?: (profileId: string) => Promise<boolean>;
  }>): Promise<ConnectedServiceAuthGroupSwitchResult> {
    const pending = params.binding.materializedAssignment;
    if (pending?.home === 'group' && pending.profileId !== params.failedProfileId) {
      // A durable retry replays the old runner's original report, so the report proves nothing about
      // the restart; only the current runner's recorded launch bindings do (HPI-32).
      const mode = replayedApplicationMode(pending, undefined, params.binding);
      if (mode === 'spawn_next_turn' || params.excludedAccount) {
        // The conversion's launch has not been performed, so replaying it requests a fresh effect, which
        // current holds govern exactly as for a first conversion (HPI-45). The committed target and the
        // last proved member are left untouched; a launch already performed awaits adoption instead.
        const { refusal } = await this.applicationRefusal({
          serviceId: params.serviceId, groupId: params.input.groupId, sessionId: params.sessionId, profileId: pending.profileId, eligibility: false, excludedAccount: params.excludedAccount,
        });
        if (refusal) {
          return {
            status: 'generation_apply_failed', activeProfileId: pending.profileId, generation: params.state.generation,
            errorCode: refusal.errorCode, diagnostics: refusal.diagnostics,
          };
        }
      }
      return { status: 'switched', activeProfileId: pending.profileId, generation: params.state.generation, mode };
    }
    let target = params.state.activeProfileId;
    let generation = params.state.generation;
    if (!target || target === params.failedProfileId) {
      const shared = await this.deps.switchSharedGroup({ ...params.input, sessionId: undefined });
      if (shared.status !== 'switched' || shared.activeProfileId === params.failedProfileId) return shared;
      target = shared.activeProfileId;
      generation = shared.generation;
    }
    // The shared member's own eligibility is the shared pipeline's; holds still govern this application.
    const { refusal } = await this.applicationRefusal({
      serviceId: params.serviceId, groupId: params.input.groupId, sessionId: params.sessionId, profileId: target, eligibility: false, excludedAccount: params.excludedAccount,
    });
    if (refusal) {
      return { status: 'generation_apply_failed', activeProfileId: target, generation, errorCode: refusal.errorCode, diagnostics: refusal.diagnostics };
    }
    return await this.apply({
      input: params.input,
      sessionId: params.sessionId,
      serviceId: params.serviceId,
      state: params.state,
      failedProfileId: params.failedProfileId,
      binding: params.binding,
      materializedAssignment: {
        profileId: target,
        decisionId: `conversion-${params.binding.subjectId}-${this.deps.nowMs().toString(36)}`,
        reason: 'policy_conversion',
        ...(params.failedProfileId ? { fromProfileId: params.failedProfileId } : {}),
        materializedAtMs: this.deps.nowMs(),
        home: 'group',
      },
      generation,
    });
  }

  private async apply(params: Readonly<{
    input: ClassifiedFailureInput;
    sessionId: string;
    serviceId: ConnectedServiceId;
    state: ConnectedServiceAuthGroupSwitchState;
    failedProfileId: string | null;
    binding: PerSessionSessionBinding;
    materializedAssignment: ConnectedServiceGroupMaterializedAssignmentV1;
    generation: number;
  }>): Promise<ConnectedServiceAuthGroupSwitchResult> {
    const { input, binding, materializedAssignment } = params;
    const applied = await this.deps.applyAssignment({
      sessionId: params.sessionId,
      serviceId: params.serviceId,
      groupId: input.groupId,
      generation: params.generation,
      profileId: materializedAssignment.profileId,
      fromProfileId: params.failedProfileId,
      reason: input.reason,
      binding: {
        source: 'connected',
        selection: 'group',
        groupId: input.groupId,
        ...(binding.initialProfileId ? { initialProfileId: binding.initialProfileId } : {}),
        // The previously applied member stays the proven identity until the target is adopted.
        ...(binding.member ? { member: binding.member } : {}),
        materializedAssignment,
      },
    });
    if (!applied.ok) {
      // The decision stays durable and keeps custody until a replacement is adopted, but it is never
      // resumed as the same target: the next recovery supersedes it and draws again without it.
      this.deps.daemonState.refusedDecisionIds.add(materializedAssignment.decisionId);
      this.recordFailedAttempt(this.sessionKey(input), materializedAssignment.profileId);
      return {
        status: 'generation_apply_failed',
        activeProfileId: materializedAssignment.profileId,
        generation: params.generation,
        errorCode: applied.errorCode ?? 'unknown',
        ...(applied.diagnostics === undefined ? {} : { diagnostics: applied.diagnostics }),
      };
    }
    const key = this.sessionKey(input);
    this.recentSwitches(key, this.deps.nowMs());
    this.deps.daemonState.switchTimesBySessionKey.get(key)?.push(this.deps.nowMs());
    const mode = applyModeOf(applied.action);
    return {
      status: 'switched',
      activeProfileId: materializedAssignment.profileId,
      generation: params.generation,
      ...(mode ? { mode } : {}),
      ...(applied.diagnostics === undefined ? {} : { diagnostics: applied.diagnostics }),
    };
  }
}
