import type { ConnectedServiceAuthGroupV1, ConnectedServiceCredentialHealthStatusV1 } from '@happier-dev/protocol';
import {
  CONNECTED_SERVICE_MANUAL_OVERRIDABLE_RUNTIME_BLOCKER_KEYS,
  ConnectedServiceAuthGroupMemberStateV1Schema,
} from '@happier-dev/protocol';

import { ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore } from '../quotas/ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore';
import {
  DEFAULT_CONNECTED_SERVICE_AUTH_GROUP_POLICY_V1,
  type ConnectedServiceAuthGroupMemberRuntimeState,
  type ConnectedServiceAuthGroupPolicyV1,
} from '../selection/selectConnectedServiceAuthGroupCandidate';
import type { ConnectedServiceAuthGroupSwitchState } from './ConnectedServiceAuthGroupSwitchCoordinator';
import type { ConnectedServiceMemberHoldView } from '../holds/connectedServiceMemberHolds';

export function normalizeConnectedServiceAuthGroupPolicy(value: ConnectedServiceAuthGroupV1['policy']): ConnectedServiceAuthGroupPolicyV1 {
  return {
    ...DEFAULT_CONNECTED_SERVICE_AUTH_GROUP_POLICY_V1,
    ...value,
    switchOn: {
      ...DEFAULT_CONNECTED_SERVICE_AUTH_GROUP_POLICY_V1.switchOn,
      ...value.switchOn,
    },
  };
}

