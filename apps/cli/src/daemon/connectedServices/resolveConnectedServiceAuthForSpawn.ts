import { requiredSubscriptionWindow } from './descriptors/connectedAccountDescriptors';
import {
  ConnectedServiceCredentialRevisionV1Schema,
  isPerSessionConnectedServiceAuthGroupStrategy,
  type AccountSettings,
  type ConnectedServiceAuthGroupV1,
  type ConnectedServiceCredentialRecordV1,
  type ConnectedServiceCredentialRevisionV1,
  type ConnectedServiceGroupMaterializedAssignmentV1,
  type ConnectedServiceGroupMemberAssignmentV1,
  type ConnectedServiceId,
  type ConnectedServiceMaterializationIdentityV1,
} from '@happier-dev/protocol';

import type { CatalogAgentId } from '@/backends/types';
import { logger } from '@/ui/logger';
import { resolveConnectedServiceCredentialLifecycleDescriptor } from '@/backends/catalog';
import type { ApiClient } from '@/api/api';
import type { Credentials } from '@/persistence';
import { bindConnectedServicesToProviderPools } from './accountGroups/providerPool/providerPool';

import {
  parseConnectedServiceBindingSelections,
  resolvePerSessionTargetProfileId,
  type ConnectedServiceBindingSelection,
  type ConnectedServicesBindingsV1,
} from './parseConnectedServicesBindings';
import {
  ConnectedServiceCredentialResolutionError,
  resolveConnectedServiceCredentialsWithRevisions,
} from '@/cloud/connectedServices/resolveConnectedServiceCredentials';
import {
  materializeConnectedServicesForSpawn,
  type ConnectedServiceResolvedSelection,
} from './materialize/materializeConnectedServicesForSpawn';
import { createConnectedServiceGroupMutationCurrentnessValidator } from './credentials/createConnectedServiceGroupMutationCurrentnessValidator';
import {
  collectBlockingConnectedServicesMaterializationDiagnostics,
  type ConnectedServicesMaterializationDiagnostic,
  type ConnectedServicesMaterializeResult,
} from './materialize/providerMaterializerTypes';
import { resolveConnectedServiceTargetMaterializedRoot } from './materialize/resolveConnectedServiceTargetMaterializedRoot';
import {
  ConnectedServiceSpawnContinuationIdentityError,
  connectedServiceSpawnNativeSourceAuthority,
  type ConnectedServiceSpawnNativeSource,
} from './connectedServiceSpawnNativeSource';
import type { ConnectedServiceCredentialRefreshResult } from './refresh/ConnectedServiceRefreshCoordinator';
import { ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore } from './accountGroups/quotas/ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore';
import { scopeConnectedServiceAuthGroupQuotaSnapshotToModels } from './accountGroups/quotas/modelScopedQuota';
import { isConnectedServiceAuthGroupQuotaSnapshotExhausted } from './accountGroups/quotas/quotaUsability';
import type { RuntimeAccountIdentitySelectionInput } from './quotas/identity/runtimeAccountIdentityTypes';
import {
  reconcileMemberRuntimeStateWithFreshQuotaEvidence,
  hasSpentUsageWindowAwaitingReset,
  selectConnectedServiceAuthGroupCandidate,
} from './accountGroups/selection/selectConnectedServiceAuthGroupCandidate';
import { resolveConnectedServiceAuthGroupPreTurnQuotaProbeProfileIds } from './accountGroups/selection/resolveConnectedServiceAuthGroupPreTurnQuotaProbeProfileIds';
import { buildGroupQuotaStateForSelection, buildPerSessionGroupSwitchState } from './accountGroups/perSession/buildPerSessionGroupSwitchState';
import { readConnectedServiceProfileCredentialHealth } from './accountGroups/switching/profileCredentialHealth';
import {
  buildConnectedServiceAuthGroupSwitchStateFromPersistedMemberState,
} from './accountGroups/switching/buildConnectedServiceAuthGroupSwitchState';
import {
  buildConnectedServiceAuthGroupSwitchStateFromAccountUsage,
  type AccountUsageStoreForAuthGroupSwitchState,
} from './accountGroups/switching/buildConnectedServiceAuthGroupSwitchStateFromAccountUsage';
import type { ConnectedServiceAuthGroupSwitchState } from './accountGroups/switching/ConnectedServiceAuthGroupSwitchCoordinator';
import { evaluatePredictiveSoftSwitchPolicy } from './accountGroups/switching/predictiveSoftSwitchPolicy';
import type { ConnectedServiceRefreshFailureCategory } from './credentials/lifecycleTypes';
import { persistCredentialHealthForMaterializationFailure } from './refresh/refreshDiagnostics';
import { verifySpawnResumeReachability } from './verifySpawnResumeReachability';
import { DEFAULT_SWITCH_LEASE_TIMEOUT_MS } from './accountGroups/switching/pipeline/switchPipeline';
import {
  ConnectedServicePerSessionSpawnError,
  isPerSessionOwnedTargetUsable,
  resolvePerSessionGroupMemberForSpawn,
  type PerSessionSpawnAssignment,
  type PerSessionSpawnAssignmentDeps,
} from './accountGroups/perSession/resolvePerSessionGroupMemberForSpawn';
import {
  ConnectedServiceGroupMemberHeldForSpawnError,
  readConfiguredConnectedServiceMemberHolds,
  resolveConnectedServiceMemberHoldExclusion,
  type ConnectedServiceMemberHoldView,
} from './accountGroups/holds/connectedServiceMemberHolds';

type ConnectedServiceAuthGroupResponse = Readonly<{
  v?: number;
  serviceId?: string;
  groupId: string;
  activeProfileId?: string | null;
  generation?: number | null;
  policy?: unknown;
  members?: unknown;
}>;

type ConnectedServiceAuthGroupApi = Readonly<{
  getConnectedServiceAuthGroup?: (params: Readonly<{
    serviceId: ConnectedServiceId;
    groupId: string;
  }>) => Promise<ConnectedServiceAuthGroupResponse | null>;
}>;

type ConnectedServiceAuthGroupPreTurnSwitchCoordinator = Readonly<{
  switchBeforeTurn(params: Readonly<{
    requiredModelIds?: readonly string[];
    sessionId?: string;
    serviceId: string;
    groupId: string;
    reason: 'usage_limit' | 'soft_threshold' | 'auth_expired' | 'account_changed' | 'refresh_failed';
    observedProfileId?: string | null;
    deadlineAtMs?: number;
  }>): Promise<Readonly<{
    status: string;
    activeProfileId?: string | null;
    generation?: number;
  }>>;
  switchAfterClassifiedFailure?(params: Readonly<{
    sessionId?: string;
    serviceId: string;
    groupId: string;
    reason: 'refresh_failed';
    observedProfileId?: string | null;
  }>): Promise<Readonly<{
    status: string;
    activeProfileId?: string | null;
    generation?: number;
  }>>;
}>;

type ConnectedServiceSpawnCredentialRefreshErrorKind =
  | 'reconnect_required'
  | 'transient_refresh_failed';

type ConnectedServiceSpawnCredentialRefreshService = Readonly<{
  refreshConnectedServiceCredentialForSpawnPreflight(params: Readonly<{
    serviceId: ConnectedServiceId;
    profileId: string;
    force?: boolean;
  }>): Promise<ConnectedServiceCredentialRefreshResult>;
}>;

type ConnectedServiceAuthGroupPreTurnSwitchResult = Awaited<
  ReturnType<ConnectedServiceAuthGroupPreTurnSwitchCoordinator['switchBeforeTurn']>
>;

type AuthoritativeSpawnSwitchResult =
  | Readonly<{
      kind: 'authoritative';
      activeProfileId: string | null;
      generation: number | null;
    }>
  | Readonly<{ kind: 'requires_group_reread' }>
  | Readonly<{ kind: 'none' }>;

function readAuthoritativeSpawnSwitchResult(
  result: ConnectedServiceAuthGroupPreTurnSwitchResult,
): AuthoritativeSpawnSwitchResult {
  if (
    result.status === 'switched'
    || result.status === 'observed_generation'
    || result.status === 'superseded_after_apply'
  ) {
    return {
      kind: 'authoritative',
      activeProfileId: readProfileId(result.activeProfileId) || null,
      generation: typeof result.generation === 'number' && Number.isFinite(result.generation)
        ? result.generation
        : null,
    };
  }
  if (result.status === 'generation_apply_failed' || result.status === 'predictive_apply_unavailable') {
    return { kind: 'requires_group_reread' };
  }
  return { kind: 'none' };
}

export class ConnectedServiceSpawnAuthGroupAuthorityError extends Error {
  readonly kind: 'resolution_unavailable' | 'resolution_failed' | 'group_missing' | 'quota_proof_unavailable';
  readonly serviceId: ConnectedServiceId;
  readonly groupId: string;

  constructor(params: Readonly<{
    kind: ConnectedServiceSpawnAuthGroupAuthorityError['kind'];
    serviceId: ConnectedServiceId;
    groupId: string;
    cause?: unknown;
  }>) {
    super(`Connected service auth group authority ${params.kind} (${params.serviceId}/${params.groupId})`);
    this.name = 'ConnectedServiceSpawnAuthGroupAuthorityError';
    this.kind = params.kind;
    this.serviceId = params.serviceId;
    this.groupId = params.groupId;
    if (params.cause !== undefined) {
      (this as Error & { cause?: unknown }).cause = params.cause;
    }
  }
}

export class ConnectedServiceSpawnCredentialRefreshError extends Error {
  readonly kind: ConnectedServiceSpawnCredentialRefreshErrorKind;
  readonly serviceId: ConnectedServiceId;
  readonly profileId: string;
  readonly diagnostic: ConnectedServiceCredentialRefreshResult['diagnostic'];

  constructor(params: Readonly<{
    kind: ConnectedServiceSpawnCredentialRefreshErrorKind;
    diagnostic: ConnectedServiceCredentialRefreshResult['diagnostic'];
  }>) {
    super(
      params.kind === 'reconnect_required'
        ? `Connected service credential needs reconnect (${params.diagnostic.serviceId}/${params.diagnostic.profileId})`
        : `Connected service credential refresh failed transiently (${params.diagnostic.serviceId}/${params.diagnostic.profileId})`,
    );
    this.name = 'ConnectedServiceSpawnCredentialRefreshError';
    this.kind = params.kind;
    this.serviceId = params.diagnostic.serviceId;
    this.profileId = params.diagnostic.profileId;
    this.diagnostic = params.diagnostic;
  }
}

/**
 * Thrown by the spawn-path post-materialization resume reachability RE-VERIFY gate (K1 §2) when the
 * resumed session is genuinely unreachable in the REAL materialized target the vendor will read.
 *
 * This is the load-bearing fail-closed: rather than returning a materialized env the vendor would
 * crash resuming ("Pi process exited" by a different door, after the daemon already respawned), the
 * spawn fails BEFORE the vendor launches with a concrete structured reason. `errorCode` reuses the
 * shared continuity vocabulary (`provider_session_state_unavailable_for_resume`) and `failurePhase`
 * is `continuity`, matching the switch-FSM taxonomy so callers/observability can treat both doors
 * identically. No provider knowledge lives here — `agentId` is a typed value.
 */
export class ConnectedServiceSpawnResumeUnreachableError extends Error {
  readonly errorCode = 'provider_session_state_unavailable_for_resume' as const;
  readonly failurePhase = 'continuity' as const;
  readonly agentId: CatalogAgentId;
  readonly vendorResumeId: string;
  readonly cwd: string;
  readonly targetMaterializedRoot: string | null;
  readonly reason: string;

  constructor(params: Readonly<{
    agentId: CatalogAgentId;
    vendorResumeId: string;
    cwd: string;
    targetMaterializedRoot: string | null;
    reason: string;
  }>) {
    super(
      `Connected service resume state unreachable for ${params.agentId} resume '${params.vendorResumeId}' (reason ${params.reason})`,
    );
    this.name = 'ConnectedServiceSpawnResumeUnreachableError';
    this.agentId = params.agentId;
    this.vendorResumeId = params.vendorResumeId;
    this.cwd = params.cwd;
    this.targetMaterializedRoot = params.targetMaterializedRoot;
    this.reason = params.reason;
  }
}

