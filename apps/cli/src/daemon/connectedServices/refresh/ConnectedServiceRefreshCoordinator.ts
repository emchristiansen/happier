import type { RefusedRuntimeCredential } from './refreshTypes';
import type { ClaudeRefreshRejection } from './claudeRefreshRestart';
import type { ConnectedServiceProfileHealth } from '@/cloud/connectedServices/resolveConnectedServiceCredentials';
import { connectedServiceUsageRequiresOrganizationId } from '@happier-dev/protocol';
import {
  ConnectedServiceCredentialRevisionV1Schema,
  type AccountSettings,
  type ConnectedServiceCredentialRecordV1,
  type ConnectedServiceCredentialRevisionV1,
  type ConnectedServiceExecutionAuthorityV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';
import { scheduledClaudeSubscriptionRefreshLead } from './constants';
import { isDeepStrictEqual } from 'node:util';

import type { ApiClient } from '@/api/api';
import { readHttpStatus } from '@/api/client/httpStatusError';
import { serializeAxiosErrorForLog } from '@/api/client/serializeAxiosErrorForLog';
import type { CatalogAgentId } from '@/backends/types';
import type { Credentials } from '@/persistence';
import { logger } from '@/ui/logger';
import {
  type CodexChatGptAuthTokensRefreshResponse,
  type CodexChatGptAuthTokensRefreshSelection,
} from '@/backends/codex/connectedServices/codexChatGptAuthTokensRefreshBridgeContract';
import { createCodexChatGptBridgeRefreshHooks } from '@/backends/codex/connectedServices/createCodexChatGptBridgeRefreshHooks';
import {
  type ClaudeSubscriptionAuthTokensRefreshResponse,
  type ClaudeSubscriptionAuthTokensRefreshSelection,
} from '@/backends/claude/connectedServices/claudeSubscriptionAuthTokensRefreshBridgeContract';
import { createClaudeSubscriptionBridgeRefreshHooks } from '@/backends/claude/connectedServices/createClaudeSubscriptionBridgeRefreshHooks';
import type {
  ConnectedServiceBridgeRefreshCapabilities,
  ConnectedServiceBridgeRefreshProfileHooks,
} from './bridgeRefreshHooks';
import { computeConnectedServiceAccessTokenFingerprint } from './credentialFreshness/tokenFingerprint';
import { resolveConnectedServiceCredentialsWithRevisions } from '@/cloud/connectedServices/resolveConnectedServiceCredentials';
import { materializeConnectedServicesForSpawn } from '../materialize/materializeConnectedServicesForSpawn';
import { createConnectedServiceGroupMutationCurrentnessValidator } from '../credentials/createConnectedServiceGroupMutationCurrentnessValidator';
import {
  collectBlockingConnectedServicesMaterializationDiagnostics,
  ConnectedServiceNativeSourceProvenanceError,
  type ConnectedServicesMaterializationDiagnostic,
} from '../materialize/providerMaterializerTypes';
import { buildRefreshAbortSignal, refreshConnectedAccountOauthTokens } from './serviceRefreshers';
import {
  getConnectedAccountDescriptor,
  readConnectedServiceCredentialOrganizationId,
} from '../descriptors/connectedAccountDescriptors';
import { ConnectedServiceOauthRefreshError } from './serviceRefreshers';
import { resolveForcedRefreshFreshnessDecision } from './credentialFreshness/adoptFreshFirst';
import { resolveConnectedServiceCredentialLifecycleDescriptor } from '@/backends/catalog';
import type {
  ConnectedServiceCredentialLifecycleDescriptor,
  ConnectedServiceRefreshReason,
} from '@/daemon/connectedServices/credentials/lifecycleTypes';
import { readConnectedServiceMaterializationIdentityV1 } from '../materialize/createConnectedServiceMaterializationIdentity';
import {
  ConnectedServiceRuntimeRegistry,
} from '../runtimeRegistry/registry';
import {
  ConnectedServiceBridgeSelectionAuthorizationError,
  resolveCurrentBridgeSelectionForTarget,
} from './bridgeAuthorization';
import type { ConnectedServiceChildSelection } from '../connectedServiceChildEnvironment';
import {
  buildMaterializationFailureRefreshResult,
  buildMissingRuntimeAuthTargetRefreshResult,
  buildRefreshDiagnostic,
  isReauthRequiredFailure,
  persistCredentialHealthForMaterializationFailure,
  persistCredentialHealthForRefreshResult,
} from './refreshDiagnostics';
import {
  canReprobeCredentialHealth,
  credentialHealthReprobeDelayMs,
  isReconnectRequiredProfileStatus,
  readCredentialHealthForRefresh,
  shouldBlockRefreshForCredentialHealth,
  type CredentialHealthForRefresh,
  type CredentialHealthReprobeState,
} from './credentialHealthReprobe';
import {
  buildUpdatedOauthRecord,
  isChangedUsableOauthCredentialRevision,
} from './oauthCredentialRecords';
import {
  persistRefreshedCredential,
  readCredentialForRefresh,
} from './credentialStore';
import {
  clearRegisteredGroupMemberRuntimeStateWithPositiveEvidence,
} from './memberRuntimeStateEvidence';
import type {
  ConnectedServiceProjectedAccountPoolOauthProfile,
  ConnectedServiceProjectedCredential,
  ConnectedServiceProjectedCredentialBoundary,
} from '../accountGroups/generation/connectedServiceProjectionSnapshot';
import {
  buildResolvedSelectionsForTarget,
  canonicalizeTargetSelectionsForRematerialization,
  resolveSpawnTargetMaterializationIdentity,
} from './rematerialization';
import type {
  BoundProfile,
  ConnectedServiceCredentialHealthNotificationStatus,
  ConnectedServiceCredentialHealthNotificationTarget,
  ConnectedServiceCredentialRefreshDiagnostic,
  ConnectedServiceCredentialRefreshResult,
  ConnectedServiceRuntimeAuthCredentialRefreshResult,
  ConnectedServiceCredentialSource,
  ConnectedServiceQuotaCredentialRefreshOutcome,
  RematerializedTargetsResult,
  RematerializedTargetFailure,
  SpawnTarget,
} from './refreshTypes';

export type {
  ConnectedServiceCredentialHealthNotificationStatus,
  ConnectedServiceCredentialHealthNotificationTarget,
  ConnectedServiceCredentialRefreshDiagnostic,
  ConnectedServiceCredentialRefreshResult,
  ConnectedServiceRuntimeAuthCredentialRefreshResult,
  ConnectedServiceCredentialRefreshStatus,
} from './refreshTypes';
export {
  CONNECTED_SERVICE_BRIDGE_SELECTION_NOT_AUTHORIZED,
  ConnectedServiceBridgeSelectionAuthorizationError,
  isConnectedServiceBridgeSelectionAuthorizationError,
} from './bridgeAuthorization';
export type {
  ConnectedServiceMaterializationCredentialRefreshClassification,
} from './refreshDiagnostics';
export {
  classifyConnectedServiceMaterializationDiagnosticForCredentialRefresh,
} from './refreshDiagnostics';

function bindingKey(binding: BoundProfile): string {
  return `${binding.serviceId}/${binding.profileId}`;
}

type ScheduledRefreshStage =
  | 'credential_check' | 'credential_read' | 'credential_health_read'
  | 'lease_acquisition' | 'lease_contention_wait' | 'leased_credential_read'
  | 'provider_refresh' | 'lease_renewal_settlement' | 'credential_persistence'
  | 'persisted_credential_read' | 'credential_distribution'
  | 'credential_health_persistence' | 'credential_health_notification'
  | 'credential_ready_wait' | 'credential_refresh_completion';

export type ConnectedServiceAuthUpdatedApplicationResult = Readonly<{
  /** Runtime identities whose exact refreshed credential was accepted by the live application owner. */
  appliedRuntimeIdentityKeys: ReadonlySet<string>;
}>;

type RefreshedBindingDistributionResult = RematerializedTargetsResult &
  ConnectedServiceAuthUpdatedApplicationResult;

const EMPTY_AUTH_UPDATED_APPLICATION_RESULT: ConnectedServiceAuthUpdatedApplicationResult = Object.freeze({
  appliedRuntimeIdentityKeys: new Set<string>(),
});

/**
 * A credential refresh result and whether its rotation's distribution has finished. `in_flight`
 * means the caller adopted another caller's persisted rotation (`credentialReady`) while that
 * rotation's distribution, `onAuthUpdated` included, was still running.
 */
type OauthBindingRefreshOutcome = Readonly<{
  result: ConnectedServiceCredentialRefreshResult;
  distribution: 'settled' | 'in_flight';
}>;

/**
 * A forced caller may adopt an already-in-flight refresh only when that refresh actually
 * exercised (or attempted) a rotation. A `not_needed` early-return performed no rotation, so a
 * forced caller must still run its own refresh; every other outcome is either a real rotation or a
 * terminal condition that a duplicate concurrent refresh would not improve.
 */
function inFlightResultSatisfiesCaller(
  result: ConnectedServiceCredentialRefreshResult,
  caller: Readonly<{ force: boolean; ensureProviderContext?: boolean }>,
  providerContextAttempted: boolean,
): boolean {
  if (result.adoptedCurrent) return false;
  if (caller.ensureProviderContext && !providerContextAttempted
    && (result.status === 'not_needed' || result.status === 'refreshed')
    && result.credential && !readConnectedServiceCredentialOrganizationId(result.credential)) return false;
  if (!caller.force) return true;
  return result.status !== 'not_needed';
}

async function defaultSleepMs(ms: number): Promise<void> {
  await new Promise<void>((resolve) => {
    const timeout = setTimeout(resolve, Math.max(0, Math.trunc(ms)));
    (timeout as unknown as { unref?: () => void }).unref?.();
  });
}

function resolveRuntimeAuthRematerializationFailures(input: Readonly<{
  result: RematerializedTargetsResult;
  sessionId: string | null;
}>): ReadonlyArray<RematerializedTargetFailure> {
  if (input.sessionId) {
    const sessionFailures = input.result.failedTargets.filter((failure) => failure.target.sessionId === input.sessionId);
    if (sessionFailures.length > 0) return sessionFailures;
    const sessionWasAffected = input.result.affectedTargets.some((target) => target.sessionId === input.sessionId);
    return sessionWasAffected ? [] : input.result.failedTargets;
  }
  if (input.result.affectedTargets.length === 0) return [];
  if (input.result.rematerializedTargets.length > 0) return [];
  return input.result.failedTargets;
}

function wasRuntimeAuthSessionRematerialized(input: Readonly<{
  result: RematerializedTargetsResult;
  sessionId: string | null;
}>): boolean {
  if (!input.sessionId) return true;
  return input.result.rematerializedTargets.some((target) => target.sessionId === input.sessionId);
}

function didRuntimeAuthSessionAdoptAnotherGroupMember(input: Readonly<{
  result: RematerializedTargetsResult;
  sessionId: string | null;
  binding: BoundProfile;
}>): boolean {
  if (!input.sessionId) return false;
  const target = input.result.rematerializedTargets.find((candidate) => candidate.sessionId === input.sessionId);
  if (!target) return false;
  const selection = target.selectionsByServiceId.get(input.binding.serviceId);
  return selection?.kind === 'group'
    && selection.activeProfileId !== input.binding.profileId;
}

export class ConnectedServiceCredentialRefreshError extends Error {
  readonly diagnostic: ConnectedServiceCredentialRefreshDiagnostic;

  constructor(diagnostic: ConnectedServiceCredentialRefreshDiagnostic) {
    super(`Connected service credential refresh failed: ${diagnostic.serviceId}/${diagnostic.profileId} ${diagnostic.category ?? 'unknown'}`);
    this.name = 'ConnectedServiceCredentialRefreshError';
    this.diagnostic = diagnostic;
  }
}

/**
 * What the caller of a rematerialization established about the binding whose distribution started
 * it. Only evidence produced in the same operation may stand in for reading that binding's health
 * here; without it, rematerialization reads the health itself.
 */
type DistributedBindingHealthBasis =
  /** No caller evidence, as for an external projected revision: read exact health here. */
  | Readonly<{ kind: 'read_at_rematerialization' }>
  /** A provider rotation of this binding succeeded in this operation and produced this revision. */
  | Readonly<{ kind: 'provider_rotation'; credentialRevision: ConnectedServiceCredentialRevisionV1 }>
  /**
   * The caller read this binding's exact health and decided to serve its current credential, which
   * includes the legitimate forced adoption of a token newer than the one that failed.
   */
  | Readonly<{ kind: 'caller_read_health'; health: Extract<CredentialHealthForRefresh, { kind: 'read' }> }>;

/** Health evidence a caller produced for the distributed binding in the same operation. */
type SameOperationDistributedBindingHealth = Exclude<DistributedBindingHealthBasis, { kind: 'read_at_rematerialization' }>;

const READ_HEALTH_AT_REMATERIALIZATION: DistributedBindingHealthBasis = { kind: 'read_at_rematerialization' };

const CREDENTIAL_HEALTH_REFUSAL_CODES: ReadonlySet<string> = new Set([
  'connected_service_credential_health_unavailable',
  'connected_service_credential_health_reconnect_required',
]);

/** Provenance refusals also keep an external revision unacknowledged; they never touch health. */
const NATIVE_SOURCE_REFUSAL_CODES: ReadonlySet<string> = new Set<ConnectedServiceNativeSourceProvenanceError['code']>([
  'connected_service_native_source_unrecorded',
  'connected_service_native_source_conflict',
  'connected_service_native_source_invalid',
]);

/**
 * A target that is live, canonically current and health-qualified, but whose home was left
 * unwritten because its admitted native source is unrecorded, conflicting or invalid. That is a local
 * distribution outcome, not a credential failure: the credential operation itself succeeded.
 */
function isNativeSourceProvenanceRefusal(failure: RematerializedTargetFailure): boolean {
  return NATIVE_SOURCE_REFUSAL_CODES.has(failure.diagnostic.code);
}

/**
 * An external projected credential revision was not applied because exact health refused a binding
 * it would have written. Throwing keeps the revision unacknowledged, so its producer retries it.
 */
export class ConnectedServiceExternalCredentialUpdateRefusedError extends Error {
  readonly failures: ReadonlyArray<RematerializedTargetFailure>;

  constructor(binding: BoundProfile, failures: ReadonlyArray<RematerializedTargetFailure>) {
    super(`Connected service external credential update refused (${failures.map((failure) => failure.diagnostic.code).join(', ')}): ${binding.serviceId}/${binding.profileId}`);
    this.name = 'ConnectedServiceExternalCredentialUpdateRefusedError';
    this.failures = failures;
  }
}

/**
 * The exact-health prerequisite for rematerializing one target. Rematerialization writes every
 * binding of the target, after group selections are canonicalized, so a group's current member may
 * differ from the binding whose distribution started this work. Every binding written here must
 * have exact health read now and not require reconnecting, except the distributed binding when its
 * caller supplies evidence from the same operation. Unread health is never permission, and a setup
 * token has no refresh that could check it later.
 */
async function findRematerializationCredentialHealthRefusal(input: Readonly<{
  target: SpawnTarget;
  distributedBinding: BoundProfile;
  distributedBindingHealth: DistributedBindingHealthBasis;
  readHealth: (binding: BoundProfile) => Promise<CredentialHealthForRefresh>;
}>): Promise<Readonly<{ binding: BoundProfile; diagnostic: ConnectedServicesMaterializationDiagnostic }> | null> {
  for (const candidate of input.target.bindings) {
    if (
      input.distributedBindingHealth.kind !== 'read_at_rematerialization'
      && candidate.serviceId === input.distributedBinding.serviceId
      && candidate.profileId === input.distributedBinding.profileId
    ) continue;
    const health = await input.readHealth(candidate);
    const refusal = health.kind === 'unavailable'
      ? { code: 'connected_service_credential_health_unavailable', reason: 'credential_health_unavailable' }
      : isReconnectRequiredProfileStatus(health.status)
        ? { code: 'connected_service_credential_health_reconnect_required', reason: 'blocked_by_credential_health' }
        : null;
    if (!refusal) continue;
    return {
      binding: { serviceId: candidate.serviceId, profileId: candidate.profileId },
      diagnostic: {
        code: refusal.code,
        providerId: input.target.agentId,
        severity: 'blocking',
        serviceId: candidate.serviceId,
        reason: refusal.reason,
      },
    };
  }
  return null;
}

type BridgeTokenRequest<TResponse> = Readonly<{
  serviceId: ConnectedServiceId;
  sessionId?: string | null;
  brokerSelectionIdentity?: string | null;
  forceRefresh?: boolean;
  failingAccessTokenFingerprint?: string | null;
  hooks: ConnectedServiceBridgeRefreshProfileHooks<TResponse>;
}>;

export class ConnectedServiceCredentialPersistenceError extends Error {
  constructor(binding: BoundProfile, readonly httpStatus: number | null) {
    super(`Credential persistence failed for ${binding.serviceId}/${binding.profileId} (HTTP status ${httpStatus ?? 'unavailable'})`);
    this.name = 'ConnectedServiceCredentialPersistenceError';
  }
}

type RevisionedCredentialSource = Extract<ConnectedServiceCredentialSource, { revisionSemantics: 'revisioned' }>;

/**
 * `onAuthUpdated` applies credentials to Happier sessions. An execution run carries its host
 * session's id and pid, so addressing it there would apply the run's credential to the host session
 * (possibly another agent). Runs keep their rematerialized roots and their own registry revisions.
 */
function listSessionAuthUpdatedTargets(targets: ReadonlyArray<SpawnTarget>): ReadonlyArray<SpawnTarget> {
  return targets.filter((target) => target.runtimeTargetKind === 'session');
}

export class ConnectedServiceRefreshCoordinator {
  // A failed or unconfirmed store write must retry the rotation under its original revision fence.
  private readonly pendingRotations = new Map<string, {
    sourceRevision: string;
    previousExpiresAt: number | null;
    updated: ConnectedServiceCredentialRecordV1;
  }>();
  private readonly scheduledBindingTasks = new Map<string, {
    binding: BoundProfile;
    startedAtMs: number;
    completion: Promise<void>;
    stage: ScheduledRefreshStage;
  }>();
  private readonly homeOwnershipTails = new Map<string, Promise<void>>();
  private readonly bindingHomeWork = new Map<string, Readonly<{
    homeIdentities: ReadonlyArray<string>;
    stage: 'shared_home_wait' | 'home_freshness_and_materialization';
  }>>();
  private readonly runtimeRegistry: ConnectedServiceRuntimeRegistry;
  private readonly inFlightRefreshes = new Map<string, Readonly<{
    credentialReady: Promise<ConnectedServiceCredentialRefreshResult>;
    completion: Promise<ConnectedServiceCredentialRefreshResult>;
    ensureProviderContext: boolean;
  }>>();
  private readonly inFlightRefreshRematerializations = new Map<string, Promise<RematerializedTargetsResult>>();
  private readonly inFlightRefreshAuthUpdatedNotifications = new Map<
    string,
    Promise<ConnectedServiceAuthUpdatedApplicationResult>
  >();
  /** RR-1 reentrancy guard: bindings currently mid-distribution on the 'refreshed' completion path. */
  private readonly distributingRefreshedBindings = new Set<string>();
  /** Last by-construction distribution; runtime recovery consumes it instead of materializing twice. */
  private readonly lastRefreshedDistributionByKey = new Map<string, RematerializedTargetsResult>();
  private readonly canonicalGroupStateCache = new Map<string, Readonly<{
    atMs: number;
    group: Readonly<{ activeProfileId: string | null; generation: number }> | null;
  }>>();
  private readonly credentialHealthReprobeState = new Map<string, CredentialHealthReprobeState & Readonly<{
    pendingHealth?: Readonly<{ result: ConnectedServiceCredentialRefreshResult; attemptedAt: number }>;
  }>>();
  private readonly verifiedScheduledExpiryByKey = new Map<string, Readonly<{
    expiresAt: number;
    credentialRevision: string | null;
  }>>();
  private readonly scheduledRetryBackoffByKey = new Map<string, Readonly<{
    credentialRevision: string | null;
    failureCount: number;
    nextRetryAt: number;
  }>>();
  private readonly committedQuotaCredentialByResult = new WeakMap<ConnectedServiceCredentialRefreshResult, Readonly<{
    credential: ConnectedServiceCredentialRecordV1;
    credentialRevision: string;
  }>>();
  private readonly rejectedDistributionQuotaCredentialByError = new WeakMap<object, Readonly<{
    credential: ConnectedServiceCredentialRecordV1;
    credentialRevision: string;
  }>>();
  private readonly rejectedDistributionQuotaCredentialByKey = new Map<string, Readonly<{
    credential: ConnectedServiceCredentialRecordV1;
    credentialRevision: string;
    error: unknown;
  }>>();

  constructor(private readonly params: Readonly<{
    api: ApiClient;
    credentials: Credentials;
    machineIdProvider: () => string;
    ownerIdProvider?: () => string | null | undefined;
    activeServerDir: string;
    baseDir: string;
    refreshWindowMs: number;
    refreshLeaseMs: number;
    leaseContentionWaitMaxMs?: number;
    sleepMs?: (ms: number) => Promise<void>;
    now: () => number;
    resolveProjectedCredentialHealth?: (serviceId: ConnectedServiceId, profileId: string) => ConnectedServiceProfileHealth;
    projectedPoolProfilesProvider?: () => ReadonlyArray<ConnectedServiceProjectedAccountPoolOauthProfile>;
    accountSettingsProvider?: () => AccountSettings | Readonly<Record<string, unknown>> | null | undefined;
    processEnv?: NodeJS.ProcessEnv;
    onAuthUpdated?: (event: Readonly<{
      binding: BoundProfile;
      affectedTargets: ReadonlyArray<SpawnTarget>;
      credentialRevision?: ConnectedServiceCredentialRevisionV1 | null;
      mutation?: 'replaced' | 'deleted';
      previousCredentialExpiresAt?: number;
      rejection?: ClaudeRefreshRejection;
      trigger: 'refresh_triggered_restart' | 'reconnect_propagation';
    }>) => void | ConnectedServiceAuthUpdatedApplicationResult
      | Promise<void | ConnectedServiceAuthUpdatedApplicationResult>;
    onCredentialHealthNotification?: (event: Readonly<{
      diagnostic: ConnectedServiceCredentialRefreshDiagnostic;
      healthStatus: ConnectedServiceCredentialHealthNotificationStatus;
      affectedTargets: ReadonlyArray<ConnectedServiceCredentialHealthNotificationTarget>;
    }>) => void | Promise<void>;
    logRefreshDiagnostic?: (diagnostic: ConnectedServiceCredentialRefreshDiagnostic) => void;
    runtimeRegistry?: ConnectedServiceRuntimeRegistry;
    /**
     * Resolves a provider's credential lifecycle descriptor (RR-9). The coordinator consumes the
     * descriptor's `materializedHomeMaintenance` hook rather than importing provider-specific
     * freshness logic. Defaults to the canonical catalog resolver.
     */
    resolveLifecycleDescriptor?: (
      agentId: CatalogAgentId,
    ) => Promise<ConnectedServiceCredentialLifecycleDescriptor>;
  }>) {
    this.runtimeRegistry = params.runtimeRegistry ?? new ConnectedServiceRuntimeRegistry();
  }

  observeTargetRegistrations(): () => void {
    return this.runtimeRegistry.onTargetRegistration(({ key, target }) => {
      this.logScheduling('target_registered', () => ({
        targetKind: key.kind, pid: target.pid, agentId: target.agentId,
        sessionId: target.sessionId,
        bindings: target.boundProfiles.map(({ serviceId, profileId }) => ({ serviceId, profileId })),
        targetCount: this.runtimeRegistry.listRefreshTargets().length,
        pendingBindings: this.pendingBindingObservations(),
      }));
    });
  }

  private logScheduling(event: string, metadata: () => Readonly<Record<string, unknown>>): void {
    try {
      logger.infoFile('[ConnectedServiceRefresh] Scheduling', { event, ...metadata() });
    } catch {
      // Metadata and sink failures cannot alter registry, scheduling, or auth work.
    }
  }

  private scheduledBindingObservation(binding: BoundProfile, startedAtMs: number) {
    const key = bindingKey(binding);
    const homeWork = this.bindingHomeWork.get(key);
    const stage = homeWork?.stage
      ?? (this.inFlightRefreshAuthUpdatedNotifications.has(key)
        ? 'auth_updated_notification'
        : this.inFlightRefreshRematerializations.has(key)
          ? 'rematerialization'
          : this.scheduledBindingTasks.get(key)?.stage ?? 'credential_check');
    return {
      serviceId: binding.serviceId, profileId: binding.profileId,
      elapsedMs: Math.max(0, this.params.now() - startedAtMs), stage,
    };
  }

  private pendingBindingObservations() {
    return Array.from(this.scheduledBindingTasks.values(), (task) =>
      this.scheduledBindingObservation(task.binding, task.startedAtMs));
  }

  private observeScheduledStage(binding: BoundProfile, stage: ScheduledRefreshStage): void {
    const task = this.scheduledBindingTasks.get(bindingKey(binding));
    if (!task) return;
    task.stage = stage;
    this.logScheduling('binding_stage', () => this.scheduledBindingObservation(binding, task.startedAtMs));
  }

  registerSpawnTarget(params: Readonly<{
    pid: number;
    agentId: CatalogAgentId;
    sessionId?: string | null;
    brokerSelectionIdentity?: string | null;
    materializationKey: string;
    /** Tracked session materialization identity; keeps rematerialization on the live `csm_*` root. */
    connectedServiceMaterializationIdentityV1?: unknown;
    /** Tracked session working directory; keeps workspace-trust projection on the session cwd. */
    sessionDirectory?: string | null;
    connectedServicesBindingsRaw: unknown;
    connectedServiceSelectionsEnv?: Pick<NodeJS.ProcessEnv, string>;
  }>): void {
    this.runtimeRegistry.registerTarget({
      pid: params.pid,
      agentId: params.agentId,
      sessionId: typeof params.sessionId === 'string' && params.sessionId.trim().length > 0
        ? params.sessionId.trim()
        : null,
      ...(typeof params.brokerSelectionIdentity === 'string' && params.brokerSelectionIdentity.trim().length > 0
        ? { brokerSelectionIdentity: params.brokerSelectionIdentity.trim() }
        : {}),
      materializationKey: params.materializationKey,
      connectedServiceMaterializationIdentityV1: readConnectedServiceMaterializationIdentityV1(
        params.connectedServiceMaterializationIdentityV1,
      ),
      sessionDirectory: typeof params.sessionDirectory === 'string' && params.sessionDirectory.trim().length > 0
        ? params.sessionDirectory.trim()
        : null,
      connectedServicesBindingsRaw: params.connectedServicesBindingsRaw,
      ...(params.connectedServiceSelectionsEnv ? { connectedServiceSelectionsEnv: params.connectedServiceSelectionsEnv } : {}),
    });
  }

  unregisterPid(pid: number): void {
    this.runtimeRegistry.unregisterPid(pid);
  }

  transferPid(fromPid: number, toPid: number): void {
    this.runtimeRegistry.transferPid(fromPid, toPid);
  }

  async tickOnce(storedProfiles: readonly BoundProfile[] = []): Promise<void> {
    const now = this.params.now();
    const unique = new Map<string, BoundProfile>();
    const errors: unknown[] = [];

    // On 2026-12-02 four idle Claude logins expired while waiting for a quota check.
    // Schedule stored logins through the same refresh window and lease as active bindings.
    for (const { serviceId, profileId } of storedProfiles) {
      const binding = { serviceId, profileId };
      unique.set(bindingKey(binding), binding);
    }
    const targets = this.runtimeRegistry.listRefreshTargets();
    for (const target of targets) {
      for (const binding of target.bindings) {
        unique.set(bindingKey(binding), binding);
      }
    }

    for (const profile of this.params.projectedPoolProfilesProvider?.() ?? []) {
      const binding: BoundProfile = { serviceId: profile.serviceId, profileId: profile.profileId };
      const key = bindingKey(binding);
      if (unique.has(key)) continue;
      const projectedRevision = profile.credentialRevision ?? null;
      let reprobe = this.credentialHealthReprobeState.get(key);
      if (reprobe) {
        if (projectedRevision !== null && reprobe.credentialRevision !== projectedRevision) {
          this.resetCredentialHealthReprobe(binding);
          this.scheduledRetryBackoffByKey.delete(key);
          this.verifiedScheduledExpiryByKey.delete(key);
          reprobe = undefined;
        } else if (reprobe.pendingHealth) {
          // Retry a pending health settlement for the same revision even if projected health
          // already flipped to needs_reauth or expiry is no longer near-term.
          if (now >= reprobe.nextProbeAt) {
            unique.set(key, binding);
          }
          continue;
        }
      }
      if (isReconnectRequiredProfileStatus(profile.status)) continue;
      if (reprobe && now < reprobe.nextProbeAt) continue;
      const verifiedExpiry = this.verifiedScheduledExpiryByKey.get(key);
      if (verifiedExpiry && projectedRevision !== null && verifiedExpiry.credentialRevision !== projectedRevision) {
        this.verifiedScheduledExpiryByKey.delete(key);
        this.scheduledRetryBackoffByKey.delete(key);
      }
      const retryBackoff = this.scheduledRetryBackoffByKey.get(key);
      if (retryBackoff) {
        if (projectedRevision !== null && retryBackoff.credentialRevision !== projectedRevision) {
          this.scheduledRetryBackoffByKey.delete(key);
        } else if (now < retryBackoff.nextRetryAt) {
          continue;
        }
      }
      const effectiveExpiresAt = this.verifiedScheduledExpiryByKey.get(key)?.expiresAt ?? profile.expiresAt;
      if (typeof effectiveExpiresAt !== 'number' || !Number.isFinite(effectiveExpiresAt)) continue;
      if (effectiveExpiresAt - now > this.params.refreshWindowMs) continue;
      unique.set(key, binding);
    }

    this.logScheduling('tick_started', () => ({
      targetCount: targets.length, bindingCount: unique.size,
      pendingBindings: this.pendingBindingObservations(),
    }));

    // Retained rotations also stay observable if their last session unregisters.
    for (const task of this.scheduledBindingTasks.values()) {
      if (now - task.startedAtMs >= this.params.refreshLeaseMs) {
        this.warnPendingScheduledBinding(task.binding, task.startedAtMs);
      }
    }

    // One retained task per binding; distinct bindings already have independent
    // server refresh leases. A pending task keeps custody of its rotation even
    // after the scheduling budget expires, without holding up later ticks.
    await Promise.all(Array.from(unique.values(), async (binding) => {
      try {
        await this.checkScheduledBinding(binding, now);
      } catch (error) {
        errors.push(error);
      }
    }));

    this.logScheduling('tick_completed', () => ({
      targetCount: targets.length, bindingCount: unique.size,
      elapsedMs: Math.max(0, this.params.now() - now),
      outcome: errors.length > 0 ? 'failure' : 'success', errorCount: errors.length,
      pendingBindings: this.pendingBindingObservations(),
    }));
    if (errors.length > 0) {
      throw new AggregateError(errors, 'Connected services refresh tick failed');
    }
  }

  private async checkScheduledBinding(binding: BoundProfile, now: number): Promise<void> {
    const key = bindingKey(binding);
    const existing = this.scheduledBindingTasks.get(key);
    if (existing) {
      this.logScheduling('binding_skipped', () => ({
        ...this.scheduledBindingObservation(binding, existing.startedAtMs), reason: 'pending_task',
      }));
      return;
    }

    let schedulingBudgetExpired = false;
    const task = {
      binding,
      startedAtMs: now,
      stage: 'credential_check' as ScheduledRefreshStage,
      completion: Promise.resolve()
        .then(async () => {
          await this.maybeRefreshBinding(binding, this.params.now());
          this.logScheduling('binding_completed', () => ({
            ...this.scheduledBindingObservation(binding, now), outcome: 'success',
          }));
        })
        .catch((error: unknown) => {
          this.logScheduling('binding_completed', () => ({
            ...this.scheduledBindingObservation(binding, now), outcome: 'failure', errorValuesOmitted: true,
            ...(error instanceof ConnectedServiceCredentialPersistenceError ? { persistenceHttpStatus: error.httpStatus } : {}),
          }));
          if (schedulingBudgetExpired) {
            logger.warn('[ConnectedServiceRefresh] Pending scheduled binding failed', {
              serviceId: binding.serviceId, profileId: binding.profileId, error,
            });
          }
          throw error;
        })
        .finally(() => {
          if (this.scheduledBindingTasks.get(key) === task) {
            this.scheduledBindingTasks.delete(key);
          }
        }),
    };
    this.scheduledBindingTasks.set(key, task);
    this.logScheduling('binding_started', () => this.scheduledBindingObservation(binding, now));

    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        task.completion,
        new Promise<void>((resolve) => {
          timer = setTimeout(() => {
            schedulingBudgetExpired = true;
            this.warnPendingScheduledBinding(binding, task.startedAtMs);
            resolve();
          }, this.params.refreshLeaseMs);
          timer.unref?.();
        }),
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  private warnPendingScheduledBinding(binding: BoundProfile, startedAtMs: number): void {
    this.logScheduling('binding_pending', () => this.scheduledBindingObservation(binding, startedAtMs));
    const key = bindingKey(binding);
    const homeWork = this.bindingHomeWork.get(key);
    const awaitStage = homeWork?.stage
      ?? (this.inFlightRefreshAuthUpdatedNotifications.has(key)
        ? 'auth_updated_notification'
        : this.inFlightRefreshRematerializations.has(key)
          ? 'rematerialization'
          : this.inFlightRefreshes.has(key)
            ? 'credential_refresh_completion'
            : 'credential_check');
    logger.warn('[ConnectedServiceRefresh] Scheduled binding still pending', {
      serviceId: binding.serviceId,
      profileId: binding.profileId,
      ageMs: Math.max(0, this.params.now() - startedAtMs),
      awaitStage,
      ...(homeWork ? { homeIdentities: homeWork.homeIdentities } : {}),
    });
  }

  async refreshOpenAiCodexChatGptTokensForBridge(input: Readonly<{
    sessionId?: string | null;
    /** Broker selection identity for shared-server providers (R3-6). Wire `selection` is IGNORED. */
    brokerSelectionIdentity?: string | null;
    selection?: CodexChatGptAuthTokensRefreshSelection;
    chatgptPlanType: string | null;
    forceRefresh?: boolean;
    failingAccessTokenFingerprint?: string | null;
  }>): Promise<CodexChatGptAuthTokensRefreshResponse> {
    return await this.refreshServiceTokensForBridge({
      serviceId: 'openai-codex',
      sessionId: input.sessionId,
      brokerSelectionIdentity: input.brokerSelectionIdentity,
      forceRefresh: input.forceRefresh,
      failingAccessTokenFingerprint: input.failingAccessTokenFingerprint,
      hooks: createCodexChatGptBridgeRefreshHooks({
        chatgptPlanType: input.chatgptPlanType,
        capabilities: this.bridgeRefreshCapabilities(),
      }),
    });
  }

  /**
   * Daemon-side handler for the OpenCode Claude broker bridge: deliver a fresh Anthropic ACCESS
   * token (never the refresh token). Reuses the canonical per-binding refresh (single-flight,
   * rotation-aware, persists the rotated refresh token) for subscription OAuth; setup-tokens are
   * long-lived access tokens and are returned as-is (nothing to refresh).
   */
  async refreshClaudeSubscriptionTokensForBridge(input: Readonly<{
    sessionId?: string | null;
    /**
     * Broker selection identity for shared-server providers (R3-6). Retained
     * `selection` on the wire is IGNORED for identity — the daemon re-resolves the current binding.
     */
    brokerSelectionIdentity?: string | null;
    selection?: ClaudeSubscriptionAuthTokensRefreshSelection;
    forceRefresh?: boolean;
    failingAccessTokenFingerprint?: string | null;
  }>): Promise<ClaudeSubscriptionAuthTokensRefreshResponse> {
    return await this.refreshServiceTokensForBridge({
      serviceId: 'claude-subscription',
      sessionId: input.sessionId,
      brokerSelectionIdentity: input.brokerSelectionIdentity,
      forceRefresh: input.forceRefresh,
      failingAccessTokenFingerprint: input.failingAccessTokenFingerprint,
      hooks: createClaudeSubscriptionBridgeRefreshHooks({
        capabilities: this.bridgeRefreshCapabilities(),
      }),
    });
  }

  /**
   * CS-FIX-1: the ONE generic access-token bridge-refresh skeleton. It owns the SHARED orchestration
   * every provider bridge needs — the single authz choke point (R3-3/R3-6), the F6
   * adopt-current-if-valid freshness decision, the positive-evidence runtime-state clear, forced
   * distribution, and the single `refreshOauthBinding` rotation owner — and delegates ONLY the
   * provider-specific steps (profile resolution, current-token probe incl. setup-token short-circuit,
   * refreshed-response shaping incl. any post-rotation materialization) to the provider's bridge hook.
   * A new provider adds a hook module and a thin typed adapter above; the skeleton never changes.
   */
  private async refreshServiceTokensForBridge<TResponse>(input: BridgeTokenRequest<TResponse>): Promise<TResponse> {
    const caller = {
      sessionId: input.sessionId,
      brokerSelectionIdentity: input.brokerSelectionIdentity,
      serviceId: input.serviceId,
    };
    const selection = this.resolveAuthorizedBridgeSelectionForBridge(caller);
    const profileId = input.hooks.resolveProfileId(selection);
    const response = await this.serveBridgeTokensForSelection(input, selection, profileId);
    // Every arm awaits health, provider or distribution work. Authority to receive the token is the
    // caller's live registration, not the selection captured at entry: a caller released, or cut over
    // to another profile, meanwhile receives nothing. A rotation that persisted stays persisted, with
    // its truthful health; only the delivery is refused.
    const current = this.resolveAuthorizedBridgeSelectionForBridge(caller);
    if (input.hooks.resolveProfileId(current) !== profileId) {
      throw new ConnectedServiceBridgeSelectionAuthorizationError();
    }
    return response;
  }

  private async serveBridgeTokensForSelection<TResponse>(
    input: BridgeTokenRequest<TResponse>,
    selection: ConnectedServiceChildSelection,
    profileId: string,
  ): Promise<TResponse> {
    const binding = { serviceId: input.serviceId, profileId };

    // Every arm below serves or materializes a credential, so the selected profile's exact health is
    // acquired first. Unread health is never permission; a non-refreshable token or a forced
    // adopt-current decision does not replace it.
    const credentialHealth = await readCredentialHealthForRefresh({
      api: this.params.api,
      binding,
    });
    if (credentialHealth.kind === 'unavailable') {
      throw new ConnectedServiceCredentialRefreshError(buildRefreshDiagnostic({
        binding,
        reason: 'provider_auth_bridge',
        status: 'credential_health_unavailable',
        now: this.params.now(),
        refreshWindowMs: this.params.refreshWindowMs,
      }));
    }
    const credentialHealthAllowsAdoption = !isReconnectRequiredProfileStatus(credentialHealth.status);

    const probe = await input.hooks.probeCurrentToken(binding);
    if (probe.kind === 'non_refreshable') {
      if (!credentialHealthAllowsAdoption) {
        // A setup token cannot be rotated, so there is no reprobe: reconnect-required health refuses it.
        throw new ConnectedServiceCredentialRefreshError(buildRefreshDiagnostic({
          binding,
          reason: 'provider_auth_bridge',
          status: 'blocked_by_credential_health',
          now: this.params.now(),
          refreshWindowMs: this.params.refreshWindowMs,
        }));
      }
      this.logBridgeCurrentTokenAdoptionDiagnostic({
        serviceId: input.serviceId,
        profileId,
        reason: 'setup_token',
        accessToken: probe.accessToken,
      });
      return probe.response;
    }
    // F6: return the CURRENT access token if still valid + not forced (avoid rotating on every cold
    // broker cache-miss). The broker forces a rotation ONLY on its 401-retry path; there, a current
    // token newer than the failing one is adopted even when the read health reflects that
    // predecessor's failure. Otherwise reconnect-required health falls through to the health-gated
    // refresh, which owns the legitimate reprobe.
    if (probe.kind === 'adoptable') {
      const forceDecision = resolveForcedRefreshFreshnessDecision({
        force: input.forceRefresh === true,
        currentAccessToken: probe.accessToken,
        currentTokenAdoptable: true,
        failingAccessTokenFingerprint: input.failingAccessTokenFingerprint,
      });
      if (
        (input.forceRefresh === true && forceDecision.kind === 'adopt_current')
        || (input.forceRefresh !== true && credentialHealthAllowsAdoption)
      ) {
        if (input.forceRefresh === true) {
          await this.distributeRefreshedBinding(binding, { kind: 'caller_read_health', health: credentialHealth });
        }
        this.logBridgeCurrentTokenAdoptionDiagnostic({
          serviceId: input.serviceId,
          profileId,
          reason: input.forceRefresh === true ? 'adopted_current' : 'not_needed',
          accessToken: probe.accessToken,
        });
        return probe.buildResponse(selection);
      }
    }

    const updated = await this.refreshOauthBinding(
      binding,
      this.params.now(),
      { force: true, reason: 'provider_auth_bridge' },
    );
    if (updated.status !== 'refreshed' || updated.credential?.kind !== 'oauth') {
      throw new ConnectedServiceCredentialRefreshError(updated.diagnostic);
    }
    if (!updated.credentialRevision) {
      throw new ConnectedServiceCredentialRefreshError(updated.diagnostic);
    }
    return await input.hooks.finalizeRefreshedResponse({
      binding,
      selection,
      credential: updated.credential,
      credentialRevision: updated.credentialRevision,
    });
  }

  /**
   * Coordinator-owned runtime capabilities exposed to provider bridge hooks (CS-FIX-1). Provider
   * hooks reach daemon internals ONLY through this context, so they never re-implement the shared
   * skeleton and the coordinator stays the single owner of credential reads, freshness, and
   * rematerialization.
   */
  private bridgeRefreshCapabilities(): ConnectedServiceBridgeRefreshCapabilities {
    return {
      now: () => this.params.now(),
      readCredentialSource: (binding) => readCredentialForRefresh({
        api: this.params.api,
        credentials: this.params.credentials,
        binding,
      }),
      isOauthSourceStillValid: (source) => this.isOauthSourceStillValidForBridge(source),
      resolveSourceExpiresAt: (source) => this.resolveExpiresAtForSource(source),
      rematerializeTargets: async (binding, rotation) => {
        const distribution = await this.rematerializeTargetsForBindingDetailed(binding, {
          kind: 'provider_rotation',
          credentialRevision: ConnectedServiceCredentialRevisionV1Schema.parse(rotation.credentialRevision),
        });
        // Initial bridge authorization is anchored to a live target. If none remains current,
        // a cutover or release has removed authority to return this captured credential as current.
        // A live target refused only for native-source provenance is still current and qualified:
        // its home stays unwritten, but its running process may receive the token in-process.
        // Targets come from a plan captured before awaited work, so each must still be registered
        // and bound to this profile now.
        const authorized = [
          ...distribution.rematerializedTargets,
          ...distribution.failedTargets.filter(isNativeSourceProvenanceRefusal).map((failure) => failure.target),
        ].filter((target) => this.isRefreshTargetStillBound(target, binding));
        if (authorized.length === 0) throw new ConnectedServiceBridgeSelectionAuthorizationError();
        return distribution.rematerializedTargets;
      },
    };
  }

  /** Resolve the authoritative expiry for a credential source (sealed metadata wins over the record). */
  private resolveExpiresAtForSource(source: ConnectedServiceCredentialSource): number | null {
    if (source.mode === 'plain') return source.record.expiresAt ?? null;
    return source.metadata.expiresAt ?? source.record.expiresAt ?? null;
  }

  /**
   * True when the source is an OAuth credential whose access token is NOT within the refresh window of
   * expiry. Mirrors the `force:false` not-needed gate in `refreshOauthBindingUnserialized` so the
   * bridge's "return current" path matches the proactive refresher's notion of "still valid".
   */
  private isOauthSourceStillValidForBridge(source: ConnectedServiceCredentialSource): boolean {
    if (source.record.kind !== 'oauth') return false;
    if (!source.record.oauth.accessToken.trim()) return false;
    const expiresAt = this.resolveExpiresAtForSource(source);
    if (typeof expiresAt !== 'number' || !Number.isFinite(expiresAt)) return false;
    return expiresAt - this.params.now() > this.params.refreshWindowMs;
  }

  /**
   * The single bridge-authz choke point (R3-3 / R3-6). An access-token bridge is authorized iff the
   * caller's PROVEN identity maps to a live runtime target bound to `serviceId` right now — and the
   * returned selection is that target's CURRENT binding (current active profile + current group
   * generation), NEVER the caller's captured snapshot. Caller-supplied selection/generation is not
   * trusted for identity: it cannot authorize a refresh nor decide which credential is rotated.
   *
   * Two identity kinds are accepted, resolved against the SAME registry owner:
   * - `sessionId`: a per-session provider process (e.g. the Claude SDK callback). A no-restart pool
   *   swap bumps the registry generation; the daemon resolves the current one, so a callback captured
   *   at an older generation still authorizes and refreshes the current profile (R3-3).
   * - `brokerSelectionIdentity`: a provider whose managed server is SHARED across sessions (OpenCode /
   *   Pi). The broker cannot present a per-session id, so it presents its stable selection identity;
   *   the daemon matches a live target carrying that identity (R3-6).
   */
  private resolveAuthorizedBridgeSelectionForBridge(input: Readonly<{
    sessionId?: string | null;
    brokerSelectionIdentity?: string | null;
    serviceId: ConnectedServiceId;
  }>): ConnectedServiceChildSelection {
    const target = this.resolveBridgeRuntimeTargetForIdentity(input);
    const selection = target
      ? resolveCurrentBridgeSelectionForTarget(target, input.serviceId)
      : null;
    if (!selection) {
      throw new ConnectedServiceBridgeSelectionAuthorizationError();
    }
    return selection;
  }

  /**
   * SEC-F1: resolve the runtime target for a bridge caller by its DISCRIMINATED principal, never by
   * first-success precedence across two identities. The presence of a `brokerSelectionIdentity` is the
   * caller-mode discriminator: a shared broker (OpenCode/Pi) always presents one alongside a synthetic
   * sessionId; a per-session callback presents only a real sessionId.
   *
   * Broker mode (identity present): authorize EXCLUSIVELY through the broker selection identity. The
   * supplied sessionId is a synthetic broker tag and is NEVER used as a target key — otherwise a broker
   * naming a live VICTIM session would be handed that session's current selection + access token
   * (cross-account bypass inside a multi-account pool). Fail-closed defense-in-depth: if the supplied
   * sessionId DOES resolve to a live session target that differs from the broker's own target, the
   * caller conflated two principals — reject the mixed/mismatched pair with the typed authz error.
   *
   * Session mode (no identity): resolve by the real sessionId only (per-session callback, unchanged).
   */
  private resolveBridgeRuntimeTargetForIdentity(input: Readonly<{
    sessionId?: string | null;
    brokerSelectionIdentity?: string | null;
  }>): ReturnType<ConnectedServiceRuntimeRegistry['getBySessionId']> {
    const sessionId = typeof input.sessionId === 'string' ? input.sessionId.trim() : '';
    const brokerSelectionIdentity = typeof input.brokerSelectionIdentity === 'string'
      ? input.brokerSelectionIdentity.trim()
      : '';
    if (brokerSelectionIdentity) {
      const brokerTarget = this.runtimeRegistry.getByBrokerSelectionIdentity(brokerSelectionIdentity);
      if (sessionId) {
        const sessionTarget = this.runtimeRegistry.getBySessionId(sessionId);
        if (sessionTarget && sessionTarget !== brokerTarget) {
          throw new ConnectedServiceBridgeSelectionAuthorizationError();
        }
      }
      return brokerTarget;
    }
    return sessionId ? this.runtimeRegistry.getBySessionId(sessionId) : null;
  }

  async refreshConnectedServiceCredentialForQuota(input: Readonly<{
    serviceId: ConnectedServiceId;
    profileId: string;
    force: boolean;
    reason?: 'near_expiry' | 'auth_failure' | 'provider_context';
    expectedCredentialRevision?: string | null;
    bypassRetryBackoff?: boolean;
  }>): Promise<ConnectedServiceQuotaCredentialRefreshOutcome> {
    const binding = { serviceId: input.serviceId, profileId: input.profileId };
    const now = this.params.now();
    const retry = this.scheduledRetryBackoffByKey.get(bindingKey(binding));
    // A context lookup for a revision whose rotation is backing off would rotate it again, so it honors the same backoff.
    if ((input.reason === 'near_expiry' || input.reason === 'provider_context') && !input.force && !input.bypassRetryBackoff
      && retry && retry.credentialRevision === (input.expectedCredentialRevision ?? null) && now < retry.nextRetryAt) {
      return { record: null, reauthRequired: false };
    }
    let result: ConnectedServiceCredentialRefreshResult;
    try {
      result = await this.refreshOauthBinding(
        binding,
        now,
        {
          force: input.force,
          reason: 'quota_bridge',
          ensureProviderContext: input.reason === 'provider_context',
          ...(input.expectedCredentialRevision ? { expectedCredentialRevision: input.expectedCredentialRevision } : {}),
        },
      );
    } catch (error) {
      if (typeof error === 'object' && error !== null) {
        const rejectedByError = this.rejectedDistributionQuotaCredentialByError.get(error);
        if (rejectedByError) {
          return {
            record: rejectedByError.credential,
            reauthRequired: false,
            credentialRevision: rejectedByError.credentialRevision,
          };
        }
      }
      const key = bindingKey({ serviceId: input.serviceId, profileId: input.profileId });
      const rejectedDistribution = this.rejectedDistributionQuotaCredentialByKey.get(key);
      if (rejectedDistribution && rejectedDistribution.error === error) {
        return {
          record: rejectedDistribution.credential,
          reauthRequired: false,
          credentialRevision: rejectedDistribution.credentialRevision,
        };
      }
      throw error;
    }
    // Carry the reconnect-required verdict across the quota boundary: a refresh that failed
    // permanently (or was blocked by an existing needs_reauth latch) must not be reported as an
    // opaque `null` — the quota coordinator would otherwise overwrite the just-persisted
    // needs_reauth health with a retryable status and keep probing a dead account forever
    // (codex4 refresh_token_invalidated retry storm, 2026-07-09).
    const reauthRequired = result.status === 'blocked_by_credential_health'
      || (
        result.status === 'refresh_failed'
        && isReauthRequiredFailure(result.diagnostic.category ?? 'unknown')
      );
    const committedAfterDistributionFailure = !reauthRequired
      ? this.committedQuotaCredentialByResult.get(result)
      : undefined;
    if (committedAfterDistributionFailure) {
      return {
        record: committedAfterDistributionFailure.credential,
        reauthRequired: false,
        credentialRevision: committedAfterDistributionFailure.credentialRevision,
      };
    }
    const expectedRevisionMismatch = Boolean(
      input.expectedCredentialRevision
      && result.credentialRevision
      && result.credentialRevision !== input.expectedCredentialRevision,
    );
    const adoptableRecord = result.status === 'refreshed'
      || (result.status === 'not_needed' && (input.reason === 'provider_context' || expectedRevisionMismatch));
    const reauthCredentialRevision = result.credentialRevision ?? null;
    const outcome: ConnectedServiceQuotaCredentialRefreshOutcome = {
      record: adoptableRecord ? result.credential : null,
      reauthRequired,
      ...(result.credentialRevision && adoptableRecord
        ? { credentialRevision: result.credentialRevision }
        : {}),
    };
    if (reauthRequired && reauthCredentialRevision !== null) {
      Object.defineProperty(outcome, 'reauthCredentialRevision', {
        value: reauthCredentialRevision,
        enumerable: false,
        configurable: true,
      });
    }
    return outcome;
  }

  async refreshConnectedServiceCredentialForSpawnPreflight(input: Readonly<{
    serviceId: ConnectedServiceId;
    profileId: string;
    force?: boolean;
  }>): Promise<ConnectedServiceCredentialRefreshResult> {
    return await this.refreshOauthBinding(
      { serviceId: input.serviceId, profileId: input.profileId },
      this.params.now(),
      {
        force: input.force === true,
        reason: 'spawn_preflight',
        adoptCredentialReadyFromInFlightRefresh: true,
      },
    );
  }

  async refreshConnectedServiceCredentialForRuntimeAuthFailure(input: Readonly<{
    refusedCredential?: RefusedRuntimeCredential;
    rejection?: ClaudeRefreshRejection;
    serviceId: ConnectedServiceId;
    profileId: string;
    sessionId?: string | null;
  }>): Promise<ConnectedServiceRuntimeAuthCredentialRefreshResult> {
    const binding = { serviceId: input.serviceId, profileId: input.profileId } satisfies BoundProfile;
    const registeredBinding = input.sessionId
      ? this.runtimeRegistry.getBySessionId(input.sessionId)?.activeBindings.find((candidate) =>
        candidate.serviceId === binding.serviceId && candidate.profileId === binding.profileId)
      : undefined;
    const outcome = await this.refreshOauthBindingOutcome(binding, this.params.now(), {
      force: true,
      reason: 'runtime_auth_failure',
      adoptCredentialReadyFromInFlightRefresh: true,
      rejection: input.rejection,
      refusedCredential: {
        credentialRevision: input.refusedCredential?.credentialRevision ?? registeredBinding?.credentialRevision ?? null,
        accessTokenFingerprint: input.refusedCredential?.accessTokenFingerprint ?? null,
      },
    });
    const result = outcome.result;
    if (result.status !== 'refreshed') return result;

    // Only the reporting session lacks an already distributed credential. Recheck
    // its health and home ownership without replaying the rotation for siblings.
    const rematerialization = result.adoptedCurrent
      ? await this.rematerializeTargetsForBindingDetailed(binding, READ_HEALTH_AT_REMATERIALIZATION,
        target => !input.sessionId || target.sessionId === input.sessionId)
      : (outcome.distribution === 'settled' ? this.lastRefreshedDistributionByKey.get(bindingKey(binding)) : undefined)
        ?? await this.rematerializeTargetsForBindingAfterRefresh(binding, {
          kind: 'provider_rotation',
          credentialRevision: ConnectedServiceCredentialRevisionV1Schema.parse(result.credentialRevision),
        });
    const targetFailures = resolveRuntimeAuthRematerializationFailures({
      result: rematerialization,
      sessionId: input.sessionId ?? null,
    });
    if (targetFailures.length > 0) {
      return buildMaterializationFailureRefreshResult({
        sourceResult: result,
        failure: targetFailures[0]!,
        now: this.params.now(),
        refreshWindowMs: this.params.refreshWindowMs,
      });
    }

    if (didRuntimeAuthSessionAdoptAnotherGroupMember({
      result: rematerialization,
      sessionId: input.sessionId ?? null,
      binding,
    }) || await this.didRegisteredRuntimeAuthSessionAdvanceToAnotherGroupMember({
      sessionId: input.sessionId ?? null,
      binding,
    })) {
      return {
        ...result,
        runtimeAuthDisposition: 'superseded_by_current_group',
      };
    }
    if (!wasRuntimeAuthSessionRematerialized({ result: rematerialization, sessionId: input.sessionId ?? null })) {
      return await this.finalizeRefreshResult(binding, buildMissingRuntimeAuthTargetRefreshResult({
        binding,
        sourceResult: result,
        now: this.params.now(),
        refreshWindowMs: this.params.refreshWindowMs,
      }));
    }
    if (rematerialization.rematerializedTargets.length > 0) {
      const refreshedRevision = ConnectedServiceCredentialRevisionV1Schema.safeParse(result.credentialRevision);
      const credentialRevision = refreshedRevision.success ? refreshedRevision.data : null;
      if (outcome.distribution === 'settled' && !result.adoptedCurrent) {
        await this.notifyAuthUpdatedForRefreshedBinding(
          binding,
          credentialRevision,
          rematerialization.rematerializedTargets,
          undefined,
          input.rejection,
        );
      } else {
        await this.applyAdoptedRotationToRuntimeAuthSession({
          rejection: input.rejection,
          binding,
          credentialRevision,
          rematerializedTargets: rematerialization.rematerializedTargets,
          sessionId: input.sessionId ?? null,
        });
      }
    }
    return result;
  }

  /**
   * The adopted rotation's own distribution applies the credential to every bound session and
   * advances registry revisions. This caller holds its session's auth lock, so it applies the
   * credential to that session alone, directly: joining the distribution's shared notification
   * would wait on the lock this caller holds.
   */
  private async applyAdoptedRotationToRuntimeAuthSession(input: Readonly<{
    rejection?: ClaudeRefreshRejection;
    binding: BoundProfile;
    credentialRevision: ConnectedServiceCredentialRevisionV1 | null;
    rematerializedTargets: ReadonlyArray<SpawnTarget>;
    sessionId: string | null;
  }>): Promise<void> {
    if (!input.sessionId || !this.params.onAuthUpdated) return;
    const sessionTargets = input.rematerializedTargets.filter((target) => target.sessionId === input.sessionId);
    if (sessionTargets.length === 0) return;
    const application = await this.params.onAuthUpdated({
      binding: input.binding,
      affectedTargets: sessionTargets,
      credentialRevision: input.credentialRevision,
      ...(input.rejection ? { rejection: input.rejection } : {}),
      trigger: 'refresh_triggered_restart',
    });
    if (application?.appliedRuntimeIdentityKeys.size && input.credentialRevision) {
      this.runtimeRegistry.adoptCredentialRevisionForProfile({
        ...input.binding, credentialRevision: input.credentialRevision,
        runtimeIdentityKeys: application.appliedRuntimeIdentityKeys,
      });
    }
  }

  private async didRegisteredRuntimeAuthSessionAdvanceToAnotherGroupMember(input: Readonly<{
    sessionId: string | null;
    binding: BoundProfile;
  }>): Promise<boolean> {
    if (!input.sessionId) return false;
    const target = this.runtimeRegistry.getBySessionId(input.sessionId);
    const selection = target?.connectedServiceSelections.find((candidate) => (
      candidate.serviceId === input.binding.serviceId
      && candidate.kind === 'group'
    ));
    if (!selection || selection.kind !== 'group') return false;
    const canonical = await this.refreshCanonicalGroupStateForRefresh({
      serviceId: selection.serviceId,
      groupId: selection.groupId,
    }, this.params.now());
    return canonical?.activeProfileId != null
      && canonical.activeProfileId !== input.binding.profileId;
  }

  private invalidateProjectedCredentialCaches(
    binding: BoundProfile,
    credentialBoundary: ConnectedServiceProjectedCredentialBoundary,
  ): void {
    const key = bindingKey(binding);
    const knownRevision = credentialBoundary.status === 'present'
      ? credentialBoundary.credentialRevision
      : null;
    const previousExpiry = this.verifiedScheduledExpiryByKey.get(key);
    if (
      credentialBoundary.status === 'absent'
      || !previousExpiry
      || knownRevision === null
      || previousExpiry.credentialRevision !== knownRevision
    ) {
      this.verifiedScheduledExpiryByKey.delete(key);
      this.scheduledRetryBackoffByKey.delete(key);
    }
    const previousReprobe = this.credentialHealthReprobeState.get(key);
    if (
      credentialBoundary.status === 'absent'
      || (previousReprobe && (knownRevision === null || previousReprobe.credentialRevision !== knownRevision))
    ) {
      this.resetCredentialHealthReprobe(binding);
    }
  }

  async handleProjectedCredentialBoundariesChanged(
    boundaries: ReadonlyArray<Readonly<{
      serviceId: ConnectedServiceId;
      profileId: string;
      credentialBoundary?: ConnectedServiceProjectedCredentialBoundary;
      boundary?: ConnectedServiceProjectedCredentialBoundary;
    }>>,
  ): Promise<void> {
    for (const entry of boundaries) {
      const profileId = String(entry.profileId ?? '').trim();
      if (!profileId) continue;
      const credentialBoundary = entry.credentialBoundary ?? entry.boundary;
      if (!credentialBoundary) continue;
      this.invalidateProjectedCredentialCaches({ serviceId: entry.serviceId, profileId }, credentialBoundary);
    }
  }

  async handleExternalCredentialUpdate(input: Readonly<{
    serviceId: ConnectedServiceId;
    profileId: string;
    credentialBoundary: ConnectedServiceProjectedCredentialBoundary;
    executionAuthority: ConnectedServiceExecutionAuthorityV1;
    registeredRuntimeIdentityKey?: string;
  }>): Promise<void> {
    const profileId = String(input.profileId ?? '').trim();
    if (!profileId) return;
    const binding = { serviceId: input.serviceId, profileId } satisfies BoundProfile;
    this.invalidateProjectedCredentialCaches(binding, input.credentialBoundary);
    const matchesRegistration = (target: SpawnTarget) => input.registeredRuntimeIdentityKey === undefined
      || target.runtimeIdentityKey === input.registeredRuntimeIdentityKey;
    if (input.credentialBoundary.status === 'absent') {
      const affectedTargets = this.captureHomePlan(binding, matchesRegistration).targets;
      const sessionTargets = listSessionAuthUpdatedTargets(affectedTargets);
      if (sessionTargets.length === 0) return;
      await this.params.onAuthUpdated?.({
        binding,
        affectedTargets: sessionTargets,
        credentialRevision: null,
        mutation: 'deleted',
        trigger: 'reconnect_propagation',
      });
      return;
    }
    // A projected revision carries no health evidence, so rematerialization reads exact health for
    // every binding it writes, this one included.
    const plan = this.captureHomePlan(binding, matchesRegistration);
    const rematerialization = await this.withHomeOwnership(binding, plan, () =>
      this.rematerializeTargetsForPlan(binding, plan.targets, READ_HEALTH_AT_REMATERIALIZATION));
    const affectedTargets = listSessionAuthUpdatedTargets(rematerialization.rematerializedTargets);
    if (affectedTargets.length > 0) {
      await this.params.onAuthUpdated?.({
        binding,
        affectedTargets,
        credentialRevision: input.credentialBoundary.credentialRevision,
        mutation: 'replaced',
        trigger: 'reconnect_propagation',
      });
    }
    const healthRefusals = rematerialization.failedTargets.filter((failure) => (
      CREDENTIAL_HEALTH_REFUSAL_CODES.has(failure.diagnostic.code)
      || isNativeSourceProvenanceRefusal(failure)
    ));
    if (healthRefusals.length > 0) throw new ConnectedServiceExternalCredentialUpdateRefusedError(binding, healthRefusals);
  }

  private async distributeRefreshedBinding(
    binding: BoundProfile,
    health: SameOperationDistributedBindingHealth,
    credentialRevision: ConnectedServiceCredentialRevisionV1 | null = null,
    previousCredentialExpiresAt?: number,
    rejection?: ClaudeRefreshRejection,
  ): Promise<RefreshedBindingDistributionResult> {
    this.observeScheduledStage(binding, 'credential_distribution');
    const rematerialization = await this.rematerializeTargetsForBindingAfterRefresh(binding, health);
    const application = rematerialization.rematerializedTargets.length > 0
      ? await this.notifyAuthUpdatedForRefreshedBinding(
        binding,
        credentialRevision,
        rematerialization.rematerializedTargets,
        previousCredentialExpiresAt,
        rejection,
      )
      : EMPTY_AUTH_UPDATED_APPLICATION_RESULT;
    return { ...rematerialization, ...application };
  }

  private async maybeRefreshBinding(binding: BoundProfile, now: number): Promise<void> {
    const result = await this.refreshOauthBinding(binding, now, { force: false, reason: 'scheduled' });
    if (result.status === 'refresh_failed') {
      throw new ConnectedServiceCredentialRefreshError(result.diagnostic);
    }
    if (result.status === 'not_needed') {
      const plan = this.captureHomePlan(binding);
      const repair = await this.withHomeOwnership(binding, plan, async () => {
        if (!await this.hasStaleMaterializedHomeForBinding(binding, result, this.params.now(), plan.targets)) return null;
        return await this.rematerializeTargetsForPlan(binding, plan.targets, READ_HEALTH_AT_REMATERIALIZATION);
      });
      // Callbacks may join a rotation or start a respawn. Release home ownership
      // first so they cannot create a home -> rotation lock-order inversion.
      if (repair) await this.notifyAuthUpdatedForRefreshedBinding(binding, null, repair.rematerializedTargets);
    }
    // A 'refreshed' result already distributed BY CONSTRUCTION on the completion path (RR-1).
  }

  private async hasStaleMaterializedHomeForBinding(
    binding: BoundProfile,
    result: ConnectedServiceCredentialRefreshResult,
    now: number,
    targets: ReadonlyArray<SpawnTarget>,
  ): Promise<boolean> {
    const agentIds = new Set(targets.map((target) => target.agentId));
    if (agentIds.size === 0) return false;

    const fingerprintCache = new Map<string, string | null>();
    fingerprintCache.set(
      binding.profileId,
      result.credential?.kind === 'oauth'
        ? computeConnectedServiceAccessTokenFingerprint(result.credential.oauth.accessToken)
        : null,
    );
    const stalenessInput = {
      binding,
      targets,
      activeServerDir: this.params.activeServerDir,
      processEnv: this.params.processEnv ?? process.env,
      now,
      refreshWindowMs: this.params.refreshWindowMs,
      resolveCanonicalGroupActiveProfileId: async (input: Readonly<{ serviceId: ConnectedServiceId; groupId: string }>) =>
        (await this.resolveCanonicalGroupStateForRefresh(input, now))?.activeProfileId ?? null,
      resolveStoreAccessTokenFingerprintForProfile: async (profileId: string) => {
        if (fingerprintCache.has(profileId)) return fingerprintCache.get(profileId) ?? null;
        let fingerprint: string | null = null;
        try {
          const source = await readCredentialForRefresh({
            api: this.params.api,
            credentials: this.params.credentials,
            binding: { serviceId: binding.serviceId, profileId },
          });
          fingerprint = source?.record.kind === 'oauth'
            ? computeConnectedServiceAccessTokenFingerprint(source.record.oauth.accessToken)
            : null;
        } catch {
          fingerprint = null;
        }
        fingerprintCache.set(profileId, fingerprint);
        return fingerprint;
      },
    };

    // RR-9: ask each live provider (via its lifecycle descriptor) whether its materialized home is
    // stale for this binding — no provider-specific import in the shared coordinator.
    const resolveDescriptor = this.params.resolveLifecycleDescriptor
      ?? resolveConnectedServiceCredentialLifecycleDescriptor;
    for (const agentId of agentIds) {
      const descriptor = await resolveDescriptor(agentId);
      const hasStale = descriptor.materializedHomeMaintenance?.hasStaleMaterializedHomeForBinding;
      if (!hasStale) continue;
      if (!(descriptor.serviceIds as readonly string[]).includes(binding.serviceId)) continue;
      if (await hasStale(stalenessInput)) return true;
    }
    return false;
  }

  /**
   * Reads the CANONICAL current state of an auth group (server truth). The refresh corridor must
   * never trust a target's spawn-time selection snapshot for SHARED group-home identity: sessions
   * spawned at different generations carry divergent snapshots, and snapshot-based freshness checks
   * or rewrites make them fight over the one shared home (live incident 2026-07-08: alternating
   * cross-account clobbers of the pool home plus a per-refresh-cycle restart loop).
   */
  private async resolveCanonicalGroupStateForRefresh(
    input: Readonly<{ serviceId: ConnectedServiceId; groupId: string }>,
    now: number,
  ): Promise<Readonly<{ activeProfileId: string | null; generation: number }> | null> {
    const key = `${input.serviceId}::${input.groupId}`;
    const cached = this.canonicalGroupStateCache.get(key);
    if (cached && now - cached.atMs < 15_000) return cached.group;
    return await this.refreshCanonicalGroupStateForRefresh(input, now);
  }

  private async refreshCanonicalGroupStateForRefresh(
    input: Readonly<{ serviceId: ConnectedServiceId; groupId: string }>,
    now: number,
  ): Promise<Readonly<{ activeProfileId: string | null; generation: number }> | null> {
    const key = `${input.serviceId}::${input.groupId}`;
    let group: Readonly<{ activeProfileId: string | null; generation: number }> | null = null;
    const reader = this.params.api.getConnectedServiceAuthGroup;
    if (typeof reader === 'function') {
      try {
        const value = await reader.call(this.params.api, {
          serviceId: input.serviceId,
          groupId: input.groupId,
        });
        group = value
          ? {
              activeProfileId: typeof value.activeProfileId === 'string' && value.activeProfileId.trim().length > 0
                ? value.activeProfileId
                : null,
              generation: value.generation,
            }
          : null;
      } catch {
        group = null;
      }
    }
    this.canonicalGroupStateCache.set(key, { atMs: now, group });
    return group;
  }

  private resetCredentialHealthReprobe(binding: BoundProfile): void {
    const key = bindingKey(binding);
    this.credentialHealthReprobeState.delete(key);
  }

  private armCredentialHealthReprobeBackoff(
    binding: BoundProfile,
    credentialRevision: string,
    now: number,
    pendingHealth?: Readonly<{ result: ConnectedServiceCredentialRefreshResult; attemptedAt: number }>,
  ): void {
    const key = bindingKey(binding);
    const previous = this.credentialHealthReprobeState.get(key);
    const failureCount = previous?.credentialRevision === credentialRevision ? previous.failureCount + 1 : 1;
    this.credentialHealthReprobeState.set(key, {
      credentialRevision,
      failureCount,
      nextProbeAt: now + credentialHealthReprobeDelayMs(failureCount - 1),
      pendingHealth,
    });
  }

  private armScheduledRetryBackoff(
    binding: BoundProfile,
    now: number,
    credentialRevision: string | null = null,
  ): void {
    const key = bindingKey(binding);
    const previous = this.scheduledRetryBackoffByKey.get(key);
    const failureCount = (previous?.credentialRevision === credentialRevision ? previous.failureCount : 0) + 1;
    this.scheduledRetryBackoffByKey.set(key, {
      credentialRevision,
      failureCount,
      nextRetryAt: now + credentialHealthReprobeDelayMs(failureCount - 1),
    });
  }

  private async refreshOauthBinding(
    binding: BoundProfile,
    now: number,
    options: Readonly<{
      force: boolean;
      reason: ConnectedServiceRefreshReason;
      adoptCredentialReadyFromInFlightRefresh?: boolean;
      ensureProviderContext?: boolean;
      expectedCredentialRevision?: string | null;
    }>,
  ): Promise<ConnectedServiceCredentialRefreshResult> {
    return (await this.refreshOauthBindingOutcome(binding, now, options)).result;
  }

  private async refreshOauthBindingOutcome(
    binding: BoundProfile,
    now: number,
    options: Readonly<{
      refusedCredential?: RefusedRuntimeCredential;
      rejection?: ClaudeRefreshRejection;
      force: boolean;
      reason: ConnectedServiceRefreshReason;
      adoptCredentialReadyFromInFlightRefresh?: boolean;
      ensureProviderContext?: boolean;
    }>,
  ): Promise<OauthBindingRefreshOutcome> {
    // Coalesce + serialize the credential rotation per `{serviceId, profileId}` binding (NOT split on
    // `force`). Downstream distribution is deliberately tracked as a separate completion: a restarted
    // runner's spawn preflight may need the credential that the owner has already persisted while that
    // same owner is waiting for the runner to respawn before distribution can finish. Making the
    // credential-ready result wait on distribution creates a circular wait and poisons the daemon's
    // global spawn gate. The initiating caller still owns and awaits the one distribution transaction;
    // a joining spawn preflight or runtime-auth recovery adopts the already-persisted rotation early.
    // Runtime-auth recovery holds its session's auth lock, which the distribution needs.
    const key = bindingKey(binding);
    while (true) {
      const existing = this.inFlightRefreshes.get(key);
      if (existing) {
        // A rejecting credential rotation represents an attempt that re-running concurrently would
        // not improve; every joiner adopts the same rejection rather than firing a duplicate refresh.
        this.observeScheduledStage(binding, 'credential_ready_wait');
        const observed = await existing.credentialReady;
        if (inFlightResultSatisfiesCaller(observed, options, existing.ensureProviderContext)) {
          this.observeScheduledStage(binding, 'credential_refresh_completion');
          return options.adoptCredentialReadyFromInFlightRefresh === true && observed.status === 'refreshed'
            ? { result: observed, distribution: 'in_flight' }
            : { result: await existing.completion, distribution: 'settled' };
        }
        // Preserve the existing serialized forced-after-non-forced contract: health persistence and
        // any non-rotation completion work settle before the forced retry re-reads canonical state.
        this.observeScheduledStage(binding, 'credential_refresh_completion');
        await existing.completion;
        continue;
      }

      const credentialReady = this.refreshOauthBindingUnserialized(binding, now, options);
      const completion = credentialReady.then(async (result) => result.adoptedCurrent ? result : await this.finalizeRefreshResult(
        binding,
        result,
        options.rejection,
      ));
      const inFlight = { credentialReady, completion, ensureProviderContext: options.ensureProviderContext === true } as const;
      this.inFlightRefreshes.set(key, inFlight);
      try {
        return { result: await completion, distribution: 'settled' };
      } finally {
        if (this.inFlightRefreshes.get(key) === inFlight) {
          this.inFlightRefreshes.delete(key);
        }
      }
    }
  }

  private async finalizeRefreshResult(
    binding: BoundProfile,
    result: ConnectedServiceCredentialRefreshResult,
    rejection?: ClaudeRefreshRejection,
  ): Promise<ConnectedServiceCredentialRefreshResult> {
    let finalizedResult = result;
    if (result.status === 'refreshed') {
      const credentialRevision = ConnectedServiceCredentialRevisionV1Schema.parse(result.credentialRevision);
      if (result.mutationKind !== 'provider_context') this.resetCredentialHealthReprobe({
        serviceId: result.diagnostic.serviceId,
        profileId: result.diagnostic.profileId,
      });
      // RR-1: every rotation funnels through this single distribution completion path (the OAuth
      // leaf has exactly one caller). Registry truth advances only for represented targets whose
      // provider materialization and auth-update callback completed; partial failures stay at their
      // previous revision and preserve the existing typed non-success result.
      // Reentrancy guard: a distribution-triggered nested refresh (the rematerialization preflight
      // callback) must not recurse into another distribution.
      const distributionKey = bindingKey(binding);
      if (!this.distributingRefreshedBindings.has(distributionKey)) {
        this.distributingRefreshedBindings.add(distributionKey);
        try {
          this.rejectedDistributionQuotaCredentialByKey.delete(distributionKey);
          let distribution: RefreshedBindingDistributionResult;
          try {
            distribution = await this.distributeRefreshedBinding(
            binding,
            { kind: 'provider_rotation', credentialRevision },
            credentialRevision,
            result.previousCredentialExpiresAt,
            rejection,
          );
          } catch (distError) {
            if (result.credential) {
              if (typeof distError === 'object' && distError !== null) {
                this.rejectedDistributionQuotaCredentialByError.set(distError, {
                  credential: result.credential,
                  credentialRevision,
                });
              } else {
                this.rejectedDistributionQuotaCredentialByKey.set(distributionKey, {
                  credential: result.credential,
                  credentialRevision,
                  error: distError,
                });
              }
            }
            throw distError;
          }
          this.lastRefreshedDistributionByKey.set(distributionKey, distribution);
          const appliedRuntimeIdentityKeys = distribution.appliedRuntimeIdentityKeys;
          if (appliedRuntimeIdentityKeys.size > 0) {
            this.runtimeRegistry.adoptCredentialRevisionForProfile({
              serviceId: binding.serviceId,
              profileId: binding.profileId,
              credentialRevision,
              runtimeIdentityKeys: appliedRuntimeIdentityKeys,
            });
          }
          // A persisted rotation stays a successful credential operation when targets were left
          // unwritten only for native-source provenance; those targets keep their previous revision
          // and receive no auth update. Any other distribution failure keeps the typed non-success.
          const provenanceRefusals = distribution.failedTargets.filter(isNativeSourceProvenanceRefusal);
          if (provenanceRefusals.length > 0) {
            logger.warn('[DAEMON RUN] Connected-service rotation persisted; targets left undistributed for native source provenance', {
              serviceId: binding.serviceId,
              profileId: binding.profileId,
              undistributedTargetCount: provenanceRefusals.length,
              codes: provenanceRefusals.map((failure) => failure.diagnostic.code),
            });
          }
          const failedTarget = distribution.failedTargets.find((failure) => !isNativeSourceProvenanceRefusal(failure)) ?? null;
          if (failedTarget) {
            finalizedResult = buildMaterializationFailureRefreshResult({
              sourceResult: result,
              failure: failedTarget,
              now: this.params.now(),
              refreshWindowMs: this.params.refreshWindowMs,
            });
            if (
              result.credential
              && !isReauthRequiredFailure(finalizedResult.diagnostic.category ?? 'unknown')
            ) {
              this.committedQuotaCredentialByResult.set(finalizedResult, {
                credential: result.credential,
                credentialRevision,
              });
            }
          }
        } finally {
          this.distributingRefreshedBindings.delete(distributionKey);
        }
      }
    }
    const key = bindingKey(binding);
    if (result.status === 'refreshed' || result.status === 'not_needed') {
      this.scheduledRetryBackoffByKey.delete(key);
      const observedExpiresAt = result.credential?.kind === 'oauth' ? result.credential.expiresAt : null;
      if (typeof observedExpiresAt === 'number' && Number.isFinite(observedExpiresAt)) {
        this.verifiedScheduledExpiryByKey.set(key, {
          expiresAt: observedExpiresAt,
          credentialRevision: result.credentialRevision ?? null,
        });
      }
    } else if (result.status === 'refresh_failed') {
      if (isReauthRequiredFailure(result.diagnostic.category ?? 'unknown')) {
        this.verifiedScheduledExpiryByKey.delete(key);
      } else {
        this.armScheduledRetryBackoff(binding, this.params.now(), result.credentialRevision ?? null);
      }
    } else if (result.status === 'lease_not_acquired') {
      this.armScheduledRetryBackoff(binding, this.params.now(), result.credentialRevision ?? null);
    } else if (result.status === 'credential_missing' || result.status === 'blocked_by_credential_health') {
      this.verifiedScheduledExpiryByKey.delete(key);
    }
    this.logRefreshDiagnostic(finalizedResult.diagnostic);
    if (result.mutationKind === 'provider_context') return finalizedResult;
    const now = this.params.now();
    const reprobe = this.credentialHealthReprobeState.get(key);
    if (finalizedResult.status === 'blocked_by_credential_health') {
      if (reprobe?.pendingHealth && reprobe.credentialRevision === finalizedResult.credentialRevision
        && now >= reprobe.nextProbeAt) {
        const { result: pendingResult, attemptedAt } = reprobe.pendingHealth;
        const settled = await this.settleRefreshCredentialHealth(pendingResult, attemptedAt);
        if (this.credentialHealthReprobeState.get(key) === reprobe) {
          this.armCredentialHealthReprobeBackoff(
            binding,
            reprobe.credentialRevision,
            now,
            settled ? undefined : reprobe.pendingHealth,
          );
        }
      } else if (finalizedResult.credentialRevision && finalizedResult.diagnostic.category !== undefined) {
        this.armCredentialHealthReprobeBackoff(binding, finalizedResult.credentialRevision, now);
      }
      return finalizedResult;
    }
    const settled = await this.settleRefreshCredentialHealth(finalizedResult, now);
    if (finalizedResult.status === 'refresh_failed' && finalizedResult.credentialRevision
      && isReauthRequiredFailure(finalizedResult.diagnostic.category ?? 'unknown')) {
      this.armCredentialHealthReprobeBackoff(
        binding,
        finalizedResult.credentialRevision,
        now,
        settled ? undefined : { result: finalizedResult, attemptedAt: now },
      );
    }
    return finalizedResult;
  }

  private async settleRefreshCredentialHealth(
    result: ConnectedServiceCredentialRefreshResult,
    attemptedAt: number,
  ): Promise<boolean> {
    this.observeScheduledStage(result.diagnostic, 'credential_health_persistence');
    const settled = await persistCredentialHealthForRefreshResult({
      api: this.params.api,
      result,
      now: attemptedAt,
    });
    if (settled) {
      this.observeScheduledStage(result.diagnostic, 'credential_health_notification');
      await this.notifyCredentialHealthForRefreshResult(result);
    }
    return settled;
  }

  private logRefreshDiagnostic(diagnostic: ConnectedServiceCredentialRefreshDiagnostic): void {
    if (this.params.logRefreshDiagnostic) {
      this.params.logRefreshDiagnostic(diagnostic);
      return;
    }
    logger.debug('[DAEMON RUN] Connected-service credential refresh diagnostic', diagnostic);
  }

  /**
   * R3-M1: the bridge's adopt/return-current (non-rotating) short-circuits used to be INVISIBLE —
   * the "invisible refresh" visibility gap. Emit one structured diagnostic so an operator can see
   * that a bridge served the current token without rotating. Names/fingerprints ONLY — a token value
   * is never logged (only a safe salted fingerprint of the served access token).
   */
  private logBridgeCurrentTokenAdoptionDiagnostic(input: Readonly<{
    serviceId: ConnectedServiceId;
    profileId: string;
    reason: 'setup_token' | 'adopted_current' | 'not_needed';
    accessToken: string;
  }>): void {
    logger.debug('[DAEMON RUN] Connected-service bridge served current access token (no rotation)', {
      serviceId: input.serviceId,
      profileId: input.profileId,
      reason: input.reason,
      accessTokenFingerprint: computeConnectedServiceAccessTokenFingerprint(input.accessToken),
    });
  }

  private async notifyCredentialHealthForRefreshResult(
    result: ConnectedServiceCredentialRefreshResult,
  ): Promise<void> {
    if (result.status !== 'refresh_failed') return;
    const notify = this.params.onCredentialHealthNotification;
    if (!notify) return;

    const diagnostic = result.diagnostic;
    const binding = {
      serviceId: diagnostic.serviceId,
      profileId: diagnostic.profileId,
    };
    const category = diagnostic.category ?? 'unknown';
    const healthStatus: ConnectedServiceCredentialHealthNotificationStatus = isReauthRequiredFailure(category)
      ? 'reconnect_required'
      : 'refresh_failed_retryable';
    const affectedTargets = this.resolveNotificationTargetsForBinding(binding);

    try {
      await notify({
        diagnostic,
        healthStatus,
        affectedTargets,
      });
    } catch (error) {
      logger.warn('[DAEMON RUN] Failed to dispatch connected-service credential health notification', {
        serviceId: diagnostic.serviceId,
        profileId: diagnostic.profileId,
        status: diagnostic.status,
        category: diagnostic.category ?? null,
        error: serializeAxiosErrorForLog(error),
      });
    }
  }

  private resolveNotificationTargetsForBinding(
    binding: BoundProfile,
  ): ReadonlyArray<ConnectedServiceCredentialHealthNotificationTarget> {
    return this.runtimeRegistry.listRefreshTargets()
      .filter((target) => target.bindings.some((b) => b.serviceId === binding.serviceId && b.profileId === binding.profileId))
      .map((target) => ({
        pid: target.pid,
        agentId: target.agentId,
        sessionId: target.sessionId ?? target.materializationKey,
      }));
  }

  /**
   * The health the refresh gate acts on, or null when nothing needs reading. A scheduled or
   * unforced quota-bridge refresh first asks the pushed projection; a settled credential whose
   * projection cannot answer waits for its normal account update. Otherwise the exact health read
   * decides, and health that could not be read is `unavailable`, never permission.
   */
  private async readCredentialHealthForRefreshGate(
    binding: BoundProfile,
    options: Readonly<{ force: boolean; reason: ConnectedServiceRefreshReason }>,
    refreshDue: boolean,
  ): Promise<CredentialHealthForRefresh | null> {
    if (options.reason === 'scheduled' || (options.reason === 'quota_bridge' && !options.force)) {
      const health = this.params.resolveProjectedCredentialHealth?.(binding.serviceId, binding.profileId);
      if (health && health.kind !== 'unknown') {
        return health.kind === 'present_but_unusable' ? { kind: 'read', status: health.status } : null;
      }
      // A due refresh can write health. Check the existing latch when the push projection
      // cannot answer, while settled credentials wait for their normal account update.
      if (!refreshDue) return null;
    }
    return await readCredentialHealthForRefresh({ api: this.params.api, binding });
  }

  private async refreshOauthBindingUnserialized(
    binding: BoundProfile,
    now: number,
    options: Readonly<{ force: boolean; reason: ConnectedServiceRefreshReason; ensureProviderContext?: boolean; expectedCredentialRevision?: string | null; refusedCredential?: RefusedRuntimeCredential; rejection?: ClaudeRefreshRejection }>,
  ): Promise<ConnectedServiceCredentialRefreshResult> {
    this.observeScheduledStage(binding, 'credential_read');
    const source = await readCredentialForRefresh({
      api: this.params.api,
      credentials: this.params.credentials,
      binding,
    });
    if (!source) {
      return {
        status: 'credential_missing',
        credential: null,
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'credential_missing',
          now,
          refreshWindowMs: this.params.refreshWindowMs,
        }),
      };
    }

    // A rejection is evidence against only the failed revision, including when another daemon won the lease.
    const alreadyRotated = (current: ConnectedServiceCredentialSource): ConnectedServiceCredentialRefreshResult | null => {
      const rejected = options.rejection?.credentialRevision;
      if (binding.serviceId !== 'claude-subscription' || !rejected || current.revisionSemantics !== 'revisioned'
        || current.credentialRevision === rejected) return null;
      return {
        status: 'not_needed', credential: current.record, credentialRevision: current.credentialRevision,
        diagnostic: buildRefreshDiagnostic({
          binding, reason: options.reason, status: 'not_needed', now, refreshWindowMs: this.params.refreshWindowMs,
        }),
      };
    };
    const successor = alreadyRotated(source);
    if (successor) return successor;
    const record = source.record;
    if (record.kind !== 'oauth') {
      return {
        status: 'not_oauth',
        credential: null,
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'not_oauth',
          expiresAt: record.expiresAt,
          now,
          refreshWindowMs: this.params.refreshWindowMs,
        }),
      };
    }

    const effectiveForce = options.force && (
      !options.expectedCredentialRevision
      || source.revisionSemantics !== 'revisioned'
      || source.credentialRevision === options.expectedCredentialRevision
    );
    const expiresAt = source.mode === 'plain' ? record.expiresAt : source.metadata.expiresAt ?? record.expiresAt;
    const refreshWindowMs = options.reason === 'scheduled' && binding.serviceId === 'claude-subscription' && typeof expiresAt === 'number'
      ? scheduledClaudeSubscriptionRefreshLead(this.params.refreshWindowMs, expiresAt - record.updatedAt) : this.params.refreshWindowMs;
    const refreshDue = effectiveForce || (
      typeof expiresAt === 'number' && Number.isFinite(expiresAt) && expiresAt - now <= refreshWindowMs
    );
    const previousReprobe = this.credentialHealthReprobeState.get(bindingKey(binding));
    // A pushed healthy status can predate our failure. The exact credential read
    // establishes whether this attempt still uses the revision whose reprobe is armed.
    if (previousReprobe && source.revisionSemantics === 'revisioned'
      && previousReprobe.credentialRevision !== source.credentialRevision) {
      this.resetCredentialHealthReprobe(binding);
    }
    const currentReprobe = previousReprobe?.credentialRevision === source.credentialRevision ? previousReprobe : undefined;
    let isCredentialHealthReprobe = false;
    this.observeScheduledStage(binding, 'credential_health_read');
    const credentialHealth = shouldBlockRefreshForCredentialHealth(options.reason) && !currentReprobe
      ? await this.readCredentialHealthForRefreshGate(binding, options, refreshDue)
      : null;
    if (credentialHealth?.kind === 'unavailable') {
      // Unread health is not permission: no expiry shortcut, lease or provider call proceeds.
      return {
        status: 'credential_health_unavailable',
        credential: null,
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'credential_health_unavailable',
          expiresAt,
          now,
          refreshWindowMs,
        }),
      };
    }
    if (shouldBlockRefreshForCredentialHealth(options.reason)
      && (currentReprobe || (credentialHealth?.kind === 'read' && isReconnectRequiredProfileStatus(credentialHealth.status)))) {
      if (!canReprobeCredentialHealth(options.reason, options)
        || (currentReprobe && (currentReprobe.pendingHealth || now < currentReprobe.nextProbeAt))) {
        return {
          status: 'blocked_by_credential_health',
          credential: null,
          ...(source.revisionSemantics === 'revisioned' ? { credentialRevision: source.credentialRevision } : {}),
          diagnostic: buildRefreshDiagnostic({
            binding,
            reason: options.reason,
            status: 'blocked_by_credential_health',
            expiresAt,
            now,
            refreshWindowMs,
          }),
        };
      }
      isCredentialHealthReprobe = true;
    }
    const key = bindingKey(binding);
    const pending = this.pendingRotations.get(key);
    if (pending && source.revisionSemantics === 'revisioned' && source.credentialRevision !== pending.sourceRevision) {
      this.pendingRotations.delete(key);
      if (isDeepStrictEqual(source.record, pending.updated)) {
        return this.finishPersistedRefresh(binding, source, options.reason, now, false, pending.previousExpiresAt);
      }
    }
    if (
      options.refusedCredential
      && !isCredentialHealthReprobe
      && source.revisionSemantics === 'revisioned'
      && resolveForcedRefreshFreshnessDecision({
        force: options.force,
        currentAccessToken: record.oauth.accessToken,
        currentTokenAdoptable: record.oauth.accessToken.trim().length > 0 && (expiresAt === null || expiresAt > now),
        failingAccessTokenFingerprint: options.refusedCredential.accessTokenFingerprint,
        currentCredentialRevision: source.credentialRevision,
        failingCredentialRevision: options.refusedCredential.credentialRevision,
      }).kind === 'adopt_current'
    ) {
      return {
        status: 'refreshed',
        adoptedCurrent: true,
        credential: record,
        credentialRevision: source.credentialRevision,
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'refreshed',
          expiresAt,
          now,
          refreshWindowMs: this.params.refreshWindowMs,
        }),
      };
    }
    const descriptor = getConnectedAccountDescriptor(binding.serviceId);
    const providerContextOnly = options.ensureProviderContext === true && !refreshDue && !isCredentialHealthReprobe;
    const needsProviderContext = providerContextOnly
      && connectedServiceUsageRequiresOrganizationId(binding.serviceId) && descriptor?.oauth?.resolveRefreshCredentialEvidence
      && !readConnectedServiceCredentialOrganizationId(record);
    if (!refreshDue && !this.pendingRotations.has(key) && !isCredentialHealthReprobe && !needsProviderContext) {
      return {
        status: 'not_needed',
        credential: record,
        ...(source.revisionSemantics === 'revisioned' ? { credentialRevision: source.credentialRevision } : {}),
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'not_needed',
          expiresAt,
          now,
          refreshWindowMs,
        }),
      };
    }

    if (source.revisionSemantics !== 'revisioned') {
      return {
        status: 'lease_not_acquired',
        credential: null,
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'lease_not_acquired',
          expiresAt,
          now,
          refreshWindowMs,
        }),
      };
    }

    const machineId = this.params.machineIdProvider();
    if (!machineId) {
      return {
        status: 'lease_not_acquired',
        credential: null,
        credentialRevision: source.credentialRevision,
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'lease_not_acquired',
          expiresAt,
          now,
          refreshWindowMs,
        }),
      };
    }

    const ownerId = this.params.ownerIdProvider?.()?.trim();
    this.observeScheduledStage(binding, 'lease_acquisition');
    const lease = await this.params.api.acquireConnectedServiceRefreshLease({
      serviceId: binding.serviceId,
      profileId: binding.profileId,
      machineId,
      ...(ownerId ? { ownerId } : {}),
      leaseMs: this.params.refreshLeaseMs,
      ...(source.credentialRevision ? { expectedCredentialRevision: source.credentialRevision } : {}),
    });
    if (!lease.acquired) {
      this.observeScheduledStage(binding, 'lease_contention_wait');
      const observed = await this.waitForContendedRefresh(binding, source, lease.leaseUntil, now, options);
      if (observed) return observed;
      return {
        status: 'lease_not_acquired',
        credential: null,
        ...(source.revisionSemantics === 'revisioned' ? { credentialRevision: source.credentialRevision } : {}),
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'lease_not_acquired',
          expiresAt,
          now,
          refreshWindowMs,
        }),
      };
    }

    // The lease serializes provider rotation across daemons, but the credential read above happened
    // before acquisition. Another daemon may therefore have rotated and persisted this binding while
    // we waited. Re-read under the acquired lease so provider I/O, persistence, and health evidence
    // are all based on the same canonical credential revision.
    this.observeScheduledStage(binding, 'leased_credential_read');
    const leasedSource = await readCredentialForRefresh({
      api: this.params.api,
      credentials: this.params.credentials,
      binding,
    });
    if (!leasedSource) {
      return {
        status: 'credential_missing',
        credential: null,
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'credential_missing',
          now,
          refreshWindowMs,
        }),
      };
    }
    if (leasedSource.revisionSemantics !== 'revisioned') {
      return {
        status: 'lease_not_acquired',
        credential: null,
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'lease_not_acquired',
          expiresAt: this.resolveExpiresAtForSource(leasedSource),
          now: this.params.now(),
          refreshWindowMs,
        }),
      };
    }
    if (leasedSource.record.kind !== 'oauth') {
      return {
        status: 'not_oauth',
        credential: null,
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'not_oauth',
          expiresAt: this.resolveExpiresAtForSource(leasedSource),
          now,
          refreshWindowMs,
        }),
      };
    }

    const leasedSuccessor = alreadyRotated(leasedSource);
    if (leasedSuccessor) return leasedSuccessor;
    const refreshLeaseOwnerId = lease.ownerId ?? ownerId ?? machineId;
    const retained = this.pendingRotations.get(key);
    if (retained && retained.sourceRevision !== leasedSource.credentialRevision) {
      this.pendingRotations.delete(key);
      if (isDeepStrictEqual(leasedSource.record, retained.updated)) {
        return this.finishPersistedRefresh(binding, leasedSource, options.reason, now, false, retained.previousExpiresAt);
      }
    }
    const leasedExpiresAt = this.resolveExpiresAtForSource(leasedSource);
    const leasedObservedAtMs = this.params.now();
    if (
      (!providerContextOnly || readConnectedServiceCredentialOrganizationId(leasedSource.record))
      && isChangedUsableOauthCredentialRevision({
        before: record,
        after: leasedSource.record,
        authoritativeExpiresAt: leasedExpiresAt,
        now: leasedObservedAtMs,
      })
    ) {
      return {
        status: 'refreshed',
        credential: leasedSource.record,
        credentialRevision: leasedSource.credentialRevision,
        ...(options.reason === 'scheduled' && binding.serviceId === 'claude-subscription' && typeof expiresAt === 'number'
          ? { previousCredentialExpiresAt: expiresAt } : {}),
        ...(providerContextOnly ? { mutationKind: 'provider_context' as const } : {}),
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'refreshed',
          expiresAt: leasedExpiresAt,
          now: leasedObservedAtMs,
          refreshWindowMs,
        }),
      };
    }

    const refreshRecord = leasedSource.record;

    if (!providerContextOnly && !refreshRecord.oauth.refreshToken.trim()) {
      return {
        status: 'refresh_failed',
        credential: null,
        credentialRevision: leasedSource.credentialRevision,
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason: options.reason,
          status: 'refresh_failed',
          category: 'missing_refresh_token',
          expiresAt,
          now,
          refreshWindowMs,
        }),
      };
    }

    let refreshed;
    let leaseAuthority = true;
    let renewalInFlight: Promise<void> = Promise.resolve();
    const renewalEveryMs = Math.max(1_000, Math.trunc(this.params.refreshLeaseMs / 2));
    const renewalTimer = setInterval(() => {
      renewalInFlight = renewalInFlight.then(async () => {
        const renewed = await this.params.api.acquireConnectedServiceRefreshLease({
          serviceId: binding.serviceId,
          profileId: binding.profileId,
          machineId,
          ownerId: lease.ownerId ?? ownerId ?? machineId,
          leaseMs: this.params.refreshLeaseMs,
          expectedCredentialRevision: leasedSource.credentialRevision,
        });
        if (
          !renewed.acquired
          || renewed.credentialRevision !== leasedSource.credentialRevision
          || renewed.ownerId !== (lease.ownerId ?? ownerId ?? machineId)
        ) {
          leaseAuthority = false;
        }
      }).catch(() => {
        leaseAuthority = false;
      });
    }, renewalEveryMs);
    (renewalTimer as unknown as { unref?: () => void }).unref?.();
    try {
      if (retained?.sourceRevision === leasedSource.credentialRevision) {
        return await this.persistRotation(binding, leasedSource, retained.updated, refreshLeaseOwnerId, options.reason, now, false);
      }
      this.observeScheduledStage(binding, 'provider_refresh');
      try {
        if (providerContextOnly) {
          const evidence = readConnectedServiceCredentialOrganizationId(refreshRecord)
            ? null
            : await descriptor?.oauth?.resolveRefreshCredentialEvidence?.({
              accessToken: refreshRecord.oauth.accessToken,
              expectedProviderAccountId: refreshRecord.oauth.providerAccountId,
              fetcher: fetch,
              signal: buildRefreshAbortSignal(),
            });
          const candidate = evidence?.status === 'accepted' ? buildUpdatedOauthRecord({
            now, record: refreshRecord,
            next: { ...refreshRecord.oauth, expiresAt: refreshRecord.expiresAt, raw: evidence.raw,
              providerAccountId: evidence.providerAccountId, providerEmail: evidence.providerEmail },
          }) : null;
          if (!candidate || candidate.kind !== 'oauth' || !readConnectedServiceCredentialOrganizationId(candidate)) {
            if (evidence) logger.infoFile('[connected-services] Provider credential context was not attested', {
              serviceId: binding.serviceId, profileId: binding.profileId, status: evidence.status,
            });
            return {
              status: 'not_needed', credential: refreshRecord, credentialRevision: leasedSource.credentialRevision,
              mutationKind: 'provider_context',
              diagnostic: buildRefreshDiagnostic({ binding, reason: options.reason, status: 'not_needed',
                expiresAt: refreshRecord.expiresAt, now, refreshWindowMs }),
            };
          }
          refreshed = { ...candidate.oauth, expiresAt: candidate.expiresAt };
        } else refreshed = await refreshConnectedAccountOauthTokens({
          serviceId: binding.serviceId,
          refreshToken: refreshRecord.oauth.refreshToken,
          expectedProviderAccountId: refreshRecord.oauth.providerAccountId,
          now,
        });
      } catch (error) {
        if (providerContextOnly) {
          logger.infoFile('[connected-services] Provider credential context lookup failed', {
            serviceId: binding.serviceId, profileId: binding.profileId,
          });
          return {
            status: 'not_needed', credential: refreshRecord, credentialRevision: leasedSource.credentialRevision,
            mutationKind: 'provider_context',
            diagnostic: buildRefreshDiagnostic({ binding, reason: options.reason, status: 'not_needed',
              expiresAt: refreshRecord.expiresAt, now, refreshWindowMs }),
          };
        }
        const refreshError = error instanceof ConnectedServiceOauthRefreshError ? error : null;
        const category = refreshError?.category ?? 'unknown';
        if (isCredentialHealthReprobe && !isReauthRequiredFailure(category)) {
          // Only a successful rotation or conclusive auth failure can clear the needs_reauth latch.
          // Transient provider, network, and malformed-response errors preserve the latch.
          return {
            status: 'blocked_by_credential_health',
            credential: null,
            credentialRevision: leasedSource.credentialRevision,
            diagnostic: buildRefreshDiagnostic({
              binding,
              reason: options.reason,
              status: 'blocked_by_credential_health',
              category,
              providerStatus: refreshError?.status,
              providerErrorCode: refreshError?.providerErrorCode,
              expiresAt,
              now,
              refreshWindowMs,
            }),
          };
        }
        return {
          status: 'refresh_failed',
          credential: null,
          credentialRevision: leasedSource.credentialRevision,
          diagnostic: buildRefreshDiagnostic({
            binding,
            reason: options.reason,
            status: 'refresh_failed',
            category,
            providerStatus: refreshError?.status,
            providerErrorCode: refreshError?.providerErrorCode,
            expiresAt,
            now,
            refreshWindowMs,
          }),
        };
      }
      this.observeScheduledStage(binding, 'lease_renewal_settlement');
      await renewalInFlight;
      const updated = buildUpdatedOauthRecord({ now, record: refreshRecord, next: refreshed });
      if (!providerContextOnly) {
        this.pendingRotations.set(key, { sourceRevision: leasedSource.credentialRevision, previousExpiresAt: leasedExpiresAt, updated });
      }
      if (!leaseAuthority) {
        return {
          status: 'lease_not_acquired',
          credential: null,
          credentialRevision: leasedSource.credentialRevision,
          diagnostic: buildRefreshDiagnostic({
            binding,
            reason: options.reason,
            status: 'lease_not_acquired',
            expiresAt: leasedExpiresAt,
            now: this.params.now(),
            refreshWindowMs,
          }),
        };
      }
      return await this.persistRotation(binding, leasedSource, updated, refreshLeaseOwnerId, options.reason, now, providerContextOnly);
    } finally {
      clearInterval(renewalTimer);
      await renewalInFlight;
    }
  }

  private async persistRotation(
    binding: BoundProfile,
    source: RevisionedCredentialSource,
    updated: ConnectedServiceCredentialRecordV1,
    refreshLeaseOwnerId: string,
    reason: ConnectedServiceRefreshReason,
    now: number,
    providerContextOnly: boolean,
  ): Promise<ConnectedServiceCredentialRefreshResult> {
    this.observeScheduledStage(binding, 'credential_persistence');
    const persisted = await persistRefreshedCredential({
      api: this.params.api,
      credentials: this.params.credentials,
      binding,
      source,
      updated,
      refreshLeaseOwnerId,
    }).catch((error: unknown) => {
      throw new ConnectedServiceCredentialPersistenceError(binding, readHttpStatus(error));
    });
    this.observeScheduledStage(binding, 'persisted_credential_read');
    const settledSource = await readCredentialForRefresh({
      api: this.params.api,
      credentials: this.params.credentials,
      binding,
    });
    if (
      !persisted
      || 'error' in persisted
      || settledSource?.revisionSemantics !== 'revisioned'
      || settledSource.credentialRevision !== persisted.credentialRevision
      || !isDeepStrictEqual(settledSource.record, updated)
    ) {
      return {
        status: 'lease_not_acquired',
        credential: settledSource && (providerContextOnly || (
          settledSource.revisionSemantics === 'revisioned' && settledSource.credentialRevision !== source.credentialRevision
        )) ? settledSource.record : null,
        ...(settledSource?.revisionSemantics === 'revisioned'
          ? { credentialRevision: settledSource.credentialRevision }
          : {}),
        diagnostic: buildRefreshDiagnostic({
          binding,
          reason,
          status: 'lease_not_acquired',
          expiresAt: settledSource ? this.resolveExpiresAtForSource(settledSource) : null,
          now: this.params.now(),
          refreshWindowMs: this.params.refreshWindowMs,
        }),
      };
    }
    this.pendingRotations.delete(bindingKey(binding));
    return this.finishPersistedRefresh(binding, settledSource, reason, now, providerContextOnly, this.resolveExpiresAtForSource(source));
  }

  private async finishPersistedRefresh(
    binding: BoundProfile,
    settledSource: RevisionedCredentialSource,
    reason: ConnectedServiceRefreshReason,
    now: number,
    providerContextOnly: boolean,
    previousExpiresAt: number | null,
  ): Promise<ConnectedServiceCredentialRefreshResult> {
    if (!providerContextOnly) await clearRegisteredGroupMemberRuntimeStateWithPositiveEvidence({
      api: this.params.api,
      runtimeRegistry: this.runtimeRegistry,
      binding,
      evidence: { kind: 'credential_refresh', observedAtMs: now },
    });
    return {
      status: 'refreshed',
      credential: settledSource.record,
      credentialRevision: settledSource.credentialRevision,
      ...(reason === 'scheduled' && binding.serviceId === 'claude-subscription' && previousExpiresAt !== null
        ? { previousCredentialExpiresAt: previousExpiresAt } : {}),
      ...(providerContextOnly ? { mutationKind: 'provider_context' as const } : {}),
      diagnostic: buildRefreshDiagnostic({
        binding,
        reason,
        status: 'refreshed',
        expiresAt: settledSource.record.expiresAt,
        now,
        refreshWindowMs: this.params.refreshWindowMs,
      }),
    };
  }

  private async waitForContendedRefresh(
    binding: BoundProfile,
    source: ConnectedServiceCredentialSource,
    leaseUntil: number,
    now: number,
    options: Readonly<{ force: boolean; reason: ConnectedServiceRefreshReason }>,
  ): Promise<ConnectedServiceCredentialRefreshResult | null> {
    if (options.reason === 'scheduled') return null;
    if (source.record.kind !== 'oauth') return null;
    const waitMaxMs = typeof this.params.leaseContentionWaitMaxMs === 'number'
      && Number.isFinite(this.params.leaseContentionWaitMaxMs)
      ? Math.max(0, Math.trunc(this.params.leaseContentionWaitMaxMs))
      : 0;
    if (waitMaxMs <= 0) return null;

    const currentNow = this.params.now();
    const waitMs = Math.min(waitMaxMs, Math.max(0, Math.trunc(leaseUntil - currentNow)));
    if (waitMs > 0) {
      await (this.params.sleepMs ?? defaultSleepMs)(waitMs);
    }

    const observedSource = await readCredentialForRefresh({
      api: this.params.api,
      credentials: this.params.credentials,
      binding,
    });
    if (
      !observedSource
      || observedSource.revisionSemantics !== 'revisioned'
      || observedSource.record.kind !== 'oauth'
    ) return null;
    const observedExpiresAt = observedSource.mode === 'plain'
      ? observedSource.record.expiresAt
      : observedSource.metadata.expiresAt ?? observedSource.record.expiresAt;
    if (!isChangedUsableOauthCredentialRevision({
      before: source.record,
      after: observedSource.record,
      authoritativeExpiresAt: observedExpiresAt,
      now: this.params.now(),
    })) return null;
    return {
      status: 'refreshed',
      credential: observedSource.record,
      credentialRevision: observedSource.credentialRevision,
      diagnostic: buildRefreshDiagnostic({
        binding,
        reason: options.reason,
        status: 'refreshed',
        expiresAt: observedExpiresAt,
        now: this.params.now(),
        refreshWindowMs: this.params.refreshWindowMs,
      }),
    };
  }

  private async rematerializeTargetsForBinding(
    binding: BoundProfile,
    health: DistributedBindingHealthBasis,
  ): Promise<ReadonlyArray<SpawnTarget>> {
    return (await this.rematerializeTargetsForBindingDetailed(binding, health)).rematerializedTargets;
  }

  /**
   * Single-flight distribution after a rotation or adoption. Every caller supplies same-operation
   * health evidence for the binding, so a caller joining an in-flight distribution adopts one that
   * was itself started with such evidence.
   */
  private async rematerializeTargetsForBindingAfterRefresh(
    binding: BoundProfile,
    health: SameOperationDistributedBindingHealth,
  ): Promise<RematerializedTargetsResult> {
    const key = bindingKey(binding);
    const existing = this.inFlightRefreshRematerializations.get(key);
    if (existing) return await existing;

    const promise = this.rematerializeTargetsForBindingDetailed(binding, health);
    this.inFlightRefreshRematerializations.set(key, promise);
    try {
      return await promise;
    } finally {
      if (this.inFlightRefreshRematerializations.get(key) === promise) {
        this.inFlightRefreshRematerializations.delete(key);
      }
    }
  }

  private async notifyAuthUpdatedForRefreshedBinding(
    binding: BoundProfile,
    credentialRevision: ConnectedServiceCredentialRevisionV1 | null,
    rematerializedTargets: ReadonlyArray<SpawnTarget>,
    previousCredentialExpiresAt?: number,
    rejection?: ClaudeRefreshRejection,
  ): Promise<ConnectedServiceAuthUpdatedApplicationResult> {
    const affectedTargets = listSessionAuthUpdatedTargets(rematerializedTargets);
    if (affectedTargets.length === 0 || !this.params.onAuthUpdated) {
      return EMPTY_AUTH_UPDATED_APPLICATION_RESULT;
    }
    const key = bindingKey(binding);
    const existing = this.inFlightRefreshAuthUpdatedNotifications.get(key);
    if (existing) {
      return await existing;
    }

    const promise = Promise.resolve(this.params.onAuthUpdated({
      binding,
      affectedTargets,
      credentialRevision,
      ...(rejection ? { rejection } : {}),
      ...(previousCredentialExpiresAt === undefined ? {} : { previousCredentialExpiresAt }),
      trigger: 'refresh_triggered_restart',
    })).then((result) => result ?? EMPTY_AUTH_UPDATED_APPLICATION_RESULT);
    this.inFlightRefreshAuthUpdatedNotifications.set(key, promise);
    try {
      return await promise;
    } finally {
      queueMicrotask(() => {
        if (this.inFlightRefreshAuthUpdatedNotifications.get(key) === promise) {
          this.inFlightRefreshAuthUpdatedNotifications.delete(key);
        }
      });
    }
  }

  /**
   * True when a live target for this materialization (the same session's home, possibly served by a
   * replacement process) is still registered and still bound to `binding`'s profile.
   */
  private isRefreshTargetStillBound(target: SpawnTarget, binding: BoundProfile): boolean {
    return this.runtimeRegistry.listRefreshTargets().some((current) =>
      current.materializationKey === target.materializationKey
      && current.bindings.some((b) => b.serviceId === binding.serviceId && b.profileId === binding.profileId),
    );
  }

  private captureHomePlan(binding: BoundProfile, include?: (target: SpawnTarget) => boolean): Readonly<{
    targets: ReadonlyArray<SpawnTarget>;
    homeIdentities: ReadonlyArray<string>;
  }> {
    const targets = this.runtimeRegistry.listRefreshTargets().filter((target) =>
      (!include || include(target)) && target.bindings.some((b) => b.serviceId === binding.serviceId && b.profileId === binding.profileId),
    );
    const homeIdentities = new Set<string>();
    for (const target of targets) {
      // Materialization applies every service in the captured target, not just
      // the binding that triggered it. Reserve all those resources together.
      for (const member of target.bindings) {
        const selection = target.selectionsByServiceId.get(member.serviceId);
        homeIdentities.add(JSON.stringify(selection?.kind === 'group'
          ? [member.serviceId, 'group', selection.groupId]
          : [member.serviceId, 'profile', member.profileId]));
      }
    }
    return { targets, homeIdentities: [...homeIdentities].sort() };
  }

  private async withHomeOwnership<T>(
    binding: BoundProfile,
    plan: ReturnType<ConnectedServiceRefreshCoordinator['captureHomePlan']>,
    work: () => Promise<T>,
  ): Promise<T> {
    // Atomic reservation of the whole captured plan: predecessors are always
    // earlier reservations, so overlapping multi-home plans cannot form cycles.
    // This owner never rotates credentials; lower materialization locks and
    // revision fencing remain unchanged. Auth callbacks run after its release.
    const predecessors = plan.homeIdentities.flatMap((home) => {
      const previous = this.homeOwnershipTails.get(home);
      return previous ? [previous] : [];
    });
    let release!: () => void;
    const completion = new Promise<void>((resolve) => { release = resolve; });
    for (const home of plan.homeIdentities) this.homeOwnershipTails.set(home, completion);
    const key = bindingKey(binding);
    const waiting = { homeIdentities: plan.homeIdentities, stage: 'shared_home_wait' as const };
    const active = { homeIdentities: plan.homeIdentities, stage: 'home_freshness_and_materialization' as const };
    this.bindingHomeWork.set(key, waiting);
    if (predecessors.length > 0) {
      logger.warn('[ConnectedServiceRefresh] Waiting for shared home ownership', {
        serviceId: binding.serviceId, profileId: binding.profileId,
        homeIdentities: plan.homeIdentities, awaitStage: waiting.stage,
      });
    }
    try {
      await Promise.allSettled(predecessors);
      this.bindingHomeWork.set(key, active);
      return await work();
    } finally {
      if (this.bindingHomeWork.get(key) === active || this.bindingHomeWork.get(key) === waiting) {
        this.bindingHomeWork.delete(key);
      }
      for (const home of plan.homeIdentities) {
        if (this.homeOwnershipTails.get(home) === completion) this.homeOwnershipTails.delete(home);
      }
      release();
    }
  }

  private async rematerializeTargetsForBindingDetailed(
    binding: BoundProfile,
    health: DistributedBindingHealthBasis,
    include?: (target: SpawnTarget) => boolean,
  ): Promise<RematerializedTargetsResult> {
    const plan = this.captureHomePlan(binding, include);
    return await this.withHomeOwnership(binding, plan, () => this.rematerializeTargetsForPlan(binding, plan.targets, health));
  }

  private async rematerializeTargetsForPlan(
    binding: BoundProfile,
    affected: ReadonlyArray<SpawnTarget>,
    distributedBindingHealth: DistributedBindingHealthBasis,
  ): Promise<RematerializedTargetsResult> {
    const rematerialized: SpawnTarget[] = [];
    const failed: RematerializedTargetFailure[] = [];
    const canonicalGroupStateReads = new Map<
      string,
      Promise<Readonly<{ activeProfileId: string | null; generation: number }> | null>
    >();
    const credentialHealthReads = new Map<string, Promise<CredentialHealthForRefresh>>();
    const readHealth = (candidate: BoundProfile): Promise<CredentialHealthForRefresh> => {
      const key = JSON.stringify([candidate.serviceId, candidate.profileId]);
      let read = credentialHealthReads.get(key);
      if (!read) {
        read = readCredentialHealthForRefresh({ api: this.params.api, binding: candidate });
        credentialHealthReads.set(key, read);
      }
      return read;
    };
    for (const rawTarget of affected) {
      // SHARED group homes are owned by the group's CURRENT canonical active profile. Rewrite them
      // from canonical state only — a spawn-time selection snapshot may be stale (deferred switch,
      // respawn with old env), and snapshot-based rewrites make concurrent sessions clobber each
      // other's account token in the shared home. Fail closed when canonical state is unreadable.
      const target = await canonicalizeTargetSelectionsForRematerialization({
        target: rawTarget,
        resolveCanonicalGroupState: async (input) => {
          const key = `${input.serviceId}::${input.groupId}`;
          let read = canonicalGroupStateReads.get(key);
          if (!read) {
            read = this.refreshCanonicalGroupStateForRefresh(input, this.params.now());
            canonicalGroupStateReads.set(key, read);
          }
          return await read;
        },
      });
      if (!target) {
        failed.push({
          target: rawTarget,
          binding,
          diagnostic: {
            code: 'canonical_group_state_unavailable',
            providerId: rawTarget.agentId,
            severity: 'blocking',
            serviceId: binding.serviceId,
            reason: 'Canonical connected-service group state was unavailable during credential distribution.',
            credentialRefreshFailure: {
              category: 'unknown',
              providerErrorCode: 'canonical_group_state_unavailable',
            },
          },
        });
        logger.warn('[DAEMON RUN] Skipping connected-service rematerialization; canonical group state unavailable', {
          serviceId: binding.serviceId,
          profileId: binding.profileId,
          agentId: rawTarget.agentId,
          pid: rawTarget.pid,
        });
        continue;
      }
      const healthRefusal = await findRematerializationCredentialHealthRefusal({
        target,
        distributedBinding: binding,
        distributedBindingHealth,
        readHealth,
      });
      if (healthRefusal) {
        failed.push({ target, binding: healthRefusal.binding, diagnostic: healthRefusal.diagnostic });
        logger.warn('[DAEMON RUN] Connected-service rematerialization refused; credential health does not permit it', {
          serviceId: healthRefusal.binding.serviceId,
          profileId: healthRefusal.binding.profileId,
          agentId: target.agentId,
          reason: healthRefusal.diagnostic.reason ?? null,
        });
        continue;
      }
      const resolvedCredentials = await resolveConnectedServiceCredentialsWithRevisions({
        credentials: this.params.credentials,
        api: this.params.api,
        bindings: target.bindings,
      });
      const records = new Map(Array.from(resolvedCredentials, ([serviceId, resolved]) => [serviceId, resolved.record] as const));
      // A target whose admitted native source is unrecorded or conflicting is refused before any
      // source traversal or credential publication. It is not a credential failure: health is untouched.
      const materialized = await materializeConnectedServicesForSpawn({
        agentId: target.agentId,
        materializationKey: target.materializationKey,
        // RD-MAT-6: without the identity the root resolver sha256-hashes the key into an orphan
        // root the session never reads; thread the identity so refresh-driven rematerialization
        // applies fresh credentials to the LIVE `<baseDir>/<csm_*>/<agentId>` root.
        connectedServiceMaterializationIdentityV1: resolveSpawnTargetMaterializationIdentity(target),
        // RD-MAT-6: without the session directory, Claude workspace-trust projection falls back to
        // the daemon's cwd instead of the session's project directory.
        sessionDirectory: target.sessionDirectory,
        activeServerDir: this.params.activeServerDir,
        baseDir: this.params.baseDir,
        recordsByServiceId: records,
        accountSettings: this.params.accountSettingsProvider?.() ?? null,
        processEnv: this.params.processEnv ?? process.env,
        // The daemon did not produce this target: only the source the target recorded at production
        // may be read or linked, never the daemon's own environment.
        nativeSourceAuthority: 'recorded',
        validateGroupMutationCurrentness: createConnectedServiceGroupMutationCurrentnessValidator({
          api: this.params.api,
          credentials: this.params.credentials,
        }),
        ...(target.selectionsByServiceId.size > 0
          ? { selectionsByServiceId: buildResolvedSelectionsForTarget(target, resolvedCredentials) }
          : {}),
      }).catch((error: unknown) => {
        if (error instanceof ConnectedServiceNativeSourceProvenanceError) return error;
        throw error;
      });
      if (materialized instanceof ConnectedServiceNativeSourceProvenanceError) {
        failed.push({
          target,
          binding,
          diagnostic: {
            code: materialized.code,
            providerId: target.agentId,
            severity: 'blocking',
            serviceId: binding.serviceId,
            reason: materialized.message,
            credentialRefreshFailure: { category: 'unknown', providerErrorCode: materialized.code },
          },
        });
        logger.warn('[DAEMON RUN] Connected-service rematerialization refused; native source provenance unavailable', {
          serviceId: binding.serviceId,
          profileId: binding.profileId,
          agentId: target.agentId,
          code: materialized.code,
          targetRoot: materialized.targetRoot,
        });
        continue;
      }
      const blockingDiagnostics = collectBlockingConnectedServicesMaterializationDiagnostics(materialized?.diagnostics);
      if (blockingDiagnostics.length > 0) {
        const primaryDiagnostic = blockingDiagnostics[0]!;
        const affectedBinding = target.bindings.find((candidate) => candidate.serviceId === primaryDiagnostic.serviceId)
          ?? target.bindings.find((candidate) => candidate.serviceId === binding.serviceId)
          ?? binding;
        await persistCredentialHealthForMaterializationFailure({
          api: this.params.api,
          binding: affectedBinding,
          diagnostic: primaryDiagnostic,
          now: this.params.now(),
        });
        failed.push({
          target,
          binding: affectedBinding,
          diagnostic: primaryDiagnostic,
        });
        logger.warn('[DAEMON RUN] Connected-service rematerialization blocked; skipping auth-update restart', {
          serviceId: affectedBinding.serviceId,
          profileId: affectedBinding.profileId,
          agentId: target.agentId,
          materializationCode: primaryDiagnostic.code,
          reason: primaryDiagnostic.reason ?? null,
        });
        continue;
      }
      rematerialized.push(target);
    }
    return {
      affectedTargets: affected,
      rematerializedTargets: rematerialized,
      failedTargets: failed,
    };
  }
}
