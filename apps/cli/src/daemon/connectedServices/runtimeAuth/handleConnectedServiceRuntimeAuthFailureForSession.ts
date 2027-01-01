import { readTrackedSessionRunner } from '@/daemon/sessionRunnerProcessIdentity';
import { logger } from '@/ui/logger';
import { findConnectedServiceChildSelection } from '../connectedServiceChildEnvironment';
import type { ClaudeRefreshRejection } from '../refresh/claudeRefreshRestart';
import type { TrackedSession } from '@/daemon/types';
import {
  ConnectedServiceIdSchema,
  type ConnectedServiceBindingsV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';
import type {
  ConnectedServiceCredentialRefreshResult,
  ConnectedServiceRuntimeAuthCredentialRefreshResult,
} from '../refresh/ConnectedServiceRefreshCoordinator';
import type { RefusedRuntimeCredential } from '../refresh/refreshTypes';
import type { AcceptedConnectedServiceAccountVerificationByServiceId } from '../accountTransitions/acceptedConnectedServiceAccountVerification';

import {
  SESSION_SWITCH_LIMIT_WINDOW_MS,
  type ConnectedServiceAuthGroupSwitchCoordinator,
  type ConnectedServiceAuthGroupSwitchResult,
} from '../accountGroups/switching/ConnectedServiceAuthGroupSwitchCoordinator';
import { handleConnectedServiceRuntimeAuthFailure } from './handleConnectedServiceRuntimeAuthFailure';
import type { ConnectedServiceRuntimeAuthSwitchAttemptTracker } from './ConnectedServiceRuntimeAuthSwitchAttemptTracker';
import type { ConnectedServiceRuntimeFailureClassification } from './types';
import {
  createConnectedServiceSessionAuthSwitchCore,
  type ConnectedServiceSessionAuthSwitchReason,
  type ConnectedServiceSessionAuthSwitchCore,
} from './connectedServiceSessionAuthSwitchCore';
import { resolveTrackedConnectedServiceBindingsRaw } from '../trackedSessionConnectedServiceBindings';
import { parseConnectedServiceBindingSelections, resolvePerSessionTargetProfileId } from '../parseConnectedServicesBindings';
import { buildConnectedServiceSwitchContinuationAttemptId } from '../sessionAuthSwitch/buildConnectedServiceSwitchContinuationAttemptId';
import {
  ConnectedServiceProviderPoolError,
  isEnabledProviderPoolMember,
  resolveProviderPool,
  type ListProviderPools,
} from '../accountGroups/providerPool/providerPool';
import {
  isGroupRuntimeRecoverySelection,
  resolveConnectedServiceRuntimeAuthRecoverySelection,
  resolveRuntimeRecoverySelectionThroughBoundPool,
  type RuntimeRecoverySelection,
} from './resolveConnectedServiceRuntimeAuthRecoverySelection';
import type { ConnectedServiceRuntimeAuthApplyCapability } from '../credentials/lifecycleTypes';
import { isReauthRequiredFailure } from '../refresh/refreshDiagnostics';
import { resolveSwitchAttemptEventOutcomeForFailure } from '../sessionAuthSwitch/events/resolveSwitchAttemptEventOutcome';
import {
  ConnectedServiceExactRuntimeSourceBindingUnavailableError,
  type RegisteredRuntimeAuthFailureSourceBindingDeficiency,
} from './connectedServiceExactRuntimeSourceBindingUnavailableError';
import { isTemporaryRetryOwnedConnectedServiceRuntimeFailure } from './ConnectedServiceRecoveryPolicy';
import type { ConnectedServiceProviderAdoptedGenerationTarget } from '../sessionAuthSwitch/connectedServiceAuthSwitchOutcome';

type SwitchCoordinatorLike = Parameters<typeof handleConnectedServiceRuntimeAuthFailure>[0]['switchCoordinator']
  & Partial<Pick<ConnectedServiceAuthGroupSwitchCoordinator, 'observeCurrentGenerationForRecovery'>>;
type SwitchAfterClassifiedFailureInput = Parameters<SwitchCoordinatorLike['switchAfterClassifiedFailure']>[0];
type TemporaryThrottleRecoveryLike = NonNullable<
  Parameters<typeof handleConnectedServiceRuntimeAuthFailure>[0]['temporaryThrottleRecovery']
>;
type SwitchAttemptTrackerLike = Pick<
  ConnectedServiceRuntimeAuthSwitchAttemptTracker,
  | 'resolveSwitchesThisTurn'
  | 'recordSwitchResult'
  | 'countRecordedSwitchesInWindow'
  | 'hasFreshCredentialRefreshAttempt'
  | 'recordCredentialRefreshAttempt'
  | 'clearSession'
> & Partial<Pick<
  ConnectedServiceRuntimeAuthSwitchAttemptTracker,
  | 'getPendingCredentialRefreshAttempt'
  | 'hasFreshSuccessfulCredentialRefreshAttempt'
  | 'recordCredentialRefreshSuccess'
>>;

type RuntimeCredentialRefreshService = Readonly<{
  refreshConnectedServiceCredentialForRuntimeAuthFailure(input: Readonly<{
    rejection?: ClaudeRefreshRejection;
    serviceId: ConnectedServiceId;
    profileId: string;
    sessionId: string;
    /** Lets the renewal owner tell a refused predecessor from a refused current credential. */
    refusedCredential?: RefusedRuntimeCredential;
  }>): Promise<ConnectedServiceRuntimeAuthCredentialRefreshResult>;
}>;

type RuntimeAuthSwitchContinuation = (input: Readonly<{
  tracked: TrackedSession;
  sessionId: string;
  attemptId: string;
  normalizedBindings: ConnectedServiceBindingsV1;
  serviceIds: ReadonlySet<ConnectedServiceId>;
  action: 'hot_applied' | 'restart_requested';
  switchReason?: ConnectedServiceSessionAuthSwitchReason;
  target?: Readonly<{
    serviceId: ConnectedServiceId;
    groupId: string;
    profileId: string;
    generation: number;
  }>;
}>) => Promise<void> | void;

type RuntimeAuthSupersedingGenerationSettlement = (input: Readonly<{
  sessionId: string;
  serviceId: ConnectedServiceId;
  groupId: string;
  fromProfileId: string | null;
  result: Extract<ConnectedServiceAuthGroupSwitchResult, Readonly<{ status: 'superseded_after_apply' | 'observed_generation' }>>;
}>) => Promise<ConnectedServiceProviderAdoptedGenerationTarget>;

type RuntimeAuthRecoverySuccessObserver = (input: Readonly<{
  sessionId: string;
  serviceId: string;
  groupId: string | null;
  profileId: string | null;
  status: 'switched' | 'observed_generation' | 'credential_refreshed';
  generation: number | null;
  // Provider-outcome proof carriers. The observer is a LOCAL-substep notification;
  // consumers MUST gate clearing recovery on these (post-switch account-adoption
  // verification, or a genuinely fresh candidate). A bare status is never proof.
  verificationByServiceId?: AcceptedConnectedServiceAccountVerificationByServiceId | null;
  fromProfileId?: string | null;
}>) => Promise<void> | void;

type RuntimeAuthRecoveryDurableSessionResolver = (input: Readonly<{
  sessionId: string;
  classification: ConnectedServiceRuntimeFailureClassification;
}>) => Promise<TrackedSession | null> | TrackedSession | null;

type RuntimeAuthFailureSourceBinding = Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string | null;
  profileId: string;
  generation: number | null;
  credentialRevision: string | null;
}>;

type RuntimeAuthFailureSourceBindingResolver = (input: Readonly<{
  sessionId: string;
  tracked: TrackedSession;
  classification: ConnectedServiceRuntimeFailureClassification;
}>) => Promise<RuntimeAuthFailureSourceBinding | null>;

export type RegisteredRuntimeAuthFailureSourceResolution =
  | Readonly<{
      status: 'bound';
      binding: RuntimeAuthFailureSourceBinding;
      /**
       * The registered binding is a per_session_softmax member home: the runner was launched with its
       * own profile inside the bound group, so no shared group generation applies. Its exact form is
       * (group, profile, credential revision) with a null generation, on both sides.
       */
      perSessionMemberHome?: boolean;
    }>
  | Readonly<{
      status: 'absent';
      reason: 'session_unregistered' | 'service_unbound';
      registeredServiceIds: ReadonlyArray<string>;
    }>;

type RegisteredRuntimeAuthFailureSourceBindingResolver = (input: Readonly<{
  sessionId: string;
  tracked: TrackedSession;
  classification: ConnectedServiceRuntimeFailureClassification;
}>) => Promise<RegisteredRuntimeAuthFailureSourceResolution> | RegisteredRuntimeAuthFailureSourceResolution;

type ProviderQualifiedRuntimeAuthFailureSourceResolver = (input: Readonly<{
  sessionId: string;
  classification: ConnectedServiceRuntimeFailureClassification;
}>) => Promise<ConnectedServiceRuntimeFailureClassification>;

type RuntimeAuthRestartFailureObserver = (input: Readonly<{
  sessionId: string;
  tracked: TrackedSession;
  source: 'group_switch' | 'credential_refresh';
  error: unknown;
  groupSwitchResult?: ConnectedServiceAuthGroupSwitchResult;
}>) => Promise<void> | void;

type RuntimeAuthRestartCompletion =
  | Readonly<{ ok: true }>
  | Readonly<{ ok: false; error: unknown }>;

type RuntimeAuthRecoveryActionRequired = Readonly<{
  status: 'recovery_action_required';
  action: Readonly<{
    kind: 'reconnect_profile' | 're_resolve_binding';
    serviceId: string;
    profileId: string;
    groupId: string | null;
    reason: ConnectedServiceRuntimeFailureClassification['kind'];
  }>;
}>;

type RuntimeAuthRecoveryInvocationSource = 'daemon_report' | 'scheduler_retry';

export type RuntimeAuthFailureSourceAuthorization =
  | Readonly<{ status: 'not_applicable'; reason: 'no_connected_service_binding' }>
  | Readonly<{
      status: 'authorized';
      tracked: TrackedSession | null;
      /** Exact live binding, when source authorization had to re-read the runtime. */
      sourceBinding?: RuntimeAuthFailureSourceBinding;
      /** The binding authorizes recovery routing, not which member failed the provider turn. */
      sourceAttribution?: 'unattributed';
    }>
  | Readonly<{
      status: 'current_credential_revision';
      tracked: TrackedSession;
      sourceBinding: RuntimeAuthFailureSourceBinding;
    }>
  | (Extract<RuntimeAuthRecoverySuperseded, Readonly<{
      reason: 'source_tuple_unavailable' | 'source_tuple_mismatch';
    }>> & Readonly<{
      adoptedTarget: Readonly<{
        tracked: TrackedSession;
        sourceBinding: RuntimeAuthFailureSourceBinding & Readonly<{
          groupId: string;
          generation: number;
        }>;
      }>;
    }>)
  | RuntimeAuthRecoverySuperseded;

export function applyAuthorizedRuntimeAuthFailureSourceBinding(
  classification: ConnectedServiceRuntimeFailureClassification,
  authorization: RuntimeAuthFailureSourceAuthorization | undefined,
): ConnectedServiceRuntimeFailureClassification {
  if (authorization?.status !== 'authorized' || !authorization.sourceBinding) return classification;
  const binding = authorization.sourceBinding;
  if (authorization.sourceAttribution === 'unattributed') {
    return { ...classification, serviceId: binding.serviceId, groupId: binding.groupId,
      profileId: null, groupGeneration: null, credentialRevision: null };
  }
  if (
    classification.profileId === binding.profileId
    && classification.groupId === binding.groupId
    && (classification.credentialRevision || classification.providerReportedOrganizationId !== undefined)
  ) {
    // A current binding routes recovery. It cannot replace the generation or token revision
    // captured for the failed request, even when the same member has refreshed since issuance.
    return classification;
  }
  return {
    ...classification,
    serviceId: binding.serviceId,
    groupId: binding.groupId,
    profileId: binding.profileId,
    groupGeneration: binding.generation,
    credentialRevision:
      binding.credentialRevision as ConnectedServiceRuntimeFailureClassification['credentialRevision'],
  };
}

