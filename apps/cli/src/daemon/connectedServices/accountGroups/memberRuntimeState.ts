import type {
  ConnectedServiceAuthGroupMemberStateV1,
  ConnectedServiceAuthGroupV1,
  ConnectedServiceCredentialRevisionV1,
  ConnectedServiceId,
} from '@happier-dev/protocol';
import {
  clearConnectedServiceAuthGroupMemberRuntimeBlockers,
  compareConnectedServiceQuotaObservationRecency,
  isConnectedServiceCredentialHealthStatusUsable,
  isConnectedServiceQuotaObservationFresh,
} from '@happier-dev/protocol';

import { logger as defaultLogger } from '@/ui/logger';
import { ConnectedServiceAuthGroupRuntimeStateRevisionConflictError } from '@/api/connectedServices/connectedServiceCredentialApi';

import type {
  ConnectedServiceAuthGroupMemberRuntimeState,
  ConnectedServiceAuthGroupPolicyV1,
  ConnectedServiceAuthGroupQuotaSnapshot,
} from './selection/selectConnectedServiceAuthGroupCandidate';
import {
  connectedServiceAuthGroupMetersProveRemainingQuota as metersProveRemainingQuota,
  connectedServiceAuthGroupSnapshotProvesQuotaUsable as snapshotProvesQuotaUsable,
  connectedServiceAuthGroupSnapshotProvesRateLimitUsable as snapshotProvesRateLimitUsable,
  isConnectedServiceAuthGroupUsageMeter as isQuotaMeter,
} from './quotas/quotaUsability';
import { resolveKnownModelFamily } from './quotas/modelScopedQuota';

export type ConnectedServiceMemberRuntimeStateApi = Readonly<{
  getConnectedServiceAuthGroup(input: Readonly<{
    serviceId: ConnectedServiceId;
    groupId: string;
  }>): Promise<ConnectedServiceAuthGroupV1 | null>;
  updateConnectedServiceAuthGroupRuntimeState(input: Readonly<{
    serviceId: ConnectedServiceId;
    groupId: string;
    expectedGeneration: number;
    expectedRuntimeStateRevision: number;
    memberStates: ReadonlyArray<Readonly<{
      profileId: string;
      state: ConnectedServiceAuthGroupMemberStateV1;
    }>>;
  }>): Promise<ConnectedServiceAuthGroupV1>;
}>;

function numberOrNull(value: number | null | undefined): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

/** One blocker interpretation for selection and positive-evidence reconciliation. */
export function resolveConnectedServiceAuthGroupSnapshotEligibilityBlocker(
  snapshot: ConnectedServiceAuthGroupQuotaSnapshot | null,
  nowMs: number,
): Readonly<{ reason: 'capacity_limited' | 'auth_invalid' | 'plan_unavailable' | 'validation_blocked'; retryAtMs: number | null }> | null {
  const active = (snapshot?.meters ?? []).filter((meter) => meter.resetAtMs === null || meter.resetAtMs > nowMs);
  for (const [categories, reason] of [
    [['auth_invalid', 'disabled'], 'auth_invalid'],
    [['plan_invalid'], 'plan_unavailable'],
    [['validation_failed'], 'validation_blocked'],
    [['capacity'], 'capacity_limited'],
  ] as const) {
    const blocking = active.filter((meter) => categories.some((category) => category === meter.limitCategory));
    if (blocking.length > 0) return { reason, retryAtMs: blocking.some((meter) => meter.resetAtMs === null)
      ? null : Math.max(...blocking.map((meter) => meter.resetAtMs!)) };
  }
  return null;
}

export type ConnectedServiceAuthGroupPositiveEvidence = Readonly<
  {
    kind:
      | 'successful_spawn'
      | 'successful_turn'
      | 'credential_refresh'
      | 'oauth_token_callback'
      | 'account_adoption';
    observedAtMs: number;
  }
  | {
    kind: 'fresh_quota';
    observedAtMs: number;
    quotaSnapshot: ConnectedServiceAuthGroupQuotaSnapshot;
    quotaFreshnessMs: number;
  }
>;

function evidenceIsNewerThanFailure(
  evidence: ConnectedServiceAuthGroupPositiveEvidence,
  state: ConnectedServiceAuthGroupMemberRuntimeState | null,
): boolean {
  const lastObservedAtMs = numberOrNull(state?.lastObservedAtMs);
  return lastObservedAtMs === null || evidence.observedAtMs > lastObservedAtMs;
}