export class ConnectedServiceSpawnMaterializationError extends Error {
  readonly agentId: CatalogAgentId;
  readonly diagnostics: readonly ConnectedServicesMaterializationDiagnostic[];

  constructor(params: Readonly<{
    agentId: CatalogAgentId;
    diagnostics: readonly ConnectedServicesMaterializationDiagnostic[];
  }>) {
    const primary = params.diagnostics[0];
    super(
      primary
        ? `Connected service materialization failed for ${params.agentId} (${primary.code})`
        : `Connected service materialization failed for ${params.agentId}`,
    );
    this.name = 'ConnectedServiceSpawnMaterializationError';
    this.agentId = params.agentId;
    this.diagnostics = params.diagnostics;
  }
}

function readProfileId(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function isReconnectRequiredRefreshCategory(category: ConnectedServiceRefreshFailureCategory | undefined): boolean {
  return category === 'invalid_grant'
    || category === 'invalid_client'
    || category === 'provider_401'
    || category === 'provider_403'
    || category === 'missing_refresh_token';
}

function shouldPreflightRefreshCredential(record: ConnectedServiceCredentialRecordV1): boolean {
  return record.kind === 'oauth'
    && typeof record.expiresAt === 'number'
    && Number.isFinite(record.expiresAt);
}

function assertNoBlockingMaterializationDiagnostics(params: Readonly<{
  agentId: CatalogAgentId;
  diagnostics?: readonly ConnectedServicesMaterializationDiagnostic[];
}>): void {
  const blocking = collectBlockingConnectedServicesMaterializationDiagnostics(params.diagnostics);
  if (blocking.length === 0) return;
  throw new ConnectedServiceSpawnMaterializationError({
    agentId: params.agentId,
    diagnostics: blocking,
  });
}

function assertSpawnCredentialHasNotExpired(record: ConnectedServiceCredentialRecordV1, nowMs: number): void {
  const { expiresAt, serviceId, profileId } = record;
  if (record.kind !== 'oauth' || typeof expiresAt !== 'number' || !Number.isFinite(expiresAt) || expiresAt > nowMs) return;
  throw new ConnectedServiceSpawnCredentialRefreshError({
    kind: 'reconnect_required',
    diagnostic: {
      serviceId, profileId, reason: 'spawn_preflight', status: 'refresh_failed',
      category: 'provider_401', expiresAt, expiryAgeMs: nowMs - expiresAt, refreshWindowMs: 0,
    },
  });
}

async function applySpawnPreflightRefresh(params: Readonly<{
  recordsByServiceId: Map<ConnectedServiceId, ConnectedServiceCredentialRecordV1>;
  credentialRevisionsByServiceId: Map<ConnectedServiceId, ConnectedServiceCredentialRevisionV1 | null>;
  credentialBindings: ReadonlyArray<{ serviceId: ConnectedServiceId; profileId: string }>;
  refreshService: ConnectedServiceSpawnCredentialRefreshService | null;
  /** Read at each credential decision: the refresh and earlier reads are awaited first. */
  clock: () => number;
  readServerCurrentCredential: ReadServerCurrentSpawnCredential;
  forceOauthRefresh: boolean;
}>): Promise<void> {
  for (const binding of params.credentialBindings) {
    const record = params.recordsByServiceId.get(binding.serviceId);
    if (!record || !shouldPreflightRefreshCredential(record)) continue;
    if (!params.refreshService) {
      assertSpawnCredentialHasNotExpired(record, params.clock());
      continue;
    }

    const result = await params.refreshService.refreshConnectedServiceCredentialForSpawnPreflight({
      serviceId: binding.serviceId,
      profileId: binding.profileId,
      ...(params.forceOauthRefresh ? { force: true } : {}),
    });
    const outcome = await resolveSpawnRefreshOutcome({
      binding,
      result,
      current: {
        record,
        credentialRevision: params.credentialRevisionsByServiceId.get(binding.serviceId) ?? null,
      },
      clock: params.clock,
      readServerCurrentCredential: params.readServerCurrentCredential,
    });
    params.recordsByServiceId.set(binding.serviceId, outcome.record);
    params.credentialRevisionsByServiceId.set(binding.serviceId, outcome.credentialRevision);
  }
}

type SpawnCredential = Readonly<{
  record: ConnectedServiceCredentialRecordV1;
  credentialRevision: ConnectedServiceCredentialRevisionV1 | null;
}>;

type SpawnCredentialBinding = Readonly<{ serviceId: ConnectedServiceId; profileId: string }>;

/** Reads the credential the server currently stores for a profile, with its revision. */
type ReadServerCurrentSpawnCredential = (binding: SpawnCredentialBinding) => Promise<SpawnCredential>;

/**
 * Canonical policy for a spawn-context credential refresh outcome — the SINGLE owner consumed by
 * BOTH the spawn preflight and the materialization-time refresh callback. Reconnect-required
 * failures and missing credentials always fail the spawn. TRANSIENT failures (non-reconnect
 * refresh_failed, lease_not_acquired) proceed on the CURRENT record while it is still clock-valid:
 * another refresher owns the rotation, and live application (scheduled loop / SDK callback / home
 * re-read) picks it up — failing here turned refresh-lease contention right after a daemon restart
 * into a user-visible "Failed to resume session" (live incident 2026-07-08 19:39). Expired records
 * still fail the spawn.
 *
 * The coordinator hands a spawn preflight the persisted credential of a rotation still in flight
 * (`adoptCredentialReadyFromInFlightRefresh`), which may have been persisted before the record this
 * spawn read. Unless the `refreshed` revision and the spawn's are both present and equal, each such
 * decision reads the server's current credential and adopts it: the server stores one credential per
 * profile, while revisions are random and a record's `updatedAt` is its writer's clock, so neither
 * orders two revisions. Preflight and the materialization-time refresh each make this decision.
 *
 * An adopted credential that has already expired is refused. The spawn falls back to its current
 * record only while that is unexpired and the server's read has not shown it superseded (a different
 * revision); otherwise the spawn fails. Incident 2026-10-22/23: a deadlocked rotation stayed in
 * flight for hours, and every spawn adopted its credential after it expired, over a newer server
 * record. Expiry is judged by `clock` at each decision, after the awaited reads, not at spawn entry.
 */
async function resolveSpawnRefreshOutcome(params: Readonly<{
  binding: SpawnCredentialBinding;
  result: Awaited<ReturnType<ConnectedServiceSpawnCredentialRefreshService['refreshConnectedServiceCredentialForSpawnPreflight']>>;
  current: SpawnCredential;
  clock: () => number;
  readServerCurrentCredential: ReadServerCurrentSpawnCredential;
}>): Promise<SpawnCredential> {
  const { binding, result, current, clock } = params;
  const record = current.record;
  if (result.status === 'refreshed' && result.credential) {
    const revision = ConnectedServiceCredentialRevisionV1Schema.safeParse(result.credentialRevision);
    const refreshed: SpawnCredential = {
      record: result.credential,
      credentialRevision: revision.success ? revision.data : null,
    };
    const serverRead = refreshed.credentialRevision !== null
      && refreshed.credentialRevision === current.credentialRevision
      ? null
      : await params.readServerCurrentCredential(binding);
    const adopted = serverRead ?? refreshed;
    // The server has replaced the record this spawn read: it is no fallback, however unexpired.
    const currentSuperseded = serverRead !== null && serverRead.credentialRevision !== current.credentialRevision;
    if (adopted.credentialRevision !== refreshed.credentialRevision) {
      logger.warn('[DAEMON RUN] Spawn preflight refused a refreshed connected-service credential the server has superseded', {
        serviceId: binding.serviceId,
        profileId: binding.profileId,
        refreshedCredentialRevision: refreshed.credentialRevision,
        spawnCredentialRevision: current.credentialRevision,
        serverCredentialRevision: adopted.credentialRevision,
      });
    }
    const decidedAtMs = clock();
    if (isRecordStillUsableForSpawn(adopted.record, decidedAtMs)) return adopted;
    const currentUsable = !currentSuperseded && isRecordStillUsableForSpawn(record, clock());
    logger.warn('[DAEMON RUN] Spawn preflight refused an expired refreshed connected-service credential', {
      serviceId: binding.serviceId,
      profileId: binding.profileId,
      refreshedCredentialRevision: adopted.credentialRevision,
      refreshedExpiresAt: adopted.record.expiresAt,
      currentCredentialRevision: current.credentialRevision,
      currentExpiresAt: record.expiresAt,
      decidedAtMs: decidedAtMs,
      outcome: currentUsable
        ? 'using_current_record'
        : currentSuperseded ? 'spawn_failed_current_record_superseded' : 'spawn_failed_current_record_expired',
    });
    if (currentUsable) return current;
    const failedRecord = currentSuperseded ? adopted.record : record;
    throw new ConnectedServiceSpawnCredentialRefreshError({
      kind: 'transient_refresh_failed',
      diagnostic: {
        serviceId: result.diagnostic.serviceId,
        profileId: result.diagnostic.profileId,
        reason: result.diagnostic.reason,
        status: 'refresh_failed',
        expiresAt: failedRecord.expiresAt,
        expiryAgeMs: typeof failedRecord.expiresAt === 'number' ? clock() - failedRecord.expiresAt : null,
        refreshWindowMs: result.diagnostic.refreshWindowMs,
      },
    });
  }
  if (result.status === 'refresh_failed') {
    if (isReconnectRequiredRefreshCategory(result.diagnostic.category)) {
      throw new ConnectedServiceSpawnCredentialRefreshError({
        kind: 'reconnect_required',
        diagnostic: result.diagnostic,
      });
    }
    if (isRecordStillUsableForSpawn(record, clock())) return current;
    throw new ConnectedServiceSpawnCredentialRefreshError({
      kind: 'transient_refresh_failed',
      diagnostic: result.diagnostic,
    });
  }
  if (result.status === 'credential_missing') {
    throw new ConnectedServiceSpawnCredentialRefreshError({
      kind: 'reconnect_required',
      diagnostic: result.diagnostic,
    });
  }
  if (result.status === 'credential_health_unavailable') {
    // The refresh coordinator could not read the selected profile's health; never treat that as
    // healthy, even while the current record is still clock-valid.
    throw new ConnectedServiceSpawnCredentialRefreshError({
      kind: 'transient_refresh_failed',
      diagnostic: result.diagnostic,
    });
  }
  if (result.status === 'lease_not_acquired') {
    if (isRecordStillUsableForSpawn(record, clock())) return current;
    throw new ConnectedServiceSpawnCredentialRefreshError({
      kind: 'transient_refresh_failed',
      diagnostic: result.diagnostic,
    });
  }
  return current;
}

function isRecordStillUsableForSpawn(record: ConnectedServiceCredentialRecordV1, nowMs: number): boolean {
  return typeof record.expiresAt !== 'number'
    || !Number.isFinite(record.expiresAt)
    || record.expiresAt > nowMs;
}

/**
 * Refuses a spawn whose selected credential is known to need reconnecting, or whose profile the
 * server no longer has (deleted after its credential was read). Health is read per selected
 * profile through the exact-profile route, so no other profile of the service is ever read; a
 * server without that route fails the spawn rather than falling back to the service-wide list.
 */
async function assertCredentialHealthAllowsSpawn(params: Readonly<{
  api: Pick<ApiClient, 'readConnectedServiceCredentialHealth'>;
  credentialBindings: ReadonlyArray<{ serviceId: ConnectedServiceId; profileId: string }>;
}>): Promise<void> {
  const selectedProfileKeys = new Set<string>();
  for (const binding of params.credentialBindings) {
    const profileId = String(binding.profileId ?? '').trim();
    if (!profileId) continue;
    const key = JSON.stringify([binding.serviceId, profileId]);
    if (selectedProfileKeys.has(key)) continue;
    selectedProfileKeys.add(key);

    const health = await params.api.readConnectedServiceCredentialHealth({ serviceId: binding.serviceId, profileId });
    if (health.kind === 'not_found') {
      throw new ConnectedServiceSpawnCredentialRefreshError({
        kind: 'reconnect_required',
        diagnostic: {
          serviceId: binding.serviceId,
          profileId,
          reason: 'spawn_preflight',
          status: 'credential_missing',
          expiresAt: null,
          expiryAgeMs: null,
          refreshWindowMs: 0,
        },
      });
    }
    if (health.status !== 'needs_reauth') continue;
    throw new ConnectedServiceSpawnCredentialRefreshError({
      kind: 'reconnect_required',
      diagnostic: {
        serviceId: binding.serviceId,
        profileId,
        reason: 'spawn_preflight',
        status: 'refresh_failed',
        category: 'invalid_grant',
        expiresAt: null,
        expiryAgeMs: null,
        refreshWindowMs: 0,
      },
    });
  }
}

function isFullAuthGroup(value: ConnectedServiceAuthGroupResponse): value is ConnectedServiceAuthGroupV1 {
  return value.v === 1
    && typeof value.serviceId === 'string'
    && Array.isArray((value as { members?: unknown }).members)
    && typeof value.generation === 'number'
    && Number.isFinite(value.generation)
    && typeof value.policy === 'object'
    && value.policy !== null;
}

function isActiveGroupProfileUsageExhausted(
  state: ConnectedServiceAuthGroupSwitchState,
  nowMs: number,
  quotaFreshnessMs: number,
  modelIds: readonly string[],
): boolean {
  const rememberedState = state.activeProfileId
    ? state.memberStatesByProfileId.get(state.activeProfileId) ?? null
    : null;
  if (requiredSubscriptionWindow(state) && rememberedState?.quotaSnapshot && hasSpentUsageWindowAwaitingReset(
    scopeConnectedServiceAuthGroupQuotaSnapshotToModels(rememberedState.quotaSnapshot, modelIds), nowMs,
  )) return true;
  // A fresh snapshot newer than a remembered limiter failure that shows headroom (for example after
  // a plan upgrade) clears that cooldown through the same evidence owner candidate selection uses.
  const activeState = reconcileMemberRuntimeStateWithFreshQuotaEvidence({
    state: rememberedState,
    quotaSnapshot: rememberedState?.quotaSnapshot ?? null,
    quotaFreshnessMs,
    policy: state.policy,
    nowMs,
  });
  // Quota evidence goes through the canonical usability owner, so an account still served by
  // provider credits is not treated as a hard limit; recorded provider limit failures stay authoritative.
  return (activeState?.quotaSnapshot ? isConnectedServiceAuthGroupQuotaSnapshotExhausted(activeState.quotaSnapshot) : false)
    || (typeof activeState?.quotaExhaustedUntilMs === 'number' && activeState.quotaExhaustedUntilMs > nowMs)
    || (typeof activeState?.rateLimitedUntilMs === 'number' && activeState.rateLimitedUntilMs > nowMs);
}

function buildSpawnSwitchState(params: Readonly<{
  group: ConnectedServiceAuthGroupV1;
  accountUsageStore: AccountUsageStoreForAuthGroupSwitchState | null;
  runtimeQuotaSnapshots: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore | null;
  nowMs: number;
  memberHolds: ConnectedServiceMemberHoldView;
}>): ConnectedServiceAuthGroupSwitchState | null {
  if (params.accountUsageStore) {
    // CLOSE-11 contract: only an explicitly SOURCE-BACKED account-usage result carries canonical
    // authority; a provisional (cold-store) result degrades to the persisted-member projection.
    const accountUsageSwitchState = buildConnectedServiceAuthGroupSwitchStateFromAccountUsage({
      group: params.group,
      accountUsageStore: params.accountUsageStore,
      memberHolds: params.memberHolds,
    });
    return accountUsageSwitchState.kind === 'source_backed'
      ? accountUsageSwitchState.state
      : buildConnectedServiceAuthGroupSwitchStateFromPersistedMemberState({
        group: params.group,
        memberHolds: params.memberHolds,
      });
  }
  return buildConnectedServiceAuthGroupSwitchStateFromPersistedMemberState({
    group: params.group,
    memberHolds: params.memberHolds,
  });
}

async function resolveAuthoritativeGroupAfterSpawnSwitchResult(params: Readonly<{
  group: ConnectedServiceAuthGroupResponse;
  serviceId: ConnectedServiceId;
  groupId: string;
  api: ConnectedServiceAuthGroupApi;
  result: ConnectedServiceAuthGroupPreTurnSwitchResult;
  switchReason: string;
  userChoice: SpawnUserChoice | null;
}>): Promise<ConnectedServiceAuthGroupResponse | null> {
  if (params.result.status === 'quota_proof_unavailable') {
    if (params.switchReason === 'soft_threshold') return params.group;
    if (params.userChoice) {
      // A user-initiated launch or the user's own pool selection proceeds on the current member;
      // automatic launches keep requiring proof below.
      logger.info('[ConnectedServices] Launching on the current pool member without quota proof by user choice', {
        serviceId: params.serviceId,
        groupId: params.groupId,
        profileId: readProfileId(params.group.activeProfileId),
        userChoice: params.userChoice,
      });
      return params.group;
    }
    // A new spawn has no interrupted-turn recovery to schedule. Preserve its retryable launch
    // rejection; existing sessions consume this same switch result through the durable scheduler.
    throw new ConnectedServiceSpawnAuthGroupAuthorityError({
      kind: 'quota_proof_unavailable', serviceId: params.serviceId, groupId: params.groupId,
    });
  }
  const authoritative = readAuthoritativeSpawnSwitchResult(params.result);
  if (authoritative.kind === 'none') return null;
  if (authoritative.kind === 'authoritative') {
    return {
      ...params.group,
      activeProfileId: authoritative.activeProfileId,
      generation: authoritative.generation ?? params.group.generation,
    };
  }
  if (typeof params.api.getConnectedServiceAuthGroup !== 'function') {
    throw new ConnectedServiceSpawnAuthGroupAuthorityError({
      kind: 'resolution_unavailable',
      serviceId: params.serviceId,
      groupId: params.groupId,
    });
  }
  let currentGroup: ConnectedServiceAuthGroupResponse | null;
  try {
    currentGroup = await params.api.getConnectedServiceAuthGroup({
      serviceId: params.serviceId,
      groupId: params.groupId,
    });
  } catch (cause) {
    throw new ConnectedServiceSpawnAuthGroupAuthorityError({
      kind: 'resolution_failed',
      serviceId: params.serviceId,
      groupId: params.groupId,
      cause,
    });
  }
  if (!currentGroup) {
    throw new ConnectedServiceSpawnAuthGroupAuthorityError({
      kind: 'group_missing',
      serviceId: params.serviceId,
      groupId: params.groupId,
    });
  }
  return currentGroup;
}

type SpawnUserChoice = 'user_request' | 'manual_selection';

async function maybeSelectGroupActiveProfileForSpawn(params: Readonly<{
  requiredModelIds: readonly string[];
  group: ConnectedServiceAuthGroupResponse;
  serviceId: ConnectedServiceId;
  groupId: string;
  api: ConnectedServiceAuthGroupApi;
  accountUsageStore: AccountUsageStoreForAuthGroupSwitchState | null;
  runtimeQuotaSnapshots: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore | null;
  quotaFreshnessMs: number;
  nowMs: number;
  sessionId?: string;
  authGroupSwitchCoordinator?: ConnectedServiceAuthGroupPreTurnSwitchCoordinator | null;
  predictiveSoftSwitchMode: 'supported' | 'unsupported';
  quotaProbeDeadlineAtMs?: number;
  memberHolds: ConnectedServiceMemberHoldView;
  userInitiated: boolean;
}>): Promise<ConnectedServiceAuthGroupResponse> {
  if (!isFullAuthGroup(params.group)) return params.group;
  // Pre-spawn switches only happen through the injected switch coordinator FSM. There is no
  // direct active-profile API fallback: a raw write would be a lease-less, event-less parallel
  // switching mechanism invisible to switch telemetry and locking (RD-SW-4).
  if (!params.authGroupSwitchCoordinator) return params.group;

  const state = buildSpawnSwitchState({
    group: params.group,
    accountUsageStore: params.accountUsageStore,
    runtimeQuotaSnapshots: params.runtimeQuotaSnapshots,
    nowMs: params.nowMs,
    memberHolds: params.memberHolds,
  });
  if (!state) return params.group;
  if (!state.policy.autoSwitch) return params.group;
  const userSelectedActiveProfile = state.userSelectedActiveProfile?.profileId === readProfileId(state.activeProfileId)
    ? state.userSelectedActiveProfile
    : null;
  if (userSelectedActiveProfile?.overriddenRetryAtMs != null && userSelectedActiveProfile.overriddenRetryAtMs > params.nowMs) {
    logger.info('[ConnectedServices] User-selected pool member overrides its remembered cooldown', {
      serviceId: params.serviceId,
      groupId: params.groupId,
      profileId: userSelectedActiveProfile.profileId,
      overriddenRetryAtMs: userSelectedActiveProfile.overriddenRetryAtMs,
    });
  }
  const userChoice: SpawnUserChoice | null = params.userInitiated
    ? 'user_request'
    : userSelectedActiveProfile ? 'manual_selection' : null;
  // A held active member cannot serve this spawn: use the existing "active cannot serve" switch
  // path (gated by switchOn.usageLimit). Selection excludes every held member, so the switch
  // lands only on an eligible member, and the decision trace names the hold.
  const activeHeld = state.activeProfileId !== null
    && resolveConnectedServiceMemberHoldExclusion(state.memberHolds, state.activeProfileId, params.nowMs, params.requiredModelIds) !== null;
  const activeUsageExhausted = activeHeld || isActiveGroupProfileUsageExhausted(state, params.nowMs, params.quotaFreshnessMs, params.requiredModelIds);
  const switchReason = activeUsageExhausted ? 'usage_limit' : 'soft_threshold';
  if (switchReason === 'soft_threshold' && !params.accountUsageStore) return params.group;
  const predictivePolicy = evaluatePredictiveSoftSwitchPolicy({
    context: 'pre_spawn',
    reason: switchReason,
    predictiveSoftSwitchMode: params.predictiveSoftSwitchMode,
  });
  if (predictivePolicy.status === 'suppress') return params.group;

  if (
    params.authGroupSwitchCoordinator
    && resolveConnectedServiceAuthGroupPreTurnQuotaProbeProfileIds({
      activeProfileId: state.activeProfileId,
      members: state.members,
      memberStatesByProfileId: state.memberStatesByProfileId,
      policy: state.policy,
      nowMs: params.nowMs,
      quotaFreshnessMs: params.quotaFreshnessMs,
      allowCurrentProfileRetry: true,
      memberHolds: state.memberHolds,
    }).length > 0
  ) {
    const switched = await params.authGroupSwitchCoordinator.switchBeforeTurn({
      ...(params.requiredModelIds.length ? { requiredModelIds: params.requiredModelIds } : {}),
      ...(params.sessionId ? { sessionId: params.sessionId } : {}),
      serviceId: params.serviceId,
      groupId: params.groupId,
      reason: switchReason,
      observedProfileId: state.activeProfileId,
      ...(params.quotaProbeDeadlineAtMs === undefined ? {} : { deadlineAtMs: params.quotaProbeDeadlineAtMs }),
    });
    const authoritative = await resolveAuthoritativeGroupAfterSpawnSwitchResult({
      group: params.group,
      serviceId: params.serviceId,
      groupId: params.groupId,
      api: params.api,
      result: switched,
      switchReason,
      userChoice,
    });
    if (authoritative) return authoritative;
    if (switched.status === 'no_eligible_member') {
      const authoritative = await maybeResolveAuthoritativeGroupForPreTurnUnavailableSwitch(params);
      if (authoritative) return authoritative;
    }
  }

  const selected = selectConnectedServiceAuthGroupCandidate({
    group: state,
    placementModelIds: params.requiredModelIds,
    lastSwitchReason: state.lastSwitchReason,
    lastSwitchAt: state.lastSwitchAt,
    nowMs: params.nowMs,
    quotaFreshnessMs: params.quotaFreshnessMs,
    activeProfileId: state.activeProfileId,
    policy: state.policy,
    members: state.members,
    memberStatesByProfileId: state.memberStatesByProfileId,
    memberHolds: state.memberHolds,
    allowCurrentProfileRetry: true,
  });
  const selectedProfileId = selected.selected?.profileId ?? null;
  if (!selectedProfileId || selectedProfileId === readProfileId(state.activeProfileId)) return params.group;

  const switched = await params.authGroupSwitchCoordinator.switchBeforeTurn({
    ...(params.requiredModelIds.length ? { requiredModelIds: params.requiredModelIds } : {}),
    ...(params.sessionId ? { sessionId: params.sessionId } : {}),
    serviceId: params.serviceId,
    groupId: params.groupId,
    reason: switchReason,
    observedProfileId: state.activeProfileId,
    ...(params.quotaProbeDeadlineAtMs === undefined ? {} : { deadlineAtMs: params.quotaProbeDeadlineAtMs }),
  });
  const authoritative = await resolveAuthoritativeGroupAfterSpawnSwitchResult({
    group: params.group,
    serviceId: params.serviceId,
    groupId: params.groupId,
    api: params.api,
    result: switched,
    switchReason,
    userChoice,
  });
  if (authoritative) return authoritative;
  if (switched.status === 'no_eligible_member') {
    const authoritative = await maybeResolveAuthoritativeGroupForPreTurnUnavailableSwitch(params);
    if (authoritative) return authoritative;
  }
  return params.group;
}

async function maybeResolveAuthoritativeGroupForPreTurnUnavailableSwitch(params: Readonly<{
  requiredModelIds: readonly string[];
  group: ConnectedServiceAuthGroupResponse;
  serviceId: ConnectedServiceId;
  groupId: string;
  api: ConnectedServiceAuthGroupApi;
  accountUsageStore: AccountUsageStoreForAuthGroupSwitchState | null;
  runtimeQuotaSnapshots: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore | null;
  quotaFreshnessMs: number;
  nowMs: number;
  memberHolds: ConnectedServiceMemberHoldView;
}>): Promise<ConnectedServiceAuthGroupResponse | null> {
  if (typeof params.api.getConnectedServiceAuthGroup !== 'function') return null;
  const currentGroup = await params.api.getConnectedServiceAuthGroup({
    serviceId: params.serviceId,
    groupId: params.groupId,
  }).catch(() => null);
  if (!currentGroup) return null;
  const activeProfileId = readProfileId(currentGroup.activeProfileId);
  if (!activeProfileId || activeProfileId === readProfileId(params.group.activeProfileId)) return null;
  if (!isAuthoritativeGroupActiveProfileEligible({
    requiredModelIds: params.requiredModelIds,
    group: currentGroup,
    activeProfileId,
    accountUsageStore: params.accountUsageStore,
    runtimeQuotaSnapshots: params.runtimeQuotaSnapshots,
    quotaFreshnessMs: params.quotaFreshnessMs,
    nowMs: params.nowMs,
    memberHolds: params.memberHolds,
  })) {
    return null;
  }
  return {
    ...params.group,
    activeProfileId,
    generation: typeof currentGroup.generation === 'number' && Number.isFinite(currentGroup.generation)
      ? currentGroup.generation
      : params.group.generation,
    ...(currentGroup.policy === undefined ? {} : { policy: currentGroup.policy }),
    ...(currentGroup.members === undefined ? {} : { members: currentGroup.members }),
  };
}

/** Use spawn admission without materializing credentials into the current runner. */
export async function resolveSessionAccountSwitchBinding(params: Parameters<typeof resolveCredentialBindings>[0]) {
  const result = await resolveCredentialBindings({ ...params, requireEligibleSharedMember: true });
  const bindings = buildCanonicalConnectedServicesBindingsForSpawn({ selections: params.selections, groupSelections: result.groupSelections });
  return { bindings, targets: result.credentialBindings, ownedDecisions: [...result.groupSelections.values()].flatMap(({ perSession }) =>
    perSession?.ownedByAttempt ? [perSession.decisionId] : []) };
}

async function resolveCredentialBindings(params: Readonly<{
  api: ApiClient;
  requireEligibleSharedMember?: boolean;
  selections: ReadonlyArray<ConnectedServiceBindingSelection>;
  accountUsageStore: AccountUsageStoreForAuthGroupSwitchState | null;
  runtimeQuotaSnapshots: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore | null;
  quotaFreshnessMs: number;
  nowMs: number;
  sessionId?: string;
  authGroupSwitchCoordinator?: ConnectedServiceAuthGroupPreTurnSwitchCoordinator | null;
  predictiveSoftSwitchMode: 'supported' | 'unsupported';
  quotaProbeDeadlineAtMs?: number;
  perSessionAssignment: PerSessionSpawnAssignmentDeps | null;
  resumingPersistedAssignment?: boolean;
  perSessionSubjectId: string | undefined;
  clock: () => number;
  perSessionDeadlineAtMs: number;
  perSessionRequiredModelIds: ReadonlyArray<string>;
  readMemberHolds: (serviceId: ConnectedServiceId) => Promise<ConnectedServiceMemberHoldView>;
  userInitiated?: boolean;
}>): Promise<Readonly<{
  credentialBindings: ReadonlyArray<{ serviceId: ConnectedServiceId; profileId: string }>;
  groupSelections: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedGroupSelection>;
}>> {
  const credentialBindings: Array<{ serviceId: ConnectedServiceId; profileId: string }> = [];
  const groupSelections = new Map<ConnectedServiceId, ConnectedServiceResolvedGroupSelection>();

  for (const selection of params.selections) {
    if (selection.kind === 'profile') {
      credentialBindings.push({ serviceId: selection.serviceId, profileId: selection.profileId });
      continue;
    }

    const groupApi = params.api as ConnectedServiceAuthGroupApi;
    if (typeof groupApi.getConnectedServiceAuthGroup !== 'function') {
      throw new Error(`Connected service group resolution unavailable (${selection.serviceId}/${selection.groupId})`);
    }

    const group = await groupApi.getConnectedServiceAuthGroup({
      serviceId: selection.serviceId,
      groupId: selection.groupId,
    });
    if (!group) {
      throw new ConnectedServiceSpawnAuthGroupAuthorityError({ kind: 'group_missing', serviceId: selection.serviceId, groupId: selection.groupId });
    }
    // Member holds apply to every selection path, per-session included (t_1b770ae5 HOLD-01/02).
    const memberHolds = await params.readMemberHolds(selection.serviceId);
    // A member whose sign-in lapsed is never drawn (the same view the shared switch path folds in).
    const readCredentialHealth = async () => await readConnectedServiceProfileCredentialHealth({
      serviceId: selection.serviceId,
      listConnectedServiceProfiles: async (input) => await params.api.listConnectedServiceProfiles(input),
      logUnreadable: (cause) => {
        logger.warn('[ConnectedServices] Profile credential health unreadable; the per-session spawn draw proceeds without it', {
          serviceId: selection.serviceId, error: cause instanceof Error ? cause.name : typeof cause,
        });
      },
    });
    const credentialHealth = await readCredentialHealth();
    const groupPolicy = (group as { policy?: { strategy?: unknown } }).policy;
    // A session that already owns a per-session member or pending target keeps it even after the
    // group's strategy changes away (spec A.4 Migration, T12): ownership follows the session's
    // persisted assignment, not only the current policy. If that owned target is no longer usable
    // under a rolled-back policy, the session converts to the shared group path below.
    const ownsPerSessionAssignment = Boolean(selection.member || selection.materializedAssignment);
    const perSessionPolicy = isPerSessionConnectedServiceAuthGroupStrategy(groupPolicy?.strategy as string | undefined);
    const ownedState = ownsPerSessionAssignment && !perSessionPolicy && isFullAuthGroup(group)
      ? buildPerSessionGroupSwitchState({
        group,
        accountUsageStore: params.accountUsageStore,
        runtimeQuotaSnapshots: params.runtimeQuotaSnapshots,
        nowMs: params.nowMs,
        memberHolds,
        credentialHealth,
      })
      : null;
    const keepsOwnedAssignment = ownedState !== null && isPerSessionOwnedTargetUsable({
      state: ownedState,
      selection,
      nowMs: params.nowMs,
      quotaFreshnessMs: params.quotaFreshnessMs,
      requiredModelIds: params.perSessionRequiredModelIds,
    });
    if (perSessionPolicy || keepsOwnedAssignment) {
      // Per-session assignment: never read or move the group's shared pointer (spec A.4).
      const state = isFullAuthGroup(group)
        ? buildPerSessionGroupSwitchState({
          group,
          accountUsageStore: params.accountUsageStore,
          runtimeQuotaSnapshots: params.runtimeQuotaSnapshots,
          nowMs: params.nowMs,
          memberHolds,
          credentialHealth,
        })
        : null;
      if (!state) {
        throw new Error(`Connected service auth group state unavailable for per-session assignment (${selection.serviceId}/${selection.groupId})`);
      }
      const assignment = await resolvePerSessionGroupMemberForSpawn({
        serviceId: selection.serviceId,
        groupId: selection.groupId,
        selection,
        state,
        sessionId: params.perSessionSubjectId,
        quotaFreshnessMs: params.quotaFreshnessMs,
        nowMs: params.clock,
        deadlineAtMs: params.perSessionDeadlineAtMs,
        deps: params.perSessionAssignment,
        resumingPersistedAssignment: params.resumingPersistedAssignment,
        requiredModelIds: params.perSessionRequiredModelIds,
        // A definite reservation conflict re-reads the group so eligibility is rechecked (A.5 R2).
        reloadState: async () => {
          const fresh = await groupApi.getConnectedServiceAuthGroup?.({ serviceId: selection.serviceId, groupId: selection.groupId });
          return fresh && isFullAuthGroup(fresh)
            ? buildPerSessionGroupSwitchState({
              group: fresh,
              accountUsageStore: params.accountUsageStore,
              runtimeQuotaSnapshots: params.runtimeQuotaSnapshots,
              nowMs: params.clock(),
              memberHolds: await params.readMemberHolds(selection.serviceId),
              credentialHealth: await readCredentialHealth(),
            })
            : null;
        },
      });
      // Final admission, as on the shared path: a hold written while the decision was awaited wins.
      // Nothing launched yet, so a decision this attempt created is released (definite pre-launch).
      const admissionHolds = await params.readMemberHolds(selection.serviceId);
      const assignedHold = resolveConnectedServiceMemberHoldExclusion(admissionHolds, assignment.profileId, params.clock(), params.perSessionRequiredModelIds);
      if (assignedHold) {
        if (assignment.ownedByAttempt) {
          await params.perSessionAssignment?.releaseAfterDefinitePreLaunchFailure(assignment.decisionId).catch(() => false);
        }
        throw new ConnectedServiceGroupMemberHeldForSpawnError({
          serviceId: selection.serviceId,
          groupId: selection.groupId,
          profileId: assignment.profileId,
          exclusion: assignedHold,
          unreadableError: admissionHolds.status === 'unreadable' ? admissionHolds.error : null,
        });
      }
      credentialBindings.push({ serviceId: selection.serviceId, profileId: assignment.profileId });
      groupSelections.set(selection.serviceId, {
        groupId: selection.groupId,
        activeProfileId: assignment.profileId,
        fallbackProfileId: assignment.profileId,
        generation: typeof group.generation === 'number' && Number.isFinite(group.generation) ? group.generation : 0,
        policy: group.policy ?? null,
        // One member per decision: spawn retries never move to another member behind the decision.
        memberCount: 1,
        perSession: assignment,
      });
      continue;
    }
    // A converting formerly per-session session keeps its original request on record; only a new
    // request naming a start member needs a per-session group.
    if (selection.initialProfileId && !ownsPerSessionAssignment) {
      throw new ConnectedServicePerSessionSpawnError('initial_profile_requires_per_session_group',
        `initialProfileId applies only to per-session groups (${selection.serviceId}/${selection.groupId})`);
    }
    const selectedGroup = await maybeSelectGroupActiveProfileForSpawn({
      requiredModelIds: requiredSubscriptionWindow(selection) ? params.perSessionRequiredModelIds : [],
      group,
      serviceId: selection.serviceId,
      groupId: selection.groupId,
      api: groupApi,
      accountUsageStore: params.accountUsageStore,
      runtimeQuotaSnapshots: params.runtimeQuotaSnapshots,
      quotaFreshnessMs: params.quotaFreshnessMs,
      nowMs: params.nowMs,
      ...(params.sessionId ? { sessionId: params.sessionId } : {}),
      authGroupSwitchCoordinator: params.authGroupSwitchCoordinator ?? null,
      predictiveSoftSwitchMode: params.predictiveSoftSwitchMode,
      quotaProbeDeadlineAtMs: params.quotaProbeDeadlineAtMs,
      memberHolds,
      userInitiated: params.userInitiated === true,
    });
    const activeProfileId = readProfileId(selectedGroup.activeProfileId);
    if (!activeProfileId) {
      throw new ConnectedServicePerSessionSpawnError('no_eligible_member', `Connected service auth group has no active profile (${selection.serviceId}/${selection.groupId})`);
    }
    // Never spawn onto a member known to be held (or when holds cannot be read). An explicit
    // profile selection above is the user's own choice and is not subject to group holds. The
    // selection above awaited switching and preparation, so admission uses a fresh hold read.
    const admissionHolds = await params.readMemberHolds(selection.serviceId);
    const activeHold = resolveConnectedServiceMemberHoldExclusion(admissionHolds, activeProfileId, params.nowMs, params.perSessionRequiredModelIds);
    if (activeHold) {
      throw new ConnectedServiceGroupMemberHeldForSpawnError({
        serviceId: selection.serviceId,
        groupId: selection.groupId,
        profileId: activeProfileId,
        exclusion: activeHold,
        unreadableError: admissionHolds.status === 'unreadable' ? admissionHolds.error : null,
      });
    }
    // A shared pointer can survive a failed switch or a spawn with no coordinator.
    // Veto a known spent window before reading credentials even on that path.
    if (requiredSubscriptionWindow(selection) && isFullAuthGroup(selectedGroup)) {
      const state = buildGroupQuotaStateForSelection({
        group: selectedGroup, accountUsageStore: params.accountUsageStore, runtimeQuotaSnapshots: params.runtimeQuotaSnapshots,
        nowMs: params.clock(), memberHolds: admissionHolds,
      });
      const snapshot = state.memberStatesByProfileId.get(activeProfileId)?.quotaSnapshot;
      if (snapshot && hasSpentUsageWindowAwaitingReset(
        scopeConnectedServiceAuthGroupQuotaSnapshotToModels(snapshot, params.perSessionRequiredModelIds), params.clock(),
      )) throw new ConnectedServicePerSessionSpawnError('no_eligible_member',
        `Connected service group ${selection.serviceId}/${selection.groupId} has a spent active member`);
    }
    if (params.requireEligibleSharedMember && !isAuthoritativeGroupActiveProfileEligible({
      group: selectedGroup, activeProfileId, requiredModelIds: params.perSessionRequiredModelIds,
      accountUsageStore: params.accountUsageStore, runtimeQuotaSnapshots: params.runtimeQuotaSnapshots,
      quotaFreshnessMs: params.quotaFreshnessMs, nowMs: params.clock(), memberHolds: admissionHolds,
    })) {
      throw new ConnectedServicePerSessionSpawnError('no_eligible_member',
        `Connected service auth group has no eligible active member (${selection.serviceId}/${selection.groupId})`);
    }
    credentialBindings.push({ serviceId: selection.serviceId, profileId: activeProfileId });
    groupSelections.set(selection.serviceId, {
      groupId: selection.groupId,
      activeProfileId,
      fallbackProfileId: selection.fallbackProfileId ?? activeProfileId,
      generation: typeof selectedGroup.generation === 'number' && Number.isFinite(selectedGroup.generation) ? selectedGroup.generation : 0,
      policy: selectedGroup.policy ?? null,
      memberCount: Array.isArray(selectedGroup.members)
        ? selectedGroup.members.filter((member) => member.enabled !== false).length
        : 1,
      // A formerly per-session session launching on the group home is a pending conversion (spec A.4
      // Migration): its applied member stays until provider adoption proves the group's member.
      ...(ownsPerSessionAssignment
        ? {
          perSessionConversion: {
            ...(selection.member ? { member: selection.member } : {}),
            materializedAssignment: selection.materializedAssignment?.home === 'group'
              ? selection.materializedAssignment
              : {
                profileId: activeProfileId,
                decisionId: `conversion-${params.perSessionSubjectId ?? selection.groupId}-${params.clock().toString(36)}`,
                reason: 'policy_conversion' as const,
                ...(resolvePerSessionTargetProfileId(selection) ? { fromProfileId: resolvePerSessionTargetProfileId(selection)! } : {}),
                materializedAtMs: params.clock(),
                home: 'group' as const,
              },
          },
        }
        : {}),
    });
  }

  return { credentialBindings, groupSelections };
}

type ConnectedServiceResolvedGroupSelection = Readonly<{
  groupId: string;
  activeProfileId: string;
  fallbackProfileId: string;
  generation: number;
  policy: unknown;
  memberCount: number;
  /** Present for per_session_softmax groups: the session's own member, materialized via its member home. */
  perSession?: PerSessionSpawnAssignment;
  /** Present when a per-session-owned session launches through the group home as a pending conversion. */
  perSessionConversion?: Readonly<{
    member?: ConnectedServiceGroupMemberAssignmentV1;
    materializedAssignment: ConnectedServiceGroupMaterializedAssignmentV1;
  }>;
}>;

function isAuthoritativeGroupActiveProfileEligible(params: Readonly<{
  requiredModelIds: readonly string[];
  group: ConnectedServiceAuthGroupResponse;
  activeProfileId: string;
  accountUsageStore: AccountUsageStoreForAuthGroupSwitchState | null;
  runtimeQuotaSnapshots: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore | null;
  quotaFreshnessMs: number;
  nowMs: number;
  memberHolds: ConnectedServiceMemberHoldView;
}>): boolean {
  if (!isFullAuthGroup(params.group)) return false;
  const state = buildSpawnSwitchState({
    group: params.group,
    accountUsageStore: params.accountUsageStore,
    runtimeQuotaSnapshots: params.runtimeQuotaSnapshots,
    nowMs: params.nowMs,
    memberHolds: params.memberHolds,
  });
  if (!state) return false;
  const activeMembers = state.members.filter((member) => member.profileId === params.activeProfileId);
  if (activeMembers.length === 0) return false;
  const selected = selectConnectedServiceAuthGroupCandidate({
    group: state,
    placementModelIds: params.requiredModelIds,
    lastSwitchReason: state.lastSwitchReason,
    lastSwitchAt: state.lastSwitchAt,
    nowMs: params.nowMs,
    quotaFreshnessMs: params.quotaFreshnessMs,
    activeProfileId: params.activeProfileId,
    policy: state.policy,
    members: activeMembers,
    memberStatesByProfileId: state.memberStatesByProfileId,
    memberHolds: state.memberHolds,
    allowCurrentProfileRetry: true,
  });
  return selected.selected?.profileId === params.activeProfileId;
}

async function maybeSwitchGroupAfterSpawnPreflightRefreshFailure(params: Readonly<{
  error: ConnectedServiceSpawnCredentialRefreshError;
  groupSelections: Map<ConnectedServiceId, ConnectedServiceResolvedGroupSelection>;
  recordsByServiceId: Map<ConnectedServiceId, ConnectedServiceCredentialRecordV1>;
  credentialRevisionsByServiceId: Map<ConnectedServiceId, ConnectedServiceCredentialRevisionV1 | null>;
  credentials: Credentials;
  api: ApiClient;
  sessionId?: string;
  authGroupSwitchCoordinator?: ConnectedServiceAuthGroupPreTurnSwitchCoordinator | null;
  quotaProbeDeadlineAtMs?: number;
}>): Promise<boolean> {
  if (params.error.kind !== 'reconnect_required') return false;
  const group = params.groupSelections.get(params.error.serviceId);
  if (!group || group.activeProfileId !== params.error.profileId) return false;
  return applyCanonicalSpawnFailureSwitch({
    serviceId: params.error.serviceId,
    observedProfileId: params.error.profileId,
    groupSelections: params.groupSelections,
    recordsByServiceId: params.recordsByServiceId,
    credentialRevisionsByServiceId: params.credentialRevisionsByServiceId,
    credentials: params.credentials,
    api: params.api,
    ...(params.sessionId ? { sessionId: params.sessionId } : {}),
    authGroupSwitchCoordinator: params.authGroupSwitchCoordinator ?? null,
  });
}

async function applyCanonicalSpawnFailureSwitch(params: Readonly<{
  serviceId: ConnectedServiceId;
  observedProfileId: string;
  groupSelections: Map<ConnectedServiceId, ConnectedServiceResolvedGroupSelection>;
  recordsByServiceId: Map<ConnectedServiceId, ConnectedServiceCredentialRecordV1>;
  credentialRevisionsByServiceId: Map<ConnectedServiceId, ConnectedServiceCredentialRevisionV1 | null>;
  credentials: Credentials;
  api: ApiClient;
  sessionId?: string;
  authGroupSwitchCoordinator: ConnectedServiceAuthGroupPreTurnSwitchCoordinator | null;
}>): Promise<boolean> {
  const group = params.groupSelections.get(params.serviceId);
  const switchAfterFailure = params.authGroupSwitchCoordinator?.switchAfterClassifiedFailure;
  if (!group || typeof switchAfterFailure !== 'function') return false;

  const result = await switchAfterFailure.call(params.authGroupSwitchCoordinator, {
    ...(params.sessionId ? { sessionId: params.sessionId } : {}),
    serviceId: params.serviceId,
    groupId: group.groupId,
    reason: 'refresh_failed',
    observedProfileId: params.observedProfileId,
  });
  const authoritative = await resolveAuthoritativeGroupAfterSpawnSwitchResult({
    group: {
      groupId: group.groupId,
      activeProfileId: group.activeProfileId,
      generation: group.generation,
      policy: group.policy,
    },
    serviceId: params.serviceId,
    groupId: group.groupId,
    api: params.api,
    result,
    switchReason: 'refresh_failed',
    // A credential refresh failure is not a quota question; user choice does not bypass it.
    userChoice: null,
  });
  const activeProfileId = readProfileId(authoritative?.activeProfileId);
  if (!activeProfileId || activeProfileId === params.observedProfileId) return false;

  const resolved = await resolveConnectedServiceCredentialsWithRevisions({
    credentials: params.credentials,
    api: params.api,
    bindings: [{ serviceId: params.serviceId, profileId: activeProfileId }],
  });
  const credential = resolved.get(params.serviceId);
  if (!credential) return false;

  params.recordsByServiceId.set(params.serviceId, credential.record);
  params.credentialRevisionsByServiceId.set(params.serviceId, credential.credentialRevision);
  params.groupSelections.set(params.serviceId, {
    ...group,
    activeProfileId,
    generation: typeof authoritative?.generation === 'number'
      ? authoritative.generation
      : group.generation,
  });
  return true;
}

async function maybeSwitchGroupAfterSpawnMaterializationFailure(params: Readonly<{
  error: ConnectedServiceSpawnMaterializationError;
  groupSelections: Map<ConnectedServiceId, ConnectedServiceResolvedGroupSelection>;
  recordsByServiceId: Map<ConnectedServiceId, ConnectedServiceCredentialRecordV1>;
  credentialRevisionsByServiceId: Map<ConnectedServiceId, ConnectedServiceCredentialRevisionV1 | null>;
  credentials: Credentials;
  api: ApiClient;
  sessionId?: string;
  authGroupSwitchCoordinator?: ConnectedServiceAuthGroupPreTurnSwitchCoordinator | null;
  nowMs: number;
}>): Promise<boolean> {
  const diagnostic = params.error.diagnostics.find((candidate) => {
    if (!candidate.serviceId) return false;
    return params.groupSelections.has(candidate.serviceId);
  });
  const serviceId = diagnostic?.serviceId;
  if (!serviceId) return false;

  const group = params.groupSelections.get(serviceId);
  if (!group) return false;

  await persistMaterializationFailureCredentialHealthForSpawn({
    api: params.api,
    serviceId,
    profileId: group.activeProfileId,
    diagnostic,
    now: params.nowMs,
  });
  return applyCanonicalSpawnFailureSwitch({
    serviceId,
    observedProfileId: group.activeProfileId,
    groupSelections: params.groupSelections,
    recordsByServiceId: params.recordsByServiceId,
    credentialRevisionsByServiceId: params.credentialRevisionsByServiceId,
    credentials: params.credentials,
    api: params.api,
    ...(params.sessionId ? { sessionId: params.sessionId } : {}),
    authGroupSwitchCoordinator: params.authGroupSwitchCoordinator ?? null,
  });
}

function buildCurrentSpawnCredentialBindings(params: Readonly<{
  selections: ReadonlyArray<ConnectedServiceBindingSelection>;
  groupSelections: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedGroupSelection>;
}>): ReadonlyArray<{ serviceId: ConnectedServiceId; profileId: string }> {
  return params.selections.map((selection) => {
    if (selection.kind === 'profile') {
      return { serviceId: selection.serviceId, profileId: selection.profileId };
    }
    const profileId = params.groupSelections.get(selection.serviceId)?.activeProfileId
      ?? selection.fallbackProfileId;
    if (!profileId) {
      throw new Error(`Connected-service group ${selection.groupId} has no resolved active profile`);
    }
    return { serviceId: selection.serviceId, profileId };
  });
}

/**
 * CS-FIX-2: the spawn-path materialization-failure health write must PROPAGATE the real failure
 * category from the diagnostic instead of fabricating `provider_403`/`needs_reauth` for every
 * blocking diagnostic. A non-auth blocking failure (e.g. a shared-state link/disk/manifest class)
 * would otherwise silently mis-latch the profile `needs_reauth` with a synthesized HTTP 403 that no
 * provider ever returned — the exact silent wrong-latch class that hides healthy accounts.
 *
 * This routes through the single canonical health-write owner
 * (`persistCredentialHealthForMaterializationFailure`), which classifies the diagnostic via the
 * shared taxonomy and only latches `needs_reauth` for genuinely auth/permission diagnostics; other
 * blocking reasons keep their true category as a non-latching `refresh_failed_retryable` status.
 */
export async function persistMaterializationFailureCredentialHealthForSpawn(params: Readonly<{
  api: ApiClient;
  serviceId: ConnectedServiceId;
  profileId: string;
  diagnostic: ConnectedServicesMaterializationDiagnostic;
  now?: number;
}>): Promise<void> {
  await persistCredentialHealthForMaterializationFailure({
    api: params.api,
    binding: { serviceId: params.serviceId, profileId: params.profileId },
    diagnostic: params.diagnostic,
    now: params.now ?? Date.now(),
  });
}

function buildSelectionsByServiceIdForSpawn(params: Readonly<{
  selections: ReadonlyArray<ConnectedServiceBindingSelection>;
  recordsByServiceId: ReadonlyMap<ConnectedServiceId, ConnectedServiceCredentialRecordV1>;
  credentialRevisionsByServiceId: ReadonlyMap<ConnectedServiceId, ConnectedServiceCredentialRevisionV1 | null>;
  groupSelections: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedGroupSelection>;
}>): ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedSelection> {
  const selectionsByServiceId = new Map<ConnectedServiceId, ConnectedServiceResolvedSelection>();

  for (const selection of params.selections) {
    const record = params.recordsByServiceId.get(selection.serviceId);
    if (!record) continue;
    if (selection.kind === 'profile') {
      selectionsByServiceId.set(selection.serviceId, {
        kind: 'profile',
        serviceId: selection.serviceId,
        profileId: selection.profileId,
        credentialRevision: params.credentialRevisionsByServiceId.get(selection.serviceId) ?? null,
        record,
      });
      continue;
    }
    const group = params.groupSelections.get(selection.serviceId);
    if (!group) continue;
    if (group.perSession) {
      // The member's own profile home, bypassing the shared group-home writer and verifier.
      selectionsByServiceId.set(selection.serviceId, {
        kind: 'profile',
        serviceId: selection.serviceId,
        profileId: group.perSession.profileId,
        credentialRevision: params.credentialRevisionsByServiceId.get(selection.serviceId) ?? null,
        record,
      });
      continue;
    }
    selectionsByServiceId.set(selection.serviceId, {
      kind: 'group',
      serviceId: selection.serviceId,
      groupId: group.groupId,
      activeProfileId: group.activeProfileId,
      fallbackProfileId: group.fallbackProfileId,
      generation: group.generation,
      credentialRevision: params.credentialRevisionsByServiceId.get(selection.serviceId) ?? null,
      record,
      policy: group.policy,
    });
  }

  return selectionsByServiceId;
}

function buildCanonicalConnectedServicesBindingsForSpawn(params: Readonly<{
  selections: ReadonlyArray<ConnectedServiceBindingSelection>;
  groupSelections: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedGroupSelection>;
}>): ConnectedServicesBindingsV1 {
  const bindingsByServiceId: ConnectedServicesBindingsV1['bindingsByServiceId'] = {};

  for (const selection of params.selections) {
    if (selection.kind === 'profile') {
      bindingsByServiceId[selection.serviceId] = {
        source: 'connected',
        selection: 'profile',
        profileId: selection.profileId,
      };
      continue;
    }
    const group = params.groupSelections.get(selection.serviceId);
    if (!group) continue;
    bindingsByServiceId[selection.serviceId] = {
      source: 'connected',
      selection: 'group',
      groupId: group.groupId,
      ...(selection.initialProfileId ? { initialProfileId: selection.initialProfileId } : {}),
      ...(group.perSession?.binding.kind === 'member' ? { member: group.perSession.binding.member } : {}),
      ...(group.perSession?.binding.kind === 'materialized'
        ? {
          ...(selection.member ? { member: selection.member } : {}),
          materializedAssignment: group.perSession.binding.materializedAssignment,
        }
        : {}),
      ...(group.perSessionConversion
        ? {
          ...(group.perSessionConversion.member ? { member: group.perSessionConversion.member } : {}),
          // Retargeted to the member this launch actually materializes; adoption must prove that one.
          materializedAssignment: { ...group.perSessionConversion.materializedAssignment, profileId: group.activeProfileId },
        }
        : {}),
    };
  }

  return {
    v: 1,
    bindingsByServiceId,
  };
}

function buildRuntimeAccountIdentitySelectionsForSpawn(
  selectionsByServiceId: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedSelection>,
  groupSelections: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedGroupSelection> = new Map(),
): RuntimeAccountIdentitySelectionInput[] {
  return Array.from(selectionsByServiceId.values()).map((selection) => {
    const perSessionGroup = groupSelections.get(selection.serviceId);
    if (selection.kind === 'profile' && perSessionGroup?.perSession) {
      // Group-scoped identity on the session's own member; no shared generation applies.
      return {
        serviceId: selection.serviceId,
        profileId: selection.profileId,
        groupId: perSessionGroup.groupId,
        groupGeneration: null,
        record: selection.record,
        source: 'spawn_selection',
      };
    }
    if (selection.kind === 'group') {
      return {
        serviceId: selection.serviceId,
        profileId: selection.activeProfileId,
        groupId: selection.groupId,
        groupGeneration: selection.generation,
        record: selection.record,
        source: 'spawn_selection',
      };
    }
    return {
      serviceId: selection.serviceId,
      profileId: selection.profileId,
      groupId: null,
      groupGeneration: null,
      record: selection.record,
      source: 'spawn_selection',
    };
  });
}

function resolveMaxSpawnMaterializationAttempts(
  groupSelections: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedGroupSelection>,
): number {
  const groupMemberCounts = Array.from(groupSelections.values())
    .map((group) => group.memberCount)
    .filter((count) => Number.isInteger(count) && count > 0);
  return Math.max(1, ...groupMemberCounts);
}

async function materializeAndVerifyConnectedServiceAuthForSpawn(params: Readonly<{
  agentId: CatalogAgentId;
  materializationPurpose?: 'probe';
  materializationKey: string;
  connectedServiceMaterializationIdentityV1: ConnectedServiceMaterializationIdentityV1 | null;
  activeServerDir: string;
  baseDir: string;
  sessionDirectory: string | null;
  recordsByServiceId: ReadonlyMap<ConnectedServiceId, ConnectedServiceCredentialRecordV1>;
  credentialRevisionsByServiceId: Map<ConnectedServiceId, ConnectedServiceCredentialRevisionV1 | null>;
  selectionsByServiceId: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedSelection>;
  accountSettings: AccountSettings | Readonly<Record<string, unknown>> | null;
  processEnv: NodeJS.ProcessEnv;
  nativeSource: ConnectedServiceSpawnNativeSource;
  previousMaterializedRoot?: string | null;
  existingSessionMetadata?: unknown;
  refreshService: ConnectedServiceSpawnCredentialRefreshService | null;
  forceOauthRefresh: boolean;
  /** Read at each credential decision in the materialization-time refresh. */
  clock: () => number;
  readServerCurrentCredential: ReadServerCurrentSpawnCredential;
  vendorResumeId: string | null;
  resumeReachabilityRequired: boolean;
  candidatePersistedSessionFile: string | null;
  validateGroupMutationCurrentness: ReturnType<typeof createConnectedServiceGroupMutationCurrentnessValidator>;
  sessionStateMode?: 'existing';
  signal?: AbortSignal;
  onCleanup?: (cleanup: () => Promise<void>) => void;
}>): Promise<(ConnectedServicesMaterializeResult & Readonly<{
  materializationRoot: string;
  cleanupMaterializationRoot: () => Promise<void>;
}>) | null> {
  if (!params.refreshService) {
    const nowMs = params.clock();
    for (const record of params.recordsByServiceId.values()) assertSpawnCredentialHasNotExpired(record, nowMs);
  }
  const materialized = await materializeConnectedServicesForSpawn({
    agentId: params.agentId,
    materializationPurpose: params.materializationPurpose,
    // A new caller produces its homes from its own environment; a continuation of an existing
    // session keeps the source its homes recorded.
    nativeSourceAuthority: connectedServiceSpawnNativeSourceAuthority(params.nativeSource),
    materializationKey: params.materializationKey,
    connectedServiceMaterializationIdentityV1: params.connectedServiceMaterializationIdentityV1,
    activeServerDir: params.activeServerDir,
    baseDir: params.baseDir,
    sessionDirectory: params.sessionDirectory,
    recordsByServiceId: params.recordsByServiceId,
    selectionsByServiceId: params.selectionsByServiceId,
    refreshCredentialForMaterialization: params.refreshService
      ? async ({ serviceId, profileId, record }) => {
          const result = await params.refreshService!.refreshConnectedServiceCredentialForSpawnPreflight({
            serviceId,
            profileId,
            ...(params.forceOauthRefresh ? { force: true } : {}),
          });
          const outcome = await resolveSpawnRefreshOutcome({
            binding: { serviceId, profileId },
            result,
            current: {
              record,
              credentialRevision: params.credentialRevisionsByServiceId.get(serviceId) ?? null,
            },
            clock: params.clock,
            readServerCurrentCredential: params.readServerCurrentCredential,
          });
          // Other results keep their previous handling here: they report the result's own revision.
          const resultRevision = ConnectedServiceCredentialRevisionV1Schema.safeParse(result.credentialRevision);
          const credentialRevision = result.status === 'refreshed'
            ? outcome.credentialRevision
            : resultRevision.success ? resultRevision.data : null;
          params.credentialRevisionsByServiceId.set(serviceId, credentialRevision);
          return { record: outcome.record, credentialRevision };
        }
      : null,
    accountSettings: params.accountSettings,
    processEnv: params.processEnv,
    previousMaterializedRoot: params.previousMaterializedRoot,
    existingSessionMetadata: params.existingSessionMetadata,
    vendorResumeId: params.vendorResumeId,
    candidatePersistedSessionFile: params.candidatePersistedSessionFile,
    sessionStateMode: params.sessionStateMode,
    validateGroupMutationCurrentness: params.validateGroupMutationCurrentness,
    signal: params.signal,
    onCleanup: params.onCleanup,
    validatePromotedMaterialization: async ({ env, diagnostics }) => {
      assertNoBlockingMaterializationDiagnostics({
        agentId: params.agentId,
        diagnostics,
      });
      await assertSpawnResumeReachable({
        agentId: params.agentId,
        materializedEnv: env,
        processEnv: params.processEnv,
        vendorResumeId: params.vendorResumeId,
        cwd: params.sessionDirectory,
        // Existing-state handoff verifies the final composed launch environment for both native
        // and connected sessions at resolveSpawnChildEnvironment; never run a repairing probe here.
        resumeReachabilityRequired: params.sessionStateMode === 'existing' ? false : params.resumeReachabilityRequired,
        candidatePersistedSessionFile: params.candidatePersistedSessionFile,
      });
    },
  });

  return materialized;
}

/**
 * Rewrites every direct (single-account) binding to its provider's one account pool: a session is
 * only ever bound to that pool (Eric, 2026-12-08). Throws `ConnectedServiceProviderPoolError` when
 * a service with a direct binding has no pool or more than one. A probe
 * (`materializationPurpose: 'probe'`) binds nothing and resolves its bindings as given.
 */
async function bindSpawnToProviderPools<T extends Readonly<{
  agentId: CatalogAgentId;
  api: ApiClient;
  connectedServicesBindingsRaw: unknown;
  materializationPurpose?: 'probe';
}>>(params: T): Promise<T> {
  if (params.materializationPurpose === 'probe') return params;
  const poolBindings = await bindConnectedServicesToProviderPools({
    bindingsRaw: params.connectedServicesBindingsRaw,
    listConnectedServiceAuthGroups: async (input) => await params.api.listConnectedServiceAuthGroups(input),
  });
  if (poolBindings.kind === 'unchanged') return params;
  // Mapped explicitly, and said so: the caller asked for one account; the session gets its pool.
  logger.warn('[ConnectedServices] A spawn named a single account; bound to the provider pool instead', {
    agentId: params.agentId, serviceIds: poolBindings.rewrittenServiceIds,
  });
  return { ...params, connectedServicesBindingsRaw: poolBindings.bindings };
}

function createReadServerCurrentSpawnCredential(params: Readonly<{
  credentials: Credentials;
  api: ApiClient;
}>): ReadServerCurrentSpawnCredential {
  return async (binding) => {
    const resolved = (await resolveConnectedServiceCredentialsWithRevisions({
      credentials: params.credentials,
      api: params.api,
      bindings: [binding],
    })).get(binding.serviceId);
    if (!resolved) throw new ConnectedServiceCredentialResolutionError(binding, 'confirmed_missing');
    return { record: resolved.record, credentialRevision: resolved.credentialRevision };
  };
}

type ConnectedServiceSpawnAdmissionInput = Readonly<{
  agentId: CatalogAgentId;
  materializationPurpose?: 'probe';
  connectedServicesBindingsRaw: unknown;
  credentials: Credentials;
  api: ApiClient;
  accountUsageStore?: AccountUsageStoreForAuthGroupSwitchState | null;
  runtimeQuotaSnapshots?: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore | null;
  quotaFreshnessMs?: number;
  nowMs?: () => number;
  sessionId?: string;
  authGroupSwitchCoordinator?: ConnectedServiceAuthGroupPreTurnSwitchCoordinator | null;
  quotaProbeDeadlineAtMs?: number;
  credentialRefreshService?: ConnectedServiceSpawnCredentialRefreshService | null;
  /** Externally known member holds; defaults to this Happier home's canonical hold file. */
  readMemberHolds?: (serviceId: ConnectedServiceId) => Promise<ConnectedServiceMemberHoldView>;
  /**
   * The launch was requested by the user (a `user_request` execution authorization). When no
   * quota proof is available it proceeds on the current pool member instead of failing.
   */
  userInitiated?: boolean;
  signal?: AbortSignal;
  /** Daemon facilities for per_session_softmax groups; null means this host cannot serve one. */
  perSessionAssignment?: PerSessionSpawnAssignmentDeps | null;
  resumingPersistedAssignment?: boolean;
  /** The spawned session's exact model, for per-session eligibility (spec A.2); absent = provider default. */
  modelId?: string | null;
  /** Keys a per-session decision for a spawn that has no session id yet (its materialization identity). */
  materializationKey?: string;
  connectedServiceMaterializationIdentityV1?: ConnectedServiceMaterializationIdentityV1 | null;
}>;

/**
 * Admits the auth a session will launch with, before anything is materialized: binds each selection
 * (group switches and per-session decisions included), reads its credential, and passes the
 * exact-profile health gate and the preflight refresh. Decisions this admission created are released
  * when it fails; on success the caller owns them (`perSessionSpawnDecisionIds`). Exported for the
 * resolver's own tests; production admits through `admitConnectedServiceAuthForSpawn`.
 */
export async function admitConnectedServiceAuthForSpawnOfExactBindings(params: ConnectedServiceSpawnAdmissionInput) {
  params.signal?.throwIfAborted();
  const selections = parseConnectedServiceBindingSelections(params.connectedServicesBindingsRaw);
  if (selections.length === 0) return null;
  const clock = params.nowMs ?? (() => Date.now());
  const nowMs = clock();
  const credentialLifecycleDescriptor = await resolveConnectedServiceCredentialLifecycleDescriptor(params.agentId);
  const forceSpawnPreflightOauthRefresh =
    credentialLifecycleDescriptor.spawnPreflightOauthRefresh.mode === 'force';

  const resolvedBindings = await resolveCredentialBindings({
    api: params.api,
    selections,
    accountUsageStore: params.accountUsageStore ?? null,
    runtimeQuotaSnapshots: params.runtimeQuotaSnapshots ?? null,
    quotaFreshnessMs: params.quotaFreshnessMs ?? 5 * 60_000,
    nowMs,
    ...(params.sessionId ? { sessionId: params.sessionId } : {}),
    authGroupSwitchCoordinator: params.authGroupSwitchCoordinator ?? null,
    predictiveSoftSwitchMode: credentialLifecycleDescriptor.predictiveSoftSwitch.mode,
    quotaProbeDeadlineAtMs: params.quotaProbeDeadlineAtMs,
    perSessionAssignment: params.perSessionAssignment ?? null,
    resumingPersistedAssignment: params.resumingPersistedAssignment,
    // A new spawn has no session id yet; its stable per-session materialization identity keys the decision.
    perSessionSubjectId: params.connectedServiceMaterializationIdentityV1?.id ?? params.sessionId ?? params.materializationKey,
    clock,
    // The caller's existing spawn deadline; otherwise the existing switch-lease timeout.
    perSessionDeadlineAtMs: params.quotaProbeDeadlineAtMs ?? nowMs + DEFAULT_SWITCH_LEASE_TIMEOUT_MS,
    perSessionRequiredModelIds: resolveSpawnRequiredModelIds(params.modelId),
    readMemberHolds: params.readMemberHolds ?? readConfiguredConnectedServiceMemberHolds,
    userInitiated: params.userInitiated === true,
  });
  const perSessionSpawnDecisionIds = [...resolvedBindings.groupSelections.values()]
    .flatMap((group) => (group.perSession?.ownedByAttempt ? [group.perSession.decisionId] : []));
  try {
    params.signal?.throwIfAborted();
    const resolvedCredentials = await resolveConnectedServiceCredentialsWithRevisions({
      credentials: params.credentials,
      api: params.api,
      bindings: resolvedBindings.credentialBindings,
    });
    params.signal?.throwIfAborted();
    const recordsByServiceId = new Map(Array.from(
      resolvedCredentials,
      ([serviceId, resolved]) => [serviceId, resolved.record],
    ));
    const credentialRevisionsByServiceId = new Map(Array.from(
      resolvedCredentials,
      ([serviceId, resolved]) => [serviceId, resolved.credentialRevision],
    ));
    const readServerCurrentCredential = createReadServerCurrentSpawnCredential(params);
    const groupSelections = new Map(resolvedBindings.groupSelections);
    const maxPreflightAttempts = resolveMaxSpawnMaterializationAttempts(groupSelections);
    for (let attempt = 0; attempt < maxPreflightAttempts; attempt += 1) {
      const credentialBindings = buildCurrentSpawnCredentialBindings({ selections, groupSelections });
      try {
        await assertCredentialHealthAllowsSpawn({
          api: params.api,
          credentialBindings,
        });
        params.signal?.throwIfAborted();
        await applySpawnPreflightRefresh({
          recordsByServiceId,
          credentialRevisionsByServiceId,
          credentialBindings,
          refreshService: params.credentialRefreshService ?? null,
          clock,
          readServerCurrentCredential,
          forceOauthRefresh: forceSpawnPreflightOauthRefresh,
        });
        break;
      } catch (error) {
        if (!(error instanceof ConnectedServiceSpawnCredentialRefreshError)) throw error;
        if (attempt >= maxPreflightAttempts - 1) throw error;
        const switched = await maybeSwitchGroupAfterSpawnPreflightRefreshFailure({
          error,
          groupSelections,
          recordsByServiceId,
          credentialRevisionsByServiceId,
          credentials: params.credentials,
          api: params.api,
          ...(params.sessionId ? { sessionId: params.sessionId } : {}),
          authGroupSwitchCoordinator: params.authGroupSwitchCoordinator ?? null,
        });
        if (!switched) throw error;
      }
    }
    return {
      selections,
      recordsByServiceId,
      credentialRevisionsByServiceId,
      groupSelections,
      forceSpawnPreflightOauthRefresh,
      perSessionSpawnDecisionIds,
    };
  } catch (error) {
    await releasePerSessionSpawnDecisions(params.perSessionAssignment, perSessionSpawnDecisionIds);
    throw error;
  }
}

async function releasePerSessionSpawnDecisions(
  perSessionAssignment: PerSessionSpawnAssignmentDeps | null | undefined,
  decisionIds: ReadonlyArray<string>,
): Promise<void> {
  for (const decisionId of decisionIds) {
    await perSessionAssignment?.releaseAfterDefinitePreLaunchFailure(decisionId).catch(() => false);
  }
}

/**
 * Admits a launch's connected-service auth ahead of its spawn (an agent transition chooses the
 * account before it stops the source runner). The spawn then takes it as `admittedAuth`. Bindings
 * are mapped onto the provider pool exactly as `resolveConnectedServiceAuthForSpawn` maps them.
 */
export async function admitConnectedServiceAuthForSpawn(params: ConnectedServiceSpawnAdmissionInput) {
  params.signal?.throwIfAborted();
  return await admitConnectedServiceAuthForSpawnOfExactBindings(await bindSpawnToProviderPools(params));
}

export type ConnectedServiceSpawnAdmission = NonNullable<Awaited<ReturnType<typeof admitConnectedServiceAuthForSpawn>>>;

type ConnectedServiceSpawnResolutionInput = ConnectedServiceSpawnAdmissionInput & Readonly<{
  /** Auth already admitted for this launch; the spawn materializes it instead of admitting again. */
  admittedAuth?: ConnectedServiceSpawnAdmission;
  sessionDirectory?: string | null;
  materializationKey: string;
  activeServerDir: string;
  baseDir: string;
  accountSettings?: AccountSettings | Readonly<Record<string, unknown>> | null;
  processEnv?: NodeJS.ProcessEnv;
  /**
   * Who names the native source: `NEW_CALLER_SPAWN_NATIVE_SOURCE`, or the continuation that
   * `resolveExistingSessionSpawnNativeSource` derives from the daemon's authenticated session read.
   */
  nativeSource: ConnectedServiceSpawnNativeSource;
  previousMaterializedRoot?: string | null;
  existingSessionMetadata?: unknown;
  /**
   * The vendor `--resume` reference the spawned process will resume from. Required for the §2
   * post-materialization reachability re-verify; null/absent means this is a fresh (non-resume)
   * spawn and the gate is skipped.
   */
  vendorResumeId?: string | null;
  /**
   * Whether shared-state continuity was requested for this spawn. When true (and a `vendorResumeId`
   * is present), the reachability gate runs against the REAL materialized target before the vendor
   * launches; when false the spawn is not continuity-gated (e.g. isolated state).
   */
  resumeReachabilityRequired?: boolean;
  /**
   * A persisted absolute vendor session-file hint, when known. Per D8 this is a fast-path hint only:
   * a stale/cross-machine path that fails to stat must degrade to the id+cwd native search, never
   * hard-fail.
   */
  candidatePersistedSessionFile?: string | null;
  sessionStateMode?: 'existing';
  onCleanup?: (cleanup: () => Promise<void>) => void;
}>;

type ConnectedServiceSpawnResolution = Readonly<{
  env: Record<string, string>;
  materializationRoot?: string | null;
  cleanupMaterializationRoot?: (() => Promise<void>) | null;
  cleanupOnFailure: (() => void) | null;
  cleanupOnExit: (() => void) | null;
  connectedServicesBindings: ConnectedServicesBindingsV1;
  runtimeAccountIdentitySelections: ReadonlyArray<RuntimeAccountIdentitySelectionInput>;
  diagnostics?: readonly ConnectedServicesMaterializationDiagnostic[];
  /**
   * Per-session decisions this spawn attempt created. The caller records the launched runner for
   * each, or releases them after a definite pre-launch failure (spec A.4). Absent means none.
   */
  perSessionSpawnDecisionIds?: ReadonlyArray<string>;
  /**
   * Every per-session decision the launched runner will carry, created by this attempt or reused
   * (a resumed pending target). The caller records the runner it actually starts against each: the
   * only proof that a decision's runner was launched (spec A.5 T20).
   */
  perSessionLaunchDecisionIds?: ReadonlyArray<string>;
}>;

/**
 * The one entry every caller resolves a session's or run's connected-service auth through: daemon
 * spawn, existing-state handoff, execution-run bridge, direct CLI launch and capabilities probe.
 *
 * A session is only ever bound to its provider's one account pool (Eric, 2026-12-08). So every
 * direct (single-account) binding is first rewritten to that pool (`bindSpawnToProviderPools`),
 * and the returned `connectedServicesBindings` name the pool. Auth admitted ahead of the spawn
 * (`admittedAuth`) was mapped onto the pool when it was admitted.
 *
 * A probe (`materializationPurpose: 'probe'`) binds nothing: it materializes a disposable home under
 * a fresh identity to read one account's capabilities, and must never mutate (no group switch, no
 * refresh, no per-session decision; see the capabilities handler). It resolves its bindings as given.
 */
export async function resolveConnectedServiceAuthForSpawn(
  params: ConnectedServiceSpawnResolutionInput,
): Promise<ConnectedServiceSpawnResolution | null> {
  params.signal?.throwIfAborted();
  if (params.admittedAuth) return await resolveConnectedServiceAuthForSpawnOfExactBindings(params);
  return await resolveConnectedServiceAuthForSpawnOfExactBindings(await bindSpawnToProviderPools(params));
}

/**
 * Resolves `connectedServicesBindingsRaw` exactly as given, a direct (single-account) binding
 * included. Only `resolveConnectedServiceAuthForSpawn` calls it in production; it is exported so the
 * resolver's own tests can drive the account-level machinery a pool's member resolves through.
 */
export async function resolveConnectedServiceAuthForSpawnOfExactBindings(
  params: ConnectedServiceSpawnResolutionInput,
): Promise<ConnectedServiceSpawnResolution | null> {
  params.signal?.throwIfAborted();
  if (params.nativeSource.kind === 'session_continuation'
    && params.connectedServiceMaterializationIdentityV1?.id !== params.nativeSource.materializationIdentityId) {
    throw new ConnectedServiceSpawnContinuationIdentityError(
      params.nativeSource.sessionId,
      params.nativeSource.materializationIdentityId,
      params.connectedServiceMaterializationIdentityV1?.id ?? null,
    );
  }
  const admitted = params.admittedAuth ?? await admitConnectedServiceAuthForSpawnOfExactBindings(params);
  if (!admitted) return null;
  const { perSessionSpawnDecisionIds, groupSelections } = admitted;
  try {
    const resolved = await materializeAdmittedConnectedServiceAuthForSpawn(params, admitted);
    if (resolved === null) {
      await releasePerSessionSpawnDecisions(params.perSessionAssignment, perSessionSpawnDecisionIds);
      return null;
    }
    const perSessionLaunchDecisionIds = [...groupSelections.values()]
      .flatMap((group) => (group.perSession ? [group.perSession.decisionId] : []));
    return { ...resolved, perSessionSpawnDecisionIds, perSessionLaunchDecisionIds };
  } catch (error) {
    await releasePerSessionSpawnDecisions(params.perSessionAssignment, perSessionSpawnDecisionIds);
    throw error;
  }
}

function resolveSpawnRequiredModelIds(modelId: string | null | undefined): ReadonlyArray<string> {
  const trimmed = modelId?.trim();
  return trimmed && trimmed !== 'default' ? [trimmed] : [];
}

async function materializeAdmittedConnectedServiceAuthForSpawn(
  params: ConnectedServiceSpawnResolutionInput,
  admitted: ConnectedServiceSpawnAdmission,
): Promise<Omit<ConnectedServiceSpawnResolution, 'perSessionSpawnDecisionIds' | 'perSessionLaunchDecisionIds'> | null> {
  const { selections, recordsByServiceId, credentialRevisionsByServiceId, groupSelections, forceSpawnPreflightOauthRefresh } = admitted;
  params.signal?.throwIfAborted();
  const clock = params.nowMs ?? (() => Date.now());
  const readServerCurrentCredential = createReadServerCurrentSpawnCredential(params);
  const maxMaterializationAttempts = resolveMaxSpawnMaterializationAttempts(groupSelections);
  for (let attempt = 0; attempt < maxMaterializationAttempts; attempt += 1) {
    const selectionsByServiceId = buildSelectionsByServiceIdForSpawn({
      selections,
      recordsByServiceId,
      credentialRevisionsByServiceId,
      groupSelections,
    });
    const connectedServicesBindings = buildCanonicalConnectedServicesBindingsForSpawn({
      selections,
      groupSelections,
    });

    try {
      const materialized = await materializeAndVerifyConnectedServiceAuthForSpawn({
        agentId: params.agentId,
        materializationPurpose: params.materializationPurpose,
        materializationKey: params.materializationKey,
        connectedServiceMaterializationIdentityV1: params.connectedServiceMaterializationIdentityV1 ?? null,
        activeServerDir: params.activeServerDir,
        baseDir: params.baseDir,
        sessionDirectory: params.sessionDirectory ?? null,
        recordsByServiceId,
        credentialRevisionsByServiceId,
        selectionsByServiceId,
        accountSettings: params.accountSettings ?? null,
        processEnv: params.processEnv ?? process.env,
        nativeSource: params.nativeSource,
        previousMaterializedRoot: params.previousMaterializedRoot,
        existingSessionMetadata: params.existingSessionMetadata,
        refreshService: params.credentialRefreshService ?? null,
        forceOauthRefresh: forceSpawnPreflightOauthRefresh,
        clock,
        readServerCurrentCredential,
        vendorResumeId: params.vendorResumeId ?? null,
        resumeReachabilityRequired: params.resumeReachabilityRequired ?? false,
        candidatePersistedSessionFile: params.candidatePersistedSessionFile ?? null,
        sessionStateMode: params.sessionStateMode,
        signal: params.signal,
        onCleanup: params.onCleanup,
        validateGroupMutationCurrentness: createConnectedServiceGroupMutationCurrentnessValidator({
          api: params.api,
          credentials: params.credentials,
        }),
      });
      if (materialized === null) {
        if (params.sessionStateMode === 'existing') {
          throw new Error('connected_service_existing_state_materialization_unavailable');
        }
        return null;
      }
      return {
        ...materialized,
        connectedServicesBindings,
        runtimeAccountIdentitySelections: buildRuntimeAccountIdentitySelectionsForSpawn(selectionsByServiceId, groupSelections),
      };
    } catch (error) {
      if (!(error instanceof ConnectedServiceSpawnMaterializationError)) throw error;
      if (attempt >= maxMaterializationAttempts - 1) throw error;
      const switched = await maybeSwitchGroupAfterSpawnMaterializationFailure({
        error,
        groupSelections,
        recordsByServiceId,
        credentialRevisionsByServiceId,
        credentials: params.credentials,
        api: params.api,
        ...(params.sessionId ? { sessionId: params.sessionId } : {}),
        authGroupSwitchCoordinator: params.authGroupSwitchCoordinator ?? null,
        nowMs: clock(),
      });
      if (!switched) throw error;
      // The switch reselected the group's member and reloaded its credential. Group authority and the
      // current generation are not health permission: the newly current binding must pass the same
      // exact-health gate as the preflight before its credential is materialized or returned. This
      // matters most for a setup token, which no refresh would otherwise check.
      await assertCredentialHealthAllowsSpawn({
        api: params.api,
        credentialBindings: buildCurrentSpawnCredentialBindings({ selections, groupSelections }),
      });
      params.signal?.throwIfAborted();
    }
  }

  return null;
}

/**
 * The §2 hard post-materialization re-verify gate. Runs ONLY for a resume-continuity spawn — i.e.
 * shared-state continuity was requested AND a vendor resume reference is present. Proves the target
 * the vendor will actually read (from the REAL materialized env) via the central reachability
 * dispatcher; on a genuine miss it fails closed with a concrete structured reason BEFORE the vendor
 * launches, instead of letting the spawned process crash resuming a missing file.
 *
 * A fresh (no-resume) spawn and an isolated (no continuity) spawn are not gated. Per D8 the
 * cross-machine fallback is preserved by the provider probe itself (a stale absolute hint degrades to
 * the id+cwd native search), so this gate only fires when state is genuinely unreachable.
 *
 * When reachability IS required and a resume reference is present but a required gate input (`cwd`) is
 * missing, the gate FAILS CLOSED with `resume_reachability_inputs_missing` rather than silently
 * skipping — a plumbing fault must not be able to disable the hard gate for a continuity resume.
 */
async function assertSpawnResumeReachable(params: Readonly<{
  agentId: CatalogAgentId;
  materializedEnv: Readonly<Record<string, string>>;
  processEnv?: NodeJS.ProcessEnv;
  vendorResumeId: string | null;
  cwd: string | null;
  resumeReachabilityRequired: boolean;
  candidatePersistedSessionFile: string | null;
}>): Promise<void> {
  if (!params.resumeReachabilityRequired) return;
  const vendorResumeId = typeof params.vendorResumeId === 'string' ? params.vendorResumeId.trim() : '';
  // No vendor resume reference => this is a fresh (non-resume) spawn; the continuity gate does not
  // apply (see the `vendorResumeId` param contract). A fresh spawn is never gated.
  if (!vendorResumeId) return;

  // A RESUME is requested and reachability is REQUIRED, but a gate input (cwd) is missing. This is a
  // plumbing fault, not a fresh spawn: returning here would SILENTLY disable the hard gate and let the
  // vendor launch resuming a path we never proved. Fail closed with the structured continuity reason
  // (same taxonomy as a genuine miss) instead of passing.
  const cwd = typeof params.cwd === 'string' ? params.cwd.trim() : '';
  if (!cwd) {
    throw new ConnectedServiceSpawnResumeUnreachableError({
      agentId: params.agentId,
      vendorResumeId,
      cwd: '',
      targetMaterializedRoot: resolveConnectedServiceTargetMaterializedRoot({
        agentId: params.agentId,
        targetMaterializedEnv: params.materializedEnv,
      }),
      reason: 'resume_reachability_inputs_missing',
    });
  }

  const reachability = await verifySpawnResumeReachability({
    agentId: params.agentId,
    processEnv: params.processEnv,
    vendorResumeId,
    cwd,
    materializedEnv: params.materializedEnv,
    candidatePersistedSessionFile: params.candidatePersistedSessionFile,
  });
  if (reachability.ok) return;

  throw new ConnectedServiceSpawnResumeUnreachableError({
    agentId: params.agentId,
    vendorResumeId,
    cwd,
    targetMaterializedRoot: resolveConnectedServiceTargetMaterializedRoot({
      agentId: params.agentId,
      targetMaterializedEnv: params.materializedEnv,
    }),
    reason: reachability.reason,
  });
}