// An authorization verdict for reports that no longer describe the current source.
// Moving to another member alone does not prove a stopped turn has continued.
export type RuntimeAuthRecoverySuperseded = Readonly<{
  status: 'recovery_superseded';
  reason: 'failing_profile_inactive';
  serviceId: string;
  groupId: string;
  failingProfileId: string | null;
  activeProfileId: string | null;
}> | Readonly<{
  status: 'recovery_superseded';
  reason: 'credential_revision_changed';
  serviceId: string;
  groupId: string | null;
  profileId: string | null;
  reportedCredentialRevision: string;
  activeCredentialRevision: string | null;
}> | Readonly<{
  status: 'recovery_superseded';
  reason: 'source_tuple_unavailable' | 'source_tuple_mismatch';
  replacementAdopted?: true;
  reportingPidRejected?: true;
  serviceId: string;
  groupId: string | null;
  profileId: string | null;
}>;

type RuntimeAuthCredentialRefreshProviderOutcomeWaiting = Readonly<{
  status: 'credential_refreshed';
  restartRequested: boolean;
  pendingProviderOutcome: true;
  activeProfileId?: string;
  generation?: number | null;
  credentialRevision?: string;
}>;

const unavailableSwitchCoordinator: SwitchCoordinatorLike = {
  switchAfterClassifiedFailure: async () => ({
    status: 'no_eligible_member',
    generation: 0,
    groupExhausted: true,
    retryAtMs: null,
    excluded: [],
  }),
};

const defaultSwitchCore = createConnectedServiceSessionAuthSwitchCore();