function positiveEvidenceProvesRuntimeUsable(
  evidence: ConnectedServiceAuthGroupPositiveEvidence,
): boolean {
  if (evidence.kind === 'successful_spawn' || evidence.kind === 'account_adoption') return false;
  return true;
}

export function clearConnectedServiceAuthGroupMemberAuthenticationFailure(
  state: ConnectedServiceAuthGroupMemberRuntimeState,
): ConnectedServiceAuthGroupMemberRuntimeState {
  const next: {
    -readonly [Key in keyof ConnectedServiceAuthGroupMemberRuntimeState]: ConnectedServiceAuthGroupMemberRuntimeState[Key];
  } = { ...state };
  let changed = false;
  for (const key of ['authInvalidUntilMs', 'credentialHealthStatus'] as const) {
    if (next[key] !== undefined) {
      delete next[key];
      changed = true;
    }
  }
  if (isAuthenticationFailureKind(state.lastFailureKind)) {
    for (const key of [
      'cooldownStartedAtMs',
      'cooldownUntilMs',
      'exhaustedUntilMs',
      'lastFailureKind',
      'lastFailureProviderLimitId',
      'lastObservedAtMs',
    ] as const) {
      if (next[key] !== undefined) {
        delete next[key];
        changed = true;
      }
    }
  }
  return changed ? next : state;
}

/** The recorded failure kinds that say the member's credential did not authenticate. */
const AUTHENTICATION_FAILURE_KINDS: ReadonlySet<string> = new Set([
  'auth_expired',
  'auth_failed',
  'refresh_failed',
  'account_disabled',
]);

function isAuthenticationFailureKind(kind: string | null | undefined): boolean {
  return typeof kind === 'string' && AUTHENTICATION_FAILURE_KINDS.has(kind);
}

export function hasAuthenticationFailure(state: ConnectedServiceAuthGroupMemberRuntimeState): boolean {
  return isAuthenticationFailureKind(state.lastFailureKind)
    || numberOrNull(state.authInvalidUntilMs) !== null
    || (state.credentialHealthStatus !== undefined && state.credentialHealthStatus !== null
      && !isConnectedServiceCredentialHealthStatusUsable(state.credentialHealthStatus));
}

/**
 * A quota read the daemon itself made with the member's stored credential and the provider
 * answered: built from that response alone, never from the shared snapshot store, and never from
 * an observation another lease holder stored.
 */
export type ConnectedServiceAnsweredQuotaFetch = Readonly<{
  /** The provider's answer, projected for the group. */
  answeredQuotaSnapshot: ConnectedServiceAuthGroupQuotaSnapshot;
  /**
   * When the daemon began reading the stored credential that the provider answered for. The
   * answer proves only that credential: a failure observed at or after this time may belong to a
   * newer credential stored meanwhile, so it is never cleared by this answer.
   */
  credentialReadStartedAtMs: number;
  /**
   * The revision of the credential the provider answered for. A change this answer makes beyond the
   * quota-only reading is written with it as a precondition, so the server commits the change only
   * while that credential is still the stored one.
   */
  credentialRevision: ConnectedServiceCredentialRevisionV1;
}>;

/**
 * Reconciles a member after a quota read answered with its own stored credential
 * (ConnectedServiceQuotasCoordinator, on its direct-fetch path). Unlike quota headroom in general,
 * whose snapshot may come from anywhere and proves nothing about sign-in
 * (`reconcileMemberRuntimeStateWithFreshQuotaEvidence`), the answer proves the credential
 * authenticates. So when the answer is fresh, reports no blocker itself, and the recorded failure
 * was observed before the credential was read and before the answer was captured, the member's authentication failure is cleared;
 * the quota fields are then reconciled from `quotaSnapshot` exactly as on the quota-only path.
 * A re-sign-in is verified by exactly this read (`happier connect quota-refresh`): on 2026-12-07 a
 * member signed in again at 18:36 PST and refreshed its quota at 03:20Z, yet kept `needs_reauth`
 * from 02:23Z until an operator cleared it. With no failure time nothing is proved. A disabled
 * account is not cleared: an answered read proves the credential, not that the account is enabled
 * (the rule the profile list applies in profileCredentialHealth.ts).
 */