function readRecord(value: unknown): Record<string, unknown> | null {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

function readNonNegativeNumber(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return null;
  return Math.trunc(value);
}

function readCredentialHealthStatus(value: unknown): ConnectedServiceCredentialHealthStatusV1 | null {
  return value === 'connected' || value === 'refreshing' || value === 'needs_reauth' || value === 'refresh_failed_retryable'
    ? value
    : null;
}

function readString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function mergePersistedMemberRuntimeState(
  runtimeState: ConnectedServiceAuthGroupMemberRuntimeState | null,
  persistedState: unknown,
): ConnectedServiceAuthGroupMemberRuntimeState {
  const record = readRecord(persistedState);
  if (!record) return runtimeState ?? {};
  // Parse each persisted field on its own so one malformed sibling cannot discard another.
  const parsed = ConnectedServiceAuthGroupMemberStateV1Schema.safeParse({lastObservedPlanType: record.lastObservedPlanType});
  const modelState = ConnectedServiceAuthGroupMemberStateV1Schema.safeParse({
    modelUnavailableUntilMsByModelId: record.modelUnavailableUntilMsByModelId,
  });
  const modelUnavailableUntilMsByModelId = modelState.success
    ? modelState.data.modelUnavailableUntilMsByModelId
    : undefined;
  const autoDisabledState = ConnectedServiceAuthGroupMemberStateV1Schema.safeParse({
    autoDisabledReason: record.autoDisabledReason,
  });
  const autoDisabledReason = autoDisabledState.success
    ? autoDisabledState.data.autoDisabledReason
    : undefined;
  const persistedLastFailureKind = readString(record.lastFailureKind);
  const persistedProviderResetsAtMs = readNonNegativeNumber(record.providerResetsAtMs);
  // An aggregate window cannot supply a missing countdown for an individual usage limit.
  const runtimeProviderResetsAtMs = persistedLastFailureKind === 'usage_limit' && runtimeState?.quotaSnapshot?.aggregateOnly
    ? null
    : readNonNegativeNumber(runtimeState?.providerResetsAtMs);
  const persistedResetDescribesLimiterFailure = persistedProviderResetsAtMs !== null && (
    persistedLastFailureKind === 'usage_limit'
    || persistedLastFailureKind === 'rate_limit'
    || persistedLastFailureKind === 'capacity'
    || readNonNegativeNumber(record.exhaustedUntilMs) !== null
    || readNonNegativeNumber(record.quotaExhaustedUntilMs) !== null
    || readNonNegativeNumber(record.rateLimitedUntilMs) !== null
    || readNonNegativeNumber(record.capacityLimitedUntilMs) !== null
    || readNonNegativeNumber(record.cooldownUntilMs) !== null
  );
  const providerResetsAtMs = persistedResetDescribesLimiterFailure
    ? persistedProviderResetsAtMs
    : persistedProviderResetsAtMs !== null
      && (runtimeProviderResetsAtMs === null || persistedProviderResetsAtMs > runtimeProviderResetsAtMs)
      ? persistedProviderResetsAtMs
      : runtimeProviderResetsAtMs;
  return {
    ...(runtimeState ?? {}),
    ...(modelUnavailableUntilMsByModelId === undefined ? {} : { modelUnavailableUntilMsByModelId }),
    ...(readCredentialHealthStatus(record.credentialHealthStatus) ? { credentialHealthStatus: readCredentialHealthStatus(record.credentialHealthStatus) } : {}),
    cooldownUntilMs: readNonNegativeNumber(record.cooldownUntilMs),
    exhaustedUntilMs: readNonNegativeNumber(record.exhaustedUntilMs),
    quotaExhaustedUntilMs: readNonNegativeNumber(record.quotaExhaustedUntilMs),
    rateLimitedUntilMs: readNonNegativeNumber(record.rateLimitedUntilMs),
    capacityLimitedUntilMs: readNonNegativeNumber(record.capacityLimitedUntilMs),
    authInvalidUntilMs: readNonNegativeNumber(record.authInvalidUntilMs),
    planUnavailableUntilMs: readNonNegativeNumber(record.planUnavailableUntilMs),
    ...(autoDisabledReason ? { autoDisabledReason } : {}),
    lastFailureCode: readString(record.lastFailureCode),
    lastFailureProviderLimitId: readString(record.lastFailureProviderLimitId),
    validationBlockedUntilMs: readNonNegativeNumber(record.validationBlockedUntilMs),
    providerResetsAtMs,
    lastFailureKind: persistedLastFailureKind,
    lastObservedAtMs: readNonNegativeNumber(record.lastObservedAtMs),
    ...(parsed.success && parsed.data.lastObservedPlanType !== undefined
      ? { lastObservedPlanType: parsed.data.lastObservedPlanType } : {}),
  };
}

const USER_OVERRIDABLE_LIMITER_FAILURE_KINDS: ReadonlySet<string> = new Set(['usage_limit', 'rate_limit']);

/**
 * The user's explicit selection of the active member (`lastSwitchReason: 'manual'`) wins over limiter
 * cooldowns remembered before it, such as a provider "resets in" message preceding a plan upgrade.
 * A limiter failure observed after the selection is newer evidence and applies again. Other members
 * keep their cooldowns, so automatic rotation never moves onto a truly exhausted account.
 */
export function applyConnectedServiceAuthGroupUserSelectedActiveMember(
  state: ConnectedServiceAuthGroupSwitchState,
): ConnectedServiceAuthGroupSwitchState {
  const profileId = readString(state.activeProfileId);
  const selectedAtMs = readNonNegativeNumber(state.lastSwitchAt);
  if (state.lastSwitchReason !== 'manual' || !profileId || selectedAtMs === null) return state;
  const memberState = state.memberStatesByProfileId.get(profileId);
  if (!memberState) return state;
  const failureObservedAtMs = readNonNegativeNumber(memberState.lastObservedAtMs);
  if (failureObservedAtMs !== null && failureObservedAtMs > selectedAtMs) return state;

  const next: {
    -readonly [Key in keyof ConnectedServiceAuthGroupMemberRuntimeState]: ConnectedServiceAuthGroupMemberRuntimeState[Key];
  } = { ...memberState };
  const overriddenRetryAtValues: number[] = [];
  for (const key of [...CONNECTED_SERVICE_MANUAL_OVERRIDABLE_RUNTIME_BLOCKER_KEYS, 'cooldownStartedAtMs'] as const) {
    const value = readNonNegativeNumber(next[key]);
    if (value === null) continue;
    if (key !== 'cooldownStartedAtMs') overriddenRetryAtValues.push(value);
    delete next[key];
  }
  if (next.lastFailureKind && USER_OVERRIDABLE_LIMITER_FAILURE_KINDS.has(next.lastFailureKind)) {
    delete next.lastFailureKind;
    delete next.lastFailureProviderLimitId;
  }
  const memberStatesByProfileId = new Map(state.memberStatesByProfileId);
  memberStatesByProfileId.set(profileId, next);
  return {
    ...state,
    memberStatesByProfileId,
    userSelectedActiveProfile: {
      profileId,
      overriddenRetryAtMs: overriddenRetryAtValues.length > 0 ? Math.max(...overriddenRetryAtValues) : null,
    },
  };
}

export function buildConnectedServiceAuthGroupSwitchState(input: Readonly<{
  group: ConnectedServiceAuthGroupV1;
  runtimeQuotaSnapshots: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore;
  nowMs: number;
  memberHolds: ConnectedServiceMemberHoldView;
}>): ConnectedServiceAuthGroupSwitchState {
  const runtimeMemberStates = input.runtimeQuotaSnapshots.buildMemberStates({
    serviceId: input.group.serviceId,
    groupId: input.group.groupId,
    capturedAtMs: input.nowMs,
    quotaLimitSelection: input.group.policy.quotaLimitSelection,
  });
  return buildConnectedServiceAuthGroupSwitchStateFromMemberRuntimeStates({
    group: input.group,
    runtimeMemberStates,
    memberHolds: input.memberHolds,
  });
}

export function buildConnectedServiceAuthGroupSwitchStateFromPersistedMemberState(input: Readonly<{
  group: ConnectedServiceAuthGroupV1;
  memberHolds: ConnectedServiceMemberHoldView;
}>): ConnectedServiceAuthGroupSwitchState {
  return buildConnectedServiceAuthGroupSwitchStateFromMemberRuntimeStates({
    group: input.group,
    runtimeMemberStates: new Map(),
    memberHolds: input.memberHolds,
  });
}

function buildConnectedServiceAuthGroupSwitchStateFromMemberRuntimeStates(input: Readonly<{
  group: ConnectedServiceAuthGroupV1;
  runtimeMemberStates: ReadonlyMap<string, ConnectedServiceAuthGroupMemberRuntimeState>;
  memberHolds: ConnectedServiceMemberHoldView;
}>): ConnectedServiceAuthGroupSwitchState {
  const memberStatesByProfileId = new Map<string, ConnectedServiceAuthGroupMemberRuntimeState>();
  for (const member of input.group.members) {
    memberStatesByProfileId.set(
      member.profileId,
      mergePersistedMemberRuntimeState(input.runtimeMemberStates.get(member.profileId) ?? null, member.state),
    );
  }

  return applyConnectedServiceAuthGroupUserSelectedActiveMember({
    serviceId: input.group.serviceId,
    groupId: input.group.groupId,
    activeProfileId: input.group.activeProfileId,
    lastSwitchReason: input.group.state.lastSwitchReason,
    lastSwitchAt: input.group.state.lastSwitchAt,
    generation: input.group.generation,
    runtimeStateRevision: input.group.runtimeStateRevision,
    policy: normalizeConnectedServiceAuthGroupPolicy(input.group.policy),
    members: input.group.members.map((member) => ({
      profileId: member.profileId,
      priority: member.priority,
      enabled: member.enabled,
      createdAtMs: member.createdAt,
    })),
    memberStatesByProfileId,
    memberHolds: input.memberHolds,
  });
}