export async function authorizeConnectedServiceRuntimeAuthFailureSource(input: Readonly<{
  reportingPid?: number | null;
  getChildren: () => ReadonlyArray<TrackedSession>;
  resolveDurableSessionForRuntimeAuthRecovery?: RuntimeAuthRecoveryDurableSessionResolver | null;
  admittedClaudeLaunchRevision?: string | null;
  matchesPendingClaudeRefresh?: (tracked: TrackedSession, profileId: string, revision: string) => boolean;
  resolveRegisteredRuntimeAuthFailureSource?: RegisteredRuntimeAuthFailureSourceBindingResolver | null;
  resolveCurrentRuntimeAuthFailureSource?: RuntimeAuthFailureSourceBindingResolver | null;
  resolveProviderQualifiedRuntimeAuthFailureSource?: ProviderQualifiedRuntimeAuthFailureSourceResolver | null;
  runtimeAuthApply?: ConnectedServiceRuntimeAuthApplyCapability | null;
  recoveryInvocationSource?: RuntimeAuthRecoveryInvocationSource;
  sessionId: string;
  classification: ConnectedServiceRuntimeFailureClassification | null;
}>): Promise<RuntimeAuthFailureSourceAuthorization> {
  // A missing wire PID identifies a session report. A durable session has no
  // signalable runner (pid 0), but its binding survives the process.
  const tracked = await resolveRuntimeAuthRecoveryTrackedSession({
    children: input.getChildren(),
    sessionId: input.sessionId,
    classification: input.classification,
    resolveDurableSessionForRuntimeAuthRecovery: input.resolveDurableSessionForRuntimeAuthRecovery ?? null,
  });
  const reportingPid = input.reportingPid;
  if (input.classification && reportingPid !== undefined
    && (!tracked || (reportingPid !== null && (reportingPid <= 0 || reportingPid !== readTrackedSessionRunner(tracked).pid)))) {
    return {
      status: 'recovery_superseded', reason: 'source_tuple_mismatch', reportingPidRejected: true,
      serviceId: input.classification.serviceId, groupId: input.classification.groupId,
      profileId: input.classification.profileId,
    };
  }
  const directLiveHotAuth = input.runtimeAuthApply?.directLiveHotAuth;
  const brokerOwnedSourceResolverApplicable = typeof directLiveHotAuth === 'object'
    && directLiveHotAuth.authMode.kind === 'provider_owned'
    && directLiveHotAuth.authMode.name === 'broker_selection_indirection';
  let brokerOwnedSourceBinding: RuntimeAuthFailureSourceBinding | null = null;
  let providerQualifiedSourceBinding: RuntimeAuthFailureSourceBinding | null = null;
  let classification = input.classification;
  if (
    classification
    && (classification.sourceProviderAccountId || classification.providerReportedOrganizationId !== undefined)
    && input.resolveProviderQualifiedRuntimeAuthFailureSource
  ) {
    const resolvedClassification = await input.resolveProviderQualifiedRuntimeAuthFailureSource({
      sessionId: input.sessionId,
      classification,
    });
    if (
      resolvedClassification.serviceId === classification.serviceId
      && resolvedClassification.groupId === classification.groupId
      && !resolvedClassification.profileId
      && classification.providerReportedOrganizationId === undefined
    ) {
      return {
        status: 'recovery_superseded',
        reason: 'source_tuple_unavailable',
        serviceId: classification.serviceId,
        groupId: classification.groupId,
        profileId: null,
      };
    }
    if (
      resolvedClassification.serviceId === classification.serviceId
      && resolvedClassification.groupId === classification.groupId
      && resolvedClassification.profileId !== classification.profileId
      && resolvedClassification.profileId
    ) {
      providerQualifiedSourceBinding = {
        serviceId: resolvedClassification.serviceId as ConnectedServiceId,
        groupId: resolvedClassification.groupId,
        profileId: resolvedClassification.profileId,
        generation: resolvedClassification.groupGeneration ?? null,
        credentialRevision: resolvedClassification.credentialRevision ?? null,
      };
    }
    classification = resolvedClassification;
  }
  const inputHasExactSourceIdentity = classification !== null
    && typeof classification.profileId === 'string'
    && classification.profileId.trim().length > 0
    && typeof classification.credentialRevision === 'string'
    && classification.credentialRevision.trim().length > 0
    && (
      (
        typeof classification.groupId === 'string'
        && classification.groupId.trim().length > 0
        && typeof classification.groupGeneration === 'number'
        && Number.isInteger(classification.groupGeneration)
        && classification.groupGeneration >= 0
      )
      || (
        (classification.groupId === null || classification.groupId === undefined)
        && (classification.groupGeneration === null || classification.groupGeneration === undefined)
      )
    );
  const inputHasNoMemberAttribution = classification !== null
    && !isTemporaryRetryOwnedConnectedServiceRuntimeFailure(classification)
    && !classification.profileId?.trim();
  if (inputHasNoMemberAttribution && classification && !tracked) {
    return { status: 'recovery_superseded', reason: 'source_tuple_unavailable',
      serviceId: classification.serviceId, groupId: classification.groupId, profileId: null };
  }
  if (
    (brokerOwnedSourceResolverApplicable || inputHasNoMemberAttribution)
    && tracked
    && classification
    && !inputHasExactSourceIdentity
  ) {
    const resolverInput = {
      sessionId: input.sessionId,
      tracked,
      classification,
    };
    // The registered resolver reports absence explicitly; only a bound registration routes recovery.
    const registeredResolution = inputHasNoMemberAttribution && !brokerOwnedSourceResolverApplicable
      ? await input.resolveRegisteredRuntimeAuthFailureSource?.(resolverInput) ?? null
      : null;
    const resolvedBinding = inputHasNoMemberAttribution && !brokerOwnedSourceResolverApplicable
      ? registeredResolution?.status === 'bound' ? registeredResolution.binding : null
      : await input.resolveCurrentRuntimeAuthFailureSource?.(resolverInput) ?? null;
    if (inputHasNoMemberAttribution && !brokerOwnedSourceResolverApplicable) {
      // The settled session binding is sufficient to select a recovery pool, but
      // cannot prove which credential launched provider-originated work. Retain
      // the missing member attribution through persistence and scheduler replay.
      if (resolvedBinding?.serviceId === classification.serviceId && resolvedBinding.groupId) {
        return { status: 'authorized', tracked, sourceBinding: resolvedBinding, sourceAttribution: 'unattributed' };
      }
      const selection = resolveConnectedServiceRuntimeAuthRecoverySelection({
        classification,
        environmentVariables: tracked.spawnOptions?.environmentVariables ?? {},
        trackedConnectedServices: tracked.spawnOptions?.connectedServices,
        sessionMetadataConnectedServices: tracked.happySessionMetadataFromLocalWebhook?.connectedServices,
      }).selection;
      if (!resolvedBinding && selection?.kind === 'group') {
        const profileId = selection.activeProfileId ?? selection.fallbackProfileId;
        if (profileId) return {
          status: 'authorized', tracked, sourceAttribution: 'unattributed',
          sourceBinding: { serviceId: classification.serviceId as ConnectedServiceId,
            groupId: selection.groupId, profileId, generation: null, credentialRevision: null },
        };
      }
      if (!resolvedBinding && !selection && !classification.groupId) {
        return { status: 'not_applicable', reason: 'no_connected_service_binding' };
      }
      return { status: 'recovery_superseded', reason: 'source_tuple_unavailable',
        serviceId: classification.serviceId, groupId: classification.groupId, profileId: null };
    }
    if (resolvedBinding?.serviceId === classification.serviceId) {
      brokerOwnedSourceBinding = resolvedBinding;
      classification = applyAuthorizedRuntimeAuthFailureSourceBinding(classification, {
        status: 'authorized',
        tracked,
        sourceBinding: resolvedBinding,
      });
    }
  }
  const reportedProfileId = typeof classification?.profileId === 'string'
    ? classification.profileId.trim()
    : '';
  const reportedCredentialRevision = typeof classification?.credentialRevision === 'string'
    ? classification.credentialRevision.trim()
    : '';
  const reportedGroupId = typeof classification?.groupId === 'string'
    ? classification.groupId.trim()
    : null;
  const reportedGeneration = typeof classification?.groupGeneration === 'number'
    && Number.isInteger(classification.groupGeneration)
    && classification.groupGeneration >= 0
    ? classification.groupGeneration
    : null;
  const reportedIdentityComplete = classification !== null
    && reportedProfileId.length > 0
    && reportedCredentialRevision.length > 0;
  // A per-session member-home report: the runner marks it, with complete identity, a group and no
  // group generation. It is always an exact report (R19-SRC-LEGACY-01): against a registration marked
  // as that member home it compares exactly; against any other registration it is compared like every
  // exact report (a stale runner after conversion, rollback, pinning or credential replacement is
  // superseded); with no registration it is refused. It never takes the legacy non-exact path. An
  // unmarked report of the same shape is an older provider report and keeps the legacy path.
  const memberHomeFormReport = reportedIdentityComplete
    && classification?.perSessionMemberHome === true
    && reportedGroupId !== null && reportedGroupId.length > 0 && reportedGeneration === null;
  const modernExactReport = reportedIdentityComplete
    && (
      (reportedGroupId !== null && reportedGroupId.length > 0 && reportedGeneration !== null)
      || ((reportedGroupId === null || reportedGroupId.length === 0) && reportedGeneration === null)
      || memberHomeFormReport
    );
  const exactLiveSourceResolverApplicable = typeof directLiveHotAuth === 'object'
    && directLiveHotAuth.requiresExactRuntimeIdentity === true;
  const quotaHandoff = classification?.kind === 'usage_limit' && Boolean(tracked
    && (input.recoveryInvocationSource === 'scheduler_retry'
      || reportingPid === null || reportingPid === readTrackedSessionRunner(tracked).pid));
  if (modernExactReport && classification !== null) {
    if (!tracked) {
      throw new Error('connected-service exact runtime source session temporarily unavailable');
    }
    const registeredResolution = await input.resolveRegisteredRuntimeAuthFailureSource?.({
      sessionId: input.sessionId,
      tracked,
      classification,
    }) ?? null;
    if (!registeredResolution) {
      throw new ConnectedServiceExactRuntimeSourceBindingUnavailableError({
        kind: 'registered_binding_resolver_unavailable',
        serviceId: classification.serviceId,
      });
    }
    if (registeredResolution.status === 'absent') {
      throw new ConnectedServiceExactRuntimeSourceBindingUnavailableError({
        kind: 'registered_binding_absent',
        reason: registeredResolution.reason,
        serviceId: classification.serviceId,
        registeredServiceIds: registeredResolution.registeredServiceIds,
      });
    }
    const registeredBinding = registeredResolution.binding;
    const registeredProfileId = registeredBinding.profileId.trim();
    const registeredCredentialRevision = registeredBinding.credentialRevision?.trim() ?? '';
    const registeredGroupIdRaw = registeredBinding.groupId?.trim() ?? '';
    const registeredGroupId = registeredGroupIdRaw.length > 0 ? registeredGroupIdRaw : null;
    const registeredGeneration = typeof registeredBinding.generation === 'number'
      && Number.isInteger(registeredBinding.generation)
      && registeredBinding.generation >= 0
      ? registeredBinding.generation
      : null;
    const registeredMemberHome = registeredResolution.perSessionMemberHome === true;
    const registeredBindingIsExact = registeredProfileId.length > 0
      && registeredCredentialRevision.length > 0
      && (
        (registeredGroupId !== null && registeredGeneration !== null)
        || (registeredGroupId === null && registeredGeneration === null)
        || (registeredMemberHome && registeredGroupId !== null && registeredGeneration === null)
      );
    if (!registeredBindingIsExact) {
      const deficiencies: RegisteredRuntimeAuthFailureSourceBindingDeficiency[] = [];
      if (registeredProfileId.length === 0) deficiencies.push('profile_id_blank');
      if (registeredCredentialRevision.length === 0) deficiencies.push('credential_revision_absent');
      if (registeredGroupId !== null && registeredGeneration === null) deficiencies.push('group_generation_absent');
      if (registeredGroupId === null && registeredGeneration !== null) deficiencies.push('group_id_absent');
      throw new ConnectedServiceExactRuntimeSourceBindingUnavailableError({
        kind: 'registered_binding_not_exact',
        serviceId: registeredBinding.serviceId,
        deficiencies,
        profileId: registeredBinding.profileId,
        groupId: registeredBinding.groupId,
        generation: registeredBinding.generation,
        credentialRevisionPresent: registeredCredentialRevision.length > 0,
        credentialRevision: registeredBinding.credentialRevision,
      });
    }
    const exactRegisteredBinding: RuntimeAuthFailureSourceBinding = {
      serviceId: registeredBinding.serviceId,
      groupId: registeredGroupId,
      profileId: registeredProfileId,
      generation: registeredGeneration,
      credentialRevision: registeredCredentialRevision,
    };
    const registeredBindingMatchesReport =
      exactRegisteredBinding.serviceId === classification.serviceId
      && registeredGroupId === (reportedGroupId || null)
      && registeredProfileId === reportedProfileId
      && registeredGeneration === reportedGeneration
      && registeredCredentialRevision === reportedCredentialRevision;
    if (registeredBindingMatchesReport) {
      return { status: 'authorized', tracked, sourceBinding: exactRegisteredBinding };
    }
    // Registration can advance while a busy Claude runner still uses its launch credential.
    // Keep the original failure revision for durable intake and let the waiting restart own the signal.
    const sameClaudeMemberHome = memberHomeFormReport && registeredMemberHome
      && classification.serviceId === 'claude-subscription' && classification.kind === 'auth_expired'
      && exactRegisteredBinding.serviceId === classification.serviceId
      && registeredGroupId === reportedGroupId && registeredProfileId === reportedProfileId
      && registeredGeneration === null;
    // Opaque revisions have no ordering.
    // Only this runner's recorded launch proves an older revision.
    const launch = sameClaudeMemberHome
      ? findConnectedServiceChildSelection(tracked.spawnOptions?.environmentVariables ?? {}, 'claude-subscription')
      : null;
    const matchesClaudeLaunch = sameClaudeMemberHome
      && ((launch?.kind === 'profile' && launch.profileId === reportedProfileId
        && launch.credentialRevision === reportedCredentialRevision)
        || input.matchesPendingClaudeRefresh?.(tracked, reportedProfileId, reportedCredentialRevision));
    if (matchesClaudeLaunch && input.recoveryInvocationSource !== 'scheduler_retry') {
      return { status: 'authorized', tracked, sourceBinding: exactRegisteredBinding };
    }
    const freshQuotaReportTargetsSameLogicalMember =
      input.recoveryInvocationSource !== 'scheduler_retry'
      && !exactLiveSourceResolverApplicable
      && classification.recoveryAction?.kind === 'quota_recovery_required'
      && exactRegisteredBinding.serviceId === classification.serviceId
      && registeredGroupId === (reportedGroupId || null)
      && registeredProfileId === reportedProfileId
      && registeredGeneration !== null
      && reportedGeneration !== null
      && registeredGeneration >= reportedGeneration;
    if (freshQuotaReportTargetsSameLogicalMember) {
      // Quota is scoped to the logical account, not to the opaque token revision. A running
      // provider may observe a same-account credential refresh before its next quota rejection;
      // keep that fresh in-band rejection actionable and rebind it to current daemon truth.
      return { status: 'authorized', tracked, sourceBinding: exactRegisteredBinding };
    }
    const scheduledRecoveryTargetsCurrentCredential =
      input.recoveryInvocationSource === 'scheduler_retry'
      && exactRegisteredBinding.serviceId === classification.serviceId
      && registeredGroupId === (reportedGroupId || null)
      && registeredProfileId === reportedProfileId
      && registeredCredentialRevision !== reportedCredentialRevision
      && (
        matchesClaudeLaunch
        || (sameClaudeMemberHome && input.admittedClaudeLaunchRevision === reportedCredentialRevision
          && launch?.kind === 'profile' && launch.profileId === registeredProfileId
          && launch.credentialRevision === registeredCredentialRevision)
        || (registeredGroupId === null && registeredGeneration === null && reportedGeneration === null)
        || (
          registeredGroupId !== null
          && registeredGeneration !== null
          && reportedGeneration !== null
          && registeredGeneration >= reportedGeneration
        )
      );
    if (scheduledRecoveryTargetsCurrentCredential) {
      // A persisted retry describes the failure that armed it, not a fresh failure from the
      // credential now installed on the same runtime target. Continue on that exact current
      // target and wait for provider proof; never re-attribute the old failure to the new
      // revision or select another account. Fresh daemon reports remain exact and fail closed.
      return {
        status: 'current_credential_revision',
        tracked,
        sourceBinding: exactRegisteredBinding,
      };
    }
    // A runner can still report the previous launch after its member home was
    // rebound. Admit the interrupted turn without charging the successor.
    const handOffMemberHome = reportedGroupId !== null
      && registeredMemberHome
      && exactRegisteredBinding.serviceId === classification.serviceId
      && registeredGroupId === reportedGroupId
      && registeredGeneration === null
      && (quotaHandoff || (memberHomeFormReport && input.recoveryInvocationSource === 'scheduler_retry'
        && registeredProfileId !== reportedProfileId));
    if (handOffMemberHome) {
      // Only the scheduler owns the stopped turn. A quota handoff still needs
      // per-session account and draw eligibility before it may continue.
      return {
        status: 'current_credential_revision',
        tracked,
        sourceBinding: exactRegisteredBinding,
      };
    }
    const logMismatch = () => {
      const registered = { sessionId: tracked.happySessionId, pid: readTrackedSessionRunner(tracked).pid, ...exactRegisteredBinding };
      const reported = {
        sessionId: input.sessionId, pid: reportingPid ?? null, serviceId: classification.serviceId,
        groupId: reportedGroupId, profileId: reportedProfileId, generation: reportedGeneration,
        credentialRevision: classification.credentialRevision,
      };
      logger.info('[DAEMON RUN] Connected-service source tuple mismatch', {
        source: input.recoveryInvocationSource ?? 'daemon_report', registered, reported,
        mismatchedFields: (Object.keys(reported) as (keyof typeof reported)[])
          .filter(key => !(key === 'pid' && reported.pid === null) && reported[key] !== registered[key]),
      });
    };
    const registeredGroupCanOwnRecovery =
      exactRegisteredBinding.serviceId === classification.serviceId
      && registeredGroupId !== null
      && registeredGroupId === (reportedGroupId || null)
      && registeredGeneration !== null
      && ((reportedGeneration !== null && registeredGeneration > reportedGeneration)
        || (quotaHandoff && (reportedGeneration === null || registeredGeneration === reportedGeneration)));
    if (registeredGroupCanOwnRecovery) {
      const registeredBindingRetainsReportedTarget =
        registeredProfileId === reportedProfileId
        && registeredCredentialRevision === reportedCredentialRevision;
      if (registeredBindingRetainsReportedTarget) {
        return { status: 'authorized', tracked, sourceBinding: exactRegisteredBinding };
      }
      // The registered target can change before the failing request finishes,
      // even without a generation bump. The scheduler checks current group
      // eligibility before resuming or selecting another member.
      logMismatch();
      const supersededResult = {
        status: 'recovery_superseded',
        reason: 'source_tuple_mismatch',
        serviceId: classification.serviceId,
        groupId: classification.groupId,
        profileId: classification.profileId,
      } as const;
      return {
        ...supersededResult,
        adoptedTarget: {
          tracked,
          sourceBinding: {
            ...exactRegisteredBinding,
            groupId: registeredGroupId,
            generation: registeredGeneration,
          },
        },
      };
    }
    const reportClaimsUnsettledNewerGroupGeneration =
      exactRegisteredBinding.serviceId === classification.serviceId
      && registeredGroupId !== null
      && registeredGroupId === (reportedGroupId || null)
      && registeredGeneration !== null
      && reportedGeneration !== null
      && reportedGeneration > registeredGeneration;
    if (reportClaimsUnsettledNewerGroupGeneration) {
      // The registry is the last exact recipient settlement. A newer runtime identity can describe
      // a requested or partially applied generation whose fan-out never acknowledged. It is not
      // provider-use evidence for the failed request and must not penalize the newer group member.
      // Returning the settled source lets the coordinator observe/reapply authoritative current
      // group truth without performing another selection CAS.
      return { status: 'authorized', tracked, sourceBinding: exactRegisteredBinding };
    }
    // A refreshed member home reflects shared disk state and cannot prove which revision this PID launched with.
    if (exactLiveSourceResolverApplicable && !sameClaudeMemberHome) {
      if (!input.resolveCurrentRuntimeAuthFailureSource) {
        throw new Error('connected-service exact live runtime source resolver temporarily unavailable');
      }
      const confirmedBinding = await input.resolveCurrentRuntimeAuthFailureSource({
        sessionId: input.sessionId,
        tracked,
        classification,
      });
      if (
        confirmedBinding
        && confirmedBinding.serviceId === classification.serviceId
        && confirmedBinding.groupId === (reportedGroupId || null)
        && confirmedBinding.profileId === reportedProfileId
        && confirmedBinding.credentialRevision === reportedCredentialRevision
        // A member-home report names no group generation; only a live member home (no generation)
        // confirms it, never the group home that a converted runner now uses.
        && (!memberHomeFormReport || confirmedBinding.generation === null)
      ) {
        return { status: 'authorized', tracked, sourceBinding: confirmedBinding };
      }
    }
    logMismatch();
    return {
      status: 'recovery_superseded',
      reason: 'source_tuple_mismatch',
      serviceId: classification.serviceId,
      groupId: classification.groupId,
      profileId: classification.profileId,
    };
  }

  if (classification === null) {
    const sourceBinding = brokerOwnedSourceBinding ?? providerQualifiedSourceBinding;
    return sourceBinding
      ? { status: 'authorized', tracked, sourceBinding }
      : { status: 'authorized', tracked };
  }

  if (tracked?.pid === 0 && classification.groupId) {
    // There is no live hot-apply state to interrogate. A predecessor report
    // can only route through the session's own persisted service and pool.
    const matchesPool = parseConnectedServiceBindingSelections(resolveTrackedConnectedServiceBindingsRaw(tracked))
      .some(binding => binding.kind === 'group' && binding.serviceId === classification.serviceId
        && binding.groupId === classification.groupId);
    if (!matchesPool) return {
      status: 'recovery_superseded', reason: 'source_tuple_mismatch',
      serviceId: classification.serviceId, groupId: classification.groupId, profileId: classification.profileId,
    };
    return { status: 'authorized', tracked };
  }
  // Only providers requiring exact live identity use the predecessor verifier.
  const requiresPredecessorVerification = exactLiveSourceResolverApplicable
    && classification.groupId !== null
    && (
      classification.recoveryAction?.kind === 'quota_recovery_required'
      || tracked?.reattachedFromDiskMarker === true
      || !tracked
    );
  if (!requiresPredecessorVerification) {
    const sourceBinding = brokerOwnedSourceBinding ?? providerQualifiedSourceBinding;
    return sourceBinding
      ? { status: 'authorized', tracked, sourceBinding }
      : { status: 'authorized', tracked };
  }
  if (!tracked) {
    return {
      status: 'recovery_superseded',
      reason: 'source_tuple_unavailable',
      serviceId: classification.serviceId,
      groupId: classification.groupId,
      profileId: classification.profileId,
    };
  }
  if (!reportedProfileId || reportedGroupId === null || !reportedGroupId || reportedGeneration === null) {
    return {
      status: 'recovery_superseded',
      reason: 'source_tuple_unavailable',
      serviceId: classification.serviceId,
      groupId: classification.groupId,
      profileId: classification.profileId,
    };
  }
  // Hot apply changes a running process without mutating its immutable spawn descriptor.
  // Therefore every actionful exact-source report must be authorized against the live runtime,
  // regardless of whether this daemon originally spawned or later reattached the process.
  const resolvedLiveBinding = input.resolveCurrentRuntimeAuthFailureSource
    ? await input.resolveCurrentRuntimeAuthFailureSource({
        sessionId: input.sessionId,
        tracked,
        classification,
      })
    : null;
  const activeTuple = resolvedLiveBinding;
  if (!activeTuple || activeTuple.credentialRevision === null) {
    return {
      status: 'recovery_superseded',
      reason: 'source_tuple_unavailable',
      serviceId: classification.serviceId,
      groupId: classification.groupId,
      profileId: classification.profileId,
    };
  }
  if (
    activeTuple.serviceId === classification.serviceId
    && activeTuple.groupId === reportedGroupId
    && activeTuple.groupId !== null
    && activeTuple.generation !== null
    && (activeTuple.generation > reportedGeneration
      || (quotaHandoff && activeTuple.generation === reportedGeneration))
    && activeTuple.profileId !== reportedProfileId
  ) {
    // Predecessor reports can lack an opaque revision. A proven newer live
    // member in the same pool still owns the stopped turn, just as an exact
    // registered successor does; eligibility is checked by the recovery owner.
    return {
      status: 'recovery_superseded', reason: 'source_tuple_mismatch',
      serviceId: classification.serviceId, groupId: classification.groupId,
      profileId: classification.profileId,
      adoptedTarget: {
        tracked,
        sourceBinding: { ...activeTuple, groupId: activeTuple.groupId, generation: activeTuple.generation },
      },
    };
  }
  if (
    activeTuple.serviceId !== classification.serviceId
    || activeTuple.groupId !== classification.groupId
    || activeTuple.profileId !== classification.profileId
    || (
      classification.credentialRevision !== null
      && classification.credentialRevision !== undefined
      && activeTuple.credentialRevision !== classification.credentialRevision
    )
  ) {
    return {
      status: 'recovery_superseded',
      reason: 'source_tuple_mismatch',
      serviceId: classification.serviceId,
      groupId: classification.groupId,
      profileId: classification.profileId,
    };
  }
  return { status: 'authorized', tracked, sourceBinding: activeTuple };
}