export function reconcileMemberRuntimeStateWithAnsweredQuotaFetch(params: Readonly<{
  state: ConnectedServiceAuthGroupMemberRuntimeState | null;
  answeredFetch: ConnectedServiceAnsweredQuotaFetch;
  quotaSnapshot: ConnectedServiceAuthGroupQuotaSnapshot | null;
  quotaFreshnessMs: number;
  policy: ConnectedServiceAuthGroupPolicyV1;
  nowMs: number;
}>): ConnectedServiceAuthGroupMemberRuntimeState | null {
  const quotaOnly = (state: ConnectedServiceAuthGroupMemberRuntimeState | null) => reconcileMemberRuntimeStateWithFreshQuotaEvidence({
    state,
    quotaSnapshot: params.quotaSnapshot,
    quotaFreshnessMs: params.quotaFreshnessMs,
    policy: params.policy,
    nowMs: params.nowMs,
  });
  const state = params.state;
  if (!state || !hasAuthenticationFailure(state) || state.lastFailureKind === 'account_disabled') return quotaOnly(state);
  const answer = params.answeredFetch.answeredQuotaSnapshot;
  const failureObservedAtMs = numberOrNull(state.lastObservedAtMs);
  const proved = failureObservedAtMs !== null
    && failureObservedAtMs < params.answeredFetch.credentialReadStartedAtMs
    && answer.capturedAtMs > failureObservedAtMs
    && isConnectedServiceQuotaObservationFresh({
      observedAtMs: answer.capturedAtMs,
      nowMs: params.nowMs,
      maxAgeMs: params.quotaFreshnessMs,
    })
    && !answer.planUnavailable
    && resolveConnectedServiceAuthGroupSnapshotEligibilityBlocker(answer, params.nowMs) === null;
  return quotaOnly(proved ? clearConnectedServiceAuthGroupMemberAuthenticationFailure(state) : state);
}

export function reconcileMemberRuntimeStateWithPositiveEvidence(params: Readonly<{
  state: ConnectedServiceAuthGroupMemberRuntimeState | null;
  evidence: ConnectedServiceAuthGroupPositiveEvidence;
  policy: ConnectedServiceAuthGroupPolicyV1;
  nowMs: number;
}>): ConnectedServiceAuthGroupMemberRuntimeState | null {
  if (params.evidence.kind === 'fresh_quota') {
    return reconcileMemberRuntimeStateWithQuotaEvidence({
      state: params.state,
      quotaSnapshot: params.evidence.quotaSnapshot,
      quotaFreshnessMs: params.evidence.quotaFreshnessMs,
      policy: params.policy,
      nowMs: params.nowMs,
    });
  }
  const state = params.state;
  if (!state || !evidenceIsNewerThanFailure(params.evidence, state)) return state;
  if (!positiveEvidenceProvesRuntimeUsable(params.evidence)) return state;

  if (params.evidence.kind === 'credential_refresh' || params.evidence.kind === 'oauth_token_callback') {
    return clearConnectedServiceAuthGroupMemberAuthenticationFailure(state);
  }
  const cleared = clearConnectedServiceAuthGroupMemberRuntimeBlockers(state);
  if (cleared === state) return state;
  // A successful turn has no model identity here. It cannot refute a rejection learned for
  // another model in the pool; those exclusions expire or are cleared by an explicit member edit.
  const next = {
    ...cleared,
    ...(state.modelUnavailableUntilMsByModelId === undefined ? {} : {
      modelUnavailableUntilMsByModelId: state.modelUnavailableUntilMsByModelId,
    }),
    ...(state.autoDisabledReason === undefined ? {} : { autoDisabledReason: state.autoDisabledReason }),
    ...(state.lastFailureCode === 'model_not_entitled' ? { lastFailureCode: state.lastFailureCode } : {}),
  };
  return resolveClearedBlockerKinds(state, next).length > 0 ? next : state;
}

/**
 * The blocker-field names cleared between the pre- and post-reconcile member states. Field NAMES
 * are safe to log (no credentials); we never log the field values.
 */
function resolveClearedBlockerKinds(
  before: ConnectedServiceAuthGroupMemberRuntimeState,
  after: ConnectedServiceAuthGroupMemberRuntimeState,
): readonly string[] {
  const afterRecord = after as Record<string, unknown>;
  return Object.keys(before).filter(
    (key) => (before as Record<string, unknown>)[key] !== undefined && afterRecord[key] === undefined,
  );
}