type RuntimeAuthRestart = (tracked: TrackedSession, switchedProfileId?: string) => Promise<void> | void;

function requestRuntimeAuthRestart(input: Readonly<{
  sessionId: string;
  tracked: TrackedSession;
  source: 'group_switch' | 'credential_refresh';
  restartSession?: RuntimeAuthRestart | null;
  onRestartFailure?: RuntimeAuthRestartFailureObserver | null;
  groupSwitchResult?: ConnectedServiceAuthGroupSwitchResult;
}>): Promise<RuntimeAuthRestartCompletion> | null {
  const restartSession = input.restartSession;
  if (!restartSession) return null;
  return Promise.resolve()
    .then(async () => {
      const result = input.groupSwitchResult;
      if ((result?.status === 'switched' || result?.status === 'observed_generation') && result.activeProfileId) {
        await restartSession(input.tracked, result.activeProfileId);
      } else {
        await restartSession(input.tracked);
      }
      return { ok: true } as const;
    })
    .catch(async (error) => {
      await Promise.resolve(input.onRestartFailure?.({
        sessionId: input.sessionId,
        tracked: input.tracked,
        source: input.source,
        error,
        ...(input.groupSwitchResult === undefined ? {} : { groupSwitchResult: input.groupSwitchResult }),
      })).catch(() => {});
      return { ok: false, error } as const;
    });
}

function createCommitOnlySwitchCoordinator(
  switchCoordinator: SwitchCoordinatorLike,
): SwitchCoordinatorLike {
  return {
    switchAfterClassifiedFailure: async (input: SwitchAfterClassifiedFailureInput) => {
      const { sessionId: _liveSessionId, ...commitOnlyInput } = input;
      return await switchCoordinator.switchAfterClassifiedFailure(commitOnlyInput);
    },
  };
}