export function logMemberRuntimeStatePositiveEvidenceClear(params: Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string;
  profileId: string;
  evidenceKind: ConnectedServiceAuthGroupPositiveEvidence['kind'];
  before: ConnectedServiceAuthGroupMemberRuntimeState;
  after: ConnectedServiceAuthGroupMemberRuntimeState;
  logger?: Pick<typeof defaultLogger, 'debug'>;
}>): void {
  (params.logger ?? defaultLogger).debug('[DAEMON RUN] Connected-service member blockers cleared by positive evidence', {
    serviceId: params.serviceId,
    groupId: params.groupId,
    profileId: params.profileId,
    evidenceKind: params.evidenceKind,
    clearedBlockerKinds: resolveClearedBlockerKinds(params.before, params.after),
  });
}

export async function persistMemberRuntimeStateWithPositiveEvidence(params: Readonly<{
  api: ConnectedServiceMemberRuntimeStateApi;
  serviceId: ConnectedServiceId;
  groupId: string;
  profileId: string;
  generation: number;
  evidence: ConnectedServiceAuthGroupPositiveEvidence;
  normalizePolicy: (policy: ConnectedServiceAuthGroupV1['policy']) => ConnectedServiceAuthGroupPolicyV1;
  /**
   * Diagnosability sink (QA2-F01 / RR-8): the positive-evidence success chain was log-silent, so a
   * live clear of member blockers was invisible. NAMES only — never credential/token values.
   */
  logger?: Pick<typeof defaultLogger, 'debug'>;
}>): Promise<boolean> {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const group = await params.api.getConnectedServiceAuthGroup({
      serviceId: params.serviceId,
      groupId: params.groupId,
    });
    if (!group || group.generation !== params.generation) return false;
    const member = group.members.find((item) => item.profileId === params.profileId) ?? null;
    if (!member) return false;
    const reconciled = reconcileMemberRuntimeStateWithPositiveEvidence({
      state: member.state,
      evidence: params.evidence,
      policy: params.normalizePolicy(group.policy),
      nowMs: params.evidence.observedAtMs,
    });
    if (!reconciled || reconciled === member.state) return false;
    try {
      await params.api.updateConnectedServiceAuthGroupRuntimeState({
        serviceId: params.serviceId,
        groupId: params.groupId,
        expectedGeneration: group.generation,
        expectedRuntimeStateRevision: group.runtimeStateRevision,
        memberStates: [{ profileId: params.profileId, state: reconciled }],
      });
      logMemberRuntimeStatePositiveEvidenceClear({
        serviceId: params.serviceId,
        groupId: params.groupId,
        profileId: params.profileId,
        evidenceKind: params.evidence.kind,
        before: member.state,
        after: reconciled,
        logger: params.logger,
      });
      return true;
    } catch (error) {
      if (!(error instanceof ConnectedServiceAuthGroupRuntimeStateRevisionConflictError) || attempt === 1) throw error;
    }
  }
  return false;
}

export function reconcileMemberRuntimeStateWithFreshQuotaEvidence(params: Readonly<{
  state: ConnectedServiceAuthGroupMemberRuntimeState | null;
  quotaSnapshot: ConnectedServiceAuthGroupQuotaSnapshot | null;
  quotaFreshnessMs: number;
  policy: ConnectedServiceAuthGroupPolicyV1;
  nowMs: number;
}>): ConnectedServiceAuthGroupMemberRuntimeState | null {
  if (!params.quotaSnapshot) return params.state;
  return reconcileMemberRuntimeStateWithPositiveEvidence({
    state: params.state,
    evidence: {
      kind: 'fresh_quota',
      observedAtMs: params.nowMs,
      quotaSnapshot: params.quotaSnapshot,
      quotaFreshnessMs: params.quotaFreshnessMs,
    },
    policy: params.policy,
    nowMs: params.nowMs,
  });
}

function windowsProveQuotaRecovery(
  snapshot: ConnectedServiceAuthGroupQuotaSnapshot,
  failureLimitId: string | undefined,
  previousReset: number | null,
): boolean {
  const meters = [
    ...(snapshot.meters ?? []),
    ...(snapshot.placementMeters ?? []),
    ...(snapshot.modelScopedMeters ?? []).map(({ meter }) => meter),
  ];
  // One rule: a read proves recovery only from windows it can read, and an unreadable window never
  // proves anything.
  // - A failure that named its limit (and a read whose windows carry limit ids) ends only when that
  //   window is readable and has room; other unreadable windows do not block. While the named window
  //   stays unreadable the account stays held (rereadHeldMembers logs that as its own outcome).
  // - A failure that named no limit, or a read whose windows carry no limit ids at all, ends when
  //   every window the read can read has room; an unreadable window does not block.
  const usageMeters = meters.filter(isQuotaMeter);
  const readable = usageMeters.filter(isReadableMeter);
  if (failureLimitId && meters.some((meter) => meter.providerLimitId?.trim())) {
    const matching = readable.filter((meter) => meter.providerLimitId === failureLimitId);
    return metersProveRemainingQuota(matching);
  }
  return metersProveRemainingQuota(readable) && readable.every((meter) => (!failureLimitId || previousReset === null || (meter.resetAtMs !== null && meter.resetAtMs > previousReset)));
}

/** Whether a read can read the failure's named window (rereadHeldMembers reports why a hold stays). */
export function quotaSnapshotReadsLimitWindow(snapshot: ConnectedServiceAuthGroupQuotaSnapshot, limitId: string): boolean {
  return [
    ...(snapshot.meters ?? []),
    ...(snapshot.placementMeters ?? []),
    ...(snapshot.modelScopedMeters ?? []).map(({ meter }) => meter),
  ].some((meter) => isQuotaMeter(meter) && meter.providerLimitId === limitId && isReadableMeter(meter));
}

/** A window the read could read: reported reliable and with a remaining share. */
function isReadableMeter(meter: Readonly<{ reliable?: boolean; remainingPct: number | null }>): boolean {
  return meter.reliable !== false && typeof meter.remainingPct === 'number' && Number.isFinite(meter.remainingPct);
}

function reconcileMemberRuntimeStateWithQuotaEvidence(params: Readonly<{
  state: ConnectedServiceAuthGroupMemberRuntimeState | null;
  quotaSnapshot: ConnectedServiceAuthGroupQuotaSnapshot;
  quotaFreshnessMs: number;
  policy: ConnectedServiceAuthGroupPolicyV1;
  nowMs: number;
}>): ConnectedServiceAuthGroupMemberRuntimeState | null {
  const state = params.state;
  const quotaSnapshot = params.quotaSnapshot;
  const lastObservedAtMs = numberOrNull(state?.lastObservedAtMs);
  if (!state || !isConnectedServiceQuotaObservationFresh({
    observedAtMs: quotaSnapshot.capturedAtMs,
    nowMs: params.nowMs,
    maxAgeMs: params.quotaFreshnessMs,
  })) return state;
  if (lastObservedAtMs !== null && compareConnectedServiceQuotaObservationRecency({
    existingObservedAtMs: lastObservedAtMs,
    incomingObservedAtMs: quotaSnapshot.capturedAtMs,
    nowMs: params.nowMs,
  }) !== 'incoming_newer') return state;
  if (quotaSnapshot.planUnavailable || resolveConnectedServiceAuthGroupSnapshotEligibilityBlocker(quotaSnapshot, params.nowMs)) return state;
  // An aggregate balance cannot establish that the runner's individual limit has reset.
  if (quotaSnapshot.aggregateOnly && params.policy.honorProviderResetsAt
    && state.lastFailureKind === 'usage_limit' && (state.quotaExhaustedUntilMs ?? 0) > params.nowMs
    && (state.providerResetsAtMs ?? 0) > params.nowMs) return state;
  // A probe must itself follow the existing limiter cooldown. Waiting until later cannot
  // turn a potentially lagging observation captured just after a failure into new proof.
  if (state.lastFailureKind === 'usage_limit' && lastObservedAtMs !== null
    && lastObservedAtMs <= params.nowMs
    && quotaSnapshot.capturedAtMs < lastObservedAtMs + params.policy.cooldownMs) return state;

  let changed = false;
  const next: {
    -readonly [Key in keyof ConnectedServiceAuthGroupMemberRuntimeState]: ConnectedServiceAuthGroupMemberRuntimeState[Key];
  } = { ...state };

  const quotaUsable = state.lastFailureKind === 'usage_limit'
    ? windowsProveQuotaRecovery(quotaSnapshot, state.lastFailureProviderLimitId?.trim(), numberOrNull(state.providerResetsAtMs))
    : (state.lastFailureKind == null || (state.lastFailureKind === 'rate_limit' && state.quotaExhaustedUntilMs != null))
      && (state.quotaExhaustedUntilMs == null || quotaSnapshot.capturedAtMs >= state.quotaExhaustedUntilMs)
      && snapshotProvesQuotaUsable(quotaSnapshot);
  if (
    quotaUsable
    && (state.lastFailureKind == null || state.lastFailureKind === 'usage_limit')
    && (
      numberOrNull(state.cooldownStartedAtMs) !== null
      || numberOrNull(state.cooldownUntilMs) !== null
      || numberOrNull(state.exhaustedUntilMs) !== null
    )
  ) {
    delete next.cooldownStartedAtMs;
    delete next.cooldownUntilMs;
    delete next.exhaustedUntilMs;
    changed = true;
  }

  if (quotaUsable && (numberOrNull(state.quotaExhaustedUntilMs) !== null || state.lastFailureKind === 'usage_limit')) {
    delete next.quotaExhaustedUntilMs;
    delete next.providerResetsAtMs;
    if (state.lastFailureKind === 'usage_limit') {
      delete next.lastFailureKind;
      delete next.lastFailureProviderLimitId;
    }
    changed = true;
  }

  const rateUsable = (
    state.lastFailureKind === 'rate_limit'
    || (state.lastFailureKind === 'usage_limit' && state.rateLimitedUntilMs != null)
    || state.lastFailureKind === undefined
    || state.lastFailureKind === null
  ) && snapshotProvesRateLimitUsable(quotaSnapshot);
  if (rateUsable && (numberOrNull(state.rateLimitedUntilMs) !== null || state.lastFailureKind === 'rate_limit')) {
    delete next.rateLimitedUntilMs;
    if (state.lastFailureKind !== 'usage_limit') delete next.providerResetsAtMs;
    if (state.lastFailureKind === 'rate_limit') {
      delete next.lastFailureKind;
      delete next.lastFailureProviderLimitId;
    }
    changed = true;
  }

  // A later credential-bound probe needs the observation time of a remaining authentication failure.
  if (state.lastFailureKind && !next.lastFailureKind && !hasAuthenticationFailure(next)) {
    delete next.lastObservedAtMs;
  }
  return changed ? next : state;
}