function normalizeSessionId(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function findTrackedSession(
  children: ReadonlyArray<TrackedSession>,
  sessionId: string,
): TrackedSession | null {
  const normalized = normalizeSessionId(sessionId);
  if (!normalized) return null;
  return children.find((child) => normalizeSessionId(child.happySessionId) === normalized) ?? null;
}

async function resolveRuntimeAuthRecoveryTrackedSession(input: Readonly<{
  children: ReadonlyArray<TrackedSession>;
  sessionId: string;
  classification: ConnectedServiceRuntimeFailureClassification | null;
  sourceAuthorization?: RuntimeAuthFailureSourceAuthorization;
  resolveDurableSessionForRuntimeAuthRecovery?: RuntimeAuthRecoveryDurableSessionResolver | null;
}>): Promise<TrackedSession | null> {
  const tracked = findTrackedSession(input.children, input.sessionId);
  if (tracked) return tracked;
  if (!input.classification || !input.resolveDurableSessionForRuntimeAuthRecovery) return null;
  const durableTracked = await input.resolveDurableSessionForRuntimeAuthRecovery({
    sessionId: input.sessionId,
    classification: input.classification,
  });
  if (!durableTracked) return null;
  return normalizeSessionId(durableTracked.happySessionId) === normalizeSessionId(input.sessionId)
    ? durableTracked
    : null;
}

function isRuntimeCredentialFailure(classification: ConnectedServiceRuntimeFailureClassification): boolean {
  if (classification.kind === 'permission_denied' && classification.limitCategory === 'plan_invalid') {
    return false;
  }
  return classification.kind === 'auth_expired'
    || classification.kind === 'refresh_failed'
    || classification.kind === 'permission_denied';
}

function normalizeNullableProfileId(value: unknown): string | null {
  const normalized = normalizeSessionId(value);
  return normalized.length > 0 ? normalized : null;
}

function resolveAuthoritativeRecoveryProfileId(input: Readonly<{
  selection: RuntimeRecoverySelection;
  classifiedProfileId?: string | null;
  providerQualified?: boolean;
}>): string {
  if (input.selection.kind === 'group') {
    return normalizeSessionId(
      (input.providerQualified ? input.classifiedProfileId : null)
      ?? input.selection.activeProfileId
      ?? input.selection.fallbackProfileId
      ?? input.classifiedProfileId
      ?? '',
    );
  }
  return normalizeSessionId(
    input.selection.profileId
    ?? input.classifiedProfileId
    ?? '',
  );
}

function buildReconnectProfileAfterRepeatedCredentialRefresh(input: Readonly<{
  classification: ConnectedServiceRuntimeFailureClassification;
  selection: RuntimeRecoverySelection;
  profileId: string;
}>): RuntimeAuthRecoveryActionRequired {
  return {
    status: 'recovery_action_required',
    action: {
      kind: 'reconnect_profile',
      serviceId: input.selection.serviceId,
      profileId: input.profileId,
      groupId: input.classification.groupId ?? (
        input.selection.kind === 'group' ? input.selection.groupId : null
      ),
      reason: input.classification.kind,
    },
  };
}

function shouldSwitchAwayAfterRepeatedCredentialRefreshFailure(
  selection: RuntimeRecoverySelection,
): boolean {
  return selection.kind === 'group';
}

async function runRuntimeGroupSwitchRecovery(input: Readonly<{
  sessionId: string;
  selection: Extract<RuntimeRecoverySelection, Readonly<{ kind: 'group' }>>;
  classification: ConnectedServiceRuntimeFailureClassification;
  switchesThisTurn: number;
  switchCoordinator: SwitchCoordinatorLike;
  switchAttemptTracker?: SwitchAttemptTrackerLike | null;
  temporaryThrottleRecovery?: TemporaryThrottleRecoveryLike | null;
  applyLiveSession?: boolean;
  recoveryInvocationSource?: RuntimeAuthRecoveryInvocationSource;
}>): Promise<Awaited<ReturnType<typeof handleConnectedServiceRuntimeAuthFailure>>> {
  const effectiveSwitchesThisTurn = input.switchAttemptTracker?.resolveSwitchesThisTurn({
    sessionId: input.sessionId,
    serviceId: input.selection.serviceId,
    groupId: input.selection.groupId,
    profileId: normalizeNullableProfileId(input.classification.profileId),
    credentialRevision: input.classification.credentialRevision ?? null,
    reportedSwitchesThisTurn: input.switchesThisTurn,
  }) ?? input.switchesThisTurn;
  const sessionSwitchesThisHour = input.switchAttemptTracker?.countRecordedSwitchesInWindow({
    sessionId: input.sessionId,
    serviceId: input.selection.serviceId,
    groupId: input.selection.groupId,
    windowMs: SESSION_SWITCH_LIMIT_WINDOW_MS,
  });
  const recoveryProfileId = resolveAuthoritativeRecoveryProfileId({
    selection: input.selection,
    classifiedProfileId: input.classification.profileId,
    providerQualified: Boolean(input.classification.sourceProviderAccountId || input.classification.providerReportedOrganizationId),
  });

  return await handleConnectedServiceRuntimeAuthFailure({
    sessionId: input.sessionId,
    selection: {
      kind: 'group',
      serviceId: input.selection.serviceId,
      groupId: input.selection.groupId,
      activeProfileId: recoveryProfileId,
    },
    classification: {
      ...input.classification,
      groupId: input.classification.groupId ?? input.selection.groupId,
      profileId: input.classification.profileId === null ? null : normalizeNullableProfileId(recoveryProfileId),
    },
    switchesThisTurn: effectiveSwitchesThisTurn,
    sessionSwitchesThisHour,
    switchCoordinator: input.applyLiveSession === false
      ? createCommitOnlySwitchCoordinator(input.switchCoordinator)
      : input.switchCoordinator,
    temporaryThrottleRecovery: input.temporaryThrottleRecovery ?? null,
    ...((input.recoveryInvocationSource === 'scheduler_retry' || input.classification.profileId === null)
      && (input.classification.kind === 'usage_limit' || input.classification.kind === 'rate_limit')
      ? { allowCurrentProfileRetry: true }
      : {}),
  });
}

function finalizeRuntimeGroupSwitchAttempt(input: Readonly<{
  sessionId: string;
  selection: Extract<RuntimeRecoverySelection, Readonly<{ kind: 'group' }>>;
  result: Awaited<ReturnType<typeof handleConnectedServiceRuntimeAuthFailure>>;
  failedProfileId: string | null;
  failedCredentialRevision: string | null;
  switchAttemptTracker?: SwitchAttemptTrackerLike | null;
}>): void {
  if (input.result.status !== 'switch_attempted') return;
  input.switchAttemptTracker?.recordSwitchResult({
    sessionId: input.sessionId,
    serviceId: input.selection.serviceId,
    groupId: input.selection.groupId,
    profileId: input.failedProfileId,
    credentialRevision: input.failedCredentialRevision,
    resultStatus: input.result.result.status,
  });
}

function emitRuntimeGroupSwitchApplyFailureEvent(input: Readonly<{
  emitSessionEvent?: ((sessionId: string, event: unknown) => void) | null;
  sessionId: string;
  reason: ConnectedServiceRuntimeFailureClassification['kind'];
  result: ConnectedServiceAuthGroupSwitchResult;
}>): void {
  if (input.result.status !== 'generation_apply_failed') return;
  const attemptedAction = input.result.errorCode.startsWith('hot_apply_')
    ? 'hot_applied' as const
    : undefined;
  const projection = resolveSwitchAttemptEventOutcomeForFailure({
    errorCode: input.result.errorCode,
    ...(attemptedAction ? { attemptedAction } : {}),
  });
  input.emitSessionEvent?.(input.sessionId, {
    type: 'connected_service_account_switch_attempt',
    ok: false,
    action: projection.action,
    reason: input.reason,
    attemptedContinuityMode: projection.attemptedContinuityMode,
    outcome: projection.outcome,
    outcomeAction: projection.outcomeAction,
    errorCode: input.result.errorCode,
    groupGeneration: input.result.generation,
    partialState: null,
  });
}

// `spawn_next_turn` is this session's own application of the group generation: its runtime
// cannot adopt the account live, so only the binding moved and the running predecessor still
// holds the failed account. This holds whether this session committed the generation (`switched`)
// or joined one a sibling committed (`observed_generation`).
function doesRuntimeGroupSwitchRequirePredecessorRestart(result: ConnectedServiceAuthGroupSwitchResult): boolean {
  return (result.status === 'switched' || result.status === 'observed_generation')
    && result.mode === 'spawn_next_turn';
}

function maybeRestartAfterRuntimeGroupSwitch(input: Readonly<{
  sessionId: string;
  tracked: TrackedSession;
  result: ConnectedServiceAuthGroupSwitchResult;
  restartSession?: RuntimeAuthRestart | null;
  onRestartFailure?: RuntimeAuthRestartFailureObserver | null;
}>): Promise<RuntimeAuthRestartCompletion> | null {
  return requestRuntimeAuthRestart({
    sessionId: input.sessionId,
    tracked: input.tracked,
    source: 'group_switch',
    restartSession: input.restartSession ?? null,
    onRestartFailure: input.onRestartFailure ?? null,
    groupSwitchResult: input.result,
  });
}

function hasUsableQuotaRecoveryEvidence(result: ConnectedServiceAuthGroupSwitchResult): boolean {
  if (result.status !== 'observed_generation') return false;
  const recovery = result.quotaRecovery;
  if (!recovery || recovery.receipt?.status === 'unknown_after_timeout') return false;
  const remainingPercent = recovery.quotaSnapshot.effectiveRemainingPercent;
  if (typeof remainingPercent !== 'number' || !Number.isFinite(remainingPercent) || remainingPercent <= 0
    || !Number.isFinite(recovery.quotaSnapshot.capturedAtMs)) return false;
  return true;
}

function doesRuntimeGroupSwitchProveUsableReplacement(
  result: ConnectedServiceAuthGroupSwitchResult,
  failedProfileId: string | null,
  failedCredentialRevision: string | null,
): boolean {
  if (result.status === 'switched' || result.status === 'superseded_after_apply') return true;
  if (result.status !== 'observed_generation') return false;
  if (hasUsableQuotaRecoveryEvidence(result)) return true;
  const observedProfileId = normalizeNullableProfileId(result.activeProfileId);
  if (observedProfileId !== null && failedProfileId !== null && observedProfileId !== failedProfileId) {
    return true;
  }
  const observedCredentialRevision = result.credentialRevision ?? null;
  return observedCredentialRevision !== null
    && failedCredentialRevision !== null
    && observedCredentialRevision !== failedCredentialRevision;
}

function resolveRuntimeGroupSwitchContinuationContext(
  result: ConnectedServiceAuthGroupSwitchResult,
  failedProfileId: string | null,
  failedCredentialRevision: string | null,
): Readonly<{
  action: 'hot_applied' | 'restart_requested';
  activeProfileId: string | null;
  generation: number;
}> | null {
  if (
    result.status === 'observed_generation'
    && doesRuntimeGroupSwitchProveUsableReplacement(
      result,
      failedProfileId,
      failedCredentialRevision,
    )
  ) {
    // A usable pool replacement is not this runtime's adoption: a joined generation that still
    // needs a restart continues as a restart-delivered continuation, like a committed one.
    return {
      action: doesRuntimeGroupSwitchRequirePredecessorRestart(result) ? 'restart_requested' : 'hot_applied',
      activeProfileId: result.activeProfileId,
      generation: result.generation,
    };
  }
  if (result.status !== 'switched') return null;
  if (result.mode === 'hot_apply') {
    return { action: 'hot_applied', activeProfileId: result.activeProfileId, generation: result.generation };
  }
  // A failure-driven `spawn_next_turn` switch requests a restart inside the live authorized
  // operation. Preserve that interruption classification so the thin continuation producer can
  // enqueue the configured prompt after replacement; it never reconstructs the original input or
  // gives daemon startup replay authority.
  if (result.mode === 'spawn_next_turn') {
    return { action: 'restart_requested', activeProfileId: result.activeProfileId, generation: result.generation };
  }
  // `restart_resume` is a replay of a committed recovery whose restart was already performed (the
  // runner was launched with the decision; PerSessionFailoverCoordinator, replayedApplicationMode).
  // Whether its continuation reached Pending before the replay is unknown (the owner may have died,
  // or the write failed, after the restart). The continuation is offered again under the identity
  // the first offer used (the attempt id below names the committed tuple, not the mode), so Pending
  // holds it once: a delivered continuation is not repeated, a lost one is delivered.
  if (result.mode === 'restart_resume') {
    return { action: 'restart_requested', activeProfileId: result.activeProfileId, generation: result.generation };
  }
  return null;
}

async function maybeContinueAfterRuntimeGroupSwitch(input: Readonly<{
  tracked: TrackedSession;
  sessionId: string;
  selection: Extract<RuntimeRecoverySelection, Readonly<{ kind: 'group' }>>;
  result: ConnectedServiceAuthGroupSwitchResult;
  failedProfileId: string | null;
  failedCredentialRevision: string | null;
  continueAfterRuntimeAuthSwitch?: RuntimeAuthSwitchContinuation | null;
}>): Promise<void> {
  if (!input.continueAfterRuntimeAuthSwitch) return;
  const continuationContext = resolveRuntimeGroupSwitchContinuationContext(
    input.result,
    input.failedProfileId,
    input.failedCredentialRevision,
  );
  if (!continuationContext) return;
  const { action } = continuationContext;
  const activeProfileId = normalizeSessionId(continuationContext.activeProfileId);
  if (!activeProfileId) return;

  const serviceId = input.selection.serviceId as ConnectedServiceId;
  const normalizedBindings = {
    v: 1,
    bindingsByServiceId: {
      [serviceId]: {
        source: 'connected',
        selection: 'group',
        groupId: input.selection.groupId,
        profileId: activeProfileId,
      },
    },
  } satisfies ConnectedServiceBindingsV1;
  const serviceIds = new Set<ConnectedServiceId>([serviceId]);

  await input.continueAfterRuntimeAuthSwitch({
    tracked: input.tracked,
    sessionId: input.sessionId,
    attemptId: buildConnectedServiceSwitchContinuationAttemptId({
      // Restart is a delivery phase, not a second interrupted recovery. Replay
      // after replacement observes hot application of the same committed tuple.
      action: 'hot_applied',
      serviceIds,
      normalizedBindings,
      expectedGroupGenerationByServiceId: {
        [serviceId]: continuationContext.generation,
      },
    }),
    normalizedBindings,
    serviceIds,
    action,
    switchReason: 'automatic_runtime_failure',
    target: {
      serviceId,
      groupId: input.selection.groupId,
      profileId: activeProfileId,
      generation: continuationContext.generation,
    },
  });
}

function settledRuntimeGroupRecoveryResult(
  result: Parameters<RuntimeAuthSupersedingGenerationSettlement>[0]['result'],
  adopted: ConnectedServiceProviderAdoptedGenerationTarget,
): Extract<ConnectedServiceAuthGroupSwitchResult, { status: 'observed_generation' }> {
  // Recipient adoption is a local completion; actual provider activity still owns recovery proof.
  return {
    status: 'observed_generation',
    activeProfileId: adopted.profileId,
    generation: adopted.generation,
    credentialRevision: adopted.credentialRevision,
    ...(result.status === 'observed_generation'
      && adopted.profileId === result.activeProfileId && adopted.generation === result.generation
      && adopted.credentialRevision === (result.credentialRevision ?? null) && result.quotaRecovery
      ? { quotaRecovery: result.quotaRecovery } : {}),
  };
}

async function continueRuntimeAuthRecoveryOnCurrentGroup(input: Readonly<{
  tracked: TrackedSession;
  sessionId: string;
  selection: Extract<RuntimeRecoverySelection, Readonly<{ kind: 'group' }>>;
  classification: ConnectedServiceRuntimeFailureClassification;
  switchCoordinator: SwitchCoordinatorLike | null;
  authorizedSource?: RuntimeAuthFailureSourceBinding | null;
  settleSupersedingRuntimeGroupGeneration?: RuntimeAuthSupersedingGenerationSettlement | null;
  continueAfterRuntimeAuthSwitch?: RuntimeAuthSwitchContinuation | null;
}>): Promise<Readonly<{ status: 'switch_attempted'; result: ConnectedServiceAuthGroupSwitchResult }> | null> {
  const observed = await input.switchCoordinator?.observeCurrentGenerationForRecovery?.({
    serviceId: input.selection.serviceId,
    groupId: input.selection.groupId,
    observedProfileId: normalizeNullableProfileId(input.classification.profileId),
    ...(!isTemporaryRetryOwnedConnectedServiceRuntimeFailure(input.classification) ? {
      failure: {
        reason: input.classification.kind,
        limitCategory: input.classification.limitCategory,
        quotaScope: input.classification.quotaScope,
        providerLimitId: input.classification.providerLimitId,
        retryAfterMs: input.classification.retryAfterMs,
        resetsAtMs: input.classification.resetsAtMs,
        planType: input.classification.planType,
        ...(input.classification.replayedFailureObservedAtMs === undefined
          ? {}
          : { replayedFailureObservedAtMs: input.classification.replayedFailureObservedAtMs }),
      },
    } : {}),
  });
  // The pool can have changed since source authorization. Its owner decides whether
  // this is a fresh replacement or the failed current member needing normal selection.
  if (observed === null) return null;
  let result = observed ?? {
    status: 'quota_proof_unavailable' as const, generation: 0,
    activeProfileId: input.selection.activeProfileId ?? null,
  };
  if (result.status === 'observed_generation') {
    const source = input.authorizedSource;
    const alreadyAdopted = source?.serviceId === input.selection.serviceId
      && source.groupId === input.selection.groupId
      && source.profileId === result.activeProfileId
      && source.generation === result.generation
      && source.credentialRevision === (result.credentialRevision ?? null);
    if (!alreadyAdopted) {
      if (!input.settleSupersedingRuntimeGroupGeneration) {
        throw Object.assign(new Error('connected_service_runtime_auth_current_generation_not_settled'), {
          code: 'connected_service_runtime_auth_current_generation_not_settled', retryable: true,
        });
      }
      const adopted = await input.settleSupersedingRuntimeGroupGeneration({
        sessionId: input.sessionId, serviceId: input.selection.serviceId as ConnectedServiceId,
        groupId: input.selection.groupId,
        fromProfileId: source?.profileId ?? input.selection.activeProfileId ?? null,
        result,
      });
      result = settledRuntimeGroupRecoveryResult(result, adopted);
    }
  }
  await maybeContinueAfterRuntimeGroupSwitch({
    ...input, result,
    failedProfileId: normalizeNullableProfileId(input.classification.profileId),
    failedCredentialRevision: input.classification.credentialRevision ?? null,
  });
  return { status: 'switch_attempted', result };
}

// A persisted failure for an inactive member must not replay selection/application
// (cmq8y3nlx). It may still own a stopped turn's continuation on the current member.
function isRuntimeFailureForInactiveProfile(input: Readonly<{
  selection: Extract<RuntimeRecoverySelection, Readonly<{ kind: 'group' }>>;
  classification: ConnectedServiceRuntimeFailureClassification;
}>): boolean {
  const failingProfileId = normalizeNullableProfileId(input.classification.profileId);
  const liveActiveProfileId = normalizeNullableProfileId(input.selection.activeProfileId);
  return Boolean(failingProfileId && liveActiveProfileId && failingProfileId !== liveActiveProfileId);
}

function hasExitedChildProcess(tracked: TrackedSession): boolean {
  const childProcess = tracked.childProcess;
  if (!childProcess) return false;
  return childProcess.exitCode !== null || childProcess.signalCode !== null;
}

async function maybeContinueAfterRuntimeAuthTargetAdoption(input: Readonly<{
  tracked: TrackedSession;
  sessionId: string;
  selection: RuntimeRecoverySelection;
  profileId: string;
  generation?: number | null;
  continueAfterRuntimeAuthSwitch?: RuntimeAuthSwitchContinuation | null;
}>): Promise<void> {
  if (!input.continueAfterRuntimeAuthSwitch) return;
  const serviceId = input.selection.serviceId as ConnectedServiceId;
  const serviceIds = new Set<ConnectedServiceId>([serviceId]);
  const normalizedBindings: ConnectedServiceBindingsV1 = {
    v: 1,
    bindingsByServiceId: {
      [serviceId]: input.selection.kind === 'group'
        ? {
            source: 'connected',
            selection: 'group',
            groupId: input.selection.groupId,
            profileId: input.profileId,
          }
        : {
            source: 'connected',
            selection: 'profile',
            profileId: input.profileId,
          },
    },
  };

  await input.continueAfterRuntimeAuthSwitch({
    tracked: input.tracked,
    sessionId: input.sessionId,
    attemptId: buildConnectedServiceSwitchContinuationAttemptId({
      action: 'hot_applied',
      serviceIds,
      normalizedBindings,
      ...(input.selection.kind === 'group' && typeof input.generation === 'number'
        ? { expectedGroupGenerationByServiceId: { [serviceId]: input.generation } }
        : {}),
    }),
    normalizedBindings,
    serviceIds,
    action: 'hot_applied',
    switchReason: 'automatic_runtime_failure',
    ...(input.selection.kind === 'group' && typeof input.generation === 'number'
      ? {
          target: {
            serviceId,
            groupId: input.selection.groupId,
            profileId: input.profileId,
            generation: input.generation,
          },
        }
      : {}),
  });
}

function resolveRuntimeCredentialRefreshAttempt(input: Readonly<{
  sessionId: string;
  classification: ConnectedServiceRuntimeFailureClassification;
  selection: RuntimeRecoverySelection;
}>) {
  if (!isRuntimeCredentialFailure(input.classification)
    || input.classification.profileId === null) return null;
  const profileId = resolveAuthoritativeRecoveryProfileId({
    selection: input.selection,
    classifiedProfileId: input.classification.profileId,
  });
  if (!profileId) return null;
  const serviceId = ConnectedServiceIdSchema.safeParse(input.selection.serviceId);
  if (!serviceId.success) return null;

  return {
    sessionId: input.sessionId,
    serviceId: serviceId.data,
    profileId,
    credentialRevision: input.classification.credentialRevision ?? null,
    reason: input.classification.kind,
  };
}

async function settleRuntimeCredentialRefresh(input: Readonly<{
  rejection?: ClaudeRefreshRejection;
  sessionId: string;
  tracked: TrackedSession;
  retiredRunner: boolean;
  classification: ConnectedServiceRuntimeFailureClassification;
  selection: RuntimeRecoverySelection;
  recoveryInvocationSource: RuntimeAuthRecoveryInvocationSource;
  attempt: NonNullable<ReturnType<typeof resolveRuntimeCredentialRefreshAttempt>>;
  result: ConnectedServiceRuntimeAuthCredentialRefreshResult | null;
  joined: boolean;
  switchAttemptTracker?: SwitchAttemptTrackerLike | null;
  restartSession?: RuntimeAuthRestart | null;
  onRestartFailure?: RuntimeAuthRestartFailureObserver | null;
  continueAfterRuntimeAuthSwitch?: RuntimeAuthSwitchContinuation | null;
  onRuntimeAuthRecoverySuccess?: RuntimeAuthRecoverySuccessObserver | null;
}>): Promise<
  | null
  | Readonly<{
      status: 'credential_refreshed';
      result: ConnectedServiceCredentialRefreshResult;
      restartRequested: false;
    }>
  | Readonly<{
      status: 'credential_refresh_restart_pending';
      result: ConnectedServiceCredentialRefreshResult;
      completeRestart: () => Promise<void>;
    }>
  | RuntimeAuthRecoveryActionRequired
  | RuntimeAuthCredentialRefreshProviderOutcomeWaiting
> {
  const { attempt, result } = input;
  const { profileId } = attempt;
  if (input.switchAttemptTracker?.hasFreshSuccessfulCredentialRefreshAttempt?.(attempt)) {
    if (input.joined || input.recoveryInvocationSource === 'scheduler_retry') {
      return {
        status: 'credential_refreshed',
        restartRequested: false,
        pendingProviderOutcome: true,
      };
    }
    if (shouldSwitchAwayAfterRepeatedCredentialRefreshFailure(input.selection)) {
      return null;
    }
    return buildReconnectProfileAfterRepeatedCredentialRefresh({
      classification: input.classification,
      selection: input.selection,
      profileId,
    });
  }
  if (!result) return null;
  if (result.runtimeAuthDisposition === 'superseded_by_current_group') {
    return null;
  }
  if (result.status === 'not_needed' && input.rejection?.credentialRevision && result.credentialRevision
    && result.credentialRevision !== input.rejection.credentialRevision && input.restartSession) {
    // A live Claude rejection bypasses the provider-idle and turn-boundary waits.
    // The respawn callbacks settle the restart without acquiring this session's switch lock.
    await input.restartSession(input.tracked);
    return { status: 'credential_refreshed', restartRequested: true, pendingProviderOutcome: true };
  }
  if (result.status === 'refreshed') {
    const recordSuccess = async () => {
      input.switchAttemptTracker?.recordCredentialRefreshSuccess?.(attempt);
      await input.onRuntimeAuthRecoverySuccess?.({
        sessionId: input.sessionId,
        serviceId: input.selection.serviceId,
        groupId: input.classification.groupId,
        profileId,
        status: 'credential_refreshed',
        generation: null,
      });
    };
    if (input.restartSession && (input.retiredRunner || hasExitedChildProcess(input.tracked))) {
      return {
        status: 'credential_refresh_restart_pending',
        result,
        completeRestart: async () => {
          const completion = await requestRuntimeAuthRestart({
            sessionId: input.sessionId,
            tracked: input.tracked,
            source: 'credential_refresh',
            restartSession: input.restartSession,
            onRestartFailure: input.onRestartFailure,
          });
          if (!completion) throw new Error('connected_service_restart_unavailable');
          if (!completion.ok) throw completion.error;
          await recordSuccess();
        },
      };
    }
    await recordSuccess();
    await maybeContinueAfterRuntimeAuthTargetAdoption({
      tracked: input.tracked,
      sessionId: input.sessionId,
      selection: input.selection,
      profileId,
      generation: input.classification.groupGeneration,
      continueAfterRuntimeAuthSwitch: input.continueAfterRuntimeAuthSwitch ?? null,
    });
    return {
      status: 'credential_refreshed',
      result,
      restartRequested: false,
    };
  }
  if (result.status === 'refresh_failed' && !isReauthRequiredFailure(result.diagnostic.category ?? 'unknown')) {
    return null;
  }
  return buildReconnectProfileAfterRepeatedCredentialRefresh({
    classification: input.classification,
    selection: input.selection,
    profileId,
  });
}

async function notifyRuntimeGroupSwitchRecoverySuccess(input: Readonly<{
  onRuntimeAuthRecoverySuccess?: RuntimeAuthRecoverySuccessObserver | null;
  sessionId: string;
  selection: Extract<RuntimeRecoverySelection, Readonly<{ kind: 'group' }>>;
  result: Awaited<ReturnType<typeof handleConnectedServiceRuntimeAuthFailure>>;
}>): Promise<void> {
  if (input.result.status !== 'switch_attempted') return;
  if (input.result.result.status !== 'switched' && input.result.result.status !== 'observed_generation') return;
  // Surface the post-switch account-adoption verification (when present) so the
  // daemon's reactive proof gate can clear recovery on verified adoption. A bare
  // switched/observed_generation status without verification is NOT proof.
  const verificationByServiceId = input.result.result.verificationByServiceId ?? null;
  await input.onRuntimeAuthRecoverySuccess?.({
    sessionId: input.sessionId,
    serviceId: input.selection.serviceId,
    groupId: input.selection.groupId,
    profileId: input.result.result.activeProfileId,
    status: input.result.result.status,
    generation: input.result.result.generation,
    ...(verificationByServiceId ? { verificationByServiceId } : {}),
  });
}

/**
 * A session bound directly to one account is recovered as bound to its service's one pool, the
 * account being the pool's current (failed) member. Without a single pool holding that account,
 * the selection stays direct and recovery asks for a connected service, as before.
 */
async function rebindDirectRecoverySelectionToProviderPool(input: Readonly<{
  selection: Extract<RuntimeRecoverySelection, Readonly<{ kind: 'profile' }>>;
  listConnectedServiceAuthGroups: ListProviderPools;
}>): Promise<RuntimeRecoverySelection> {
  const serviceId = ConnectedServiceIdSchema.safeParse(input.selection.serviceId);
  if (!serviceId.success) return input.selection;
  try {
    const pool = await resolveProviderPool({
      serviceId: serviceId.data,
      listConnectedServiceAuthGroups: input.listConnectedServiceAuthGroups,
    });
    if (!isEnabledProviderPoolMember(pool, input.selection.profileId)) return input.selection;
    return {
      kind: 'group',
      serviceId: input.selection.serviceId,
      groupId: pool.groupId,
      activeProfileId: input.selection.profileId,
      fallbackProfileId: input.selection.profileId,
    };
  } catch (error) {
    if (error instanceof ConnectedServiceProviderPoolError) return input.selection;
    throw error;
  }
}

export async function handleConnectedServiceRuntimeAuthFailureForSession(input: Readonly<{
  wakePendingRefresh?: (tracked: TrackedSession, profileId: string, rejection: ClaudeRefreshRejection) => boolean;
  getChildren: () => ReadonlyArray<TrackedSession>;
  switchCoordinator: SwitchCoordinatorLike | null;
  switchAttemptTracker?: SwitchAttemptTrackerLike | null;
  switchCore?: ConnectedServiceSessionAuthSwitchCore | null;
  resolveDurableSessionForRuntimeAuthRecovery?: RuntimeAuthRecoveryDurableSessionResolver | null;
  admittedClaudeLaunchRevision?: string | null;
  matchesPendingClaudeRefresh?: (tracked: TrackedSession, profileId: string, revision: string) => boolean;
  resolveRegisteredRuntimeAuthFailureSource?: RegisteredRuntimeAuthFailureSourceBindingResolver | null;
  resolveCurrentRuntimeAuthFailureSource?: RuntimeAuthFailureSourceBindingResolver | null;
  resolveProviderQualifiedRuntimeAuthFailureSource?: ProviderQualifiedRuntimeAuthFailureSourceResolver | null;
  runtimeAuthApply?: ConnectedServiceRuntimeAuthApplyCapability | null;
  temporaryThrottleRecovery?: TemporaryThrottleRecoveryLike | null;
  credentialRefreshService?: RuntimeCredentialRefreshService | null;
  restartSession?: RuntimeAuthRestart | null;
  continueAfterRuntimeAuthSwitch?: RuntimeAuthSwitchContinuation | null;
  settleSupersedingRuntimeGroupGeneration?: RuntimeAuthSupersedingGenerationSettlement | null;
  emitSessionEvent?: (sessionId: string, event: unknown) => void;
  onRuntimeAuthRecoverySuccess?: RuntimeAuthRecoverySuccessObserver | null;
  onRuntimeAuthRestartFailure?: RuntimeAuthRestartFailureObserver | null;
  sessionId: string;
  switchesThisTurn: number;
  recoveryInvocationSource?: RuntimeAuthRecoveryInvocationSource;
  classification: ConnectedServiceRuntimeFailureClassification | null;
  sourceAuthorization?: RuntimeAuthFailureSourceAuthorization;
  /**
   * Lists a service's account pools. A session still bound directly to one account is recovered as
   * bound to its provider's one pool, with that account as the failed member (Eric, 2026-12-08).
   */
  listConnectedServiceAuthGroups?: ListProviderPools | null;
}>): Promise<
  | Awaited<ReturnType<typeof handleConnectedServiceRuntimeAuthFailure>>
  | Readonly<{
      status: 'credential_refreshed';
      result: ConnectedServiceCredentialRefreshResult;
      restartRequested: boolean;
    }>
  | RuntimeAuthCredentialRefreshProviderOutcomeWaiting
  | RuntimeAuthRecoverySuperseded
  | Readonly<{ status: 'not_applicable'; reason: 'no_connected_service_binding' }>
  | Readonly<{ status: 'session_not_found' }>
  | Readonly<{
      status: 'switch_coordinator_unavailable';
      blocker: 'CLI has no connected-service auth-group load/commit API in this branch.';
    }>
> {
  let sourceAuthorization = input.sourceAuthorization ?? await authorizeConnectedServiceRuntimeAuthFailureSource(input);
  let failedCurrentProfileId: string | null = null;
  if (sourceAuthorization.status === 'recovery_superseded' && 'adoptedTarget' in sourceAuthorization) {
    const sourceBinding = sourceAuthorization.adoptedTarget.sourceBinding;
    if (input.recoveryInvocationSource === 'scheduler_retry' && input.classification) {
      const continued = await continueRuntimeAuthRecoveryOnCurrentGroup({
        tracked: sourceAuthorization.adoptedTarget.tracked,
        sessionId: input.sessionId,
        selection: {
          kind: 'group', serviceId: sourceBinding.serviceId, groupId: sourceBinding.groupId,
          activeProfileId: sourceBinding.profileId, fallbackProfileId: sourceBinding.profileId,
        },
        classification: input.classification,
        switchCoordinator: input.switchCoordinator,
        authorizedSource: sourceBinding,
        settleSupersedingRuntimeGroupGeneration: input.settleSupersedingRuntimeGroupGeneration,
        continueAfterRuntimeAuthSwitch: input.continueAfterRuntimeAuthSwitch,
      });
      if (continued) return continued;
      // Observation just proved the pool still runs the failing request's member.
      // The adopted runtime tuple routes recovery, but must not rename that failure.
      failedCurrentProfileId = normalizeNullableProfileId(input.classification.profileId);
      sourceAuthorization = {
        status: 'authorized', tracked: sourceAuthorization.adoptedTarget.tracked, sourceBinding,
      };
    } else {
      // A late report has not established custody of an interrupted recovery.
      // Only the durable scheduler path above may continue that stopped work.
      const { adoptedTarget: _adoptedTarget, ...supersededResult } = sourceAuthorization;
      const reported = normalizeNullableProfileId(supersededResult.profileId);
      const adopted = normalizeNullableProfileId(sourceBinding.profileId);
      return reported && adopted && reported !== adopted
        ? { ...supersededResult, replacementAdopted: true }
        : supersededResult;
    }
  }
  let memberHomeQuotaHandoff: SwitchAfterClassifiedFailureInput['memberHomeQuotaHandoff'];
  // The persisted member can already be a successor. Route through the
  // same eligibility and account-exclusion checks as a live handoff even
  // when the failed runner did not report its account or opaque revision.
  if (sourceAuthorization.status === 'authorized' && sourceAuthorization.tracked?.pid === 0
    && input.classification?.kind === 'usage_limit' && input.classification.profileId
    && sourceAuthorization.sourceAttribution !== 'unattributed') {
    const failure = input.classification;
    const pool = parseConnectedServiceBindingSelections(resolveTrackedConnectedServiceBindingsRaw(sourceAuthorization.tracked))
      .find(binding => binding.kind === 'group' && binding.serviceId === failure.serviceId && binding.groupId === failure.groupId);
    const registeredProfileId = pool && resolvePerSessionTargetProfileId(pool);
    if (registeredProfileId) {
      failedCurrentProfileId = failure.profileId;
      memberHomeQuotaHandoff = { registeredProfileId, failedProviderAccountId: failure.sourceProviderAccountId ?? null };
    }
  }
  if (!memberHomeQuotaHandoff && (sourceAuthorization.status === 'current_credential_revision'
      || (sourceAuthorization.status === 'authorized' && input.classification?.perSessionMemberHome
        && input.classification.sourceProviderAccountId && sourceAuthorization.sourceAttribution !== 'unattributed'))
    && sourceAuthorization.sourceBinding?.groupId && sourceAuthorization.sourceBinding.generation === null
    && input.classification?.kind === 'usage_limit' && input.classification.profileId) {
    // Keep the failed request's identity through the ordinary pool switch. Neither
    // a new token nor a registration change proves the account has quota.
    failedCurrentProfileId = input.classification.profileId;
    memberHomeQuotaHandoff = {
      registeredProfileId: sourceAuthorization.sourceBinding.profileId,
      failedProviderAccountId: input.classification.sourceProviderAccountId ?? null,
    };
    sourceAuthorization = { ...sourceAuthorization, status: 'authorized' };
  }
  if (sourceAuthorization.status === 'current_credential_revision') {
    const sourceBinding = sourceAuthorization.sourceBinding;
    const selection: RuntimeRecoverySelection = sourceBinding.groupId
      ? {
          kind: 'group',
          serviceId: sourceBinding.serviceId,
          groupId: sourceBinding.groupId,
          activeProfileId: sourceBinding.profileId,
          fallbackProfileId: sourceBinding.profileId,
        }
      : {
          kind: 'profile',
          serviceId: sourceBinding.serviceId,
          profileId: sourceBinding.profileId,
        };
    await maybeContinueAfterRuntimeAuthTargetAdoption({
      tracked: sourceAuthorization.tracked,
      sessionId: input.sessionId,
      selection,
      profileId: sourceBinding.profileId,
      generation: sourceBinding.generation,
      continueAfterRuntimeAuthSwitch: input.continueAfterRuntimeAuthSwitch ?? null,
    });
    return {
      status: 'credential_refreshed',
      restartRequested: false,
      pendingProviderOutcome: true,
      activeProfileId: sourceBinding.profileId,
      generation: sourceBinding.generation,
      ...(sourceBinding.credentialRevision
        ? { credentialRevision: sourceBinding.credentialRevision }
        : {}),
    };
  }
  if (sourceAuthorization.status !== 'authorized') return sourceAuthorization;
  const tracked = sourceAuthorization.tracked;
  const classification = input.classification
    ? failedCurrentProfileId
      ? input.classification
      : applyAuthorizedRuntimeAuthFailureSourceBinding(input.classification, sourceAuthorization)
    : null;
  // Only a fresh, authorized rejection can release this runner's pending refresh.
  // Its owner retains the final binding and PID checks and owns the single signal.
  let rejection: ClaudeRefreshRejection | undefined;
  if (tracked && input.recoveryInvocationSource !== 'scheduler_retry'
    && classification?.serviceId === 'claude-subscription' && classification.kind === 'auth_expired'
    && classification.profileId && (input.wakePendingRefresh || classification.perSessionMemberHome)) {
    rejection = { credentialRevision: classification.credentialRevision ?? null };
    if (input.wakePendingRefresh?.(tracked, classification.profileId, rejection)) {
      return { status: 'credential_refreshed', restartRequested: false, pendingProviderOutcome: true };
    }
    const current = sourceAuthorization.sourceBinding;
    if (classification.perSessionMemberHome && rejection.credentialRevision && current?.credentialRevision
      && current.credentialRevision !== rejection.credentialRevision && current.profileId === classification.profileId
      && current.groupId === classification.groupId && current.serviceId === classification.serviceId) {
      // Only the launch credential failed.
      // Restart this runner from the already updated profile without rotating it for every other session.
      if (!input.restartSession) throw new Error('connected_service_runtime_auth_restart_unavailable');
      await input.restartSession(tracked);
      return { status: 'credential_refreshed', restartRequested: true, pendingProviderOutcome: true };
    }
  }
  if (!tracked) {
    const { selection } = classification
      ? resolveConnectedServiceRuntimeAuthRecoverySelection({
        classification,
        environmentVariables: {},
      })
      : { selection: null };
    if (classification && selection && isGroupRuntimeRecoverySelection(selection)) {
      if (!input.switchCoordinator) {
        return {
          status: 'switch_coordinator_unavailable',
          blocker: 'CLI has no connected-service auth-group load/commit API in this branch.',
        };
      }
      const switchCoordinator = input.switchCoordinator;
      const switchCore = input.switchCore ?? defaultSwitchCore;
      const result = await switchCore.run({
        sessionId: input.sessionId,
        reason: 'automatic_runtime_failure',
        execute: async () => await runRuntimeGroupSwitchRecovery({
          sessionId: input.sessionId,
          selection,
          classification,
          switchesThisTurn: input.switchesThisTurn,
          switchCoordinator,
          switchAttemptTracker: input.switchAttemptTracker ?? null,
          temporaryThrottleRecovery: input.temporaryThrottleRecovery ?? null,
          applyLiveSession: false,
          recoveryInvocationSource: input.recoveryInvocationSource,
        }),
      });
      finalizeRuntimeGroupSwitchAttempt({
        sessionId: input.sessionId,
        selection,
        result,
        failedProfileId: normalizeNullableProfileId(classification.profileId),
        failedCredentialRevision: classification.credentialRevision ?? null,
        switchAttemptTracker: input.switchAttemptTracker ?? null,
      });
      await notifyRuntimeGroupSwitchRecoverySuccess({
        onRuntimeAuthRecoverySuccess: input.onRuntimeAuthRecoverySuccess ?? null,
        sessionId: input.sessionId,
        selection,
        result,
      });
      return result;
    }
    input.switchAttemptTracker?.clearSession(input.sessionId);
    return { status: 'session_not_found' };
  }
  if (!classification) {
    return await handleConnectedServiceRuntimeAuthFailure({
      selection: null,
      classification,
      switchesThisTurn: input.switchesThisTurn,
      switchCoordinator: input.switchCoordinator ?? unavailableSwitchCoordinator,
      temporaryThrottleRecovery: input.temporaryThrottleRecovery ?? null,
    });
  }

  const resolvedRecoverySelection = resolveConnectedServiceRuntimeAuthRecoverySelection({
    classification,
    environmentVariables: tracked.spawnOptions?.environmentVariables ?? {},
    trackedConnectedServices: tracked.spawnOptions?.connectedServices,
    sessionMetadataConnectedServices: tracked.happySessionMetadataFromLocalWebhook?.connectedServices,
  }).selection;
  // Exact source authorization is the single owner of a reattached runtime's current
  // binding. Do not let its stale launch descriptor win again while constructing the
  // recovery selection.
  let selection: RuntimeRecoverySelection | null = sourceAuthorization.sourceBinding
    ? sourceAuthorization.sourceBinding.groupId
      ? {
          kind: 'group',
          serviceId: sourceAuthorization.sourceBinding.serviceId,
          groupId: sourceAuthorization.sourceBinding.groupId,
          activeProfileId: sourceAuthorization.sourceBinding.profileId,
          fallbackProfileId: normalizeNullableProfileId(classification.profileId) ?? undefined,
        }
      : {
          kind: 'profile',
          serviceId: sourceAuthorization.sourceBinding.serviceId,
          profileId: sourceAuthorization.sourceBinding.profileId,
        }
    : resolvedRecoverySelection;
  if (selection) {
    selection = resolveRuntimeRecoverySelectionThroughBoundPool({
      selection,
      trackedConnectedServices: resolveTrackedConnectedServiceBindingsRaw(tracked),
    });
  }
  if (selection?.kind === 'profile' && input.listConnectedServiceAuthGroups) {
    selection = await rebindDirectRecoverySelectionToProviderPool({
      selection,
      listConnectedServiceAuthGroups: input.listConnectedServiceAuthGroups,
    });
  }
  if (failedCurrentProfileId && selection && isGroupRuntimeRecoverySelection(selection)) {
    selection = { ...selection, activeProfileId: failedCurrentProfileId };
  }
  if (!selection) {
    return await handleConnectedServiceRuntimeAuthFailure({
      sessionId: input.sessionId,
      selection,
      classification,
      switchesThisTurn: input.switchesThisTurn,
      switchCoordinator: input.switchCoordinator ?? unavailableSwitchCoordinator,
      temporaryThrottleRecovery: input.temporaryThrottleRecovery ?? null,
    });
  }

  // Incident 2026-06-12 (cmq8y3nlx): a scheduler replay of a persisted intent whose failing
  // profile the live session no longer runs must not replay the switch pipeline.
  // Replaying the pipeline burned the per-session
  // switch budget and thrashed the shared group generation on every retry even after the live
  // restart was suppressed. A stopped session can still continue on an eligible current
  // member; otherwise preserve the scheduler's durable wait. In-band reports are fresh evidence;
  // a session still running the failing profile (spawned active == failing) is unaffected.
  if (
    input.recoveryInvocationSource === 'scheduler_retry'
    && isGroupRuntimeRecoverySelection(selection)
    && isRuntimeFailureForInactiveProfile({ selection, classification })
  ) {
    const continued = await continueRuntimeAuthRecoveryOnCurrentGroup({
      tracked, sessionId: input.sessionId, selection, classification,
      switchCoordinator: input.switchCoordinator,
      authorizedSource: sourceAuthorization.status === 'authorized' ? sourceAuthorization.sourceBinding : null,
      settleSupersedingRuntimeGroupGeneration: input.settleSupersedingRuntimeGroupGeneration,
      continueAfterRuntimeAuthSwitch: input.continueAfterRuntimeAuthSwitch,
    });
    if (continued) return continued;
    selection = { ...selection, activeProfileId: normalizeNullableProfileId(classification.profileId) ?? undefined };
  }

  // Credential application acquires each affected session lock, so wait for distribution
  // before serializing recovery decisions for this session.
  const attempt = input.credentialRefreshService
    ? resolveRuntimeCredentialRefreshAttempt({ sessionId: input.sessionId, classification, selection })
    : null;
  const tracker = input.switchAttemptTracker;
  const pending = attempt ? tracker?.getPendingCredentialRefreshAttempt?.(attempt) : undefined;
  let refreshResult: ConnectedServiceRuntimeAuthCredentialRefreshResult | null = null;
  if (pending) {
    refreshResult = await pending;
  } else if (attempt && input.credentialRefreshService && !tracker?.hasFreshCredentialRefreshAttempt(attempt)) {
    const operation = input.credentialRefreshService.refreshConnectedServiceCredentialForRuntimeAuthFailure({
      serviceId: attempt.serviceId,
      profileId: attempt.profileId,
      sessionId: attempt.sessionId,
      ...(rejection ? { rejection } : {}),
      refusedCredential: {
        credentialRevision: classification.credentialRevision ?? null,
        accessTokenFingerprint: classification.failingAccessTokenFingerprint ?? null,
      },
    });
    tracker?.recordCredentialRefreshAttempt(attempt, operation);
    refreshResult = await operation;
  }

  let groupRefreshReconnectAction: RuntimeAuthRecoveryActionRequired | null = null;
  const switchCore = input.switchCore ?? defaultSwitchCore;
  let result = await switchCore.run({
    sessionId: input.sessionId,
    reason: 'automatic_runtime_failure',
    execute: async () => {
      let recoveryTracked = tracked;
      let retiredRunner = false;
      const completedRefresh = refreshResult;
      if (completedRefresh) {
        const restartableAttempt = completedRefresh.status === 'refreshed'
          && completedRefresh.runtimeAuthDisposition !== 'superseded_by_current_group'
          && input.restartSession ? attempt : null;
        const canResumeRetiredRunner = () => hasExitedChildProcess(tracked)
          && !findTrackedSession(input.getChildren(), input.sessionId);
        const authorizeCurrent = async () => {
          const current = await authorizeConnectedServiceRuntimeAuthFailureSource(input);
          if ((current.status === 'recovery_superseded' || current.status === 'current_credential_revision')
            && completedRefresh.status === 'refreshed'
            && completedRefresh.credentialRevision && classification.credentialRevision) {
            // The completed distribution may itself have installed a new revision on this member.
            const distributed = await authorizeConnectedServiceRuntimeAuthFailureSource({
              ...input, classification: { ...classification, credentialRevision: completedRefresh.credentialRevision },
            });
            if (distributed.status === 'authorized') return distributed;
          }
          return current;
        };

        let current: Awaited<ReturnType<typeof authorizeCurrent>> | undefined;
        if (!restartableAttempt || !canResumeRetiredRunner()) {
          try {
            current = await authorizeCurrent();
          } catch (error) {
            // Exit cleanup can remove the registered source while authorization is in progress.
            if (!restartableAttempt || !canResumeRetiredRunner()) throw error;
          }
        }
        if (restartableAttempt && canResumeRetiredRunner()) {
          // Read the current durable binding before resuming the authorized runner.
          // If a successor appears during the read, authorize that runner afresh.
          current = undefined;
          const resumed = input.resolveDurableSessionForRuntimeAuthRecovery
            ? await resolveRuntimeAuthRecoveryTrackedSession({
                children: [],
                sessionId: input.sessionId,
                classification,
                resolveDurableSessionForRuntimeAuthRecovery: input.resolveDurableSessionForRuntimeAuthRecovery,
              })
            : tracked;
          retiredRunner = canResumeRetiredRunner();
          if (retiredRunner) {
            if (!resumed) return { status: 'session_not_found' } as const;
            const matchesRecoveryBinding = (runner: TrackedSession) => {
              const binding = parseConnectedServiceBindingSelections(resolveTrackedConnectedServiceBindingsRaw(runner))
                .find((candidate) => candidate.serviceId === restartableAttempt.serviceId);
              return selection.kind === 'group'
                ? binding?.kind === 'group' && binding.groupId === selection.groupId
                : binding?.kind === 'profile' && binding.profileId === restartableAttempt.profileId;
            };
            if (resumed !== tracked && !matchesRecoveryBinding(resumed)) {
              return {
                status: 'recovery_superseded', reason: 'source_tuple_mismatch',
                serviceId: restartableAttempt.serviceId, groupId: classification.groupId, profileId: restartableAttempt.profileId,
              } as const;
            }
            recoveryTracked = tracked.spawnOptions?.existingSessionId === input.sessionId && matchesRecoveryBinding(tracked)
              ? tracked
              : resumed;
          }
        }

        if (!retiredRunner) {
          current ??= await authorizeCurrent();
          if (current.status !== 'authorized') {
            return await handleConnectedServiceRuntimeAuthFailureForSession({
              ...input, sourceAuthorization: current, credentialRefreshService: null,
            });
          }
          if (!current.tracked) return { status: 'session_not_found' } as const;
          const source = current.sourceBinding;
          // The recovery pool can differ from the binding that authorized the failed turn.
          const authorizedGroupId = sourceAuthorization.sourceBinding
            ? sourceAuthorization.sourceBinding.groupId
            : classification.groupId;
          if (attempt && source
            && (source.serviceId !== attempt.serviceId || source.profileId !== attempt.profileId
              || source.groupId !== authorizedGroupId)) {
            return {
              status: 'recovery_superseded',
              reason: 'source_tuple_mismatch',
              serviceId: attempt.serviceId,
              groupId: classification.groupId,
              profileId: attempt.profileId,
            } as const;
          }
          recoveryTracked = current.tracked;
        }
      }
      const refreshed = attempt ? await settleRuntimeCredentialRefresh({
        rejection,
        sessionId: input.sessionId,
        tracked: recoveryTracked,
        classification,
        retiredRunner,
        selection,
        recoveryInvocationSource: input.recoveryInvocationSource ?? 'daemon_report',
        attempt,
        result: refreshResult,
        joined: pending !== undefined,
        switchAttemptTracker: tracker,
        restartSession: input.restartSession,
        onRestartFailure: input.onRuntimeAuthRestartFailure,
        continueAfterRuntimeAuthSwitch: input.continueAfterRuntimeAuthSwitch,
        onRuntimeAuthRecoverySuccess: input.onRuntimeAuthRecoverySuccess,
      }) : null;
      if (refreshed) {
        if (
          refreshed.status === 'recovery_action_required'
          && isGroupRuntimeRecoverySelection(selection)
        ) {
          // A group may still recover by selecting another member. Preserve the
          // reconnect action as the truthful fallback if no replacement commits.
          groupRefreshReconnectAction = refreshed;
        } else {
          return refreshed;
        }
      }

      if (!isGroupRuntimeRecoverySelection(selection)) {
        if (!input.switchCoordinator) {
          return await handleConnectedServiceRuntimeAuthFailure({
            sessionId: input.sessionId,
            selection,
            classification,
            switchesThisTurn: input.switchesThisTurn,
            switchCoordinator: unavailableSwitchCoordinator,
            temporaryThrottleRecovery: input.temporaryThrottleRecovery ?? null,
          });
        }
        return await handleConnectedServiceRuntimeAuthFailure({
          sessionId: input.sessionId,
          selection,
          classification,
          switchesThisTurn: input.switchesThisTurn,
          switchCoordinator: input.switchCoordinator,
          temporaryThrottleRecovery: input.temporaryThrottleRecovery ?? null,
        });
      }
      const groupSelection = selection;

      if (!input.switchCoordinator) {
        return groupRefreshReconnectAction ?? {
          status: 'switch_coordinator_unavailable',
          blocker: 'CLI has no connected-service auth-group load/commit API in this branch.',
        } as const;
      }

      const switchCoordinator = input.switchCoordinator;
      return await runRuntimeGroupSwitchRecovery({
        sessionId: input.sessionId,
        selection: groupSelection,
        classification,
        switchesThisTurn: input.switchesThisTurn,
        switchCoordinator: memberHomeQuotaHandoff ? {
          switchAfterClassifiedFailure: request => switchCoordinator.switchAfterClassifiedFailure({
            ...request, memberHomeQuotaHandoff,
          }),
        } : switchCoordinator,
        switchAttemptTracker: input.switchAttemptTracker ?? null,
        temporaryThrottleRecovery: input.temporaryThrottleRecovery ?? null,
        recoveryInvocationSource: input.recoveryInvocationSource,
      });
    },
  });
  if (result.status === 'credential_refresh_restart_pending') {
    // Replacement spawn and credential distribution use the session queue themselves.
    await result.completeRestart();
    return { status: 'credential_refreshed', result: result.result, restartRequested: true };
  }
  if (
    groupRefreshReconnectAction
    && result.status === 'switch_attempted'
    && !doesRuntimeGroupSwitchProveUsableReplacement(
      result.result,
      normalizeNullableProfileId(classification.profileId),
      classification.credentialRevision ?? null,
    )
  ) {
    return groupRefreshReconnectAction;
  }
  if (result.status === 'switch_attempted' && isGroupRuntimeRecoverySelection(selection)) {
    finalizeRuntimeGroupSwitchAttempt({
      sessionId: input.sessionId,
      selection,
      result,
      failedProfileId: normalizeNullableProfileId(classification.profileId),
      failedCredentialRevision: classification.credentialRevision ?? null,
      switchAttemptTracker: input.switchAttemptTracker ?? null,
    });
    emitRuntimeGroupSwitchApplyFailureEvent({
      emitSessionEvent: input.emitSessionEvent ?? null,
      sessionId: input.sessionId,
      reason: classification.kind,
      result: result.result,
    });
    if (
      result.result.status === 'superseded_after_apply'
      && input.settleSupersedingRuntimeGroupGeneration
    ) {
      const adopted = await input.settleSupersedingRuntimeGroupGeneration({
        sessionId: input.sessionId,
        serviceId: selection.serviceId as ConnectedServiceId,
        groupId: selection.groupId,
        fromProfileId: normalizeNullableProfileId(classification.profileId),
        result: result.result,
      });
      result = { ...result, result: settledRuntimeGroupRecoveryResult(result.result, adopted) };
    }
    await notifyRuntimeGroupSwitchRecoverySuccess({
      onRuntimeAuthRecoverySuccess: input.onRuntimeAuthRecoverySuccess ?? null,
      sessionId: input.sessionId,
      selection,
      result,
    });
    const runtimeFailureForInactiveProfile = isRuntimeFailureForInactiveProfile({ selection, classification });
    const restartRequired = tracked.pid === 0
      ? doesRuntimeGroupSwitchProveUsableReplacement(result.result, classification.profileId, classification.credentialRevision ?? null)
      : !runtimeFailureForInactiveProfile && doesRuntimeGroupSwitchRequirePredecessorRestart(result.result);
    const restartCompletion = restartRequired
      ? maybeRestartAfterRuntimeGroupSwitch({
        sessionId: input.sessionId,
        tracked,
        result: result.result,
        restartSession: input.restartSession ?? null,
        onRestartFailure: input.onRuntimeAuthRestartFailure ?? null,
      })
      : null;
    // A restart-required continuation must not become a `send_now` Pending row until the
    // restart callback proves the predecessor retired. Without a continuation, retain the
    // existing non-blocking recovery response while the restart proceeds independently.
    if (restartRequired && input.continueAfterRuntimeAuthSwitch) {
      if (!restartCompletion) {
        throw Object.assign(
          new Error('connected_service_restart_unavailable'),
          { code: 'connected_service_restart_unavailable', retryable: true },
        );
      }
      const completion = await restartCompletion;
      if (!completion.ok) {
        throw completion.error;
      }
    }
    // The inactive-profile veto above is a lifecycle safety rule for restart.
    // Scheduler retries for an inactive failing profile already use read-only
    // observation and exact settlement before entering the switch pipeline. A fresh
    // in-band origin that joins an already-applied generation still owns its
    // ordinary continuation and must not be suppressed by that restart guard.
    await maybeContinueAfterRuntimeGroupSwitch({
      tracked,
      sessionId: input.sessionId,
      selection,
      result: result.result,
      failedProfileId: normalizeNullableProfileId(classification.profileId),
      failedCredentialRevision: classification.credentialRevision ?? null,
      continueAfterRuntimeAuthSwitch: input.continueAfterRuntimeAuthSwitch ?? null,
    });
  }
  return result;
}