function readNonNegativeNumber(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return null;
  return Math.trunc(value);
}

function resolveLimiterRetryAtMs(retryAtMs: number | null, existingRetryAtMs: number | null): number | null {
  if (retryAtMs === null) return existingRetryAtMs;
  if (existingRetryAtMs === null) return retryAtMs;
  return Math.max(retryAtMs, existingRetryAtMs);
}

function resolveProviderResetAtMs(input: Readonly<{
  resetAtMs?: number | null;
  existingResetAtMs: number | null;
}>): number | null {
  const resetAtMs = numberOrNull(input.resetAtMs);
  if (resetAtMs === null) return input.existingResetAtMs;
  if (input.existingResetAtMs === null) return resetAtMs;
  return Math.max(resetAtMs, input.existingResetAtMs);
}

function resolveAuthFailureRetryAtMs(input: Readonly<{
  policy: ConnectedServiceAuthGroupPolicyV1;
  retryAtMs: number | null;
  observedAtMs: number;
}>): number | null {
  if (input.retryAtMs !== null) return input.retryAtMs;
  const cooldownMs = readNonNegativeNumber(input.policy.cooldownMs);
  return cooldownMs === null ? null : input.observedAtMs + cooldownMs;
}

export const CONNECTED_SERVICE_MODEL_ENTITLEMENT_COOLDOWN_MS = 24 * 60 * 60 * 1000;

function resolvePlanInvalidRetryAtMs(retryAtMs: number | null, observedAtMs: number): number {
  return Math.max(retryAtMs ?? 0, observedAtMs + CONNECTED_SERVICE_MODEL_ENTITLEMENT_COOLDOWN_MS);
}

/** The recorded failure kind of a usage limit that limits one model on the account (a spent Fable week). */
export const MODEL_SCOPED_USAGE_LIMIT_FAILURE_KIND = 'model_usage_limit';

/**
 * The limit that the latest observation names. A provider can report one rejection twice, and only one
 * report names the limit, in either order. An unnamed observation takes the name from the other report
 * when both declare the same reset, which identifies one rejection; otherwise its limit stays unknown.
 */
function resolveLastFailureProviderLimitId(input: Readonly<{
  existing: ConnectedServiceAuthGroupMemberRuntimeState;
  existingIsLatest: boolean;
  reason: string;
  providerLimitId: string | null;
  providerResetsAtMs: number | null;
}>): string | null {
  const existingLimitId = input.existing.lastFailureProviderLimitId?.trim() || null;
  const latestLimitId = input.existingIsLatest ? existingLimitId : input.providerLimitId;
  if (latestLimitId) return latestLimitId;
  const describesSameRejection = input.existing.lastFailureKind === input.reason
    && input.providerResetsAtMs !== null
    && input.providerResetsAtMs === numberOrNull(input.existing.providerResetsAtMs);
  return describesSameRejection ? existingLimitId ?? input.providerLimitId : null;
}

export function buildObservedFailureMemberRuntimeState(input: Readonly<{
  existing: ConnectedServiceAuthGroupMemberRuntimeState | null;
  policy: ConnectedServiceAuthGroupPolicyV1;
  reason: string;
  limitCategory?: string | null;
  quotaScope?: string | null;
  providerLimitId?: string | null;
  retryAtMs: number | null;
  /** Provider-declared hard-limit reset, kept separate from transient retry timing. */
  providerResetsAtMs?: number | null;
  planType: string | null | undefined;
  observedAtMs: number;
}>): ConnectedServiceAuthGroupMemberRuntimeState {
  const existing = input.existing ?? {};
  const newerObservation = (existing.lastObservedAtMs ?? -1) > input.observedAtMs;
  const isLimitFailure = input.reason === 'usage_limit' || input.reason === 'rate_limit';
  const lastFailureProviderLimitId = resolveLastFailureProviderLimitId({
    existing,
    existingIsLatest: newerObservation,
    reason: input.reason,
    providerLimitId: isLimitFailure ? input.providerLimitId?.trim() || null : null,
    providerResetsAtMs: numberOrNull(input.providerResetsAtMs),
  });
  const state: ConnectedServiceAuthGroupMemberRuntimeState = {
    ...(existing.cooldownUntilMs === undefined ? {} : { cooldownUntilMs: existing.cooldownUntilMs }),
    ...(existing.exhaustedUntilMs === undefined ? {} : { exhaustedUntilMs: existing.exhaustedUntilMs }),
    ...(existing.quotaExhaustedUntilMs === undefined ? {} : { quotaExhaustedUntilMs: existing.quotaExhaustedUntilMs }),
    ...(existing.providerResetsAtMs === undefined ? {} : { providerResetsAtMs: existing.providerResetsAtMs }),
    ...(existing.rateLimitedUntilMs === undefined ? {} : { rateLimitedUntilMs: existing.rateLimitedUntilMs }),
    ...(existing.capacityLimitedUntilMs === undefined ? {} : { capacityLimitedUntilMs: existing.capacityLimitedUntilMs }),
    ...(existing.authInvalidUntilMs === undefined ? {} : { authInvalidUntilMs: existing.authInvalidUntilMs }),
    ...(existing.planUnavailableUntilMs === undefined ? {} : { planUnavailableUntilMs: existing.planUnavailableUntilMs }),
    ...(existing.modelUnavailableUntilMsByModelId === undefined ? {} : { modelUnavailableUntilMsByModelId: existing.modelUnavailableUntilMsByModelId }),
    ...(existing.validationBlockedUntilMs === undefined ? {} : { validationBlockedUntilMs: existing.validationBlockedUntilMs }),
    ...(existing.autoDisabledReason === undefined ? {} : { autoDisabledReason: existing.autoDisabledReason }),
    ...(existing.lastFailureCode === undefined ? {} : { lastFailureCode: existing.lastFailureCode }),
    ...(lastFailureProviderLimitId === null ? {} : { lastFailureProviderLimitId }),
    ...(newerObservation ? {
      lastFailureKind: existing.lastFailureKind,
      lastObservedAtMs: existing.lastObservedAtMs,
      ...(existing.lastObservedPlanType === undefined ? {} : { lastObservedPlanType: existing.lastObservedPlanType }),
    } : {
      lastFailureKind: input.reason,
      lastObservedAtMs: input.observedAtMs,
      ...(input.planType ? { lastObservedPlanType: input.planType } : {}),
    }),
  };
  const providerLimitId = input.providerLimitId?.trim();
  if (
    input.limitCategory === 'plan_invalid'
    && input.quotaScope === 'model'
    && providerLimitId
  ) {
    return {
      ...state,
      lastFailureCode: 'model_not_entitled',
      modelUnavailableUntilMsByModelId: {
        ...existing.modelUnavailableUntilMsByModelId,
        [providerLimitId]: Math.max(
          resolvePlanInvalidRetryAtMs(input.retryAtMs, input.observedAtMs),
          newerObservation ? existing.modelUnavailableUntilMsByModelId?.[providerLimitId] ?? 0 : 0,
        ),
      },
      ...(input.policy.autoDisablePlanInvalidAccounts === true
        ? { autoDisabledReason: 'model_not_entitled' as const }
        : {}),
    };
  }
  // A model-scoped usage limit (Claude's Fable weekly window) limits only that model's sessions
  // (quotas/modelScopedQuota.ts): it never marks the whole account exhausted, so the account stays
  // eligible for sessions of every other model. It blocks its own model on this account until the
  // limit resets, so a redraw avoids the account before its meter is read again (#130 read,
  // follow-up 2). A limit whose name names no known model is treated as account-wide below.
  const limitedModelFamily = input.reason === 'usage_limit' && input.quotaScope === 'model' && providerLimitId
    ? resolveKnownModelFamily(providerLimitId)
    : null;
  if (limitedModelFamily !== null) {
    const untilMs = resolveLimiterRetryAtMs(
      input.providerResetsAtMs ?? input.retryAtMs,
      numberOrNull(existing.modelUnavailableUntilMsByModelId?.[limitedModelFamily]),
    );
    // Its failure kind names the model scope, so the account-wide recent-limiter cooldown (which
    // reads `usage_limit`) does not keep every other model off the account either.
    const modelScopedState = newerObservation ? state : { ...state, lastFailureKind: MODEL_SCOPED_USAGE_LIMIT_FAILURE_KIND };
    return untilMs === null ? modelScopedState : {
      ...modelScopedState,
      modelUnavailableUntilMsByModelId: { ...existing.modelUnavailableUntilMsByModelId, [limitedModelFamily]: untilMs },
    };
  }
  if (input.reason === 'plan' || (input.reason === 'permission_denied' && input.limitCategory === 'plan_invalid')) {
    return {
      ...state,
      planUnavailableUntilMs: resolveLimiterRetryAtMs(
        resolvePlanInvalidRetryAtMs(input.retryAtMs, input.observedAtMs),
        newerObservation ? numberOrNull(existing.planUnavailableUntilMs) : null,
      ),
    };
  }
  switch (input.reason) {
    case 'usage_limit': {
      const quotaExhaustedUntilMs = resolveLimiterRetryAtMs(input.retryAtMs, numberOrNull(existing.quotaExhaustedUntilMs));
      // The aggregate window may end much later than the individual limit.
      // Only a previous failure can extend the runner's countdown in that case.
      const { providerResetsAtMs: previousReset, ...usageState } = state;
      const providerResetsAtMs = resolveProviderResetAtMs({
        resetAtMs: input.providerResetsAtMs,
        existingResetAtMs: existing.quotaSnapshot?.aggregateOnly && existing.lastFailureKind !== 'usage_limit'
          ? null : numberOrNull(previousReset),
      });
      return {
        ...usageState,
        ...(quotaExhaustedUntilMs === null ? {} : { quotaExhaustedUntilMs }),
        ...(providerResetsAtMs === null ? {} : { providerResetsAtMs }),
      };
    }
    case 'rate_limit': {
      const rateLimitedUntilMs = resolveLimiterRetryAtMs(input.retryAtMs, numberOrNull(existing.rateLimitedUntilMs));
      const providerResetsAtMs = resolveProviderResetAtMs({ resetAtMs: input.providerResetsAtMs, existingResetAtMs: numberOrNull(existing.providerResetsAtMs) });
      return {
        ...state,
        ...(rateLimitedUntilMs === null ? {} : { rateLimitedUntilMs }),
        ...(providerResetsAtMs === null ? {} : { providerResetsAtMs }),
      };
    }
    case 'capacity':
      return { ...state, capacityLimitedUntilMs: resolveLimiterRetryAtMs(input.retryAtMs, numberOrNull(existing.capacityLimitedUntilMs)) };
    case 'auth_expired':
    case 'auth_failed':
    case 'refresh_failed':
    case 'account_disabled':
      return {
        ...state,
        credentialHealthStatus: 'needs_reauth',
        authInvalidUntilMs: resolveAuthFailureRetryAtMs({
          policy: input.policy,
          retryAtMs: input.retryAtMs,
          observedAtMs: input.observedAtMs,
        }),
      };
    case 'validation':
      return { ...state, validationBlockedUntilMs: input.retryAtMs };
    default:
      return state;
  }
}
