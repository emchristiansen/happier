import { prepareSessionSwitchAccount } from './connectedServices/sessionAuthSwitch/prepareSessionSwitchAccount';
import { deleteConnectedServiceHomeCredentials } from './connectedServices/credentials/deleteConnectedServiceHomeCredentials';
import { observeTransitionTargetSpawn } from '@/session/agentTransition/failedFirstLaunch';
import { fanoutRuntimeAuthUsageLimitRecovery } from './connectedServices/runtimeAuth/fanoutRuntimeAuthUsageLimitRecovery';
import { createLocalServerStormTracker, createRuntimeAuthRecoveryLocalServerGate, shouldTreatRuntimeAuthRecoveryClassificationAsLocalServerFailure } from './serverWork/localServerStorm';
export { shouldTreatRuntimeAuthRecoveryClassificationAsLocalServerFailure } from './serverWork/localServerStorm';
import { matchesCurrentQuotaObservationCredential } from './connectedServices/quotas/proof/quotaProbeFreshProof';
import fs from 'fs/promises';
import { writeSync } from 'node:fs';
import { DAEMON_STDERR_LOG_PATH_ENV, DAEMON_STDERR_PID_PREFIX } from '@/utils/logs/logRetention';
import os from 'os';
import { randomBytes, randomUUID } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { spawn as spawnChildProcess } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { getReleaseRingCatalogEntry } from '@happier-dev/release-runtime/releaseRings';
import {
  AGENT_IDS,
  AGENTS_CORE,
  isConnectedServicePerSessionPoolSupported,
  readSessionMetadataRuntimeDescriptor,
  resolveAgentIdFromFlavor,
  resolveAgentIdFromSessionMetadata,
  resolveAgentNativeSpawnDefinitiveRejection,
} from '@happier-dev/agents';

import { ApiClient, isMachineContentPublicKeyMismatchError } from '@/api/api';
import { readSessionArchiveState } from '@/session/services/readSessionArchiveState';
import { createBackoff } from '@/utils/time';
import { serializeAxiosErrorForLog } from '@/api/client/serializeAxiosErrorForLog';
import { ensureMachineRegistered } from '@/api/machine/ensureMachineRegistered';
import { createRecoveredSessionMachineControlReconciler } from './sessions/reconcileRecoveredSessionMachineControl';
import { isRpcMethodNotAvailableError } from '@happier-dev/protocol/rpcErrors';
import { callSessionRpc } from '@/session/transport/rpc/sessionRpc';
import { resolveSessionTransportContext } from '@/session/services/resolveSessionTransportContext';
import {
  probeSessionPendingQueueWakeCapabilityV1,
  requestSessionPendingQueueWakeV1,
} from './sessions/pendingQueueWake';
import { publishSessionPendingQueueWake } from './sessions/publishSessionPendingQueueWake';
import { retryRuntimeAuthLimitAfterReset } from './connectedServices/runtimeAuth/retryRuntimeAuthLimitAfterReset';
import { checkRuntimeAuthUsageLimitRecovery } from './connectedServices/runtimeAuth/checkRuntimeAuthUsageLimitRecovery';
import { isCurrentUsageLimitRecoverySource } from './connectedServices/runtimeAuth/isCurrentUsageLimitRecoveryCredential';
import { continueSessionAfterUsageLimitReset, type UsageLimitContinuationResult } from './connectedServices/continuation/continueSessionAfterUsageLimitReset';
import { buildRuntimeAuthUsageLimitRecoveryMetadataUpdater } from './connectedServices/runtimeAuth/projection/connectedServiceRuntimeAuthRecoveryUsageLimitMetadata';
import { RPC_METHODS, SessionUsageLimitRecoveryV1Schema, TIMEOUT_FLOOR_MS, isPerSessionConnectedServiceAuthGroupStrategy } from '@happier-dev/protocol';
import { createRuntimeAuthRecoverySchedulerForDaemon } from './connectedServices/runtimeAuth/createRuntimeAuthRecoverySchedulerForDaemon';
import { connectRuntimeAuthRecoveryWakes } from './connectedServices/runtimeAuth/connectRuntimeAuthRecoveryWakes';
import {
  buildRuntimeAuthAttemptTransitionEvent,
  createRuntimeAuthAttemptAccountJoinJournal,
  type RuntimeAuthAttemptAccountJoinEvent,
} from './connectedServices/runtimeAuth/runtimeAuthAttemptAccountJoin';
import { projectTemporaryThrottleRecoveryMetadata } from './connectedServices/runtimeAuth/projection/temporaryThrottleRecoveryMetadata';
import { deriveConnectedServiceBrokerRefreshToken } from './connectedServices/broker/brokerRefreshCapabilityToken';
import { createConnectedServiceCredentialApi } from '@/api/connectedServices/connectedServiceCredentialApi';
import { resolveRoutedUsageLimitRecoveryResumePromptMode } from '@/session/usageLimitRecoveryControls/resolveRoutedUsageLimitRecoveryResumePromptMode';
import type { ApiMachineClient } from '@/api/apiMachine';
import { fetchAccountProfile } from '@/api/accountProfile';
import { createKeyedFollowUpRuns } from '@/utils/keyedFollowUpRuns';
import { applyInitialTranscriptAfterSeqToAttachPayload } from '@/daemon/sessionEncryption/applyInitialTranscriptAfterSeqToAttachPayload';
import { TrackedSession } from './types';
import { MachineMetadata, DaemonState, type Metadata } from '@/api/types';
import {
  SpawnSessionOptions,
  SpawnSessionResult,
  SpawnSessionRunnerAcceptanceHooks,
} from '@/rpc/handlers/registerSessionHandlers';
import { resolveCanonicalCodexBackendMode } from '@/rpc/handlers/codexBackendMode';
import { admitHerdrCore } from '@/integrations/herdrCore/adapter';
import { resolveHerdrCoreSocketPath } from '@/integrations/herdrCore/endpoint';
import { buildTrackedSpawnOptions, isTerminalPresentationHostable, resolveDaemonTerminalPresentation } from '@/daemon/spawnHooks';
import { logger } from '@/ui/logger';
import { authAndSetupMachineIfNeeded } from '@/ui/auth';
import { configuration, reloadConfiguration } from '@/configuration';
import {
  readConfiguredConnectedServiceMemberHolds,
  resolveConnectedServiceMemberHoldAdmission,
} from './connectedServices/accountGroups/holds/connectedServiceMemberHolds';
import { startCaffeinate, stopCaffeinate } from '@/integrations/caffeinate';
import packageJson from '../../package.json';
import { getEnvironmentInfo } from '@/ui/doctor';
import {
  buildHappyCliSubprocessLaunchSpec,
  pruneHappyCliRunnerSnapshots,
  resolveHappyCliSubprocessRuntimeDecision,
  spawnHappyCLI,
  type HappyCliSubprocessLaunchOptions,
} from '@/utils/spawnHappyCLI';
import {
  getConnectedServiceRuntimeAuthAdapter,
  getConnectedServiceStateSharingDescriptor,
  getVendorResumeSupport,
  readLocalHistoryKeptDueAtMsThroughCatalog,
  requireCatalogEntry,
  resolveConnectedServiceCredentialLifecycleDescriptor,
  resolveConnectedServiceGenerationApplicationScope,
  resolveConnectedServiceCandidatePersistedSessionFile,
  resolveConnectedServiceSwitchContinuity,
  resolveAgentCliSubcommand,
  resolveCatalogAgentId,
  resolveTerminalAttachmentControlDescriptorStatusThroughCatalog,
  notifyTerminalAttachmentRetiredThroughCatalog,
} from '@/backends/catalog';
import { CATALOG_AGENT_IDS } from '@/backends/types';
import {
  processInstanceFingerprintMatches,
  readLinuxProcProcessInstanceFingerprintSync,
  readProcessInstanceFingerprintSync,
} from '@happier-dev/cli-common/processInstance';
import {
  writeDaemonStateIfLockOwned,
  writeConnectedServiceBrokerState,
  DaemonLocallyPersistedState,
  acquireDaemonLock,
  releaseDaemonLock,
  clearDaemonState,
  readCredentials,
  readSettings,
} from '@/persistence';
import type { Credentials } from '@/persistence';
import { abandonSpawnedSessionUntilCompleted } from '@/session/services/awaitSpawnedSessionId';
import { setSessionArchivedState } from '@/session/services/setSessionArchivedState';
import { HAPPIER_DAEMON_INITIAL_TITLE_FILE_ENV_KEY } from '@/agent/runtime/sessionAttachPaths';
import { createInitialSessionTitleFile, createSessionAttachFile } from './sessionAttachFile';
import { getDaemonShutdownExitCode, getDaemonShutdownWatchdogTimeoutMs } from './shutdownPolicy';
import { shouldRetryMachineRegistrationError } from './machineRegistrationRetryPolicy';
import { computeRestartDelayMs } from '@/subprocess/supervision/backoff';
import {
  isDaemonStartupSourceServiceManaged,
  resolveDaemonTakeoverRequestedFromEnv,
  resolveDaemonServiceLabelFromEnv,
  resolveDaemonStartupSourceFromEnv,
} from '@/daemon/ownership/daemonOwnershipMetadata';
import { evaluateCurrentDaemonOwner } from '@/daemon/ownership/evaluateCurrentDaemonOwner';
import { DaemonOwnershipConflictError } from '@/daemon/ownership/DaemonOwnershipConflictError';
import { DaemonStartupConflictError } from '@/daemon/ownership/DaemonStartupConflictError';
import { evaluateDaemonStartupServiceConflict } from '@/daemon/ownership/daemonServiceInventory';
import {
  buildDaemonTakeoverNotice,
  resolveDaemonTakeoverDecision,
} from '@/daemon/ownership/resolveDaemonTakeoverDecision';
import { resolveDaemonOwnershipConflictExitCode } from '@/daemon/ownership/resolveDaemonOwnershipConflictExitCode';
import { resolveDaemonServiceCliRuntimeFromEnv } from '@/daemon/service/cli';

import { daemonInspectionMatchesInstalledHappyVersion, forceStopKnownDaemonPid, inspectDaemonRunningStateAndCleanupStaleState, resolveDaemonSpawnSessionByNonce, stopDaemon } from './controlClient';
import { acquireDaemonStartupLock, getDaemonStartupOwnerVerificationFailure } from './startup/acquireDaemonStartupLock';
import { createRuntimeAuthFailureReportIntake, startDaemonControlServer } from './controlServer';
import { readBuiltInCatalogAgentIdFromBackendTarget, resolveTrackedSessionCatalogAgentId } from './sessions/resolveTrackedSessionCatalogAgentId';
import { extractResumeIdFromCommand } from './sessions/extractResumeIdFromCommand';
import { activatePendingSessionRuntime } from './sessions/activatePendingInactiveSession';
import { isPidPlaceholderSessionId } from './sessions/pidPlaceholderSessionId';
import { createRebootRecovery } from './sessions/rebootRecovery';
import { resumeRebootRunner } from './sessions/resumeRebootRunner';
import {
  recoverPendingSessionActivations,
  type PendingSessionActivationInput,
} from './sessions/pendingSessionActivationRecovery';
import { resolveExistingRunnerAcceptance } from './spawn/resolveRunnerAcceptance';
import {
  createDirectPeerTransferRegistry,
  requestDirectPeerTransferToFile,
  startDirectPeerTransferServer,
} from '@/machines/transfer/directPeerTransport';
import { resolveMachineTransferRuntimeConfig } from '@/machines/transfer/transferRuntimeConfig';
import {
  reattachTrackedSessionsFromMarkers,
} from './sessions/reattachFromMarkers';
import {
  ClaudeEndpointRecoveryFenceError,
  resolveClaudeEndpointRecoverySpawnOptions,
} from './sessions/claudeEndpointStateEnv';
import { HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY } from '@/backends/claude/endpointRecovery/claudeEndpointArtifacts';
import { buildTerminalAttachmentMetadataFromHostHandle } from '@/agent/runtime/terminal/attachmentMetadata';
import { adoptReportedHappySessionId, adoptReportedSessionRunnerIdentity, correlateTrackedSessionReport, createOnHappySessionWebhook } from './sessions/onHappySessionWebhook';
import { applyTrackedSessionTurnLifecycle } from './sessions/applyTrackedSessionTurnLifecycle';
import { connectedServiceTurnLifecycleContinue } from './connectedServices/connectedServiceTurnLifecycleContract';
import { resolveSessionRuntimeSnapshot } from './sessions/runtimeSnapshot/resolveSessionRuntimeSnapshot';
import { resolveRespawnSessionRuntimeSnapshot } from './sessions/runtimeSnapshot/resolveRespawnSessionRuntimeSnapshot';
import { buildInactiveUsageLimitResumeSpawnOptions } from './sessions/runtimeSnapshot/buildInactiveUsageLimitResumeSpawnOptions';
import { buildHandoffSessionMetadataFromTrackedSession } from './sessions/buildHandoffSessionMetadataFromTrackedSession';
import { createOnChildExited, shareStoppedRunnerExit } from './sessions/onChildExited';
import { OwnedRunnerGroupTailCustody, readTrackedOwnedRunnerProcessGroupLeaderPid } from './sessions/daemonOwnedRunnerProcessGroup';
import { publishOrphanedStartupSessionEnds } from './sessions/publishOrphanedStartupSessionEnds';
import {
  resolveDisconnectedTerminalHostResumeGate,
  superviseDisconnectedTerminalHostCandidate,
  superviseTrackedOptionalTerminalPresentation,
  resolveTrackedSessionTerminalHostExitCandidate,
  shouldRetainTrackedTerminalHostExitMarker,
  type DisconnectedTerminalHostCandidate,
  type DisconnectedTerminalHostSupervisionResult,
} from './sessions/disconnectedTerminalHostSupervision';
import {
  applyTerminalControlServiceabilityProjection,
  resolveRunnerTerminalControlServiceabilityEvidence,
} from './sessions/terminalControlServiceabilityProjection';
import { publishReportedTerminalControlServiceability } from './sessions/publishReportedTerminalControlServiceability';
import { retireExactTerminalControlServiceability } from './sessions/retireTerminalControlServiceability';
import { recoverStrandedTerminalControlServiceability } from './sessions/recoverStrandedTerminalControlServiceability';
import { waitForVisibleConsoleSessionWebhook } from './sessions/visibleConsoleSpawnWaiter';
import {
  createStopSession,
  isExactStopRunnerSoleTrackedRunner,
  type StopSessionOptions,
} from './sessions/stopSession';
import {
  isTerminalHostPhysicallyRetiredStopResult,
  type StopSessionResult,
} from './sessions/stopSessionContract';
import { waitForExistingSessionExitIfStopRequested, waitForTrackedSessionRunnersExit } from './sessions/waitForExistingSessionExitIfStopRequested';
import { waitForTerminatingSessionRunnerExit } from './sessions/waitForTerminatingSessionRunnerExit';
import { waitForTrackedRunnerProcessesExit } from './sessions/waitForTrackedRunnerProcessesExit';
import { readProcessRunState } from './processRunState';
import { classifySessionRunnerProcessPresence, isTrackedSessionRunnerCurrent, readTrackedSessionRunner } from './sessionRunnerProcessIdentity';
import { resolveSpawnWebhookResult, withReportedInitialTitle } from './sessions/resolveSpawnWebhookResult';
import {
  classifyTrackedSessionRunnerPresence,
  isSessionRunnerActive as isSessionRunnerActiveInDaemon,
  probeSessionRunnerPresence,
  probeSessionRunnerServiceability as probeSessionRunnerServiceabilityInDaemon,
  resolveSessionRunnerResumeDecision,
  trackedSessionMatchesSessionId as trackedSessionMatchesSessionIdInDaemon,
  type MatchedLostPublisherRunner,
  type SessionRunnerServiceabilityProbe,
} from './sessions/isSessionRunnerActive';
import { startDaemonHeartbeatLoop } from './lifecycle/heartbeat';
import { requestDaemonSelfRestartWithLockHandoff } from './lifecycle/requestDaemonSelfRestartWithLockHandoff';
import { assertCurrentDaemonSelfRestartAuthorization } from './lifecycle/selfRestartAuthorization';
import {
  readDaemonRestartVerifyPollMs,
  readDaemonRestartVerifyTimeoutMs,
} from './startupWaitDefaults';
import { reapCurrentLifecycleDaemonOrphansBeforeStart } from './multiDaemon';
import {
  createSessionRunnerRespawnManager,
  type SessionRunnerForcedRestartCause,
  SessionRunnerRespawnSuppressedError,
  type SessionRunnerRespawnAdmission,
  type SessionRunnerRespawnTerminalReason,
} from './processSupervision/sessionRunnerRespawn';
import {
  buildSessionRunnerRespawnDescriptorV1FromSpawnOptions,
  buildTrackedSessionRespawnEnvironmentVariables,
} from './processSupervision/sessionRunnerRespawnDescriptor';
import { getSessionNotificationTitle } from '@/agent/runtime/readyNotificationContext';
import { publishShutdownStateBestEffort } from './lifecycle/publishShutdownState';
import type { SessionHandoffLocalMetadataSource } from '@/session/handoff/metadata/runtimeLocalSessionHandoffMetadata';
import { selectPreferredTmuxSessionName, TmuxUtilities, isTmuxAvailable } from '@/integrations/tmux';
import { isSelectableTerminalHost, resolveTerminalRequestFromSpawnOptions, type TerminalMode } from '@/terminal/runtime/terminalConfig';
import { validateEnvVarRecordStrict } from '@/terminal/runtime/envVarSanitization';
import {
  evaluatePredictiveSoftSwitchLiveSessionRequirement,
  evaluatePredictiveSoftSwitchPolicy,
  evaluatePredictiveSoftSwitchTrackedLiveSessionPolicy,
} from './connectedServices/accountGroups/switching/predictiveSoftSwitchPolicy';

import {
  getPreferredHostName,
  initialMachineMetadata,
} from './machine/metadata';
import { readCliUpdateFactsForThisCli } from '@/cli/runtime/update/cliUpdateFacts';
import { createCliUpdateMetadataPublisher, type CliUpdateMetadataPublisher } from './machine/cliUpdateMetadataPublisher';
import { createDaemonShutdownController } from './lifecycle/shutdown';
import { buildHostedRunnerSpawnConfig, buildTmuxSpawnConfig, buildTmuxWindowEnv } from './platform/tmux/spawnConfig';
export { buildTmuxSpawnConfig, buildTmuxWindowEnv } from './platform/tmux/spawnConfig';
import { removeRuntimeAuthFailureReportOutboxItemsForSession } from './connectedServices/runtimeAuth/reportOutbox/runtimeAuthFailureReportOutbox';
import { drainRuntimeAuthFailureReportOutboxToDaemon } from './connectedServices/runtimeAuth/reportOutbox/runtimeAuthFailureReportOutboxDrain';
import { createConnectedServiceRecoverySupersessionCleaner } from './connectedServices/continuation/continuationRecoverySupersession';
import { createSessionLaunchId } from './platform/linux/sessionLaunchId';
import {
  resolveSessionLaunchPlacement,
  type SessionLaunchPlacementIntent,
} from './platform/linux/observeSessionLaunchPlacement';
import { startSessionLaunchOutcomeLog, type SessionLaunchOutcomeLogWriter } from './spawn/sessionLaunchOutcomeLog';
import { resolveSystemdUserSessionLaunchSpec } from './platform/linux/resolveSystemdUserSessionLaunchSpec';
import { applySpawnedChildOomScoreAdjustment } from './platform/linux/applySpawnedChildOomScoreAdjustment';
import { resolveWindowsRemoteSessionConsoleMode } from './platform/windows/windowsSessionConsoleMode';
import { startHappySessionInVisibleWindowsConsole } from './platform/windows/spawnHappyCliVisibleConsole';
import { startHappySessionInWindowsTerminal } from './platform/windows/spawnHappyCliWindowsTerminal';
import {
  buildWindowsHostedTerminalArgs,
  buildWindowsHostedTerminalAttachment,
  buildWindowsTerminalWindowIdentity,
  resolveWindowsTerminalWindowName,
} from './platform/windows/windowsHostedSessionRuntime';
import { SPAWN_SESSION_ERROR_CODES } from '@/rpc/handlers/registerSessionHandlers';
import { resolveTerminalHostLaunchFailure, resolveTerminalHostUnavailableSpawnErrorDetail, TerminalHostStartupError } from '@/integrations/terminalHost/errors';
import { resolveTerminalHost } from '@/integrations/terminalHost/resolveTerminalHost';
import { prepareHerdrTerminalContext } from '@/terminal/runtime/prepareHerdrTerminalContext';
import {
  clearSessionMarkerConnectedServiceRestartIntent,
  markSessionMarkerConnectedServiceRestartIntent,
  readSessionMarkerForPid,
  refreshSessionMarkerRespawn,
  removeSessionMarker,
  writeSessionMarker,
} from './sessionRegistry';
import {
  HAPPIER_DAEMON_PENDING_FIRST_INPUT_ENV_KEY,
  serializePendingFirstInputForEnv,
} from './spawn/pendingFirstInput';
import { createDefaultTerminalHostRegistry } from '@/integrations/terminalHost/defaultRegistry';
import { resolveLiveRunnerSnapshotFingerprints } from './sessionRunnerRuntime/resolveLiveRunnerSnapshotFingerprints';
import { buildHappySessionControlArgs } from './sessionSpawnArgs';
import { serializeDaemonInitialGoalForEnv, HAPPIER_DAEMON_INITIAL_GOAL_ENV_KEY } from '@/agent/runtime/sessionInitialGoal';
import {
  resolveExistingSessionAttachContext,
  type ExistingSessionAttachContext,
} from './sessionEncryption/resolveExistingSessionAttachContext';
import {
  NEW_CALLER_SPAWN_NATIVE_SOURCE,
  resolveExistingSessionSpawnNativeSource,
} from './connectedServices/connectedServiceSpawnNativeSource';
import { resolveWaitForAuthConfig } from './startup/waitForAuthConfig';
import { ensureSessionDirectory } from './startup/ensureSessionDirectory';
import { isSameExistingDirectory } from '@/utils/path/normalizePathForComparison';
import { waitForInitialCredentials } from './startup/waitForInitialCredentials';
import { resolveDaemonDiagnosticSubsystemGates } from './startup/diagnosticSubsystemGates';
import { createDaemonEventLoopStallMonitor } from './diagnostics/daemonEventLoopStallMonitor';
import { resolveStartDaemonMachinePreflightDecision } from './startup/machinePreflightDecision';
import { waitForSessionWebhook } from './spawn/waitForSessionWebhook';
import { resolveSpawnChildEnvironment } from './spawn/resolveSpawnChildEnvironment';
import { buildSpawnChildProcessEnv } from './spawn/buildSpawnChildProcessEnv';
import { resolveStackProcessKindOverrideForSessionSpawn } from './spawn/resolveStackProcessKindOverrideForSessionSpawn';
import { resolveSessionRunnerDebugLogEnvForSpawn } from './spawn/sessionRunnerDebugLog';
import { createSpawnConcurrencyGate } from './spawn/createSpawnConcurrencyGate';
import { computeDaemonSpawnRequestKey, createSpawnRequestCoalescer } from './spawn/spawnRequestCoalescer';
import { createDaemonSpawnAttemptRegistry } from './spawn/daemonSpawnAttemptRegistry';
import { normalizeSpawnSessionDirectory } from '@/rpc/handlers/spawnSessionOptionsContract';
import { readNonBlankDirectory } from '@/agent/runtime/resolveRequestedSessionDirectory';
import { startAutomationWorker, type AutomationWorkerHandle } from './automation/automationWorker';
import { startMemoryWorker, type MemoryWorkerHandle } from './memory/memoryWorker';
import { createDaemonConnectivityCoordinator } from './connection/createDaemonConnectivityCoordinator';
import {
  createDaemonServerWorkBudget,
  createDaemonServerWorkScheduler,
  type DaemonServerWorkScheduler,
} from './serverWork';
import {
  ConnectedServiceSpawnAuthGroupAuthorityError,
  ConnectedServiceSpawnMaterializationError,
  ConnectedServiceSpawnResumeUnreachableError,
  resolveConnectedServiceAuthForSpawn,
} from './connectedServices/resolveConnectedServiceAuthForSpawn';
import { buildSpawnResumeUnreachableErrorResult } from './connectedServices/buildSpawnResumeUnreachableErrorResult';
import { createExecutionRunConnectedServicesBridge } from './connectedServices/runsBridge/materializeConnectedServicesForRun';
import {
  buildConnectedServiceCredentialSpawnErrorResult,
  buildConnectedServiceDiagnosticSpawnValidationErrorResult,
  buildConnectedServiceMaterializationSpawnErrorResult,
  readConnectedServiceSpawnFailureLogFields,
} from './connectedServices/diagnostics/buildConnectedServiceDiagnosticSpawnErrorResult';
import { buildConnectedServiceUxDiagnostic } from './connectedServices/diagnostics/connectedServiceUxDiagnostics';
import { spawnBringsClaudeEndpoint } from '@/backends/claude/auth/claudeProfileEndpoint';
import { shouldResolveConnectedServiceAuthForSpawn } from './connectedServices/shouldResolveConnectedServiceAuthForSpawn';
import { ConnectedServiceRefreshCoordinator } from './connectedServices/refresh/ConnectedServiceRefreshCoordinator';
import { prepareConnectedServiceAuthGroupCandidateForSwitch } from './connectedServices/refresh/prepareConnectedServiceAuthGroupCandidateForSwitch';
import { createConnectedServiceGroupMutationCurrentnessValidator } from './connectedServices/credentials/createConnectedServiceGroupMutationCurrentnessValidator';
import { createConnectedServicesAuthUpdatedRestartHandler } from './connectedServices/refresh/createConnectedServicesAuthUpdatedRestartHandler';
import { persistPiResumeEnvironment, preparePiResumeEnvironment } from './sessions/piResumeEnvironment';
import { readSessionCreateEnvironment, saveSessionCreateEnvironment } from './sessions/sessionCreateEnvironment';
import { createRefreshedConnectedServiceAuthUpdatedHandler } from './connectedServices/refresh/createRefreshedConnectedServiceAuthUpdatedHandler';
import {
  ConnectedServiceQuotasCoordinator,
  DEFAULT_CONNECTED_SERVICE_QUOTA_FETCH_TIMEOUT_MS,
  DEFAULT_CONNECTED_SERVICE_QUOTA_FETCH_LEASE_MS,
} from './connectedServices/quotas/ConnectedServiceQuotasCoordinator';
import { createConnectedServiceAccountFetchers } from './connectedServices/quotas/createConnectedServiceQuotaFetchers';
import {
  ConnectedServiceRuntimeRegistry,
  type ConnectedServiceRuntimeBindingIdentity,
  type ConnectedServiceRuntimeTarget,
  type ConnectedServiceRuntimeTargetInput,
  type ConnectedServiceRuntimeTargetRegistration,
} from './connectedServices/runtimeRegistry/registry';
import { createQuotaDrivenConnectedServiceAuthGroupSwitchCoordinator } from './connectedServices/quotas/createQuotaDrivenConnectedServiceAuthGroupSwitchCoordinator';
import { ConnectedServiceAuthGroupGenerationConsumer } from './connectedServices/accountGroups/generation/ConnectedServiceAuthGroupGenerationConsumer';
import { createConnectedServiceCurrentGroupTruthNotifier } from './connectedServices/accountGroups/generation/createConnectedServiceCurrentGroupTruthNotifier';
import {
  getBrokerBridgeEffectiveSelection,
  isBrokerBridgeCurrentGroupTruthCompatible,
  markBrokerBridgeEffectiveSelectionUnavailable,
} from './connectedServices/broker/brokerBridgeEffectiveSelectionRegistry';
import {
  reconcileConnectedServiceAuthGroupGenerationForRuntimeTarget,
  reconcileConnectedServiceDirectCredentialRevisionForRuntimeTarget,
  reconcileConnectedServiceDirectCredentialRevisions,
  reconcileConnectedServiceAuthGroupGenerations,
  reconcileConnectedServicePerSessionMemberRevocationForRuntimeTarget,
  reconcileConnectedServicePerSessionMemberRevocations,
  listSessionGenerationRuntimeTargets,
  type ConnectedServicePerSessionMemberRevocation,
} from './connectedServices/accountGroups/generation/reconcileConnectedServiceAuthGroupGenerations';
import { mapCommittedGenerationApplyResult } from './connectedServices/accountGroups/generation/mapCommittedGenerationApplyResult';
import { createSharedGenerationApplication } from './connectedServices/accountGroups/generation/createSharedGenerationApplication';
import { createRuntimeGenerationApplicationProofResolver } from './connectedServices/accountGroups/generation/createRuntimeGenerationApplicationProofResolver';
import type { RuntimeGenerationApplicationProofTarget } from './connectedServices/accountGroups/generation/resolveRuntimeGenerationApplicationProofs';
import {
  diffConnectedServiceProjectionSnapshots,
  parseConnectedServiceProjectionSnapshot,
  type ConnectedServiceProjectionSnapshot,
} from './connectedServices/accountGroups/generation/connectedServiceProjectionSnapshot';
import { ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore } from './connectedServices/accountGroups/quotas/ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore';
import { InMemoryConnectedServiceAuthGroupSwitchLeaseRegistry } from './connectedServices/accountGroups/switching/ConnectedServiceAuthGroupSwitchCoordinator';
import { normalizeConnectedServiceAuthGroupPolicy } from './connectedServices/accountGroups/switching/buildConnectedServiceAuthGroupSwitchState';
import {
  persistMemberRuntimeStateWithPositiveEvidence,
  type ConnectedServiceAuthGroupPositiveEvidence,
} from './connectedServices/accountGroups/memberRuntimeState';
import { recordConnectedServiceRuntimeQuotaSnapshotForSession } from './connectedServices/quotas/recordConnectedServiceRuntimeQuotaSnapshotForSession';
import { hydrateProviderAccountUsageStoreFromConnectedServiceInventory } from './connectedServices/accountUsage/currentSourceHydration';
import { activateConnectedServiceQuotaAutomationAfterProviderAccountUsageHydration } from './connectedServices/accountUsage/startupActivation';
import { createProviderAccountUsagePersistenceScheduler } from './connectedServices/accountUsage/persistence';
import { createProviderAccountUsageStore } from './connectedServices/accountUsage/store';
import { createDaemonConnectedServiceAuthGroupSwitchCoordinator } from './connectedServices/runtimeAuth/createDaemonConnectedServiceAuthGroupSwitchCoordinator';
import { resolveConnectedServiceAuthGroupRequiredModelIds, type ResolveRequiredModelIdsForGroup } from './connectedServices/runtimeAuth/resolveConnectedServiceAuthGroupRequiredModelIds';
import { createExecutionRunRuntimeAuthFailureReportIntake } from './connectedServices/runtimeAuth/executionRunReportIntake';
import {
  authorizeConnectedServiceRuntimeAuthFailureSource,
  handleConnectedServiceRuntimeAuthFailureForSession,
} from './connectedServices/runtimeAuth/handleConnectedServiceRuntimeAuthFailureForSession';
import { commitConnectedServiceAccountSwitchSessionEvent } from './connectedServices/runtimeAuth/commitConnectedServiceAccountSwitchSessionEvent';
import { surfaceConnectedServiceAccountSwitchOutcome } from './connectedServices/runtimeAuth/surfaceConnectedServiceAccountSwitchOutcome';
import { shouldCommitAutomaticGroupApplySessionEvent } from './connectedServices/runtimeAuth/automaticGroupApplySessionEvents';
import { commitConnectedServiceRuntimeAuthRecoverySessionEvent } from './connectedServices/runtimeAuth/commitConnectedServiceRuntimeAuthRecoverySessionEvent';
import { ConnectedServiceRuntimeAuthSwitchAttemptTracker } from './connectedServices/runtimeAuth/ConnectedServiceRuntimeAuthSwitchAttemptTracker';
import {
  ConnectedServiceSessionAuthSwitchLockRegistry,
  createConnectedServiceSessionAuthSwitchCore,
  type ConnectedServiceSessionAuthSwitchReason,
} from './connectedServices/runtimeAuth/connectedServiceSessionAuthSwitchCore';
import { findConnectedServiceChildSelection } from './connectedServices/connectedServiceChildEnvironment';
import type { ConnectedServiceTransitionLockMode } from './connectedServices/sessionAuthSwitch/locking/connectedServiceTransitionLockMode';
import { buildConnectedServiceRuntimeAuthSwitchAttemptLogContext } from './connectedServices/runtimeAuth/buildConnectedServiceRuntimeAuthSwitchAttemptLogContext';
import {
  RuntimeAuthRecoveryScheduler,
  type RuntimeAuthRecoveryDiagnostic,
  type RuntimeAuthRecoveryIntent,
} from './connectedServices/runtimeAuth/RuntimeAuthRecoveryScheduler';
import { buildRuntimeAuthRecoveryKey } from './connectedServices/runtimeAuth/recoveryKey/runtimeAuthRecoveryKey';
import {
  resolveReactiveRuntimeAuthRecoveryClear,
  type ReactiveRuntimeAuthRecoverySignal,
  type ReactiveRuntimeAuthRecoverySource,
} from './connectedServices/runtimeAuth/resolveReactiveRuntimeAuthRecoveryClear';
import type { ConnectedServiceRuntimeFailureClassification } from './connectedServices/runtimeAuth/types';
import { createRecoveryIntentFileStore } from './connectedServices/recoveryScheduler/recoveryIntentFileStore';
import { resolveAppliedGenerationSwitchBinding } from './connectedServices/sessionAuthSwitch/resolveAppliedGenerationSwitchBinding';
import {
  refuseSingleAccountBindings,
  switchSessionConnectedServiceAuth,
  type SessionConnectedServiceAuthSwitchDiagnostics,
  type ConnectedServiceResumeContinuityProofDiagnostics,
  type SessionConnectedServiceAuthSwitchResult,
} from './connectedServices/sessionAuthSwitch/switchSessionConnectedServiceAuth';
import { createGuardedQuotaRecovery } from './connectedServices/sessionAuthSwitch/guardedQuotaRecovery';
import type { QuotaRecoveryGuard } from './connectedServices/sessionAuthSwitch/quotaRecoveryGuard';
import { resolveManualSwitchPreviousGroupMembers } from './connectedServices/sessionAuthSwitch/resolveManualSwitchPreviousGroupMembers';
import {
  buildConnectedServiceAuthGroupCommittedGenerationFact,
  hasConnectedServiceAccountApplicationProof,
  type ConnectedServiceProviderAdoptedGenerationTarget,
} from './connectedServices/sessionAuthSwitch/connectedServiceAuthSwitchOutcome';
import { buildConnectedServiceSwitchContinuationAttemptId } from './connectedServices/sessionAuthSwitch/buildConnectedServiceSwitchContinuationAttemptId';
import { resolveCommittedGenerationFromRuntimeAuthRecovery } from './connectedServices/sessionAuthSwitch/resolveCommittedGenerationFromRuntimeAuthRecovery';
import {
  buildConnectedServiceRestartRequestedSessionEvent,
  createConnectedServiceSessionRestartAmplificationGuard,
  isConnectedServiceRestartSignalStaleProcessError,
  requestConnectedServiceSessionRestartSignal,
  shouldEmitConnectedServiceRestartRequestedSessionEvent,
  type ConnectedServiceRestartRequestedTranscriptEventOwner,
  type ConnectedServiceDaemonRestartDiagnosticInput,
  type ConnectedServiceDaemonRestartDiagnosticRecord,
} from './connectedServices/sessionAuthSwitch/requestConnectedServiceSessionRestartSignal';
import {
  createConnectedServiceSwitchDeferralQueue,
  CONNECTED_SERVICE_SWITCH_EXECUTION_TIMEOUT_MS,
  type ConnectedServiceSwitchDeferralQueue,
  type ConnectedServiceSwitchTarget,
} from './connectedServices/sessionAuthSwitch/connectedServiceSwitchDeferralQueue';
import { createClaudeProviderTaskProbe } from './connectedServices/refresh/readClaudeProviderTaskActivity';
import { createClaudeRefreshRestartGate, type ClaudeRefreshRejection, type ClaudeRefreshRestartDecision } from './connectedServices/refresh/claudeRefreshRestart';
import { createPendingRunnerRestarts, type RestartAttempt, type BoundaryResult, requestPlannedRunnerRestart, requestRestartAtTurnBoundary } from './plannedRunnerRestart/requestPlannedRunnerRestart';
import { createRestartCompletionWaiters, type RestartCompletionWaiter } from './plannedRunnerRestart/completionWaiters';
import type { PlannedRunnerRestartNotSignaledReason } from './plannedRunnerRestart/types';
import {
  summarizeSessionRunnerEndpoint,
  restartAllSessionRunnersOnCurrentRuntime,
  restartSessionRunnerOnCurrentRuntime,
  type RestartSessionRunnerCompletion,
} from './plannedRunnerRestart/restartSessionRunnerOnCurrentRuntime';
import {
  CONNECTED_SERVICE_RESUMED_RESTART_SIGNAL_DELAY_MS,
  resolveResumedConnectedServiceRestartTarget,
  resumeDeferredConnectedServiceRestarts,
} from './connectedServices/sessionAuthSwitch/resumeDeferredConnectedServiceRestarts';
import { resolveCurrentSessionRunnerLaunchIdentity } from './sessionRunnerRuntime/resolveRunnerEntrypointIdentity';
import { shouldRefreshSessionRunnerResumeIdentity } from './sessionRunnerRuntime/resolveRestartEligibility';
import { resolveSessionRunnerRuntimeState } from './sessionRunnerRuntime/resolveRuntimeState';
import { resolveSessionRunnerActivityDisabledReason as resolveSessionRunnerActivityDisabledReasonFromReaders } from './sessionRunnerRuntime/resolveActivityDisabledReason';
import { setOpenCodeConnectedServiceInFlightTurnProvider } from './connectedServices/sessionAuthSwitch/openCodeConnectedServiceInFlightTurnRegistry';
import {
  applyConnectedServiceGenerationAtTurnEnd,
  CONNECTED_SERVICE_SWITCH_HELD_UNTIL_TURN_END,
  requestConnectedServiceSwitchBeforeTurnWithDeferral,
} from './connectedServices/sessionAuthSwitch/connectedServiceSwitchBeforeTurnDeferral';
import { logConnectedServiceDaemonRestartDiagnostic } from './connectedServices/sessionAuthSwitch/logConnectedServiceDaemonRestartDiagnostic';
import { logConnectedServiceAuthSwitchResult } from './connectedServices/sessionAuthSwitch/logConnectedServiceAuthSwitchResult';
import { resolveSharedStateRequiredSwitchContinuity } from './connectedServices/sessionAuthSwitch/resolveSharedStateRequiredSwitchContinuity';
import { resolveUnsupportedSwitchContinuityErrorCode } from './connectedServices/sessionAuthSwitch/diagnostics/resolveUnsupportedSwitchContinuityErrorCode';
import { createSessionConnectedServiceAuthHotApply, type HotApplyRestartRequirement } from './connectedServices/sessionAuthSwitch/sessionConnectedServiceAuthHotApply';
import { createSessionConnectedServiceAccountAdoptionVerifier } from './connectedServices/accountTransitions/createSessionConnectedServiceAccountAdoptionVerifier';
import { resolveInactiveConnectedServiceSessionForAuthSwitch } from './connectedServices/sessionAuthSwitch/resolveInactiveConnectedServiceSessionForAuthSwitch';
import { dispatchConnectedServiceCredentialHealthNotificationAsync } from './connectedServices/notifications/dispatchConnectedServiceCredentialHealthNotification';
import { dispatchConnectedServiceAutomaticQuotaResetNotificationAsync, dispatchConnectedServiceQuotaLifecycleNotificationAsync } from './connectedServices/notifications/dispatchConnectedServiceQuotaLifecycleNotification';
import { commitConnectedServiceQuotaLifecycleSessionEvents } from './connectedServices/quotas/commitConnectedServiceQuotaLifecycleSessionEvents';
import { ConnectedServiceGroupHomeCleanupScheduler } from './connectedServices/homes/ConnectedServiceGroupHomeCleanupScheduler';
import { ConnectedServiceMaterializedHomeCleanupScheduler } from './connectedServices/materialize/cleanup/ConnectedServiceMaterializedHomeCleanupScheduler';
import { startConnectedServiceMaterializedHomeCleanupLoop } from './connectedServices/materialize/cleanup/startConnectedServiceMaterializedHomeCleanupLoop';
import { startLogRetentionLoop, type LogRetentionLoopHandle } from './logs/startLogRetentionLoop';
import { runDaemonLogRetention } from '@/utils/logs/daemonLogRetention';
import { isConnectedServiceAuthGroupUnavailableError } from '@/api/connectedServices/connectedServiceCredentialApi';
import {
  ConnectedServiceCredentialRecordV1Schema,
  CONNECTED_SERVICE_UX_DIAGNOSTIC_CODES,
  ConnectedServiceIdSchema,
  RestartAllSessionRunnersResultV1Schema,
  RestartSessionRunnerResultV1Schema,
  type ConnectedServiceBindingsV1,
  type ConnectedServiceCredentialRevisionV1,
  type ConnectedServiceExecutionAuthorityV1,
  type ConnectedServiceMaterializationIdentityV1,
  type RestartSessionRunnerRequestV1,
  type SessionRunnerRestartDisabledReason,
  SessionTerminalMetadataSchema,
  writeProviderAccountUsageRecordIdToMetadata,
  type SessionContinuationRecoveryIdentityV1,
  type SessionContinuationResumePromptModeV1,
  type SessionUsageLimitRecoveryV1,
} from '@happier-dev/protocol';
import { resolveConnectedServiceQuotasDaemonOptions } from './connectedServices/quotas/resolveConnectedServiceQuotasDaemonOptions';
import { resolveConnectedServicesQuotasDaemonFeatureState } from './connectedServices/quotas/resolveConnectedServicesQuotasDaemonEnabled';
import { forgetServerFeaturesErrorSnapshot } from '@/features/serverFeaturesClient';
import { startConnectedServiceQuotasLoop, type ConnectedServiceQuotasLoopHandle } from './connectedServices/quotas/startConnectedServiceQuotasLoop';
import { readConnectedServiceRuntimeIdentityForQuotaFanout } from './connectedServices/quotas/identity/readConnectedServiceRuntimeIdentityForQuotaFanout';
import type { RuntimeAccountIdentitySelectionInput } from './connectedServices/quotas/identity/runtimeAccountIdentityTypes';
import { decodeJwtPayload } from '@/cloud/decodeJwtPayload';
import { parseBooleanEnv, resolveConnectedServicesProviderStateSharingPolicyV1, type AccountSettings, type BackendTargetRefV1, type ConnectedServiceId } from '@happier-dev/protocol';
import type { CatalogAgentId, ConnectedServiceSwitchEffectiveBinding } from '@/backends/types';
import {
  createTerminalAttachmentId,
  matchesLegacyTerminalAttachmentSnapshot,
  readTerminalAttachmentInfo,
  readTerminalAttachmentState,
  terminalAttachmentMatchesTerminal,
  writeTerminalAttachmentInfo,
  type ExactTerminalAttachmentInfo,
} from '@/terminal/attachment/terminalAttachmentInfo';
import { executeTerminalHostDisposition } from '@/terminal/attachment/terminalHostDisposition';
import { bindSpawnedTmuxTerminalAttachment } from './sessions/bindSpawnedTmuxTerminalAttachment';
import { bindSpawnedTerminalHostAttachment } from './sessions/bindSpawnedTerminalHostAttachment';
import type { TerminalHostHandle } from '@/integrations/terminalHost/_types';
import { normalizeAccountSettingsVersionHint } from '@/settings/accountSettings/accountSettingsVersion';
import { refreshAccountSettingsForMinimumVersion } from '@/settings/accountSettings/refreshAccountSettingsForMinimumVersion';
import { warmActiveAccountSettingsSnapshotBestEffort } from '@/settings/accountSettings/warmActiveAccountSettingsSnapshot';
import { resetAccountSettingsRefreshBackoff } from '@/settings/accountSettings/bootstrapAccountSettingsContext';
import { getActiveAccountSettingsSnapshot } from '@/settings/accountSettings/activeAccountSettingsSnapshot';
import { resolveAccountSettingsScopeKey } from '@/settings/accountSettings/accountSettingsScopeKey';
import { createProviderAccountSettingsController } from './lifecycle/providerAccountSettings';
import { createServerConnectedStartupSteps } from './lifecycle/serverConnectedStartupSteps';
import { resolveBackendDisabledSpawnError } from '@/settings/backendEnabled';
import { resolveConfiguredAcpBackendFromAccountSettings } from '@/agent/acp/catalog/configured/resolveConfiguredAcpBackendFromAccountSettings';
import { fetchSessionByIdCompat, type RawSessionRecord } from '@/session/transport/http/sessionsHttp';
import { listRetainedConnectedServiceMaterializationIdentityIds } from './connectedServices/materialize/cleanup/listRetainedConnectedServiceMaterializationIdentityIds';
import { updateSessionMetadataWithRetry } from '@/session/metadata/updateSessionMetadataWithRetry';
import {
  persistExplicitSessionStopUsageLimitRecoveryCancellation,
  persistUsageLimitRecoverySettlementAfterAccountSwitch,
  readPreSwitchUsageLimitRecovery,
  type PreSwitchUsageLimitRecovery,
} from '@/session/usageLimitRecoveryControls/persistUsageLimitRecoveryFieldDurably';
import { settleUsageLimitRecoveryAfterAccountSwitch } from './connectedServices/usageLimitRecovery/settleUsageLimitRecoveryAfterAccountSwitch';
import { UsageLimitRecoveryScheduler } from './connectedServices/usageLimitRecovery/UsageLimitRecoveryScheduler';
import { createInactiveUsageLimitRecoveryCheckOwner } from './connectedServices/usageLimitRecovery/inactiveUsageLimitRecoveryCheckOwner';
import { resolveInactiveUsageLimitRecoverySchedulerResult } from './connectedServices/usageLimitRecovery/resolveInactiveUsageLimitRecoverySchedulerResult';
import { listQuotaUsablePoolMembers, readQuotaRecoveryTrigger } from './connectedServices/usageLimitRecovery/selectEarlyQuotaRecovery';
import { readUsageLimitIssueFingerprintAgentId } from '@/session/usageLimitRecoveryControls/readUsageLimitIssueFingerprintAgentId';
import { resolveUsageLimitRecoveryFeatureEnabled } from '@/features/usageLimitRecoveryFeatureGate';
import { hasSameUsageLimitRecoveryIdentity } from '@/session/usageLimitRecoveryControls/mergeUsageLimitRecoveryIntent';
import { createUsageLimitRecoveryWakeGate } from './connectedServices/usageLimitRecovery/usageLimitRecoveryWakeGate';
import {
  TemporaryThrottleRecoveryScheduler,
  type TemporaryThrottleRecoveryIntent,
} from './connectedServices/temporaryThrottle/TemporaryThrottleRecoveryScheduler';
import { continueTrackedTemporaryThrottleSession } from './connectedServices/temporaryThrottle/continueTrackedTemporaryThrottleSession';
import {
  resolveInactiveTemporaryThrottleResumeSource,
  type TemporaryThrottleResumeSource,
} from './connectedServices/temporaryThrottle/resolveInactiveTemporaryThrottleResumeSource';
import { hydrateInactiveUsageLimitRecoveryFromSessionMetadata } from './connectedServices/usageLimitRecovery/hydrateInactiveUsageLimitRecoveryFromSessionMetadata';
import {
  createConnectedServiceContinuationHandler,
  createConnectedServiceContinuationMessageDispatcher,
  type RuntimeAuthRecoveryContinuationAdmission,
  type ConnectedServiceContinuationInterruption,
} from './connectedServices/continuation/createConnectedServiceContinuationMessageDispatcher';
import {
  continueSessionAfterCredentialRestart,
  readCredentialRestartRunnerWork,
  type CredentialRestartRunnerWork,
} from './connectedServices/continuation/credentialRestartContinuation';
import { createConnectedServiceContinuationApplicationCorrelation } from './connectedServices/continuation/connectedServiceContinuationApplicationCorrelation';
import { listMatchingRuntimeAuthRecoveryIntents } from './connectedServices/runtimeAuth/matchRuntimeAuthRecoveryIntent';
import {
  createConnectedServiceProviderActivityProofRecorder,
  recordTurnLifecycleProviderActivity,
} from './connectedServices/recovery/providerActivityProofRecorder';
import { resolveEffectiveProviderStateMode } from './connectedServices/stateSharing/resolveEffectiveProviderStateMode';
import { listProviderActivityRecoveryIdentitiesFromRuntimeBindings } from './connectedServices/continuation/continuationRecoveryIdentity';
import {
  hasTrackedConnectedServiceGroupBinding,
  mergeReportedSessionMetadata,
  resolveLaunchConnectedServicesStamp,
  resolveTrackedConnectedServiceBindingsRaw,
} from './connectedServices/trackedSessionConnectedServiceBindings';
import { materializeSessionConnectedServiceRuntimeAuthSelection } from './connectedServices/sessionAuthSwitch/materializeSessionConnectedServiceRuntimeAuthSelection';
import { resolveTrackedConnectedServiceSwitchContinuityContext, resolveTrackedConnectedServiceVendorResumeId } from './connectedServices/sessionAuthSwitch/resolveTrackedConnectedServiceSwitchContinuityContext';
import { handleProviderObservedSessionAccount } from './connectedServices/sessionAuthSwitch/reconcileProviderObservedSessionAccount';
import {
  projectLaunchedPerSessionAdoption,
  projectProviderObservedAccountMetadata,
  resolveAdoptedPerSessionDecisionId,
  resolveProvedSharedConversion,
  type ProviderObservedAccountProvenance,
} from './connectedServices/sessionAuthSwitch/providerObservedAccountMetadata';
import { createRegisteredRuntimeAuthFailureSourceResolver } from './connectedServices/runtimeAuth/registeredRuntimeAuthFailureSourceResolver';
import { resolveSpawnConnectedServicesDefaultsForAccount } from '@/session/services/resolveSpawnConnectedServicesDefaultsForAccount';
import { readTrackedLauncherIdentity } from './connectedServices/accountGroups/perSession/readTrackedLauncherIdentity';
import { resolveProviderObservationProvenance } from './connectedServices/sessionAuthSwitch/resolveProviderObservationProvenance';
import { readLiveParentProcessSync } from './connectedServices/accountGroups/perSession/readLiveParentProcessSync';
import { bindWrapperReporterLineage } from './connectedServices/accountGroups/perSession/bindWrapperReporterLineage';
import { DEFAULT_CONNECTED_SERVICE_RUNTIME_AUTH_APPLY_CAPABILITY } from './connectedServices/credentials/lifecycleTypes';
import {
  PerSessionAssignmentLedger,
  resolvePerSessionAssignmentLedgerPath,
} from './connectedServices/accountGroups/perSession/PerSessionAssignmentLedger';
import { PerSessionAssignmentRuntime, type PerSessionSpawnCustody } from './connectedServices/accountGroups/perSession/PerSessionAssignmentRuntime';
import { buildPerSessionSpawnErrorResult } from './connectedServices/buildPerSessionSpawnErrorResult';
import { ConnectedServicePerSessionSpawnError } from './connectedServices/accountGroups/perSession/resolvePerSessionGroupMemberForSpawn';
import { ConnectedServiceProviderPoolError } from './connectedServices/accountGroups/providerPool/providerPool';
import { migrateDirectBindingsToProviderPools } from './connectedServices/accountGroups/providerPool/migrateDirectBindingsToProviderPools';
import {
  collectPerSessionLiveDecisions,
  collectPerSessionLiveSubjectIds,
  collectPerSessionProvedSharedConversions,
  resolveLaunchedSharedConversions,
} from './connectedServices/accountGroups/perSession/collectPerSessionLiveDecisions';
import {
  PerSessionFailoverCoordinator,
  PerSessionFailoverDaemonState,
  type PerSessionApplyBinding,
} from './connectedServices/accountGroups/perSession/PerSessionFailoverCoordinator';
import { buildPerSessionGroupSwitchState } from './connectedServices/accountGroups/perSession/buildPerSessionGroupSwitchState';
import { readConnectedServiceProfileCredentialHealth } from './connectedServices/accountGroups/switching/profileCredentialHealth';
import { createPerSessionStaleQuotaRefresher } from './connectedServices/accountGroups/perSession/refreshStaleMemberQuotaBeforeDraw';
import { createHeldAccountRereader, HELD_ACCOUNT_REREAD_PERIOD_MS } from './connectedServices/accountGroups/perSession/rereadHeldMembers';
import { NO_CONNECTED_SERVICE_MEMBER_HOLDS } from './connectedServices/accountGroups/holds/connectedServiceMemberHolds';
import { readPerSessionSessionBinding } from './connectedServices/accountGroups/perSession/readPerSessionSessionBinding';
import { restoreConnectedServicePerSessionAssignmentFromPersisted } from './connectedServices/perSessionInput/connectedServiceAssignmentInputGuards';
import {
  createConnectedServiceMaterializationIdentity,
  readConnectedServiceMaterializationIdentityV1,
} from './connectedServices/materialize/createConnectedServiceMaterializationIdentity';
import {
  readConnectedServiceBindingsOrEmpty,
  readNonEmptyMetadataString,
  readTrackedConnectedServiceMaterializationIdentity,
  readTrackedConnectedServiceMaterializationIdentityId,
  registerConnectedServiceRuntimeTargetForDaemon,
  registerConnectedServiceTrackedSessionTargetsForDaemon as registerConnectedServiceTrackedSessionTargetsForDaemonBase,
  shouldReconcileConnectedServiceRuntimeTargetRegistration,
} from './connectedServices/startup/runtimeTargetRegistration';
import { rehydrateLiveExecutionRunRuntimeTargets } from './connectedServices/startup/executionRunTargetRehydration';
import { createConnectedServiceSessionReadinessReconciliation } from './connectedServices/startup/sessionReadinessReconciliation';
import { listExecutionRunMarkers } from './executionRunRegistry';
import { createAdoptedExecutionRunRootCleanup } from './connectedServices/runsBridge/createAdoptedExecutionRunRootCleanup';
import { startConnectedServiceRefreshStartup } from './connectedServices/startup/refreshStartup';
import {
  resolveConnectedServiceCredentials,
  resolveConnectedServiceCredentialsWithRevisions,
} from '@/cloud/connectedServices/resolveConnectedServiceCredentials';
import { computeConnectedServiceAccessTokenFingerprint } from './connectedServices/refresh/credentialFreshness/tokenFingerprint';
import { isProfileCredentialRestartStillNeeded } from './connectedServices/refresh/isProfileCredentialRestartStillNeeded';
import { resolveCurrentCodexRuntimeAuthFailureSource } from './connectedServices/runtimeAuth/resolveCurrentCodexRuntimeAuthFailureSource';
import { resolveRuntimeAuthFailureSourceProfile } from './connectedServices/runtimeAuth/resolveRuntimeAuthFailureSourceProfile';
import { resolveConnectedServiceGroupMemberByProviderAccountId } from './connectedServices/shared/resolveConnectedServiceGroupMemberByProviderAccountId';
import { readCredentialAccountIdentity } from './connectedServices/quotas/coordinator/support';
import {
  resolveSessionEncryptionContextFromCredentials,
  resolveSessionStoredContentEncryptionMode,
  tryDecryptSessionMetadata,
} from '@/session/transport/encryption/sessionEncryptionContext';
import { getSessionUsageLimitRecoveryControlAdapter } from '@/backends/catalog';

// Launch-outcome lines (launch-placement, launch-failed, launch-session-bound) go to the
// daemon log file; a failed launch is also a warning.
const sessionLaunchOutcomeLogWriter: SessionLaunchOutcomeLogWriter = {
  info: (line) => logger.infoFile(line),
  warn: (line) => logger.warn(line),
};

function resolvePositiveIntEnv(raw: string | undefined, fallback: number, bounds: { min: number; max: number }): number {
  const value = (raw ?? '').trim();
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(bounds.max, Math.max(bounds.min, parsed));
}

function resolveTrackedSessionNotificationTitle(tracked: TrackedSession | null | undefined): string | null {
  return getSessionNotificationTitle(() => tracked?.happySessionMetadataFromLocalWebhook ?? null);
}

function resolveCatalogAgentIdFromBackendTarget(target: BackendTargetRefV1 | undefined): CatalogAgentId {
  if (target?.kind === 'configuredAcpBackend') {
    return 'customAcp';
  }
  return resolveCatalogAgentId(readBuiltInCatalogAgentIdFromBackendTarget(target));
}

function resolveTrackedSessionCatalogAgentIdFromMetadataSource(
  tracked: Pick<TrackedSession, 'happySessionMetadataFromLocalWebhook' | 'spawnOptions'>,
): CatalogAgentId {
  if (tracked.spawnOptions?.backendTarget?.kind === 'configuredAcpBackend') return 'customAcp';
  const fromBackendTarget = readBuiltInCatalogAgentIdFromBackendTarget(tracked.spawnOptions?.backendTarget);
  if (fromBackendTarget) return fromBackendTarget;
  return resolveCatalogAgentId(resolveAgentIdFromSessionMetadata(tracked.happySessionMetadataFromLocalWebhook));
}

function readConnectedServiceAccessTokenRefreshCapabilityFromMetadata(
  metadata: unknown,
): ConnectedServiceRuntimeTargetInput['accessTokenRefresh'] | undefined {
  const record = metadata && typeof metadata === 'object' && !Array.isArray(metadata)
    ? metadata as Record<string, unknown>
    : null;
  if (record && Object.prototype.hasOwnProperty.call(record, 'connectedServiceAccessTokenRefreshV1')) {
    const genericCapability = record.connectedServiceAccessTokenRefreshV1;
    if (!genericCapability || typeof genericCapability !== 'object' || Array.isArray(genericCapability)) {
      return null;
    }
    const genericCapabilityRecord = genericCapability as Readonly<{
      mode?: unknown;
      serviceIds?: unknown;
    }>;
    const serviceIds = Array.isArray(genericCapabilityRecord.serviceIds)
      ? genericCapabilityRecord.serviceIds.filter((serviceId): serviceId is ConnectedServiceId =>
          typeof serviceId === 'string' && serviceId.trim().length > 0)
      : [];
    return genericCapabilityRecord.mode === 'daemon_callback' && serviceIds.length > 0
      ? { mode: 'daemon_callback', serviceIds }
      : null;
  }
  // Older Claude launchers inferred callback support from runner selection. The
  // ordinary Agent SDK runtime does not establish that capability; clear it.
  return null;
}

export function registerConnectedServiceTrackedSessionTargetsForDaemon(input: Readonly<{
  tracked: TrackedSession;
  runtimeRegistry?: ConnectedServiceRuntimeRegistry | null;
  onRegisteredTarget?: (target: ConnectedServiceRuntimeTarget) => void;
}>): ConnectedServiceRuntimeTarget | null {
  return registerConnectedServiceTrackedSessionTargetsForDaemonBase({
    ...input,
    resolveAccessTokenRefresh: readConnectedServiceAccessTokenRefreshCapabilityFromMetadata,
  });
}

function snapshotTrackedSessionForTemporaryThrottleResume(tracked: TrackedSession): TrackedSession {
  const { childProcess: _childProcess, ...snapshot } = tracked;
  return {
    ...snapshot,
    ...(tracked.spawnOptions ? { spawnOptions: { ...tracked.spawnOptions } } : {}),
  };
}

async function recoverTrackedSessionConnectedServiceRuntimeAuthSwitch(input: Readonly<{
  tracked: TrackedSession;
  runtimeAuthSelectionsByServiceId?: ReadonlyMap<ConnectedServiceId, unknown>;
}>): Promise<Readonly<{ ok: true } | { ok: false; errorCode?: string }>> {
  const selections = input.runtimeAuthSelectionsByServiceId;
  if (!selections || selections.size === 0) return { ok: true };
  const agentId = resolveTrackedSessionCatalogAgentId(input.tracked);
  const adapter = await getConnectedServiceRuntimeAuthAdapter(agentId);
  if (!adapter) return { ok: true };
  for (const selection of selections.values()) {
    const selectionRecord = selection && typeof selection === 'object' && !Array.isArray(selection)
      ? selection as Readonly<Record<string, unknown>>
      : null;
    if (typeof selectionRecord?.restartAndResume !== 'function') continue;
    const result = await adapter.recoverAfterRuntimeAuthSwitch({
      target: { agentId },
      selection,
    });
    if (result['recovered'] === false) {
      return {
        ok: false,
        errorCode: typeof result['reason'] === 'string' ? result['reason'] : 'recovery_failed',
      };
    }
  }
  return { ok: true };
}

function readRuntimeAuthSelectionRecord(value: unknown): Readonly<Record<string, unknown>> | null {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Readonly<Record<string, unknown>>
    : null;
}

function readRuntimeAuthSelectionString(
  record: Readonly<Record<string, unknown>>,
  key: string,
): string | null {
  const value = record[key];
  return typeof value === 'string' && value.length > 0 ? value : null;
}

function readRuntimeAuthSelectionGeneration(record: Readonly<Record<string, unknown>>): number | null {
  const value = record.groupGeneration ?? record.generation;
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : null;
}

export async function commitRuntimeAuthRecoveryDiagnosticForDaemon(input: Readonly<{
  credentials: Credentials;
  delivery: Readonly<{
    sessionId: string;
    transcriptEvent: unknown;
    attemptId: string;
    transition: string;
    recoveryIntent?: RuntimeAuthRecoveryIntent;
    nowMs: number;
  }>;
}>): Promise<void> {
  await commitConnectedServiceRuntimeAuthRecoverySessionEvent({
    credentials: input.credentials,
    sessionId: input.delivery.sessionId,
    event: input.delivery.transcriptEvent,
    attemptId: input.delivery.attemptId,
    transition: input.delivery.transition,
    recoveryIntent: input.delivery.recoveryIntent,
    nowMs: input.delivery.nowMs,
  });
}

function buildRuntimeAccountIdentitySelectionsFromHotApply(
  runtimeAuthSelectionsByServiceId: ReadonlyMap<ConnectedServiceId, unknown> | undefined,
): ReadonlyArray<RuntimeAccountIdentitySelectionInput> {
  if (!runtimeAuthSelectionsByServiceId || runtimeAuthSelectionsByServiceId.size === 0) return [];
  const identitySelections: RuntimeAccountIdentitySelectionInput[] = [];

  for (const [serviceId, selection] of runtimeAuthSelectionsByServiceId.entries()) {
    const selectionRecord = readRuntimeAuthSelectionRecord(selection);
    if (!selectionRecord) continue;
    const profileId = readRuntimeAuthSelectionString(selectionRecord, 'profileId')
      ?? readRuntimeAuthSelectionString(selectionRecord, 'activeProfileId');
    if (!profileId) continue;
    const credentialRecord = ConnectedServiceCredentialRecordV1Schema.safeParse(selectionRecord.record);
    if (!credentialRecord.success) continue;
    identitySelections.push({
      serviceId,
      profileId,
      groupId: readRuntimeAuthSelectionString(selectionRecord, 'groupId'),
      groupGeneration: readRuntimeAuthSelectionGeneration(selectionRecord),
      record: credentialRecord.data,
      source: 'codex_live_auth_apply',
    });
  }

  return identitySelections;
}

function shouldDowngradeLegacyImplicitTmuxRequest(params: Readonly<{
  terminal: SpawnSessionOptions['terminal'] | undefined;
  backendTarget: BackendTargetRefV1 | undefined;
}>): boolean {
  if (params.terminal?.mode !== 'tmux') {
    return false;
  }
  const tmuxOptions = params.terminal.tmux;
  const hasExplicitTmuxConfig = tmuxOptions !== undefined && (
    tmuxOptions.sessionName !== undefined
    || tmuxOptions.isolated !== undefined
    || tmuxOptions.tmpDir !== undefined
  );
  if (hasExplicitTmuxConfig) {
    return false;
  }
  return params.backendTarget === undefined;
}

function readConnectedServiceBindingString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function toConnectedServiceSwitchEffectiveBinding(
  serviceId: ConnectedServiceId,
  binding: ConnectedServiceBindingsV1['bindingsByServiceId'][string],
): ConnectedServiceSwitchEffectiveBinding | null {
  if (binding.source !== 'connected') return null;
  const selection = readConnectedServiceBindingString(binding.selection);
  if (selection === 'group') {
    const groupId = readConnectedServiceBindingString(binding.groupId);
    if (!groupId) return null;
    const profileId = readConnectedServiceBindingString(binding.profileId);
    return {
      source: 'connected',
      selection: 'group',
      serviceId,
      profileId: profileId || null,
      groupId,
    };
  }
  const profileId = readConnectedServiceBindingString(binding.profileId);
  if (!profileId) return null;
  return {
    source: 'connected',
    selection: 'profile',
    serviceId,
    profileId,
    groupId: null,
  };
}

/**
 * The message a fenced Resume reports. A lost-publisher runner whose process group the daemon does
 * not own can never be replaced safely, so retrying after connectivity recovers would not help.
 */
function describeResumeFence(reason: string): string {
  if (reason === 'publisher_lost_runner_group_unowned') {
    return 'The existing session runtime can no longer receive queued messages, and this daemon cannot stop all of its processes to replace it safely. Stop the session, then Resume again.';
  }
  if (reason === 'owned_runner_group_tail_unresolved') {
    return 'Processes from this session\'s previous runtime are still running, and this daemon can no longer stop them safely. Resume again after they exit.';
  }
  return 'The existing session runtime could not be verified. Retry resume after connectivity recovers.';
}

// Members of a retired runner's process group normally finish their own shutdown shortly after its root.
// Eric, 2026-12-09: timeouts are at least 60 s. Was 3 s: expiry yielded runner_unknown and refused resume and spawn, so
// the caller retried; the wait returns as soon as the group is empty.
const OWNED_RUNNER_GROUP_TAIL_RECONCILE_TIMEOUT_MS = TIMEOUT_FLOOR_MS;
const OWNED_RUNNER_GROUP_TAIL_RECONCILE_POLL_MS = 25;

function resolveConnectedServiceRestartProcessGroupPid(tracked: TrackedSession): number | null {
  return tracked.startedBy === 'daemon' && tracked.childProcess?.pid === tracked.pid
    && readTrackedSessionRunner(tracked).pid === tracked.pid && Number.isInteger(tracked.pid) && tracked.pid > 0
    ? tracked.pid
    : null;
}

async function resumeInactiveSessionWhenUsageLimitReady(params: Readonly<{
  spawnSession: (options: SpawnSessionOptions) => Promise<SpawnSessionResult>;
  fallbackMachineId: string;
  credentials: Credentials;
  customResumePrompt?: string | null;
  sessionId: string;
  rawSession: RawSessionRecord;
  metadata: Record<string, unknown>;
  readiness?: 'provider_ready';
}>): Promise<boolean | UsageLimitContinuationResult> {
  const recovery = SessionUsageLimitRecoveryV1Schema.safeParse(params.metadata.sessionUsageLimitRecoveryV1);
  if (!recovery.success) return false;
  const spawnOptions = buildInactiveUsageLimitResumeSpawnOptions({
    sessionId: params.sessionId,
    fallbackMachineId: params.fallbackMachineId,
    rawSession: params.rawSession,
    metadata: params.metadata,
  });
  if (!spawnOptions) return false;
  const result = await continueSessionAfterUsageLimitReset({
    ...params, recovery: recovery.data, nowMs: Date.now(),
    isCurrent: async () => {
      const fresh = await fetchSessionByIdCompat({ token: params.credentials.token, sessionId: params.sessionId });
      if (!fresh || fresh.archivedAt != null) return false;
      const metadata = tryDecryptSessionMetadata({ credentials: params.credentials, rawSession: fresh });
      const current = SessionUsageLimitRecoveryV1Schema.safeParse(metadata?.sessionUsageLimitRecoveryV1);
      return current.success && current.data.status !== 'cancelled' && current.data.status !== 'exhausted'
        && hasSameUsageLimitRecoveryIdentity(current.data, recovery.data)
        && (params.readiness !== 'provider_ready' || current.data.status !== 'paused');
    },
    ensureRuntime: async () => (await params.spawnSession(spawnOptions)).type === 'success',
  });
  return result;
}

/**
 * What a daemon Stop of a session means. An explicit Stop ends the session, so it also supersedes
 * every automatic recovery owner. Replacing one exact runner incarnation that lost its publisher
 * keeps the session: Resume spawns the successor at once, and automatic recovery, including the
 * recovery whose own Resume asked for the replacement, continues under its own currentness checks.
 */
type DaemonSessionStopIntent =
  | Readonly<{ kind: 'explicit_stop' }>
  | Readonly<{ kind: 'replace_runner_incarnation'; exactRunner: MatchedLostPublisherRunner }>;

/** Stop attribution from the caller (RPC, local HTTP) plus the daemon-only replacement intent. */
type DaemonStopSessionOptions = Omit<StopSessionOptions, 'exactRunner'> & Readonly<{ intent?: DaemonSessionStopIntent }>;

/** A session's connected-service bindings as its server-stored metadata holds them; null when none. */
async function readStoredSessionConnectedServiceBindings(params: Readonly<{
  credentials: Credentials;
  sessionId: string;
}>): Promise<unknown> {
  const rawSession = await fetchSessionByIdCompat({ token: params.credentials.token, sessionId: params.sessionId });
  const metadata = rawSession ? tryDecryptSessionMetadata({ credentials: params.credentials, rawSession }) : null;
  return (metadata as { connectedServices?: unknown } | null)?.connectedServices ?? null;
}

/**
 * Rewrites a session's server-stored connected-service bindings inside the metadata update, from the
 * copy that update reads (and re-reads on a version conflict); `rewrite` returns null to leave it.
 */
async function rewriteStoredSessionConnectedServiceBindings(params: Readonly<{
  credentials: Credentials;
  sessionId: string;
  rewrite: (storedBindingsRaw: unknown) => ConnectedServiceBindingsV1 | null;
}>): Promise<void> {
  const rawSession = await fetchSessionByIdCompat({ token: params.credentials.token, sessionId: params.sessionId });
  if (!rawSession) return;
  await updateSessionMetadataWithRetry({
    token: params.credentials.token,
    credentials: params.credentials,
    sessionId: params.sessionId,
    rawSession,
    updater: (metadata) => {
      const rewritten = params.rewrite(metadata.connectedServices);
      return rewritten ? { ...metadata, connectedServices: rewritten, connectedServicesUpdatedAt: Date.now() } : metadata;
    },
  });
}

async function readSessionPreSwitchUsageLimitRecovery(params: Readonly<{
  credentials: Credentials;
  sessionId: string;
}>): Promise<PreSwitchUsageLimitRecovery> {
  const rawSession = await fetchSessionByIdCompat({ token: params.credentials.token, sessionId: params.sessionId });
  const metadata = rawSession ? tryDecryptSessionMetadata({ credentials: params.credentials, rawSession }) : null;
  return metadata ? readPreSwitchUsageLimitRecovery(metadata) : { kind: 'none' };
}

async function persistExplicitSessionStopRecoveryCancellation(params: Readonly<{
  credentials: Credentials;
  sessionId: string;
}>): Promise<void> {
  const rawSession = await fetchSessionByIdCompat({
    token: params.credentials.token,
    sessionId: params.sessionId,
  });
  if (!rawSession) return;
  await persistExplicitSessionStopUsageLimitRecoveryCancellation({
    token: params.credentials.token,
    credentials: params.credentials,
    sessionId: params.sessionId,
    rawSession,
  });
}

async function resolvePersistedConnectedServiceSwitchSessionMetadata(params: Readonly<{
  credentials: Credentials;
  sessionId: string;
  agentId: CatalogAgentId;
}>): Promise<Record<string, unknown> | null> {
  const token = typeof params.credentials.token === 'string' ? params.credentials.token.trim() : '';
  if (!token) return null;
  const attachContext = await resolveExistingSessionAttachContext({
    token,
    sessionId: params.sessionId,
    backendTarget: { kind: 'builtInAgent', agentId: params.agentId },
    credentials: params.credentials,
  }).catch(() => null);
  return attachContext?.ok ? attachContext.metadata : null;
}

async function resolveDurableConnectedServiceRuntimeAuthRecoverySession(params: Readonly<{
  credentials: Credentials;
  sessionId: string;
  serviceId?: ConnectedServiceId | string | null;
}>): Promise<TrackedSession | null> {
  const inactive = await resolveInactiveConnectedServiceSessionForAuthSwitch({
    credentials: params.credentials,
    sessionId: params.sessionId,
    agentId: resolveCatalogAgentId(null),
  });
  if (!inactive) return null;
  const serviceId = readNonEmptyMetadataString(params.serviceId);
  if (serviceId && !inactive.connectedServices.bindingsByServiceId[serviceId]) return null;
  const directory = readNonEmptyMetadataString(inactive.cwd)
    ?? readNonEmptyMetadataString(inactive.metadata?.path);
  if (!directory) return null;

  const baseSpawnOptions: SpawnSessionOptions = {
    existingSessionId: params.sessionId,
    directory,
    backendTarget: { kind: 'builtInAgent', agentId: inactive.agentId },
    approvedNewDirectoryCreation: true,
    connectedServices: inactive.connectedServices,
    ...(inactive.vendorResumeId ? { resume: inactive.vendorResumeId } : {}),
    ...(inactive.connectedServiceMaterializationIdentityV1
      ? { connectedServiceMaterializationIdentityV1: inactive.connectedServiceMaterializationIdentityV1 }
      : {}),
  };
  const spawnOptions = resolveSessionRuntimeSnapshot({
    incomingOptions: baseSpawnOptions,
    persistedMetadata: inactive.metadata ?? null,
  }).spawnOptions;

  return {
    startedBy: 'daemon',
    happySessionId: params.sessionId,
    pid: 0,
    reattachedFromDiskMarker: true,
    spawnOptions,
    ...(inactive.metadata ? { happySessionMetadataFromLocalWebhook: inactive.metadata as Metadata } : {}),
    ...(inactive.vendorResumeId ? { vendorResumeId: inactive.vendorResumeId } : {}),
  };
}

async function persistSessionConnectedServiceBindings(params: Readonly<{
  credentials: Credentials;
  sessionId: string;
  connectedServiceMaterializationIdentityV1?: ConnectedServiceMaterializationIdentityV1 | null;
}> & (
  | Readonly<{ normalizedBindings: ReturnType<typeof readConnectedServiceBindingsOrEmpty>; providerObservedAccount?: never; launchedAdoption?: never; isCurrent?: never }>
  | Readonly<{
    normalizedBindings?: never;
    providerObservedAccount?: never;
    /** The daemon launched a runner on this pending decision's member: record it as the applied member. */
    launchedAdoption: Readonly<{ serviceId: ConnectedServiceId; groupId: string; decisionId: string; adoptedAtMs: number }>;
    isCurrent?: never;
  }>
  | Readonly<{
    normalizedBindings?: never;
    launchedAdoption?: never;
    providerObservedAccount: Readonly<{
      serviceId: ConnectedServiceId;
      groupId: string;
      profileId: string;
      provenance: ProviderObservedAccountProvenance | null;
    }>;
    isCurrent: () => boolean;
  }>
)): Promise<Readonly<{
  adoptedPerSessionDecisionId: string | null;
  /** A conversion this projection proved, with the ownership it retires. */
  provedSharedConversion: Readonly<{ subjectId: string; retiresDecisionsDecidedAtOrBeforeMs: number }> | null;
  /**
   * The committed connected-service bindings when the observation changed nothing; the caller
   * re-checks them against the runner's launch for a conversion whose settlement was interrupted.
   */
  unchangedConnectedServices: unknown;
  /**
   * The stored record's bindings and stamp after this call: what it committed, or, when the projection
   * changed nothing, the stored record it read (an earlier write may have committed it). Null when
   * there is no stamped stored record.
   */
  committed: Readonly<{ connectedServices: unknown; connectedServicesUpdatedAt: number }> | null;
}>> {
  let adoptedPerSessionDecisionId: string | null = null;
  let provedSharedConversion: Readonly<{ subjectId: string; retiresDecisionsDecidedAtOrBeforeMs: number }> | null = null;
  let unchangedConnectedServices: unknown = null;
  let committed: Readonly<{ connectedServices: unknown; connectedServicesUpdatedAt: number }> | null = null;
  const rawSession = await fetchSessionByIdCompat({
    token: params.credentials.token,
    sessionId: params.sessionId,
  });
  if (!rawSession) {
    throw new Error('Session not found while persisting connected-service auth binding');
  }
  await updateSessionMetadataWithRetry({
    token: params.credentials.token,
    credentials: params.credentials,
    sessionId: params.sessionId,
    rawSession,
    updater: (metadata) => {
      adoptedPerSessionDecisionId = null;
      provedSharedConversion = null;
      unchangedConnectedServices = null;
      committed = null;
      if (params.isCurrent && !params.isCurrent()) return metadata;
      const projected = params.providerObservedAccount
        ? projectProviderObservedAccountMetadata(metadata, params.providerObservedAccount)
        : params.launchedAdoption
          ? projectLaunchedPerSessionAdoption(metadata, params.launchedAdoption)
          : { ...metadata, connectedServices: params.normalizedBindings };
      if (projected === metadata) {
        unchangedConnectedServices = metadata.connectedServices ?? null;
        const storedAt = metadata.connectedServicesUpdatedAt;
        if (metadata.connectedServices !== undefined && typeof storedAt === 'number' && Number.isFinite(storedAt)) {
          committed = { connectedServices: metadata.connectedServices, connectedServicesUpdatedAt: storedAt };
        }
        return metadata;
      }
      adoptedPerSessionDecisionId = params.providerObservedAccount
        ? resolveAdoptedPerSessionDecisionId(metadata, projected, params.providerObservedAccount.serviceId)
        : null;
      const conversion = params.providerObservedAccount
        ? resolveProvedSharedConversion(metadata, projected, params.providerObservedAccount.serviceId)
        : null;
      if (conversion) {
        // The session's per-session decisions were keyed by its materialization identity.
        provedSharedConversion = {
          subjectId: readConnectedServiceMaterializationIdentityV1(metadata.connectedServiceMaterializationIdentityV1)?.id ?? params.sessionId,
          ...conversion,
        };
      }
      const existingUpdatedAt = typeof metadata.connectedServicesUpdatedAt === 'number'
        && Number.isFinite(metadata.connectedServicesUpdatedAt)
        ? metadata.connectedServicesUpdatedAt
        : 0;
      const existingMaterializationIdentity = readConnectedServiceMaterializationIdentityV1(
        metadata.connectedServiceMaterializationIdentityV1,
      );
      const nextMaterializationIdentity =
        existingMaterializationIdentity ?? params.connectedServiceMaterializationIdentityV1 ?? null;
      const connectedServicesUpdatedAt = Math.max(Date.now(), existingUpdatedAt + 1);
      committed = { connectedServices: projected.connectedServices, connectedServicesUpdatedAt };
      return {
        ...projected,
        connectedServicesUpdatedAt,
        ...(nextMaterializationIdentity
          ? { connectedServiceMaterializationIdentityV1: nextMaterializationIdentity }
          : {}),
      };
    },
    maxAttempts: 6,
  });
  return { adoptedPerSessionDecisionId, provedSharedConversion, unchangedConnectedServices, committed };
}

let lastTerminalControlServiceabilityObservation = 0;

function nextTerminalControlServiceabilityObservation(): number {
  lastTerminalControlServiceabilityObservation = Math.max(
    Date.now(),
    lastTerminalControlServiceabilityObservation + 1,
  );
  return lastTerminalControlServiceabilityObservation;
}

async function publishTerminalControlServiceability(params: Readonly<{
  credentials: Credentials;
  happyHomeDir: string;
  sessionId: string;
  attachmentId: string;
  state: 'servable' | 'recoverable_unservable' | 'unknown';
  observedAt: number;
  reason?: string;
}>): Promise<boolean> {
  const attachmentBeforeFetch = await readTerminalAttachmentInfo({
    happyHomeDir: params.happyHomeDir,
    sessionId: params.sessionId,
  });
  if (!attachmentBeforeFetch || attachmentBeforeFetch.version === 1 || attachmentBeforeFetch.attachmentId !== params.attachmentId) return false;
  const rawSession = await fetchSessionByIdCompat({ token: params.credentials.token, sessionId: params.sessionId });
  if (!rawSession) return false;
  const attachmentBeforeUpdate = await readTerminalAttachmentInfo({
    happyHomeDir: params.happyHomeDir,
    sessionId: params.sessionId,
  });
  if (!attachmentBeforeUpdate || attachmentBeforeUpdate.version === 1 || attachmentBeforeUpdate.attachmentId !== params.attachmentId) return false;
  await updateSessionMetadataWithRetry({
    token: params.credentials.token,
    credentials: params.credentials,
    sessionId: params.sessionId,
    rawSession,
    updater: (metadata) => applyTerminalControlServiceabilityProjection({
      metadata,
      evidence: {
        attachmentId: params.attachmentId,
        state: params.state,
        observedAt: params.observedAt,
        ...(params.reason ? { reason: params.reason } : {}),
      },
    }),
  });
  return true;
}

async function publishCurrentTerminalControlServiceability(params: Readonly<{
  credentials: Credentials;
  happyHomeDir: string;
  sessionId: string;
  state: 'servable' | 'recoverable_unservable' | 'unknown';
  reason?: string;
}>): Promise<boolean> {
  const observedAt = nextTerminalControlServiceabilityObservation();
  const attachment = await readTerminalAttachmentInfo({
    happyHomeDir: params.happyHomeDir,
    sessionId: params.sessionId,
  });
  if (!attachment || attachment.version === 1) return false;
  return await publishTerminalControlServiceability({
    ...params,
    attachmentId: attachment.attachmentId,
    observedAt,
  });
}

async function publishProviderAccountUsageRecordIdToSessionMetadata(params: Readonly<{
  credentials: Credentials;
  sessionId: string;
  recordId: string;
}>): Promise<void> {
  const rawSession = await fetchSessionByIdCompat({
    token: params.credentials.token,
    sessionId: params.sessionId,
  });
  if (!rawSession) {
    throw new Error('Session not found while publishing provider account usage ref');
  }
  await updateSessionMetadataWithRetry({
    token: params.credentials.token,
    credentials: params.credentials,
    sessionId: params.sessionId,
    rawSession,
    updater: (metadata) => writeProviderAccountUsageRecordIdToMetadata(metadata, {
      recordId: params.recordId,
      updatedAtMs: Date.now(),
    }),
    maxAttempts: 6,
  });
}

export async function resolveContinuationResumePromptMode(input: Readonly<{
  credentials?: Credentials;
  serviceId?: ConnectedServiceId;
  groupId?: string | null;
  explicit?: unknown;
  readAccountSettings?: () => unknown;
  loadGroupPolicy?: () => Promise<unknown> | unknown;
}>): Promise<SessionContinuationResumePromptModeV1> {
  const readAccountSettings = input.readAccountSettings
    ?? (() => getActiveAccountSettingsSnapshot()?.settings ?? null);
  const loadGroupPolicy = input.loadGroupPolicy ?? (input.credentials && input.serviceId && input.groupId
    ? async () => {
      const api = await createConnectedServiceCredentialApi(input.credentials!);
      const group = await api.getConnectedServiceAuthGroup({
        serviceId: input.serviceId!,
        groupId: input.groupId!,
      });
      return group?.policy ?? null;
    }
    : undefined);
  return await resolveRoutedUsageLimitRecoveryResumePromptMode({
    explicit: input.explicit,
    accountSettings: readAccountSettings(),
    loadGroupPolicy,
  });
}

function readContinuationCustomResumePrompt(
  settings: AccountSettings | null | undefined,
): string | null {
  return settings?.usageLimitRecoverySettingsV1?.customResumePrompt ?? null;
}

export function resolveConnectedServiceContinuationInterruptionForSwitch(input: Readonly<{
  sessionId: string;
  interruptedSessionId?: string | null;
  action: 'hot_applied' | 'restart_requested';
  switchReason?: ConnectedServiceSessionAuthSwitchReason;
  groupSwitchTriggerReason?: string;
  failureDriven?: boolean;
}>): ConnectedServiceContinuationInterruption {
  if (input.interruptedSessionId && input.sessionId !== input.interruptedSessionId) {
    return 'none';
  }
  if (
    input.interruptedSessionId === input.sessionId
    && (
      input.failureDriven === true
      || input.groupSwitchTriggerReason === 'usage_limit'
      || input.groupSwitchTriggerReason === 'auth_expired'
      || input.groupSwitchTriggerReason === 'refresh_failed'
    )
  ) {
    return 'provider_failed_turn';
  }
  if (input.action === 'hot_applied' || input.switchReason === 'pre_turn_group_policy') {
    return 'none';
  }
  // A deferred switch never forces itself into a live turn (connectedServiceSwitchDeferralQueue), so a
  // restart that is not failure-driven always ran at a clean boundary.
  return 'clean_boundary';
}

export function resolveConnectedServiceContinuationOriginId(input: Readonly<{
  source: 'daemon_report' | 'scheduler_retry';
  activeTurnId?: string | null;
  reportId?: string | null;
}>): string | null {
  // Intake and replay supply the same durable recovery identity. A current user
  // turn is lifecycle evidence, never a substitute identity for failed work.
  return input.reportId?.trim() || null;
}

export function isSupersededRuntimeAuthFailure(input: Readonly<{
  result: unknown;
}>): boolean {
  if (
    !input.result
    || typeof input.result !== 'object'
    || !('status' in input.result)
    || input.result.status !== 'recovery_superseded'
    || !('reason' in input.result)
    || (
      input.result.reason !== 'source_tuple_unavailable'
      && input.result.reason !== 'source_tuple_mismatch'
    )
  ) {
    return false;
  }
  return true;
}

export async function settleSupersedingRuntimeAuthGenerationForSource(input: Readonly<{
  recovery: unknown;
  serviceId: ConnectedServiceId;
  groupId: string;
  sessionId: string;
  fromProfileId: string | null;
  consumeCommittedAuthGroupGeneration: (
    consumeInput: Parameters<ConnectedServiceAuthGroupGenerationConsumer['consume']>[0],
  ) => Promise<Pick<Awaited<ReturnType<ConnectedServiceAuthGroupGenerationConsumer['consume']>>, 'outcome' | 'resultsBySessionId'>>;
}>): Promise<ConnectedServiceProviderAdoptedGenerationTarget> {
  const resolved = resolveCommittedGenerationFromRuntimeAuthRecovery({
    serviceId: input.serviceId,
    groupId: input.groupId,
    recovery: input.recovery,
    provenance: 'runtime_failure',
  });
  if (!resolved?.sourceRequiresConvergence) {
    throw Object.assign(
      new Error('connected_service_runtime_auth_superseding_generation_target_unavailable'),
      {
        code: 'connected_service_runtime_auth_superseding_generation_target_unavailable',
        retryable: true,
      },
    );
  }
  const consumption = await input.consumeCommittedAuthGroupGeneration({
    committedGeneration: resolved.committedGeneration,
    switchReason: 'automatic_runtime_failure',
    sessions: [{
      sessionId: input.sessionId,
      activity: 'live',
      fromProfileId: input.fromProfileId,
    }],
    executionAuthority: 'runtime_recovery',
  });
  const recipient = consumption.resultsBySessionId[input.sessionId];
  const adopted = recipient?.providerAdoptedTarget;
  if (consumption.outcome !== 'adopted_current' || recipient?.reconciliationDisposition !== 'converged'
    || !adopted || adopted.serviceId !== input.serviceId || adopted.groupId !== input.groupId) {
    throw Object.assign(
      new Error('connected_service_runtime_auth_superseding_generation_not_acknowledged'),
      {
        code: 'connected_service_runtime_auth_superseding_generation_not_acknowledged',
        retryable: true,
        outcome: consumption.outcome,
      },
    );
  }
  return adopted;
}

const PREVIOUS_RUNNER_RETIRED_RESPAWN_TERMINAL_REASONS = new Set<SessionRunnerRespawnTerminalReason>([
  'already_running',
  'stop_requested',
  'missing_spawn_options',
  'directory_approval_required',
  'not_authenticated',
  'resume_unreachable',
  'no_restart',
]);

// A Pending activation may win the spawn race. Only the replacement
// registered for the selected pool member satisfies the restart barrier.
export function isRegisteredRestartReplacement(
  completion: RestartSessionRunnerCompletion,
  previousPid: number,
  target: ConnectedServiceSwitchTarget,
  registered: Pick<ConnectedServiceRuntimeTarget, 'pid' | 'activeBindings'> | null | undefined,
): boolean {
  return !completion.ok && completion.diagnostics?.respawnTerminalReason === 'already_running'
    && Boolean(target.groupId && registered && registered.pid !== previousPid
      && registered.activeBindings.some(binding => binding.serviceId === target.serviceId
        && binding.groupId === target.groupId && binding.profileId === target.profileId
        && (!target.credentialRevision || binding.credentialRevision === target.credentialRevision)));
}

export function doesRestartCompletionProvePreviousRunnerRetired(
  completion: RestartSessionRunnerCompletion,
): boolean {
  if (completion.ok) return true;
  const reason = completion.diagnostics?.respawnTerminalReason;
  return typeof reason === 'string'
    && PREVIOUS_RUNNER_RETIRED_RESPAWN_TERMINAL_REASONS.has(reason as SessionRunnerRespawnTerminalReason);
}

function resolveTrackedContinuationRecoveryIdentities(input: Readonly<{
  sessionId: string;
  runtimeBindings: ReadonlyArray<ConnectedServiceRuntimeBindingIdentity>;
  recoveryIntents: ReadonlyArray<RuntimeAuthRecoveryIntent>;
}>): readonly SessionContinuationRecoveryIdentityV1[] {
  return listProviderActivityRecoveryIdentitiesFromRuntimeBindings(
    input.runtimeBindings,
    input.recoveryIntents,
  );
}

export async function resolveSessionConnectedServiceSwitchContinuity(input: Readonly<{
  sessionId: string;
  agentId: CatalogAgentId;
  serviceId: ConnectedServiceId;
  previousBinding: Readonly<{
    source: 'native' | 'connected';
    selection: 'native' | 'profile' | 'group';
    serviceId: ConnectedServiceId;
    profileId: string | null;
    groupId: string | null;
  }> | null;
  nextBinding: Readonly<{
    source: 'native' | 'connected';
    selection: 'native' | 'profile' | 'group';
    serviceId: ConnectedServiceId;
    profileId: string | null;
    groupId: string | null;
  }>;
  fromBindingsRaw: unknown;
  toBindings: ReturnType<typeof readConnectedServiceBindingsOrEmpty>;
  accountSettings: AccountSettings | null;
  runtimeAuthSelection?: unknown;
  connectedServiceMaterializationIdentityV1?: ConnectedServiceMaterializationIdentityV1 | null;
  vendorResumeId?: string | null;
  targetMaterializedRoot?: string | null;
  targetMaterializedEnv?: Readonly<Record<string, string>> | null;
  cwd?: string | null;
  candidatePersistedSessionFile?: string | null;
  failedFirstLaunch?: 'retry_original_transition';
}>) {
  const continuity = await resolveConnectedServiceSwitchContinuity(input.agentId, {
    sessionId: input.sessionId,
    agentId: input.agentId,
    serviceId: input.serviceId,
    previousBinding: input.previousBinding,
    nextBinding: input.nextBinding,
    fromBindings: readConnectedServiceBindingsOrEmpty(input.fromBindingsRaw),
    toBindings: input.toBindings,
    ...(input.connectedServiceMaterializationIdentityV1
      ? { connectedServiceMaterializationIdentityV1: input.connectedServiceMaterializationIdentityV1 }
      : {}),
    ...(input.vendorResumeId ? { vendorResumeId: input.vendorResumeId } : {}),
    ...(input.targetMaterializedRoot ? { targetMaterializedRoot: input.targetMaterializedRoot } : {}),
    ...(input.targetMaterializedEnv ? { targetMaterializedEnv: input.targetMaterializedEnv } : {}),
    ...(input.cwd ? { cwd: input.cwd } : {}),
    ...(input.candidatePersistedSessionFile
      ? { candidatePersistedSessionFile: input.candidatePersistedSessionFile }
      : {}),
    ...(input.runtimeAuthSelection === undefined ? {} : { runtimeAuthSelection: input.runtimeAuthSelection }),
  });
  // The replacement context this resolution checked (working directory and native resume id)
  // travels with the result, so a restart relaunches exactly that session instead of resolving it
  // again from other inputs.
  const checkedSessionDirectory = input.cwd?.trim() ?? '';
  const checkedVendorResumeId = input.vendorResumeId?.trim() ?? '';
  const checkedContext = checkedSessionDirectory || checkedVendorResumeId
    ? {
        checkedReplacementContext: {
          ...(checkedSessionDirectory ? { sessionDirectory: checkedSessionDirectory } : {}),
          ...(checkedVendorResumeId ? { vendorResumeId: checkedVendorResumeId } : {}),
        },
      }
    : {};
  if (continuity.mode === 'hot_apply') {
    return { mode: 'hot_apply' as const, ...checkedContext };
  }
  if (continuity.mode === 'restart_same_home') {
    return { mode: 'restart_rematerialize' as const, ...checkedContext };
  }
  if (continuity.mode === 'restart_shared_state_required') {
    const sharedStateContinuity = await resolveSharedStateRequiredSwitchContinuity({
      failedFirstLaunch: input.failedFirstLaunch,
      agentId: input.agentId,
      accountSettings: input.accountSettings,
      warnings: continuity.reason ? [continuity.reason] : [],
      serviceId: input.serviceId,
      targetMaterializedRoot: input.targetMaterializedRoot ?? null,
      targetMaterializedEnv: input.targetMaterializedEnv ?? null,
      materializationIdentity: input.connectedServiceMaterializationIdentityV1 ?? null,
      vendorResumeId: input.vendorResumeId ?? null,
      cwd: input.cwd ?? null,
      candidatePersistedSessionFile: input.candidatePersistedSessionFile ?? null,
    });
    return sharedStateContinuity.mode === 'unsupported'
      ? sharedStateContinuity
      : { ...sharedStateContinuity, ...checkedContext };
  }
  return {
    mode: 'unsupported' as const,
    errorCode: resolveUnsupportedSwitchContinuityErrorCode(continuity.reason),
    warnings: continuity.reason ? [continuity.reason] : [],
    ...(continuity.diagnostics ? { diagnostics: continuity.diagnostics } : {}),
  };
}

function buildMaterializationIdentityMissingSpawnErrorResult(input: Readonly<{
  agentId: CatalogAgentId;
  reason: string;
}>): Extract<SpawnSessionResult, { type: 'error' }> {
  return buildConnectedServiceDiagnosticSpawnValidationErrorResult({
    errorMessage: CONNECTED_SERVICE_UX_DIAGNOSTIC_CODES.connectedServiceMaterializationIdentityMissing,
    uxDiagnostic: buildConnectedServiceUxDiagnostic({
      code: CONNECTED_SERVICE_UX_DIAGNOSTIC_CODES.connectedServiceMaterializationIdentityMissing,
      failurePhase: 'materialization',
      source: 'spawn_resume',
      agentId: input.agentId,
      retryable: false,
      diagnostics: {
        reason: input.reason,
      },
    }),
  });
}

function resolveCliSubcommandFromBackendTarget(target: BackendTargetRefV1 | undefined): CatalogAgentId | 'acp-catalog' {
  if (target?.kind === 'configuredAcpBackend') {
    return 'acp-catalog';
  }
  return resolveAgentCliSubcommand(readBuiltInCatalogAgentIdFromBackendTarget(target));
}

function readTrackedRunnerWorkspace(tracked: TrackedSession): string | null {
  return readNonBlankDirectory(tracked.spawnOptions?.directory)
    ?? readNonBlankDirectory(tracked.happySessionMetadataFromLocalWebhook?.path);
}

async function validateExistingRunnerWorkspace(
  options: SpawnSessionOptions,
  tracked: TrackedSession | undefined,
): Promise<Extract<SpawnSessionResult, { type: 'error' | 'requestToApproveDirectoryCreation' }> | null> {
  if (options.approvedNewDirectoryCreation !== false) return null;
  const checkedDirectory = await ensureSessionDirectory({ directory: options.directory, approvedNewDirectoryCreation: false });
  if (!checkedDirectory.ok) return checkedDirectory.response;
  if (options.attachMetadataIdentityPolicy !== 'replace_with_runtime_identity') return null;
  const runningDirectory = tracked && readTrackedRunnerWorkspace(tracked);
  if (runningDirectory && await isSameExistingDirectory(runningDirectory, options.directory)) return null;
  return {
    type: 'error',
    errorCode: SPAWN_SESSION_ERROR_CODES.INVALID_REQUEST,
    errorMessage: 'This session is already running. Stop it and retry Resume to use the selected workspace.',
  };
}

async function runRunnerAcceptanceHook(
  accept: (() => Promise<void>) | undefined,
): Promise<Extract<SpawnSessionResult, { type: 'error' }> | null> {
  if (!accept) return null;
  try {
    await accept();
    return null;
  } catch (error) {
    return {
      type: 'error',
      errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
      errorMessage: `Failed to accept session runner: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
}

async function refreshTrackedSessionsRuntimeSnapshot(params: Readonly<{
  sessionId: string;
  incomingOptions: SpawnSessionOptions;
  trackedSessions: ReadonlyArray<TrackedSession>;
  credentials: Credentials;
}>): Promise<void> {
  const trackedSessions = params.trackedSessions
    .filter((tracked) => tracked.happySessionId === params.sessionId);

  if (trackedSessions.length < 1) return;

  const storedCredentials = await readCredentials().catch(() => null);
  const effectiveCredentials = storedCredentials ?? params.credentials;
  const tokenForFetch = effectiveCredentials?.token ?? '';

  // The runners are live: the backend they run, not the request's, decides which provider
  // identity the stored record is read for (the snapshot pins the same backend).
  const liveBackendTarget = trackedSessions
    .map((tracked) => tracked.spawnOptions?.backendTarget)
    .find((backendTarget) => backendTarget !== undefined);
  const attachContext = await resolveExistingSessionAttachContext({
    token: tokenForFetch,
    sessionId: params.sessionId,
    backendTarget: liveBackendTarget
      ?? params.incomingOptions.backendTarget
      ?? { kind: 'builtInAgent', agentId: resolveCatalogAgentId(null) },
    credentials: effectiveCredentials,
  });

  if (!attachContext.ok) {
    logger.debug('[DAEMON RUN] Failed to resolve runtime snapshot for already-running session resume', {
      sessionId: params.sessionId,
      reason: attachContext.reason,
    });
    return;
  }

  for (const trackedSession of trackedSessions) {
    const trackedSpawnOptions = trackedSession.spawnOptions;
    const runningDirectory = readTrackedRunnerWorkspace(trackedSession);
    const runtimeSnapshot = resolveSessionRuntimeSnapshot({
      incomingOptions: runningDirectory ? {
        ...params.incomingOptions,
        directory: runningDirectory,
        approvedNewDirectoryCreation: trackedSpawnOptions?.approvedNewDirectoryCreation,
      } : params.incomingOptions,
      persistedMetadata: attachContext.metadata,
      persistedVendorResumeId: attachContext.vendorResumeId,
      // The runner is alive: its launch selections are facts and survive the refresh unconditionally.
      ...(trackedSession.spawnOptions
        ? { trackedSpawnOptions: trackedSession.spawnOptions, trackedRunnerProcess: 'live' as const }
        : { trackedSpawnOptions: null }),
      trackedVendorResumeId: trackedSession.vendorResumeId ?? null,
    });
    trackedSession.spawnOptions = runtimeSnapshot.spawnOptions;
    // A metadata-derived snapshot is useful for ordinary resume, but cannot attest
    // that every original input and callback remains in this daemon's live custody.
    delete trackedSession.spawnOptionsCustody;
    const vendorResumeId = runtimeSnapshot.snapshot.vendorResumeId?.value;
    if (vendorResumeId) {
      trackedSession.vendorResumeId = vendorResumeId;
    }
  }
}

class SessionArchiveAdmissionUnavailableError extends Error {
  constructor(readonly retryAfterMs?: number) { super('Session archive admission is temporarily unreadable'); }
}

async function readDaemonSessionArchiveAdmission(params: Readonly<{
  sessionId: string;
  credentials: Credentials;
  isShutdownRequested?: () => boolean;
}>): Promise<boolean> {
  if (params.isShutdownRequested?.()) throw new Error('Session archive admission cancelled by daemon shutdown');
  const state = await readSessionArchiveState({
    token: params.credentials.token, sessionId: params.sessionId, signal: new AbortController().signal,
  });
  if (state.kind === 'unavailable') throw new SessionArchiveAdmissionUnavailableError(state.retryAfterMs);
  return state.kind === 'unarchived';
}

async function waitForDaemonSessionArchiveAdmission(params: Readonly<{
  sessionId: string;
  credentials: Credentials;
  isShutdownRequested?: () => boolean;
}>): Promise<boolean> {
  // Unknown is a retained request, not a permanent spawn rejection. Reuse the daemon's
  // existing backoff utility; only an authoritative row or actual shutdown ends this wait.
  const read = createBackoff({
    maxFailureCount: Number.POSITIVE_INFINITY,
    shouldRetry: () => !params.isShutdownRequested?.(),
    retryAfterMs: (error) => error instanceof SessionArchiveAdmissionUnavailableError ? error.retryAfterMs : undefined,
  });
  return await read(async () => await readDaemonSessionArchiveAdmission(params));
}

async function requestPendingQueueWake(params: Readonly<{
  sessionId: string;
  credentials: Credentials;
  isShutdownRequested?: () => boolean;
}>) {
  if (!await waitForDaemonSessionArchiveAdmission(params)) {
    throw new Error('Pending queue wake refused because the existing session is archived');
  }
  return await requestSessionPendingQueueWakeV1({
    sessionId: params.sessionId,
    token: params.credentials.token,
    isShutdownRequested: params.isShutdownRequested,
    resolveTransport: async () => await resolveSessionTransportContext({
      credentials: params.credentials,
      idOrPrefix: params.sessionId,
    }),
    callRpc: async (method, request, transport) => await callSessionRpc({
      token: params.credentials.token.trim(),
      sessionId: params.sessionId,
      mode: transport.mode as Parameters<typeof callSessionRpc>[0]['mode'],
      ctx: transport.ctx as Parameters<typeof callSessionRpc>[0]['ctx'],
      method,
      request,
    }),
    isMethodUnavailable: isRpcMethodNotAvailableError,
  });
}

async function probePendingQueueServiceability(params: Readonly<{
  sessionId: string;
  credentials: Credentials;
  isShutdownRequested?: () => boolean;
}>) {
  return await probeSessionPendingQueueWakeCapabilityV1({
    sessionId: params.sessionId,
    token: params.credentials.token,
    isShutdownRequested: params.isShutdownRequested,
    resolveTransport: async () => await resolveSessionTransportContext({
      credentials: params.credentials,
      idOrPrefix: params.sessionId,
    }),
    callRpc: async (method, request, transport) => await callSessionRpc({
      token: params.credentials.token.trim(),
      sessionId: params.sessionId,
      mode: transport.mode as Parameters<typeof callSessionRpc>[0]['mode'],
      ctx: transport.ctx as Parameters<typeof callSessionRpc>[0]['ctx'],
      method,
      request,
    }),
    isMethodUnavailable: isRpcMethodNotAvailableError,
  });
}

export async function sleepMsOrShutdown(delayMs: number, shutdownPromise: Promise<unknown>): Promise<'elapsed' | 'shutdown'> {
  if (delayMs <= 0) return 'elapsed';
  return await new Promise<'elapsed' | 'shutdown'>((resolveSleep) => {
    let settled = false;
    const timeout = setTimeout(() => {
      settled = true;
      resolveSleep('elapsed');
    }, delayMs);
    timeout.unref?.();
    void shutdownPromise.then(() => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      resolveSleep('shutdown');
    });
  });
}

async function nudgeAttachedExistingSessionPendingQueue(params: Readonly<{
  requestedExistingSessionId: string;
  resolved: SpawnSessionResult;
  credentials: Credentials;
  isShutdownRequested: () => boolean;
}>): Promise<SpawnSessionResult> {
  const requestedSessionId = params.requestedExistingSessionId.trim();
  if (!requestedSessionId || params.resolved.type !== 'success') {
    return params.resolved;
  }

  const resolvedSessionId = typeof params.resolved.sessionId === 'string'
    ? params.resolved.sessionId.trim()
    : '';
  if (!resolvedSessionId) {
    return params.resolved;
  }

  if (resolvedSessionId !== requestedSessionId) {
    logger.debug('[DAEMON RUN] Skipping pending queue nudge for attach spawn because resolved session id does not match requested existing session id', {
      requestedSessionId,
      resolvedSessionId,
    });
    return params.resolved;
  }

  publishSessionPendingQueueWake({
    sessionId: resolvedSessionId,
    isShutdownRequested: params.isShutdownRequested,
    logLabel: 'attach',
    requestWake: async () => await requestPendingQueueWake({
      sessionId: resolvedSessionId,
      credentials: params.credentials,
      isShutdownRequested: params.isShutdownRequested,
    }),
  });
  return params.resolved;
}

function readAccountSettingsChangedHintVersion(update: unknown): number | null {
  if (!update || typeof update !== 'object') return null;
  const body = (update as { body?: unknown }).body;
  if (!body || typeof body !== 'object') return null;
  if ((body as { t?: unknown }).t !== 'account-settings-changed') return null;
  return normalizeAccountSettingsVersionHint((body as { settingsVersion?: unknown }).settingsVersion);
}

async function refreshDaemonAccountSettingsForHint(params: Readonly<{
  credentials: Credentials;
  settingsVersion: number | null;
}>): Promise<boolean> {
  await refreshAccountSettingsForMinimumVersion({
    credentials: params.credentials,
    minSettingsVersion: params.settingsVersion,
    mode: 'blocking',
    forceRefresh: true,
  });
  return true;
}

function toConnectedServiceAuthSwitchDiagnosticError(error: unknown): string {
  if (error instanceof Error && error.message.trim()) return error.message.trim();
  const serialized = serializeAxiosErrorForLog(error);
  if (typeof serialized === 'string') return serialized;
  try {
    return JSON.stringify(serialized);
  } catch {
    return String(error);
  }
}

function attachConnectedServiceAuthSwitchDiagnostics(
  result: SessionConnectedServiceAuthSwitchResult,
  diagnostics: SessionConnectedServiceAuthSwitchDiagnostics | undefined,
): SessionConnectedServiceAuthSwitchResult {
  if (!diagnostics || Object.keys(diagnostics).length === 0) return result;
  return {
    ...result,
    diagnostics: {
      ...(!result.ok ? result.diagnostics : {}),
      ...diagnostics,
    },
  } as SessionConnectedServiceAuthSwitchResult;
}

function mapExistingSessionAttachFailureToSpawnError(reason: import('./sessionEncryption/resolveExistingSessionAttachContext').ExistingSessionAttachContextFailureReason): SpawnSessionResult {
  switch (reason) {
    case 'missingSessionId':
      return {
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.INVALID_REQUEST,
        errorMessage: 'Existing session id is required for resume attach.',
      };
    case 'missingToken':
      return {
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
        errorMessage: 'Missing auth token to fetch existing session for resume.',
      };
    case 'notAuthenticated':
      return {
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
        errorMessage: 'not_authenticated',
      };
    case 'sessionNotFound':
      return {
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.INVALID_REQUEST,
        errorMessage: 'Existing session not found or access denied for resume.',
      };
    case 'fetchFailed':
      return {
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
        errorMessage: 'Failed to fetch existing session for resume.',
      };
    case 'missingCredentials':
      return {
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.RESUME_MISSING_ENCRYPTION_KEY,
        errorMessage: 'Missing credentials to open the session encryption key for resume.',
      };
    case 'invalidEncryptionKey':
      return {
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.RESUME_MISSING_ENCRYPTION_KEY,
        errorMessage: 'Failed to open session encryption key for resume.',
      };
    case 'clientE2eeRequired':
      return {
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.INVALID_REQUEST,
        errorMessage: 'This daemon requires end-to-end encryption and will not attach to a plaintext session.',
      };
  }
}

export async function startDaemon(options: Readonly<{ takeover?: boolean }> = {}): Promise<void> {
  // We don't have cleanup function at the time of server construction
  // Control flow is:
  // 1. Create promise that will resolve when shutdown is requested
  // 2. Setup signal handlers to resolve this promise with the source of the shutdown
  // 3. Once our setup is complete - if all goes well - we await this promise
  // 4. When it resolves we can cleanup and exit
  //
  const {
    requestShutdown,
    isShutdownRequested: isDaemonShutdownRequested = () => false,
    resolvesWhenShutdownRequested,
  } = createDaemonShutdownController();

  const stderrPath = process.env[DAEMON_STDERR_LOG_PATH_ENV];
  if (stderrPath) {
    try {
      writeSync(2, `${DAEMON_STDERR_PID_PREFIX}${process.pid}\n`);
    } catch {
      logger.warn('[DAEMON RUN] Failed to write stderr capture PID');
    }
  }
  logger.debug('[DAEMON RUN] Starting daemon process...');
  logger.debugLargeJson('[DAEMON RUN] Environment', getEnvironmentInfo());
  const diagnosticSubsystemGates = resolveDaemonDiagnosticSubsystemGates(process.env);

  const isInteractive = Boolean(process.stdin.isTTY && process.stdout.isTTY);
  const { waitForAuthEnabled, waitForAuthTimeoutMs } = resolveWaitForAuthConfig(process.env);

  let daemonLockHandle: Awaited<ReturnType<typeof acquireDaemonLock>> = null;
  let publishedDaemonStateOwner: Readonly<{ pid: number; startedAt: number }> | null = null;
  const inheritedRuntimeId = String(process.env.HAPPIER_DAEMON_RUNTIME_ID ?? '').trim();
  const runtimeId = inheritedRuntimeId || randomUUID();
  const startupSource = resolveDaemonStartupSourceFromEnv(process.env);
  const selfRestartCorrelationId = String(process.env.HAPPIER_DAEMON_SELF_RESTART_CORRELATION_ID ?? '').trim();
  assertCurrentDaemonSelfRestartAuthorization({
    startupSource,
    correlationId: selfRestartCorrelationId,
    deadlineMs: process.env.HAPPIER_DAEMON_SELF_RESTART_DEADLINE_MS,
  });
  const serviceLabel = resolveDaemonServiceLabelFromEnv(process.env);
  const takeoverRequested = startupSource === 'self-restart'
    ? true
    : options.takeover ?? resolveDaemonTakeoverRequestedFromEnv(process.env);

  try {
    const ownership = await evaluateCurrentDaemonOwner();
    const takeoverDecision = resolveDaemonTakeoverDecision({
      ownership,
      takeoverRequested,
      startupSource,
    });
    if (takeoverDecision.kind === 'conflict') {
      const error = new DaemonOwnershipConflictError({
        intent: 'daemon-start',
        owner: takeoverDecision.owner,
      });
      logger.warn('[DAEMON RUN] Daemon ownership conflict prevented daemon startup', {
        title: error.title,
        lines: error.lines,
      });
      throw error;
    }

    const startupServiceConflict = await evaluateDaemonStartupServiceConflict({
      startupSource,
      runtime: resolveDaemonServiceCliRuntimeFromEnv({ processEnv: process.env }),
    });
    if (startupServiceConflict.kind === 'installed-background-service-conflict') {
      const error = new DaemonStartupConflictError({
        action: 'daemon-start-sync',
        services: startupServiceConflict.services,
      });
      logger.warn('[DAEMON RUN] Installed background service prevented manual daemon startup', {
        title: error.title,
        lines: error.lines,
      });
      throw error;
    }

    if (takeoverDecision.kind === 'manual-owner-takeover' || takeoverDecision.kind === 'manual-owner-replace') {
      const takeoverNotice = buildDaemonTakeoverNotice({ action: 'start-sync' });
      logger.warn(
        takeoverDecision.kind === 'manual-owner-takeover'
          ? '[DAEMON RUN] Daemon takeover requested; replacing the current manual daemon runtime'
          : '[DAEMON RUN] Replacing the current stale manual daemon runtime before startup',
        {
          runtimeId,
          ownerCliVersion: takeoverDecision.owner.state.startedWithCliVersion,
          ownerReleaseChannel: takeoverDecision.owner.state.startedWithPublicReleaseChannel,
          title: takeoverNotice.title,
          lines: takeoverNotice.lines,
        },
      );
      await stopDaemon();
      if (takeoverDecision.owner.source === 'process') {
        await forceStopKnownDaemonPid(takeoverDecision.owner.state.pid);
      }
    }

    const preservedOwnerPids =
      ownership.kind === 'compatible' || (ownership.kind === 'conflict' && takeoverDecision.kind === 'ok')
        ? [ownership.owner.state.pid]
        : [];
    try {
      const orphanReapResult = await reapCurrentLifecycleDaemonOrphansBeforeStart({
        preservePids: preservedOwnerPids,
      });
      if (
        orphanReapResult.stoppedPids.length > 0
        || orphanReapResult.failedPids.length > 0
      ) {
        logger.debug('[DAEMON RUN] Lifecycle-scope daemon orphan reap complete', orphanReapResult);
      }
    } catch (error) {
      logger.warn('[DAEMON RUN] Lifecycle-scope daemon orphan reap failed', error);
    }

    const credentialsGate = await waitForInitialCredentials({
      isInteractive,
      waitForAuthEnabled,
      waitForAuthTimeoutMs,
      credentialsPath: configuration.privateKeyFile,
      refresh: () => reloadConfiguration(),
      readCredentials,
      acquireDaemonLock: acquireDaemonStartupLock,
      releaseDaemonLock,
      resolvesWhenShutdownRequested,
      logger,
      daemonLockHandle,
    });
    if (credentialsGate.action === 'exit') {
      process.exit(credentialsGate.exitCode);
    }
    if (credentialsGate.action === 'shutdown') {
      return;
    }
    daemonLockHandle = credentialsGate.daemonLockHandle;

    // Ensure auth and machine registration BEFORE we take the daemon lock.
    // This prevents stuck lock files when auth is interrupted or cannot proceed.
    const auth = await authAndSetupMachineIfNeeded();
    const credentials = auth.credentials;
    let machineId = auth.machineId;
    logger.debug('[DAEMON RUN] Auth and machine setup complete');

    const api = await ApiClient.create(credentials);
    const resolveCurrentConnectedServiceCredentialRevision = async (
      serviceId: ConnectedServiceId,
      profileId: string | null,
    ) => {
      if (!profileId) return null;
      const resolved = await resolveConnectedServiceCredentialsWithRevisions({
        credentials,
        api,
        bindings: [{ serviceId, profileId }],
      }).then((byServiceId) => byServiceId.get(serviceId) ?? null).catch(() => {
        logger.warn('[DAEMON RUN] Connected-service credential revision read-back failed', {
          serviceId, profileId, errorCode: 'credential_revision_read_failed',
        });
        return null;
      });
      return resolved?.revisionSemantics === 'revisioned'
        ? resolved.credentialRevision
        : null;
    };
    const resolveProviderQualifiedRuntimeAuthFailureSource = async (input: Readonly<{
      classification: ConnectedServiceRuntimeFailureClassification;
    }>) => {
      const serviceId = ConnectedServiceIdSchema.safeParse(input.classification.serviceId);
      const groupId = typeof input.classification.groupId === 'string'
        ? input.classification.groupId.trim()
        : '';
      if (!serviceId.success || !groupId) return input.classification;
      return await resolveRuntimeAuthFailureSourceProfile({
        classification: input.classification,
        getGroupMembers: async () => {
          const group = await api.getConnectedServiceAuthGroup({
            serviceId: serviceId.data,
            groupId,
          });
          return group?.members ?? null;
        },
        resolveProviderAccountIdentity: async (profileId) => {
          const resolved = await resolveConnectedServiceCredentialsWithRevisions({
            credentials,
            api,
            bindings: [{ serviceId: serviceId.data, profileId }],
          }).then((byServiceId) => byServiceId.get(serviceId.data) ?? null);
          return resolved ? readCredentialAccountIdentity(resolved.record) : null;
        },
      });
    };
    const preferredHost = await getPreferredHostName();
    const metadataForRegistration: MachineMetadata = { ...initialMachineMetadata, host: preferredHost };
    let preflightMachineRegistration: Awaited<ReturnType<typeof ensureMachineRegistered>> | null = null;

    const incumbent = await inspectDaemonRunningStateAndCleanupStaleState();
    const machinePreflightDecision = resolveStartDaemonMachinePreflightDecision({
      incumbent,
      runningDaemonVersionMatches: daemonInspectionMatchesInstalledHappyVersion(incumbent, { expectedMachineId: machineId }),
      startupSource,
    });
    if (machinePreflightDecision === 'stop_current_daemon') {
      logger.debug('[DAEMON RUN] Daemon version or machine identity mismatch detected, restarting daemon with current CLI version');
      await stopDaemon();
    } else if (machinePreflightDecision === 'skip_sync_preflight_for_self_restart') {
      logger.debug('[DAEMON RUN] Self-restart replacement detected matching daemon; skipping synchronous machine preflight and continuing takeover');
    } else if (machinePreflightDecision === 'run_sync_preflight') {
      if (incumbent.status === 'starting') {
        const failure = await getDaemonStartupOwnerVerificationFailure();
        if (failure) {
          process.stderr.write(failure.message + '\n');
          throw new Error(failure.message);
        }
      }
      preflightMachineRegistration = await ensureMachineRegistered({
        api,
        machineId,
        metadata: metadataForRegistration,
        caller: 'startDaemon preflight',
      });
      machineId = preflightMachineRegistration.machineId;
      if (preflightMachineRegistration.didRotateMachineId) {
        logger.debug('[DAEMON RUN] Same-version daemon matched a stale machine id, restarting daemon with recovered machine identity');
        await stopDaemon();
        preflightMachineRegistration = null;
      } else {
        logger.debug('[DAEMON RUN] Daemon version and machine identity match, keeping existing daemon');
        console.log('Daemon already running with matching version');
        process.exit(0);
      }
    }

    // Acquire exclusive local ownership before starting the daemon.
    if (!daemonLockHandle) {
      daemonLockHandle = await acquireDaemonStartupLock();
    }
    if (!daemonLockHandle) {
      logger.debug('[DAEMON RUN] Daemon lock file already held, another daemon is running');
      process.exit(0);
    }


    // Start caffeinate
    const caffeinateStarted = startCaffeinate();
    if (caffeinateStarted) {
      logger.debug('[DAEMON RUN] Sleep prevention enabled');
    }

    // FIX-1a (incident Jun-11 H-A): populate the in-memory account-settings snapshot at daemon
    // startup, best-effort. Without this, every `getActiveAccountSettingsSnapshot()` consumer
    // (switch continuity, resume prompts, materializers) ran against NULL settings until the
    // first spawn/settings-changed hint arrived — a common steady state under frequent daemon
    // restarts. Fail-open: a failure here only delays freshness; hint paths still refresh.
    // Startup steps that need the server run again on the machine connection's connected event
    // until they settle (a daemon can start before its server answers; see serverConnectedStartupSteps).
    const serverConnectedStartupSteps = createServerConnectedStartupSteps({
      logDebug: (message, data) => logger.debug(message, data),
    });
    void serverConnectedStartupSteps.runAtStartup({
      name: 'accountSettings',
      run: async (trigger) => {
        // On a connection, read the server even if the startup read fell back to the cache.
        await warmActiveAccountSettingsSnapshotBestEffort({
          credentials,
          ...(trigger === 'server_connected' ? { forceRefresh: true } : {}),
        });
        return getActiveAccountSettingsSnapshot()?.source === 'network' ? 'settled' : 'awaiting_server';
      },
    });

        // Setup state - key by PID
        const pidToTrackedSession = new Map<number, TrackedSession>();
        const pendingRunnerRestarts = createPendingRunnerRestarts();
        const claudeRefreshRestart = createClaudeRefreshRestartGate(pendingRunnerRestarts);
        const ownedRunnerGroupTails = new OwnedRunnerGroupTailCustody();
        const spawnResourceCleanupByPid = new Map<number, () => void>();
        const sessionAttachCleanupByPid = new Map<number, () => Promise<void>>();
      const connectedServicesMaterializationBaseDir = join(configuration.happyHomeDir, 'daemon', 'connected-services', 'materialized');
      let connectedServiceRefreshCoordinator: ConnectedServiceRefreshCoordinator | null = null;
      const prepareAuthGroupCandidateForSwitch = async (input: Readonly<{
        serviceId: ConnectedServiceId;
        groupId: string;
        profileId: string;
        reason: string;
      }>) => {
        const refreshService = connectedServiceRefreshCoordinator;
        if (!refreshService) {
          return {
            status: 'ineligible' as const,
            memberState: { credentialHealthStatus: 'refresh_failed_retryable' as const },
          };
        }
        return await prepareConnectedServiceAuthGroupCandidateForSwitch({
          serviceId: input.serviceId,
          profileId: input.profileId,
          reason: input.reason,
          refreshService,
        });
      };
      const validateConnectedServiceGroupMutationCurrentness =
        createConnectedServiceGroupMutationCurrentnessValidator({ api, credentials });
      let connectedServiceRefreshLoopHandle: Readonly<{
        stop: () => void;
        pause: () => void;
        resume: () => void;
        trigger?: () => void;
      }> | null = null;
      let connectedServiceQuotasCoordinator: ConnectedServiceQuotasCoordinator | null = null;
      let connectedServiceQuotaRuntime: ConnectedServiceQuotasCoordinator | null = null;
      const connectedServiceRuntimeRegistry = new ConnectedServiceRuntimeRegistry();
      const runtimeAuthAttemptAccountJournal = createRuntimeAuthAttemptAccountJoinJournal({
        filePath: configuration.connectedServiceRuntimeAuthAttemptAccountsFile,
      });
      // The journal is evidence, not control: a failed append is logged and never blocks recovery.
      const appendRuntimeAuthAttemptAccountEvent = (event: RuntimeAuthAttemptAccountJoinEvent): void => {
        void runtimeAuthAttemptAccountJournal.append(event).catch((error) => {
          logger.warn('[ConnectedServices] Runtime-auth attempt account journal append failed', {
            kind: event.kind, sessionId: event.sessionId, errorCode: 'runtime_auth_attempt_account_journal_append_failed',
            error: error instanceof Error ? error.message : String(error),
          });
        });
      };
      const connectedServiceRuntimeQuotaSnapshots = new ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore();
      let wakeParkedRecoveryAfterPoolSwitch: (input: Parameters<RuntimeAuthRecoveryScheduler['wakeAfterPoolSwitch']>[0]) => void = () => {};
      let onQuotaRecoveryObservation: NonNullable<Parameters<typeof createProviderAccountUsageStore>[0]>['onSnapshotAdvanced'];
      const providerAccountUsageStore = createProviderAccountUsageStore({
        onSnapshotAdvanced: (previous, current) => onQuotaRecoveryObservation?.(previous, current),
      });
      // per_session_softmax groups (spec A.3–A.5): this daemon's decision ledger and reservation leases.
      // Per-session events are debug diagnostics, except each decision's trace (spec A.2 step 7, T22),
      // which is the decision's record and is always written.
      const logPerSessionEvent = (event: string, detail: Record<string, unknown>) => {
        if (event === 'per_session_decision_trace') logger.infoFile(`[ConnectedServices] ${event}`, detail);
        else logger.debug(`[ConnectedServices] ${event}`, detail);
      };
      // One stale-quota refresher for spawn, switch-account and failover draws in this daemon (dedupes probes).
      const perSessionStaleQuotaRefresher = createPerSessionStaleQuotaRefresher({
        probe: async (probeInput) => await connectedServiceQuotasCoordinator?.probeGroupQuotaSnapshots(probeInput),
        logProbeFailure: (detail) => {
          logger.warn('[ConnectedServices] Per-session quota probe failed; drawing on the evidence it had', {
            serviceId: detail.serviceId, groupId: detail.groupId, profileIds: detail.profileIds,
            error: serializeAxiosErrorForLog(detail.cause),
          });
        },
      });
      // An account held by a usage limit that named no reset gets no turns, so nothing reads it; it is
      // read again every HELD_ACCOUNT_REREAD_PERIOD_MS, and released only when that read shows room.
      // Each hold change and each re-read is one structured line the account watch can show.
      const heldAccountRereader = createHeldAccountRereader({
        listGroups: async () => (await Promise.all(ConnectedServiceIdSchema.options
          .filter((serviceId) => isConnectedServicePerSessionPoolSupported(serviceId))
          .map(async (serviceId) => await api.listConnectedServiceAuthGroups({ serviceId })))).flat(),
        buildState: async (group) => buildPerSessionGroupSwitchState({
          group,
          accountUsageStore: providerAccountUsageStore,
          runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
          nowMs: Date.now(),
          // A hold is a usage limit, which neither member holds nor sign-in health decide.
          memberHolds: NO_CONNECTED_SERVICE_MEMBER_HOLDS,
          credentialHealth: { status: 'unreadable', cause: 'held_account_reread_reads_quota_only' },
        }),
        probe: async (probeInput) => connectedServiceQuotasCoordinator
          ? await connectedServiceQuotasCoordinator.probeGroupQuotaSnapshots(probeInput)
          : null,
        quotaFreshnessMs: resolvePositiveIntEnv(
          process.env.HAPPIER_CONNECTED_SERVICES_AUTH_GROUP_QUOTA_FRESHNESS_MS,
          5 * 60_000,
          { min: 1_000, max: 60 * 60_000 },
        ),
        nowMs: () => Date.now(),
        log: (event) => {
          if (event.event === 'held_account_reread_failed') {
            const { error } = event;
            logger.warn(`[ConnectedServices] ${event.event}`, {
              kind: error.kind, serviceId: error.serviceId, groupId: error.groupId, profileIds: error.profileIds,
              cause: serializeAxiosErrorForLog(error.cause),
            });
            return;
          }
          logger.infoFile(`[ConnectedServices] ${event.event}`, event);
        },
      });
      const heldAccountRereadTimer = setInterval(() => {
        if (isDaemonShutdownRequested()) return;
        void heldAccountRereader.rereadOnce().catch((error: unknown) => {
          logger.warn('[ConnectedServices] Held-account re-read failed; the next period reads again', serializeAxiosErrorForLog(error));
        });
      }, HELD_ACCOUNT_REREAD_PERIOD_MS);
      heldAccountRereadTimer.unref?.();
      // Per-session recovery state that outlives one failure call (refused decisions, pick turns).
      const perSessionFailoverDaemonState = new PerSessionFailoverDaemonState();
      // The stored record after every persistSessionConnectedServiceBindings call (its write, or the record it
      // found unchanged) becomes the daemon's own copy by the one newer-stamp rule, so its readers see a write
      // before the runner reports again. A session that has not reported yet has no copy: its runner's startup
      // merge reads the stored record, and the next renewal tick's commit finds it unchanged and mirrors it.
      const persistTrackedSessionBindings: typeof persistSessionConnectedServiceBindings = async (params) => {
        const result = await persistSessionConnectedServiceBindings(params);
        const committed = result.committed;
        if (committed) {
          for (const tracked of pidToTrackedSession.values()) {
            if (tracked.happySessionId !== params.sessionId || !tracked.happySessionMetadataFromLocalWebhook) continue;
            const existing = tracked.happySessionMetadataFromLocalWebhook;
            tracked.happySessionMetadataFromLocalWebhook = mergeReportedSessionMetadata(existing, {
              ...existing,
              connectedServices: committed.connectedServices as Metadata['connectedServices'],
              connectedServicesUpdatedAt: committed.connectedServicesUpdatedAt,
            });
          }
        }
        return result;
      };
      const perSessionAssignmentRuntime = new PerSessionAssignmentRuntime({
        refreshStaleQuota: perSessionStaleQuotaRefresher,
        ledger: new PerSessionAssignmentLedger(resolvePerSessionAssignmentLedgerPath(configuration.activeServerDir)),
        ownerMachineId: machineId,
        reservationApi: api.connectedServiceAssignmentReservations,
        nowMs: () => Date.now(),
        listLiveDecisions: () => collectPerSessionLiveDecisions(pidToTrackedSession.values()),
        listLiveSubjectIds: () => collectPerSessionLiveSubjectIds(pidToTrackedSession.values()),
        listProvedSharedConversions: () => collectPerSessionProvedSharedConversions(pidToTrackedSession.values()),
        readMemberSnapshotCapturedAtOrAfterMs: ({ serviceId, groupId, profileId, nowMs }) =>
          connectedServiceRuntimeQuotaSnapshots.readFreshCaptureAtOrAfterMs({ serviceId, groupId, profileId, nowMs }),
        // Retirement evidence for a recorded runner: dead/zombie, or a same-scheme fingerprint
        // mismatch proving PID reuse. Anything else keeps the decision's custody.
        probeRunnerPresence: async (runner) => classifySessionRunnerProcessPresence({
          runState: await readProcessRunState(runner.pid).catch(() => null),
          storedProcessCommandHash: null,
          storedProcessInstanceFingerprint: runner.processInstanceFingerprint ?? null,
          currentIdentity: { kind: 'unknown', ...(() => {
            const processInstanceFingerprint = readProcessInstanceFingerprintSync(runner.pid);
            return processInstanceFingerprint ? { processInstanceFingerprint } : {};
          })() },
        }) === 'absent' ? 'absent' : 'present',
        commitAdoptedBinding: async ({ sessionId, serviceId, groupId, decisionId, adoptedAtMs }) => {
          await persistTrackedSessionBindings({ credentials, sessionId, launchedAdoption: { serviceId, groupId, decisionId, adoptedAtMs } });
        },
        log: logPerSessionEvent,
      });
      // Revocation of a per-session member (spec A.4, T10): the affected session is moved through its
      // own classified-failure recovery (durable intent, FIFO lock, turn boundary). One request per
      // session and member; reconciliation replays and retries collapse onto it.
      let requestPerSessionMemberRevocationRecovery: ((revocation: ConnectedServicePerSessionMemberRevocation) => Promise<void>) | null = null;
      const perSessionMemberRevocationsInFlight = new Map<string, Promise<void>>();
      const revokePerSessionMember = async (revocation: ConnectedServicePerSessionMemberRevocation): Promise<void> => {
        const key = `${revocation.sessionId}\0${revocation.serviceId}\0${revocation.groupId}\0${revocation.profileId}`;
        const existing = perSessionMemberRevocationsInFlight.get(key);
        if (existing) return await existing;
        const request = requestPerSessionMemberRevocationRecovery;
        if (!request) throw new Error('per_session_member_revocation_unavailable');
        const pending = request(revocation).finally(() => perSessionMemberRevocationsInFlight.delete(key));
        perSessionMemberRevocationsInFlight.set(key, pending);
        return await pending;
      };
      const connectedServiceContinuationApplicationCorrelation =
        createConnectedServiceContinuationApplicationCorrelation<
          Readonly<{
            interruptedOriginId: string;
            resumePromptMode: SessionContinuationResumePromptModeV1;
            customResumePrompt: string | null;
            runtimeAuthRecovery?: RuntimeAuthRecoveryContinuationAdmission;
          }>
        >();
      const clearMemberRuntimeStateWithPositiveEvidenceForTarget = async (
        target: ConnectedServiceRuntimeTarget | null,
        evidence: ConnectedServiceAuthGroupPositiveEvidence,
      ): Promise<void> => {
        if (!target) return;
        const candidates = new Map<string, Readonly<{
          serviceId: ConnectedServiceId;
          groupId: string;
          profileId: string;
          generation: number;
        }>>();
        for (const active of target.activeBindings) {
          if (!active.groupId || active.generation === null) continue;
          candidates.set(`${active.serviceId}\0${active.groupId}\0${active.profileId}\0${active.generation}`, {
            serviceId: active.serviceId,
            groupId: active.groupId,
            profileId: active.profileId,
            generation: active.generation,
          });
        }
        for (const candidate of candidates.values()) {
          await persistMemberRuntimeStateWithPositiveEvidence({
            api,
            serviceId: candidate.serviceId,
            groupId: candidate.groupId,
            profileId: candidate.profileId,
            generation: candidate.generation,
            evidence,
            normalizePolicy: normalizeConnectedServiceAuthGroupPolicy,
          }).then((cleared) => {
            if (cleared) connectedServiceRuntimeQuotaSnapshots.recordMemberBlockersCleared(candidate);
          }).catch((error) => {
            logger.debug('[DAEMON RUN] Failed to clear connected-service member runtime-state with positive evidence', {
              serviceId: candidate.serviceId,
              groupId: candidate.groupId,
              profileId: candidate.profileId,
              evidenceKind: evidence.kind,
              error: serializeAxiosErrorForLog(error),
            });
          });
        }
      };
      const clearMemberRuntimeStateWithSuccessfulSpawnEvidence = (target: ConnectedServiceRuntimeTarget): void => {
        void clearMemberRuntimeStateWithPositiveEvidenceForTarget(
          target,
          { kind: 'successful_spawn', observedAtMs: Date.now() },
        );
      };
      let connectedServicesSubscriptionEnabled = false;
      const providerAccountUsagePersistence = createProviderAccountUsagePersistenceScheduler({
        isSubscriptionEnabled: () => connectedServicesSubscriptionEnabled,
        api,
        now: () => Date.now(),
        credentials,
        randomBytes: (length) => randomBytes(length),
        serverScope: configuration.serverUrl,
        accountScope: machineId,
      });
      const connectedServiceAuthGroupSwitchLeases = new InMemoryConnectedServiceAuthGroupSwitchLeaseRegistry();
      const connectedServiceRuntimeAuthSwitchAttempts = new ConnectedServiceRuntimeAuthSwitchAttemptTracker({
        nowMs: () => Date.now(),
        windowMs: resolvePositiveIntEnv(
          process.env.HAPPIER_CONNECTED_SERVICES_AUTH_GROUP_SWITCH_ATTEMPT_WINDOW_MS,
          10 * 60_000,
          { min: 1_000, max: 24 * 60 * 60_000 },
        ),
      });
      const connectedServiceSessionAuthSwitchLocks = new ConnectedServiceSessionAuthSwitchLockRegistry();
      const connectedServiceSessionAuthSwitchCore = createConnectedServiceSessionAuthSwitchCore({
        locks: connectedServiceSessionAuthSwitchLocks,
      });
      const inactiveUsageLimitRecoveryCheckOwner = createInactiveUsageLimitRecoveryCheckOwner();
      const inactiveUsageLimitRecoveryRunnerUnavailableRetryDelayMs = resolvePositiveIntEnv(
        process.env.HAPPIER_USAGE_LIMIT_RECOVERY_RUNNER_UNAVAILABLE_RETRY_DELAY_MS,
        60_000,
        { min: 1_000, max: 60 * 60_000 },
      );
      const inactiveUsageLimitRecoveryWakeCoalesceWindowMs = resolvePositiveIntEnv(
        process.env.HAPPIER_USAGE_LIMIT_RECOVERY_WAKE_COALESCE_WINDOW_MS,
        1_000,
        { min: 1, max: 60_000 },
      );
      const recordConnectedServiceRestartDiagnostic = (record: ConnectedServiceDaemonRestartDiagnosticRecord) => {
        logConnectedServiceDaemonRestartDiagnostic(record);
      };
      const inactiveUsageLimitRecoveryScheduler = new UsageLimitRecoveryScheduler({
        nowMs: () => Date.now(),
        store: createRecoveryIntentFileStore<SessionUsageLimitRecoveryV1>(join(
          configuration.activeServerDir,
          'connected-services',
          'inactive-usage-limit-recovery.json',
        )),
        recordRestartDiagnostic: recordConnectedServiceRestartDiagnostic,
        gate: createUsageLimitRecoveryWakeGate({
          nowMs: () => Date.now(),
          hasRunner: (sessionId) => inactiveUsageLimitRecoveryCheckOwner.hasRunner(sessionId),
          runnerUnavailableRetryDelayMs: inactiveUsageLimitRecoveryRunnerUnavailableRetryDelayMs,
          coalesceWindowMs: inactiveUsageLimitRecoveryWakeCoalesceWindowMs,
        }),
        recover: async (_intent, { sessionId }) => {
          if (!inactiveUsageLimitRecoveryCheckOwner.hasRunner(sessionId)) {
            return {
              status: 'wait',
              nextCheckAtMs: Date.now() + inactiveUsageLimitRecoveryRunnerUnavailableRetryDelayMs,
              lastProbeError: 'usage_limit_recovery_check_runner_unavailable',
            };
          }
          const result = await inactiveUsageLimitRecoveryCheckOwner.run(sessionId);
          return resolveInactiveUsageLimitRecoverySchedulerResult({
            result,
            nowMs: Date.now(),
            fallbackRetryDelayMs: 60_000,
          });
        },
      });
      const hydratedInactiveUsageLimitRecoveries = inactiveUsageLimitRecoveryScheduler.hydratePassive();
      if (hydratedInactiveUsageLimitRecoveries.length > 0) {
        logger.debug('[DAEMON RUN] Hydrated inactive usage-limit recovery intents', {
          count: hydratedInactiveUsageLimitRecoveries.length,
        });
      }
      let connectedServiceGroupDeletionAuthorityUnavailableLogged = false;
      const resolveConnectedServiceGroupDeletionAuthority = async ({ serviceId, groupId }: Readonly<{
        serviceId: ConnectedServiceId;
        groupId: string;
      }>): Promise<Readonly<{ status: 'exists' | 'deleted' | 'unknown' }>> => {
        try {
          const group = await api.getConnectedServiceAuthGroup({ serviceId, groupId });
          return group === null ? { status: 'deleted' } : { status: 'exists' };
        } catch (error) {
          if (!isConnectedServiceAuthGroupUnavailableError(error)) throw error;
          if (!connectedServiceGroupDeletionAuthorityUnavailableLogged) {
            connectedServiceGroupDeletionAuthorityUnavailableLogged = true;
            logger.debug('[DAEMON RUN] Connected-service auth group deletion authority unavailable; skipping group-home deletion until server support is confirmed', error);
          }
          return { status: 'unknown' };
        }
      };
      const connectedServiceGroupHomeCleanupScheduler = new ConnectedServiceGroupHomeCleanupScheduler({
        activeServerDir: configuration.activeServerDir,
        runtimeRegistry: connectedServiceRuntimeRegistry,
        hasLiveTarget: ({ serviceId, groupId, agentId }) => getCurrentChildren().some((tracked) => {
          const trackedAgentId = resolveTrackedSessionCatalogAgentId(tracked);
          if (trackedAgentId !== agentId) return false;
          return hasTrackedConnectedServiceGroupBinding({
            tracked,
            serviceId,
            groupId,
          });
        }),
        resolveGroupDeletionAuthority: resolveConnectedServiceGroupDeletionAuthority,
      });
      const connectedServiceMaterializedHomeCleanupScheduler = new ConnectedServiceMaterializedHomeCleanupScheduler({
        baseDir: connectedServicesMaterializationBaseDir,
        runtimeRegistry: connectedServiceRuntimeRegistry,
        nowMs: () => Date.now(),
        rootTtlMs: resolvePositiveIntEnv(
          process.env.HAPPIER_CONNECTED_SERVICES_MATERIALIZED_HOME_TTL_MS,
          30 * 24 * 60 * 60_000,
          { min: 60_000, max: 365 * 24 * 60 * 60_000 },
        ),
        attemptsTtlMs: resolvePositiveIntEnv(
          process.env.HAPPIER_CONNECTED_SERVICES_MATERIALIZED_ATTEMPTS_TTL_MS,
          60 * 60_000,
          { min: 60_000, max: 7 * 24 * 60 * 60_000 },
        ),
        hasLiveTarget: ({ materializationIdentityId, agentId }) => getCurrentChildren().some((tracked) => {
          const trackedAgentId = resolveTrackedSessionCatalogAgentId(tracked);
          if (trackedAgentId !== agentId) return false;
          return readTrackedConnectedServiceMaterializationIdentityId(tracked) === materializationIdentityId;
        }),
        listRetainedIdentityIds: async () =>
          await listRetainedConnectedServiceMaterializationIdentityIds({ credentials, baseDir: connectedServicesMaterializationBaseDir }),
      });
      const connectedServiceQuotaActivationAbort = new AbortController();
      void resolvesWhenShutdownRequested.then(() => connectedServiceQuotaActivationAbort.abort());
      let connectedServiceQuotasLoopHandle: ConnectedServiceQuotasLoopHandle | null = null;
      let connectedServiceMaterializedHomeCleanupLoopHandle: Readonly<{
        stop: () => void;
        trigger: () => void;
      }> | null = null;
      let logRetentionLoopHandle: LogRetentionLoopHandle | null = null;
      let daemonServerWorkOnline = true;
      const daemonServerWorkScheduler: DaemonServerWorkScheduler = createDaemonServerWorkScheduler({
        budget: createDaemonServerWorkBudget({
          maxConcurrentWrites: resolvePositiveIntEnv(
            process.env.HAPPIER_DAEMON_SERVER_WORK_MAX_CONCURRENT_WRITES,
            1,
            { min: 1, max: 8 },
          ),
        }),
        gate: () => daemonServerWorkOnline
          ? { status: 'open' }
          : { status: 'deferred', reason: 'offline' },
        logger,
      });
      let apiMachineForSessions: ApiMachineClient | null = null;
      let automationWorker: AutomationWorkerHandle | null = null;
      let memoryWorker: MemoryWorkerHandle | null = null;
      let cliUpdateMetadataPublisher: CliUpdateMetadataPublisher | null = null;
      let apiMachine: ApiMachineClient | null = null;
      const providerAccountSettings = createProviderAccountSettingsController({
        scopeKey: resolveAccountSettingsScopeKey(credentials),
        processEnv: process.env,
        activeServerDir: configuration.activeServerDir,
        apiMachine: {
          updateDaemonState: async (updater) => {
            if (apiMachine && daemonServerWorkOnline) await apiMachine.updateDaemonState(updater);
          },
        },
        onError: (error) => logger.warn('[DAEMON RUN] Failed to apply provider account settings', error),
      });
      void providerAccountSettings.refresh().catch((error) => {
        logger.warn('[DAEMON RUN] Failed to apply provider account settings at startup', error);
      });
      const eventLoopStallMonitor = createDaemonEventLoopStallMonitor({
        getActiveRpcOperations: () => apiMachineForSessions?.getActiveRpcHandlerExecutions() ?? [],
        warn: (message, data) => logger.warn(message, data),
      });
      eventLoopStallMonitor.start();
	      let machineConnectionStateCleanup: (() => void) | null = null;
        let localServerStormCleanup: (() => void) | null = null;
	      let shutdownInitiated = false;
	      let connectedServiceQuotaProducersQuiesced = false;
	      let daemonConnectivityCoordinator: ReturnType<typeof createDaemonConnectivityCoordinator> | null = null;

        // Session spawning awaiter system
            const pidToAwaiter = new Map<number, (session: TrackedSession) => void>();
            const pidToSpawnResultResolver = new Map<number, (result: SpawnSessionResult) => void>();
            const pidToSpawnWebhookTimeout = new Map<number, NodeJS.Timeout>();
            const spawnConcurrencyGate = createSpawnConcurrencyGate(
              resolvePositiveIntEnv(process.env.HAPPIER_DAEMON_MAX_CONCURRENT_SPAWNS, 0, { min: 0, max: 64 }),
            );

        const resolveAcceptedExistingSessionStartup = async (
          sessionId: string,
          options: SpawnSessionOptions,
          acceptanceHooks: SpawnSessionRunnerAcceptanceHooks | undefined,
        ): Promise<SpawnSessionResult | null> => {
          const isPendingDaemonChild = (tracked: TrackedSession): boolean =>
            tracked.startedBy === 'daemon'
            && pidToTrackedSession.get(tracked.pid) === tracked
            && pidToAwaiter.has(tracked.pid)
            && tracked.reportMarkerCustody?.retiring !== true;
          const matchesSession = (tracked: TrackedSession): boolean =>
            tracked.happySessionId?.trim() === sessionId
            || tracked.spawnOptions?.existingSessionId?.trim() === sessionId;
          const resolveTrackedStartup = async (): Promise<SpawnSessionResult | null> => {
            for (const tracked of pidToTrackedSession.values()) {
              if (!isPendingDaemonChild(tracked) || !matchesSession(tracked) || tracked.stopRequestedAtMs !== undefined) continue;
              const presence = await classifyTrackedSessionRunnerPresence({ tracked });
              // OS reads can overlap webhook completion, retirement or wrapper promotion.
              if (presence !== 'present') continue;
              const refusal = await validateExistingRunnerWorkspace(options, tracked);
              if (!isPendingDaemonChild(tracked) || !matchesSession(tracked) || tracked.stopRequestedAtMs !== undefined) continue;
              if (refusal) return refusal;
              if (acceptanceHooks?.onBeforeExistingRunnerAccepted) {
                const acceptance = await acceptExistingRunner(sessionId, tracked, acceptanceHooks.onBeforeExistingRunnerAccepted);
                if (acceptance.type === 'error') return acceptance;
              }
              return {
                type: 'success',
                sessionId,
                runnerAcceptance: resolveExistingRunnerAcceptance({
                  requestedSpawnNonce: options.spawnNonce,
                  trackedSpawnNonces: [tracked.spawnOptions?.spawnNonce],
                }),
              };
            }
            return null;
          };
          const knownStartup = await resolveTrackedStartup();
          if (knownStartup) return knownStartup;
          const isUnboundFreshChild = (tracked: TrackedSession): boolean =>
            isPendingDaemonChild(tracked)
            && !tracked.spawnOptions?.existingSessionId?.trim()
            && (!tracked.happySessionId?.trim() || /^PID-\d+$/.test(tracked.happySessionId.trim()));
          if (!Array.from(pidToTrackedSession.values()).some(isUnboundFreshChild)) return null;
          const knownPresence = await probeSessionRunnerPresence({ sessionId, trackedSessions: pidToTrackedSession.values() });
          if (knownPresence.state !== 'runner_absent') return null;

          // A session row can be published before its creating child receives the ID,
          // claims its runner lock and reports the webhook. Resolve only that fresh-child
          // gap through the existing metadata/encryption owner; never wait on unrelated children.
          const attachContext = await resolveExistingSessionAttachContext({
            token: credentials.token,
            credentials,
            sessionId,
            backendTarget: options.backendTarget ?? { kind: 'builtInAgent', agentId: resolveCatalogAgentId(null) },
          });
          if (!attachContext.ok) {
            logger.warn('[DAEMON RUN] Unable to verify a pending fresh session owner', { sessionId, reason: attachContext.reason });
            return mapExistingSessionAttachFailureToSpawnError(attachContext.reason);
          }
          const metadata = attachContext.metadata;
          const pid = metadata?.hostPid;
          if (!metadata || metadata.machineId !== machineId || metadata.startedBy !== 'daemon'
            || (metadata.happyHomeDir && metadata.happyHomeDir !== configuration.happyHomeDir)
            || typeof pid !== 'number' || !Number.isSafeInteger(pid) || pid <= 0) return null;
          const terminal = SessionTerminalMetadataSchema.safeParse(metadata.terminal);
          const tracked = await correlateTrackedSessionReport({
            pidToTrackedSession,
            pidToAwaiter,
            pid,
            metadata: { startedBy: 'daemon', ...(terminal.success ? { terminal: terminal.data } : {}) },
          });
          if (!tracked || !isUnboundFreshChild(tracked)) return null;
          // The row's PID can outlive its process. Verify the creating runner's generation,
          // not a wrapper's generation, before binding an otherwise unknown Session id.
          const expectedFingerprint = readNonEmptyMetadataString(metadata.hostProcessInstanceFingerprint);
          const currentFingerprint = readProcessInstanceFingerprintSync(pid);
          if (!expectedFingerprint || !currentFingerprint) {
            logger.warn('[DAEMON RUN] Refusing unproven fresh session ownership', { sessionId, pid });
            return {
              type: 'error',
              errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
              errorMessage: 'The existing session runtime could not be verified. Retry resume after its startup completes.',
            };
          }
          if (!processInstanceFingerprintMatches(expectedFingerprint, currentFingerprint)) return null;
          adoptReportedSessionRunnerIdentity(tracked, pid, currentFingerprint);
          const presence = await classifyTrackedSessionRunnerPresence({ tracked });
          if (presence === 'absent' || !isUnboundFreshChild(tracked)) return null;
          // Identity is learned here; readiness, marker promotion and acceptance completion
          // still belong to the webhook. Unknown/stopped owners go through normal fencing.
          registerRunner(sessionId);
          adoptReportedHappySessionId(tracked, sessionId);
          return await resolveTrackedStartup();
        };

        const spawnRecentSuccessTtlMs = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SPAWN_RECENT_SUCCESS_TTL_MS,
          2000,
          { min: 0, max: 60_000 },
        );
        const spawnRequestCoalescer = createSpawnRequestCoalescer({
          recentSuccessTtlMs: spawnRecentSuccessTtlMs,
        });
        const acceptedSpawnNonceTtlMs = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SPAWN_ACCEPTED_NONCE_TTL_MS,
          15 * 60_000,
          { min: 1000, max: 60 * 60_000 },
        );
        const daemonSpawnAttemptRegistry = createDaemonSpawnAttemptRegistry({
          ttlMs: acceptedSpawnNonceTtlMs,
        });
        // An exception to the 60 s floor (TIMEOUT_FLOOR_MS), as DEFAULT_DAEMON_SHUTDOWN_SPAWN_DRAIN_GRACE_MS in
        // controlClient.ts: the grace in-flight spawns get when the daemon stops.
        // Eric, 2026-12-10 07:54 PST (TO0, TO1): "Let's go with the recommendations for each. So you don't need to blindly raise everything to 60 seconds. As you point out, some things should be other than that."
        const shutdownSpawnDrainGraceMs = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SHUTDOWN_SPAWN_DRAIN_GRACE_MS,
          10_000,
          { min: 0, max: 120_000 },
        );
        const shutdownSpawnDrainPollMs = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SHUTDOWN_SPAWN_DRAIN_POLL_MS,
          100,
          { min: 10, max: 5_000 },
        );

	        let beforeShutdownOnce: Promise<void> | null = null;
	        const quiesceConnectedServiceQuotaProducersForShutdown = async (): Promise<void> => {
	          connectedServiceQuotaProducersQuiesced = true;
            connectedServiceQuotaActivationAbort.abort();
	          if (!connectedServiceQuotasLoopHandle) return;
	          connectedServiceQuotasLoopHandle.pause();
	          await connectedServiceQuotasLoopHandle.stop();
	          connectedServiceQuotasLoopHandle = null;
	        };
        // The three 2 s shutdown flushes below are an exception to the 60 s floor (TIMEOUT_FLOOR_MS): each bounds how long
        // a deliberate shutdown waits to write pending state, and logs what did not drain.
        // Eric, 2026-12-10 07:54 PST (TO0, TO1): "Let's go with the recommendations for each. So you don't need to blindly raise everything to 60 seconds. As you point out, some things should be other than that."
	        const flushConnectedServiceQuotaPersistenceForShutdown = async (): Promise<void> => {
	          const result = await connectedServiceQuotaRuntime?.flushInBandQuotaPersistence(2_000);
          if (!result?.timedOut) return;
          logger.warn('[DAEMON RUN] Connected-service quota persistence did not drain before shutdown', result);
        };
        const flushProviderAccountUsagePersistenceForShutdown = async (): Promise<void> => {
          const result = await providerAccountUsagePersistence.flush(2_000);
          if (!result || typeof result !== 'object' || !('timedOut' in result) || result.timedOut !== true) return;
          logger.warn('[DAEMON RUN] Provider account usage persistence did not drain before shutdown', result);
        };
        const flushDaemonServerWorkForShutdown = async (): Promise<void> => {
          const result = await daemonServerWorkScheduler.flushAll(2_000);
          if (!result.timedOut) return;
          logger.warn('[DAEMON RUN] Daemon server work did not drain before shutdown', result);
        };
        const beforeShutdown = async (): Promise<void> => {
	          if (beforeShutdownOnce) return await beforeShutdownOnce;
	          beforeShutdownOnce = (async () => {
	            await quiesceConnectedServiceQuotaProducersForShutdown();
	            await flushConnectedServiceQuotaPersistenceForShutdown();
            await flushProviderAccountUsagePersistenceForShutdown();
	            await flushDaemonServerWorkForShutdown();
            const initialInFlightSpawns = pidToAwaiter.size;
            // A signalled planned restart has stopped its runner; let its replacement spawn within
            // the same drain budget instead of exiting with the session left without a runner.
            const hasPendingRunnerRestarts = () => sessionRunnerRestartCompletionWaiters.hasPending();
            const hasPendingRpcRequests = apiMachineForSessions !== null;
            if (initialInFlightSpawns === 0 && !hasPendingRunnerRestarts() && !hasPendingRpcRequests) return;

            logger.debug('[DAEMON RUN] Shutdown requested with in-flight work; deferring shutdown', {
              inFlightSpawns: initialInFlightSpawns,
              pendingRunnerRestarts: hasPendingRunnerRestarts(),
              pendingRpcDrainEnabled: hasPendingRpcRequests,
              graceMs: shutdownSpawnDrainGraceMs,
              pollMs: shutdownSpawnDrainPollMs,
            });

            const start = Date.now();
            while (
              (pidToAwaiter.size > 0 || hasPendingRunnerRestarts())
              && Date.now() - start < shutdownSpawnDrainGraceMs
            ) {
              // eslint-disable-next-line no-await-in-loop
              await new Promise((resolve) => setTimeout(resolve, shutdownSpawnDrainPollMs));
            }

            const remaining = pidToAwaiter.size;
            if (remaining === 0) {
              logger.debug('[DAEMON RUN] In-flight spawn(s) drained; checking pending RPC requests');
            } else {
              const errorMessage = `Daemon shutting down while ${remaining} spawn(s) still awaiting session webhook.`;
              logger.warn('[DAEMON RUN] In-flight spawn(s) did not drain before shutdown; aborting spawn(s)', {
                inFlight: remaining,
                graceMs: shutdownSpawnDrainGraceMs,
              });

              for (const timeout of pidToSpawnWebhookTimeout.values()) {
                clearTimeout(timeout);
              }

              for (const resolveSpawnResult of pidToSpawnResultResolver.values()) {
                resolveSpawnResult({
                  type: 'error',
                  errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
                  errorMessage,
                });
              }

              pidToAwaiter.clear();
              pidToSpawnResultResolver.clear();
              pidToSpawnWebhookTimeout.clear();
            }

            if (!apiMachineForSessions) return;

            const elapsedMs = Date.now() - start;
            const remainingRpcGraceMs = Math.max(0, shutdownSpawnDrainGraceMs - elapsedMs);
            if (remainingRpcGraceMs === 0) {
              logger.warn('[DAEMON RUN] No shutdown grace budget left to drain pending RPC requests');
              return;
            }

            let rpcRequestsDrained = false;
            const timeoutHandle = setTimeout(() => {
              if (!rpcRequestsDrained) {
                logger.warn('[DAEMON RUN] Pending RPC requests did not drain before shutdown', {
                  graceMs: remainingRpcGraceMs,
                });
              }
            }, remainingRpcGraceMs);

            try {
              await Promise.race([
                apiMachineForSessions.awaitPendingRpcRequests().then(() => {
                  rpcRequestsDrained = true;
                }),
                new Promise<void>((resolve) => setTimeout(resolve, remainingRpcGraceMs)),
              ]);
            } finally {
              clearTimeout(timeoutHandle);
            }

            if (rpcRequestsDrained) {
              logger.debug('[DAEMON RUN] Pending RPC requests drained; proceeding with shutdown');
            }

            await flushConnectedServiceQuotaPersistenceForShutdown();
            await flushDaemonServerWorkForShutdown();
          })();
          return await beforeShutdownOnce;
        };

        const isSessionRunnerActive = async (sessionIdRaw: string): Promise<boolean> => {
          return await isSessionRunnerActiveInDaemon({
            sessionId: sessionIdRaw,
            trackedSessions: pidToTrackedSession.values(),
          });
        };
        const probeSessionRunnerServiceability = async (sessionIdRaw: string): Promise<SessionRunnerServiceabilityProbe> => {
          const probe = await probeSessionRunnerServiceabilityInDaemon({
            sessionId: sessionIdRaw,
            trackedSessions: pidToTrackedSession.values(),
            localMachineId: machineId,
            probeCapability: async () => await probePendingQueueServiceability({
              sessionId: sessionIdRaw,
              credentials,
              isShutdownRequested: () => shutdownInitiated,
            }),
          });
          if (probe.state !== 'runner_absent') return probe;
          // No runner is present, but the previous runner's owned group may have outlived its root:
          // while the root's record is still tracked (its exit lifecycle running, or failed) and after.
          const trackedGroupLeaderPids = Array.from(pidToTrackedSession.values())
            .filter((tracked) => trackedSessionMatchesSessionIdInDaemon(tracked, sessionIdRaw.trim()))
            .map(readTrackedOwnedRunnerProcessGroupLeaderPid)
            .filter((pid): pid is number => pid !== null);
          const unresolved = await ownedRunnerGroupTails.reconcileSession(sessionIdRaw, trackedGroupLeaderPids, {
            timeoutMs: OWNED_RUNNER_GROUP_TAIL_RECONCILE_TIMEOUT_MS,
            pollIntervalMs: OWNED_RUNNER_GROUP_TAIL_RECONCILE_POLL_MS,
          });
          if (!unresolved) return probe;
          logger.warn('[DAEMON RUN] Session runner is absent but its previous process group still has members; refusing to treat it as absent', unresolved);
          return { state: 'runner_unknown', reason: 'owned_runner_group_tail_unresolved' };
        };
        const publishSessionRunnerControlServiceability = async (
          sessionId: string,
          probe: SessionRunnerServiceabilityProbe,
        ): Promise<boolean> => {
          try {
            const observedAt = nextTerminalControlServiceabilityObservation();
            const attachment = await readTerminalAttachmentInfo({
              happyHomeDir: configuration.happyHomeDir,
              sessionId,
            });
            if (!attachment || attachment.version === 1) return false;
            const evidence = resolveRunnerTerminalControlServiceabilityEvidence({
              probe,
              attachmentId: attachment.attachmentId,
              observedAt,
            });
            if (!evidence) return false;
            return await publishTerminalControlServiceability({
              credentials,
              happyHomeDir: configuration.happyHomeDir,
              sessionId,
              ...evidence,
            });
          } catch (error) {
            logger.debug('[DAEMON RUN] Failed to publish resume target terminal control serviceability', {
              sessionId,
              error: serializeAxiosErrorForLog(error),
            });
            return false;
          }
        };
        const publishTrackedTerminalControlServiceability = async (tracked: TrackedSession): Promise<void> => {
          await publishReportedTerminalControlServiceability({
            tracked,
            readTerminalAttachmentInfo: async (sessionId) => await readTerminalAttachmentInfo({
              happyHomeDir: configuration.happyHomeDir,
              sessionId,
            }),
            probeSessionRunnerServiceability,
            publishSessionRunnerControlServiceability,
          });
        };
        const stopSessionInFlightBySessionId = new Map<string, Readonly<{
          intent: DaemonSessionStopIntent['kind'];
          operation: Promise<StopSessionResult>;
        }>>();
        const acceptExistingRunner = async (
          sessionId: string,
          tracked: TrackedSession | undefined,
          accept: NonNullable<SpawnSessionRunnerAcceptanceHooks['onBeforeExistingRunnerAccepted']>,
        ): Promise<
          { type: 'accepted'; tracked: TrackedSession | undefined } | Extract<SpawnSessionResult, { type: 'error' }>
        > => {
          const failure = await runRunnerAcceptanceHook(accept);
          if (failure) return failure;

          // The acceptance effect can outlast the runner. Confirm the same owner
          // so an explicit Stop during takeover cannot be reported as a successful resume.
          const runner = tracked && readTrackedSessionRunner(tracked);
          const present = tracked
            ? await classifyTrackedSessionRunnerPresence({ tracked }) === 'present'
            : await isSessionRunnerActive(sessionId);
          let current = tracked;
          if (tracked && runner && pidToTrackedSession.get(tracked.pid) !== tracked) {
            // The exit owner transfers the authenticated report's custody on launcher promotion.
            const promoted = pidToTrackedSession.get(runner.pid);
            current = runner.pid !== tracked.pid && tracked.reportMarkerCustody
              && promoted?.reportMarkerCustody === tracked.reportMarkerCustody ? promoted : undefined;
          }
          const stillOwnsRunner = !tracked || (
            current && runner && isTrackedSessionRunnerCurrent(current, runner)
            && current.stopRequestedAtMs === undefined
            && current.reportMarkerCustody?.retiring !== true
          );
          if (present && stillOwnsRunner && !stopSessionInFlightBySessionId.has(sessionId)) {
            return { type: 'accepted', tracked: current };
          }
          return {
            type: 'error',
            errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
            errorMessage: 'The existing session runner stopped during takeover. Retry takeover to continue.',
          };
        };
        const completedStopSessionIds = new Set<string>();
        const physicallyRetiredTerminalAttachmentIdBySessionId = new Map<string, string>();
        let terminalHostAdaptersPromise: ReturnType<typeof createDefaultTerminalHostRegistry> | null = null;
        const loadTerminalHostAdapters = async () => await (
          terminalHostAdaptersPromise ??= createDefaultTerminalHostRegistry({ forExistingAttachments: true })
        );
        const retireTerminalControlServiceabilityForCurrentAccount = async (
          input: Omit<Parameters<typeof retireExactTerminalControlServiceability>[0], 'credentials'>,
        ) => await retireExactTerminalControlServiceability({ credentials, ...input });
        const retireTerminalControlServiceabilityForAttachment = async (
          { sessionId, attachmentInfo }: Readonly<{ sessionId: string; attachmentInfo: ExactTerminalAttachmentInfo }>,
        ) => await retireTerminalControlServiceabilityForCurrentAccount({
          sessionId,
          attachmentId: attachmentInfo.attachmentId,
          terminalMode: attachmentInfo.terminal.mode ?? attachmentInfo.handle.kind,
        });
        const stopSessionCore = createStopSession({
          pidToTrackedSession,
          loadTerminalHostAdapters,
          recoverStrandedTerminalControlServiceability: async ({ sessionId, expectedAttachment }) => await recoverStrandedTerminalControlServiceability({
            credentials,
            currentMachineId: machineId,
            happyHomeDir: configuration.happyHomeDir,
            sessionId,
            ...(expectedAttachment ? { expectedAttachment } : {}),
            loadTerminalHostAdapters,
            retireExactTerminalControlServiceability: retireTerminalControlServiceabilityForCurrentAccount,
          }),
          onExactTerminalAttachmentRetired: async (input) => {
            physicallyRetiredTerminalAttachmentIdBySessionId.set(input.sessionId, input.attachmentInfo.attachmentId);
            await notifyTerminalAttachmentRetiredThroughCatalog(input);
          },
          retireExactTerminalControlServiceability: retireTerminalControlServiceabilityForAttachment,
          areTrackedRunnersExited: async ({ trackedPids }) => await waitForTrackedSessionRunnersExit({
            pidToTrackedSession,
            trackedPids,
            timeoutMs: 0,
            pollIntervalMs: 0,
            onExitObserved: (pid, exit) => onChildExited(pid, exit),
          }),
          waitForTrackedRunnersExit: async ({ sessionId, trackedPids }) => {
            const exited = await waitForExistingSessionExitIfStopRequested({
              sessionId,
              pidToTrackedSession,
              timeoutMs: configuration.daemonStopSessionWaitForExitMs,
              pollIntervalMs: configuration.daemonStopSessionWaitForExitPollIntervalMs,
              trackedPids,
              onExitObserved: (pid, exit) => onChildExited(pid, exit),
            });
            return exited && trackedPids.every((pid) => !pidToTrackedSession.has(pid));
          },
        });

        // Helper functions
        const getCurrentChildren = () => Array.from(pidToTrackedSession.values());
        // Single switch-outcome surfacing choke point: every applied connected-service account
        // switch (pre-turn/preemptive, automatic group-apply, recovery, manual, quota-driven) routes
        // here so the transcript switch event and the user notification can never drift apart again.
        // Reason-aware suppression (manual + background reasons) is owned by the committer/dispatcher.
        const surfaceConnectedServiceAccountSwitchOutcomeForSession = (
          input: Readonly<{ sessionId: string; event: unknown }>,
        ): void => {
          surfaceConnectedServiceAccountSwitchOutcome(
            {
              credentials,
              runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
              listConnectedServiceProfiles: api.listConnectedServiceProfiles.bind(api),
              getConnectedServiceAuthGroup: api.getConnectedServiceAuthGroup.bind(api),
              expoPushSender: api.push(),
              getActiveAccountSettingsSnapshot,
              resolveSessionNotificationTitle: (sessionId) =>
                resolveTrackedSessionNotificationTitle(
                  getCurrentChildren().find((child) => child.happySessionId === sessionId) ?? null,
                ),
              nowMs: () => Date.now(),
              dedupeWindowMs: resolvePositiveIntEnv(
                process.env.HAPPIER_CONNECTED_SERVICES_ACCOUNT_SWITCH_NOTIFICATION_DEDUPE_MS,
                60_000,
                { min: 0, max: 24 * 60 * 60_000 },
              ),
              logDebug: (message, error) => logger.debug(message, error),
            },
            input,
          );
        };
        const resolvePersistedConnectedServiceMetadataForTrackedSession = async (
          tracked: Pick<TrackedSession, 'happySessionMetadataFromLocalWebhook' | 'spawnOptions'>,
          sessionId: string,
        ): Promise<Record<string, unknown> | null> => {
          const agentId = resolveTrackedSessionCatalogAgentIdFromMetadataSource(tracked);
          return await resolvePersistedConnectedServiceSwitchSessionMetadata({
            credentials,
            sessionId,
            agentId,
          });
        };
        let connectedServiceAuthGroupGenerationConsumer: ConnectedServiceAuthGroupGenerationConsumer | null = null;
        let connectedServiceGenerationReconciliationTail = Promise.resolve();
        let latestConnectedServiceProjectionSnapshot: ConnectedServiceProjectionSnapshot | null = null;
        const resolveProjectedCredentialHealth = (serviceId: ConnectedServiceId, profileId: string) =>
          latestConnectedServiceProjectionSnapshot?.resolveCredentialHealth(serviceId, profileId) ?? { kind: 'unknown' as const };
        let connectedServiceProjectionReconciliationBaseline: ConnectedServiceProjectionSnapshot | null = null;
        let connectedServiceProjectionEpoch = 0;
        const lastReconciledProjectionEpochByRuntimeTarget = new WeakMap<ConnectedServiceRuntimeTarget, number>();
        // Profile-fetch owner for forced runtime-target registration reconciliation (startup readiness,
        // runtime-auth recovery): one active GET and one queued follow-up. A caller that arrives while
        // a GET is in flight does not take that GET's answer (it was requested before the caller, e.g.
        // before a credential rotation or group switch the caller must observe); it shares the single
        // queued follow-up GET, which starts after the in-flight one settles and therefore after the
        // caller. Forced GETs publish to `latestConnectedServiceProjectionSnapshot` in order relative to
        // each other. Other profile GETs, such as ApiMachineClient's projection-change notification
        // fetch, are not owned here: they can overlap these, and the notification path can replace
        // `latestConnectedServiceProjectionSnapshot` before a forced caller reads it.
        const accountProfileProjectionSnapshotFetches = createKeyedFollowUpRuns<
          'account_profile',
          null,
          ConnectedServiceProjectionSnapshot
        >({
          run: async () => {
            const profile = await fetchAccountProfile({ token: credentials.token });
            const snapshot = parseConnectedServiceProjectionSnapshot({
              connectedServicesV2: profile.connectedServicesV2,
              connectedServiceCredentialRevisionsV1: profile.connectedServiceCredentialRevisionsV1,
            });
            latestConnectedServiceProjectionSnapshot = snapshot;
            return snapshot;
          },
        });
        const fetchConnectedServiceProjectionSnapshot = async (): Promise<ConnectedServiceProjectionSnapshot> => (
          await accountProfileProjectionSnapshotFetches.request('account_profile', null, {
            requireStartAfterRequest: true,
          })
        );
        const stampConnectedServiceRuntimeTargetReconciliationEpoch = (
          registration: ConnectedServiceRuntimeTargetRegistration,
          epoch: number,
        ): void => {
          const target = connectedServiceRuntimeRegistry.getCurrentTargetForRegistration(registration);
          if (target) lastReconciledProjectionEpochByRuntimeTarget.set(target, epoch);
        };
        const resolveRuntimeGenerationApplicationProofs = createRuntimeGenerationApplicationProofResolver({
          resolveLifecycleDescriptor: resolveConnectedServiceCredentialLifecycleDescriptor,
          getCurrentGroup: async (group) => await api.getConnectedServiceAuthGroup(group),
        });
        const isCurrentRuntimeGenerationApplicationProofBinding = (
          registration: ConnectedServiceRuntimeTargetRegistration,
          binding: RuntimeGenerationApplicationProofTarget['activeBindings'][number],
          isReconciliationCurrent: () => boolean = () => true,
        ): boolean => isReconciliationCurrent()
          && connectedServiceRuntimeRegistry.isCurrentTargetRegistration(registration)
          && registration.target.activeBindings.some((candidate) => candidate === binding);
        const reconcileConnectedServiceRuntimeTargetRegistrationNow = async (
          registration: ConnectedServiceRuntimeTargetRegistration,
          snapshot: ConnectedServiceProjectionSnapshot,
          signal?: AbortSignal,
        ): Promise<void> => {
          // Run pool truth must never be addressed to the parent session's auth consumer.
          if (registration.key.kind === 'execution_run') return;
          const consumer = connectedServiceAuthGroupGenerationConsumer;
          const target = connectedServiceRuntimeRegistry.getCurrentTargetForRegistration(registration);
          if (!consumer || !target) return;
          const currentRegistration = { ...registration, target };
          const reconciliationEpoch = connectedServiceProjectionEpoch;
          if (lastReconciledProjectionEpochByRuntimeTarget.get(target) === reconciliationEpoch) return;
          const isCurrent = () => connectedServiceRuntimeRegistry.isCurrentTargetRegistration(currentRegistration);
          const providerAdoptedTargets = target.activeBindings.some((binding) => binding.groupId !== null)
            ? await resolveRuntimeGenerationApplicationProofs(target, {
              isCurrent: (binding) => isCurrentRuntimeGenerationApplicationProofBinding(currentRegistration, binding),
            })
            : [];
          if (!isCurrent()) return;
          await reconcileConnectedServiceAuthGroupGenerationForRuntimeTarget({
            target,
            providerAdoptedTargets,
            consumer,
            listCurrentGroups: async (serviceId) => snapshot.groups.filter((group) => group.serviceId === serviceId),
            resolveCredentialRevision: snapshot.resolveCredentialRevision,
            resolveCredentialBoundary: snapshot.resolveCredentialBoundary,
            executionAuthority: 'passive_projection',
            isCurrent,
            ...(signal ? { signal } : {}),
          });
          if (!isCurrent()) return;
          await reconcileConnectedServicePerSessionMemberRevocationForRuntimeTarget({
            target,
            isGroupMemberEligible: snapshot.isGroupMemberEligible,
            revokePerSessionMember,
            isCurrent,
            ...(signal ? { signal } : {}),
          });
          if (!isCurrent()) return;
          await reconcileConnectedServiceDirectCredentialRevisionForRuntimeTarget({
            target,
            resolveCredentialBoundary: snapshot.resolveCredentialBoundary,
            applyLiveCredentialBoundary: async (input) => {
              if (!connectedServiceRefreshCoordinator) return;
              await connectedServiceRefreshCoordinator.handleExternalCredentialUpdate({
                ...input, registeredRuntimeIdentityKey: target.runtimeIdentityKey,
              });
            },
            executionAuthority: 'passive_projection',
            isCurrent,
            ...(signal ? { signal } : {}),
          });
          stampConnectedServiceRuntimeTargetReconciliationEpoch(currentRegistration, reconciliationEpoch);
        };
        const describeRuntimeTargetRegistrationKey = (registration: ConnectedServiceRuntimeTargetRegistration): string => (
          registration.key.kind === 'session' ? `session:${registration.key.pid}` : `run:${registration.key.runKey}`
        );
        // Per runtime target: at most one active reconciliation plus one queued forced follow-up.
        // A forced request (startup readiness, runtime-auth recovery) must observe a reconciliation
        // that started after it, so while a run is active it joins the single follow-up instead of
        // appending a run of its own; a passive request joins the active run.
        const runtimeTargetRegistrationReconciliations = createKeyedFollowUpRuns<
          ConnectedServiceRuntimeTarget,
          ConnectedServiceRuntimeTargetRegistration,
          void
        >({
          run: async ({ inputs, kind, servesStartAfterRequest }) => {
            const registrationsByKey = new Map<string, ConnectedServiceRuntimeTargetRegistration>();
            for (const registration of inputs) {
              if (kind === 'follow_up' && !connectedServiceRuntimeRegistry.isCurrentTargetRegistration(registration)) continue;
              registrationsByKey.set(describeRuntimeTargetRegistrationKey(registration), registration);
            }
            const registrations = Array.from(registrationsByKey.values());
            const lastRegistration = registrations.at(-1);
            if (!lastRegistration) return;
            try {
              if (servesStartAfterRequest && !connectedServiceAuthGroupGenerationConsumer) {
                throw new Error('connected_service_generation_consumer_unavailable');
              }
              const snapshot = servesStartAfterRequest
                ? await fetchConnectedServiceProjectionSnapshot()
                : latestConnectedServiceProjectionSnapshot;
              if (!snapshot) return;
              for (const registration of registrations) {
                await reconcileConnectedServiceRuntimeTargetRegistrationNow(registration, snapshot);
              }
            } catch (error) {
              logger.warn('[DAEMON RUN] Connected-service runtime registration reconciliation failed', {
                key: lastRegistration.key,
                pid: lastRegistration.target.pid,
                sessionId: lastRegistration.target.sessionId,
                kind,
                error: serializeAxiosErrorForLog(error),
              });
              throw error;
            }
          },
        });
        const enqueueConnectedServiceRuntimeTargetRegistrationReconciliation = (
          registration: ConnectedServiceRuntimeTargetRegistration,
          force = false,
        ): Promise<void> => runtimeTargetRegistrationReconciliations.request(registration.target, registration, {
          requireStartAfterRequest: force,
        });
        // A starting runner retries /session-started until it is answered. Each retry asks the same
        // readiness question for the same runtime-target registration, so it joins the check still in
        // flight instead of queueing another forced account-profile read behind it. A settled check is
        // forgotten, so a later report fetches fresh account-profile data.
        const sessionReadinessReconciliationByRuntimeTarget = new WeakMap<ConnectedServiceRuntimeTarget, Promise<void>>();
        const awaitConnectedServiceSessionReadinessReconciliation = createConnectedServiceSessionReadinessReconciliation({
          reconcile: (registration) => {
            const { target } = registration;
            const inFlightReadiness = sessionReadinessReconciliationByRuntimeTarget.get(target);
            if (inFlightReadiness) return inFlightReadiness;
            const readiness = enqueueConnectedServiceRuntimeTargetRegistrationReconciliation(registration, true);
            sessionReadinessReconciliationByRuntimeTarget.set(target, readiness);
            void readiness.finally(() => {
              if (sessionReadinessReconciliationByRuntimeTarget.get(target) === readiness) {
                sessionReadinessReconciliationByRuntimeTarget.delete(target);
              }
            }).catch(() => {});
            return readiness;
          },
          isCurrent: (registration) => connectedServiceRuntimeRegistry.isCurrentTargetRegistration(registration),
          isShuttingDown: () => shutdownInitiated,
        });
        const connectedServiceRuntimeRegistrationCleanup = connectedServiceRuntimeRegistry.onTargetRegistration(
          (registration) => {
            if (!shouldReconcileConnectedServiceRuntimeTargetRegistration({
              registration,
              tracked: registration.key.kind === 'session'
                ? pidToTrackedSession.get(registration.key.pid) ?? null
                : null,
            })) return;
            void enqueueConnectedServiceRuntimeTargetRegistrationReconciliation(registration);
          },
        );
        const registerConnectedServiceTrackedSessionTargets = (
          tracked: TrackedSession,
        ): ConnectedServiceRuntimeTarget | null => {
          return registerConnectedServiceTrackedSessionTargetsForDaemon({
            tracked,
            runtimeRegistry: connectedServiceRuntimeRegistry,
          });
        };
        const registerCurrentConnectedServiceTrackedSessionTargets = (): void => {
          for (const tracked of getCurrentChildren()) {
            registerConnectedServiceTrackedSessionTargets(tracked);
          }
        };
        const connectedServiceContinuationProviderActivityTimeoutMs = resolvePositiveIntEnv(
          process.env.HAPPIER_CONNECTED_SERVICES_CONTINUATION_PROVIDER_ACTIVITY_TIMEOUT_MS,
          5 * 60_000,
          { min: 1_000, max: 60 * 60_000 },
        );
        connectedServiceMaterializedHomeCleanupLoopHandle = startConnectedServiceMaterializedHomeCleanupLoop({
          enabled: true,
          tickMs: resolvePositiveIntEnv(
            process.env.HAPPIER_CONNECTED_SERVICES_MATERIALIZED_HOME_CLEANUP_TICK_MS,
            30 * 60_000,
            { min: 60_000, max: 24 * 60 * 60_000 },
          ),
          scheduler: connectedServiceMaterializedHomeCleanupScheduler,
          onTickError: (error) => {
            logger.debug('[DAEMON RUN] Connected-service materialized home cleanup tick failed (non-fatal)', error);
          },
        });
        const loadLocalSessionMetadataForHandoff = async (sessionId: string): Promise<SessionHandoffLocalMetadataSource | null> => {
            for (const trackedSession of pidToTrackedSession.values()) {
                if (trackedSession.happySessionId !== sessionId) {
                    continue;
            }
            return buildHandoffSessionMetadataFromTrackedSession({
              trackedSession,
              machineId,
              fallbackHomeDir: os.homedir(),
            });
          }
          return null;
        };

        logger.debug('[DAEMON RUN] Running startup session reattach scan');
        const startupReattachResult = await reattachTrackedSessionsFromMarkers({ pidToTrackedSession, credentials });
        // Accepted existing-session launches already carry an ID. Their final webhook
        // outcome, not that ID, establishes registration for this particular child.
        const getActiveRegisteredRunner = async (sessionId: string) => {
          const tracked = getCurrentChildren().find(child => trackedSessionMatchesSessionIdInDaemon(child, sessionId));
          if (!tracked) return null;
          await tracked.startupCustody?.finalization;
          const registered = tracked.spawnOptionsCustody === 'accepted_live_launch'
            ? tracked.registeredLaunchSessionId === sessionId
            : tracked.happySessionId === sessionId && Boolean(tracked.reattachedFromDiskMarker || tracked.happySessionMetadataFromLocalWebhook);
          if (!registered || await classifyTrackedSessionRunnerPresence({ tracked }) !== 'present') return null;
          if (pidToTrackedSession.get(tracked.pid) !== tracked || tracked.stopRequestedAtMs !== undefined) return null;
          return tracked;
        };
        const rebootRecovery = createRebootRecovery({
          directory: dirname(configuration.daemonStateFile),
          isRunning: isSessionRunnerActive,
          getActiveRegisteredRunner,
          concurrency: configuration.daemonReattachCatchUpConcurrency,
          report: (error, sessionId) => logger.infoFile('[DAEMON RUN] Session intent persistence error', { error, sessionId }),
          warn: (reason, sessionId) => logger.warn('[DAEMON RUN] Reboot recovery', { reason, sessionId }),
        });
        const registerRunner = (sessionId: string, newRunner = false) => {
          if (!stopSessionInFlightBySessionId.has(sessionId)) rebootRecovery.register(sessionId, null, newRunner);
        };
        for (const tracked of pidToTrackedSession.values()) rebootRecovery.adopt(tracked);
        let rebootRetry: ReturnType<typeof setTimeout> | undefined;
        for (const tracked of pidToTrackedSession.values()) {
          if (!tracked.reattachedFromDiskMarker) continue;
          try {
            await publishTrackedTerminalControlServiceability(tracked);
          } catch (error) {
            logger.warn('[DAEMON RUN] Failed to recover reattached terminal control serviceability', {
              sessionId: tracked.happySessionId,
              error: serializeAxiosErrorForLog(error),
            });
          }
        }
        const sessionMachineControlRecovery = createRecoveredSessionMachineControlReconciler({
          credentials, machineId,
          recoveredSessionIds: startupReattachResult.recoveredLiveSessionIds ?? [],
          getLiveSessions: () => getCurrentChildren(),
          isMachineReady: () => Boolean(apiMachineForSessions),
          onError: (error, sessionId) => {
            logger.warn('[DAEMON RUN] Failed to reconcile recovered session machine control; will retry on reconnect', {
              sessionId, machineId, error: serializeAxiosErrorForLog(error),
            });
          },
        });
        const orphanedDeadDaemonSessions = [...startupReattachResult.orphanedDeadDaemonSessions];
        // Sessions that ended while the daemon was down retire their per-session decisions (spec A.3 T14).
        await perSessionAssignmentRuntime.releaseForEndedRunnerPids(orphanedDeadDaemonSessions.map((session) => session.pid))
          .catch((error) => logger.debug('[ConnectedServices] Per-session release for sessions ended while offline failed (non-fatal)', error));
        const disconnectedTerminalHostCandidates = [...(startupReattachResult.disconnectedTerminalHostCandidates ?? [])];
        const unresolvedTerminalHostSessionIds = new Set(startupReattachResult.unresolvedTerminalHostSessionIds ?? []);
        const terminalizedDisconnectedTerminalHostIds = new Set<string>();
        const disconnectedTerminalHostResultsBySessionId = new Map<string, DisconnectedTerminalHostSupervisionResult>();
        const registerDisconnectedTerminalHostCandidate = (candidate: DisconnectedTerminalHostCandidate): void => {
          disconnectedTerminalHostResultsBySessionId.delete(candidate.sessionId);
          terminalizedDisconnectedTerminalHostIds.delete(candidate.attachmentId);
          for (let index = disconnectedTerminalHostCandidates.length - 1; index >= 0; index -= 1) {
            if (disconnectedTerminalHostCandidates[index]?.sessionId === candidate.sessionId) {
              disconnectedTerminalHostCandidates.splice(index, 1);
            }
          }
          disconnectedTerminalHostCandidates.push(candidate);
        };
        const retireDisconnectedTerminalHostCandidate = async (input: Readonly<{
          sessionId: string;
          attachmentId?: string;
        }>): Promise<void> => {
          disconnectedTerminalHostResultsBySessionId.delete(input.sessionId);
          const retiredMarkerPids: number[] = [];
          for (let index = disconnectedTerminalHostCandidates.length - 1; index >= 0; index -= 1) {
            const candidate = disconnectedTerminalHostCandidates[index];
            if (!candidate || candidate.sessionId !== input.sessionId) continue;
            if (input.attachmentId && candidate.attachmentId !== input.attachmentId) continue;
            terminalizedDisconnectedTerminalHostIds.add(candidate.attachmentId);
            retiredMarkerPids.push(candidate.pid);
            disconnectedTerminalHostCandidates.splice(index, 1);
          }
          await Promise.all(retiredMarkerPids.map(async (pid) => {
            await removeSessionMarker(pid).catch((error) => {
              logger.debug('[DAEMON RUN] Retired terminal host but failed to remove its disconnected marker', {
                sessionId: input.sessionId,
                pid,
                error,
              });
            });
          }));
        };
        let disconnectedTerminalHostSupervisionInFlight: Promise<void> | null = null;
        const publishedStartupOrphanedSessionIds = new Set<string>();
        const publishingStartupOrphanedSessionIds = new Set<string>();
        const publishStartupOrphanedSessionEnds = async (
          apiMachine: ApiMachineClient | null = apiMachineForSessions,
        ): Promise<void> => {
          if (!apiMachine) return;
          const stagingKey = (session: (typeof orphanedDeadDaemonSessions)[number]): string => (
            `${session.sessionId}\u0000${session.activeTurnId ?? ''}`
          );
          const sessions = Array.from(new Map(orphanedDeadDaemonSessions
            .map((session) => [stagingKey(session), session] as const)).values())
            .filter((session) => (
              !publishedStartupOrphanedSessionIds.has(stagingKey(session))
              && !publishingStartupOrphanedSessionIds.has(stagingKey(session))
            ));
          if (sessions.length === 0) return;
          sessions.forEach((session) => publishingStartupOrphanedSessionIds.add(stagingKey(session)));
          try {
            await publishOrphanedStartupSessionEnds({
              apiMachine,
              orphanedDeadDaemonSessions: sessions,
            });
            for (const session of sessions) {
              publishedStartupOrphanedSessionIds.add(stagingKey(session));
            }
          } finally {
            sessions.forEach((session) => publishingStartupOrphanedSessionIds.delete(stagingKey(session)));
          }
        };
        const superviseStartupDisconnectedTerminalHosts = (
          apiMachine: ApiMachineClient | null = apiMachineForSessions,
        ): Promise<void> => {
          if (disconnectedTerminalHostCandidates.length === 0) return Promise.resolve();
          if (disconnectedTerminalHostSupervisionInFlight) return disconnectedTerminalHostSupervisionInFlight;
          disconnectedTerminalHostSupervisionInFlight = (async () => {
            const terminalHostAdapters = await loadTerminalHostAdapters();
            let candidatesToSupervise = [...disconnectedTerminalHostCandidates];
            while (candidatesToSupervise.length > 0) {
              const results = await Promise.all(candidatesToSupervise.map(async (candidate) => {
                const observedAt = nextTerminalControlServiceabilityObservation();
                return {
                  candidate,
                  observedAt,
                  result: await superviseDisconnectedTerminalHostCandidate({
                    candidate,
                    terminalHostAdapters,
                    probeSessionServiceability: async (sessionId) => await probeSessionRunnerServiceability(sessionId),
                    retireExactTerminalControlServiceability: retireTerminalControlServiceabilityForAttachment,
                  }),
                };
              }));
              for (const { candidate, observedAt, result } of results) {
                if (!disconnectedTerminalHostCandidates.some((current) => (
                  current.sessionId === candidate.sessionId && current.attachmentId === candidate.attachmentId
                ))) continue;
                disconnectedTerminalHostResultsBySessionId.set(candidate.sessionId, result);
                if (result.state === 'servable' || result.state === 'recoverable_unservable' || result.state === 'unknown') {
                  try {
                    await publishTerminalControlServiceability({
                      credentials,
                      happyHomeDir: configuration.happyHomeDir,
                      sessionId: candidate.sessionId,
                      attachmentId: candidate.attachmentId,
                      state: result.state === 'servable' ? 'servable' : result.state === 'recoverable_unservable' ? 'recoverable_unservable' : 'unknown',
                      observedAt,
                      ...('reason' in result ? { reason: result.reason } : {}),
                    });
                  } catch (error) {
                    logger.debug('[DAEMON RUN] Failed to publish terminal control serviceability', {
                      sessionId: candidate.sessionId,
                      error: serializeAxiosErrorForLog(error),
                    });
                  }
                }
                if (result.state !== 'stopped' || terminalizedDisconnectedTerminalHostIds.has(candidate.attachmentId)) continue;
                terminalizedDisconnectedTerminalHostIds.add(candidate.attachmentId);
                orphanedDeadDaemonSessions.push({
                  sessionId: candidate.sessionId,
                  pid: candidate.pid,
                  ...(candidate.activeTurnId ? { activeTurnId: candidate.activeTurnId } : {}),
                });
              }
              await publishStartupOrphanedSessionEnds(apiMachine);
              candidatesToSupervise = disconnectedTerminalHostCandidates.filter((candidate) => (
                  !disconnectedTerminalHostResultsBySessionId.has(candidate.sessionId)
              ));
            }
          })().catch((error) => {
            logger.debug('[DAEMON RUN] Disconnected terminal-host supervision failed (non-fatal)', error);
          }).finally(() => {
            disconnectedTerminalHostSupervisionInFlight = null;
          });
          return disconnectedTerminalHostSupervisionInFlight;
        };
        logger.debug('[DAEMON RUN] Startup session reattach scan finished', {
          trackedSessionCount: pidToTrackedSession.size,
          orphanedDeadDaemonSessionCount: orphanedDeadDaemonSessions.length,
        });
        pruneHappyCliRunnerSnapshots(resolveLiveRunnerSnapshotFingerprints(getCurrentChildren()));
        registerCurrentConnectedServiceTrackedSessionTargets();
        void serverConnectedStartupSteps.runAtStartup({
          name: 'connectedServiceGroupHomeReconciliation',
          run: async () => {
            try {
              await connectedServiceGroupHomeCleanupScheduler.reconcileDeletedGroupHomes({
                resolveGroupDeletionAuthority: resolveConnectedServiceGroupDeletionAuthority,
              });
              return 'settled';
            } catch (error) {
              logger.debug('[DAEMON RUN] Connected-service group home startup reconciliation failed (non-fatal)', error);
              return 'awaiting_server';
            }
          },
        });
        // Development repair for sessions bound directly to a single account before every session was
        // bound to its provider's pool (Eric, 2026-12-08); not a compatibility shim. It runs over every
        // tracked session at start, and again for each session when its runner registers, since a runner
        // the daemon did not spawn (a terminal-launched role session) is known only once it reports.
        const repairDirectBindings = async (sessions: ReadonlyArray<TrackedSession>): Promise<void> => {
          const outcomes = await migrateDirectBindingsToProviderPools({
            sessions,
            listConnectedServiceAuthGroups: async (input) => await api.listConnectedServiceAuthGroups(input),
            runExclusiveForSession: (lockSessionId, operation) =>
              connectedServiceSessionAuthSwitchLocks.runExclusive(lockSessionId, operation),
            registerCurrentTargets: registerCurrentConnectedServiceTrackedSessionTargets,
            readStoredSessionBindings: async (storedSessionId) =>
              await readStoredSessionConnectedServiceBindings({ credentials, sessionId: storedSessionId }),
            rewriteStoredSessionBindings: async ({ sessionId: storedSessionId, rewrite }) => {
              await rewriteStoredSessionConnectedServiceBindings({ credentials, sessionId: storedSessionId, rewrite });
            },
            persistSpawnOptions: async (tracked) => {
              if (!tracked.spawnOptions) return;
              await refreshSessionMarkerRespawn({
                pid: tracked.pid,
                spawnOptions: tracked.spawnOptions,
                encryptionMaterial: credentials.encryption ?? undefined,
              });
            },
          });
          for (const outcome of outcomes) {
            if (outcome.kind === 'rebound') {
              logger.warn('[DAEMON RUN] Rebound a directly bound session to its provider pool', {
                sessionId: outcome.sessionId, pid: outcome.pid, serviceIds: outcome.rewrittenServiceIds,
              });
            } else {
              logger.warn('[DAEMON RUN] Could not rebind a directly bound session: its service has no single pool', {
                sessionId: outcome.sessionId, pid: outcome.pid, errorCode: outcome.error.errorCode,
                serviceId: outcome.error.serviceId, groupIds: outcome.error.groupIds,
              });
            }
          }
        };
        void serverConnectedStartupSteps.runAtStartup({
          name: 'connectedServiceDirectBindingPoolRepair',
          run: async () => {
            try {
              await repairDirectBindings([...pidToTrackedSession.values()]);
              return 'settled';
            } catch (error) {
              logger.debug('[DAEMON RUN] Direct-binding pool repair failed; retried when the server is reachable', error);
              return 'awaiting_server';
            }
          },
        });
        connectedServiceRuntimeRegistry.onTargetRegistration(({ target }) => {
          const registeredSessionId = target.sessionId;
          if (!registeredSessionId) return;
          const tracked = [...pidToTrackedSession.values()].find((child) => child.happySessionId === registeredSessionId);
          if (!tracked) return;
          void repairDirectBindings([tracked]).catch((error: unknown) => {
            logger.debug('[DAEMON RUN] Direct-binding pool repair at registration failed', { sessionId: registeredSessionId, error });
          });
        });
        connectedServiceMaterializedHomeCleanupLoopHandle?.trigger();
        // Only the running daemon prunes the logs dir (utils/logs/logRetention.ts): once now, then hourly.
        logRetentionLoopHandle = startLogRetentionLoop({
          runRetention: async () => {
            const result = await runDaemonLogRetention({
              logsDir: configuration.logsDir,
              currentLogPath: logger.getLogPath(),
            });
            if (result.sessionLogs.outcome === 'skipped') {
              logger.debug('[DAEMON RUN] Session log sweep deleted nothing this pass', result);
            }
          },
          onTickError: (error) => {
            logger.debug('[DAEMON RUN] Log retention pass failed (non-fatal)', error);
          },
        });

        const recordConnectedServiceContinuationProviderActivity =
          createConnectedServiceProviderActivityProofRecorder({
            // Late-bound: the runtime-auth scheduler is constructed after this
            // recorder; resolve it at call time.
            runtimeAuthRecovery: {
              readForSession: (sessionId) => runtimeAuthRecoveryScheduler?.readForSession(sessionId) ?? [],
              markProviderOutcomeProofByKey: async (markInput) =>
                await runtimeAuthRecoveryScheduler?.markProviderOutcomeProofByKey(markInput),
            },
            usageLimitRecovery: {
              markProviderOutcomeProofForSession: async (markInput) =>
                await inactiveUsageLimitRecoveryScheduler.markProviderOutcomeProofForSession(markInput),
            },
            logDebug: (message, error) => logger.debug(message, error),
          });
        const clearConnectedServiceRecoveryAfterSupersession =
          createConnectedServiceRecoverySupersessionCleaner({
            removeReportOutboxItemsForSession: async (sessionId) => {
              await removeRuntimeAuthFailureReportOutboxItemsForSession({ sessionId });
            },
            logDebug: (message, error) => logger.debug(message, error),
          });

        const connectedServicesRestartRequestedPids = new Set<number>();
        // The subset of restart-requested runners the daemon signalled to move them onto the current
        // CLI runtime; their relaunch is named a version refresh, not a connected-service restart.
        const versionRuntimeRefreshRestartPids = new Set<number>();
        // Handle webhook from happy session reporting itself
        const onHappySessionWebhook = createOnHappySessionWebhook({
          registerRunner,
          pidToTrackedSession,
          pidToAwaiter,
          onTrackedSessionReady: async (tracked) => {
            const sessionId = typeof tracked.happySessionId === 'string' ? tracked.happySessionId.trim() : '';
            if (!sessionId) return;
            const target = registerConnectedServiceTrackedSessionTargets(tracked);
            for (const registration of connectedServiceRuntimeRegistry.listTargetRegistrations()) {
              if (
                registration.key.kind === 'session'
                && registration.target.sessionId === sessionId
                && registration.target !== target
              ) {
                connectedServiceRuntimeRegistry.unregisterSessionTargetByPid(registration.key.pid);
              }
            }
            if (!target || target.pid !== tracked.pid || target.sessionId !== sessionId) return;
            await awaitConnectedServiceSessionReadinessReconciliation({
              key: { kind: 'session', pid: tracked.pid },
              target,
            });
          },
          onTrackedSessionReported: async (tracked) => {
            persistPiResumeEnvironment({ tracked, happyHomeDir: configuration.happyHomeDir, logger });
            // A wrapper launch's reporter child: bind it to the wrapper's per-session decisions while the
            // wrapper is still its live parent (R16-WRAPPER-02). The reporter's own process instance is
            // read from /proc here: the tracked fingerprint may still be absent or the wrapper's when the
            // report arrives (R19-WRAPPER-PRODUCER-01). Every report retries the binding.
            const reporterPid = tracked.sessionRunnerPid;
            if (typeof reporterPid === 'number' && reporterPid !== tracked.pid) {
              await bindWrapperReporterLineage({
                reporterPid,
                readProcessInstance: (pid) => readLinuxProcProcessInstanceFingerprintSync(pid),
                readParentProcess: (pid) => readLiveParentProcessSync(pid),
                record: (input) => perSessionAssignmentRuntime.recordWrapperReporter(input),
              }).catch((error) => logger.warn('[ConnectedServices] Per-session wrapper reporter binding failed', error));
            }
            if (tracked.startedBy !== 'daemon') {
              // Session reports are the first durable identity boundary for terminal-started
              // runtimes. Index them through the same registry owner used by daemon spawns and
              // reattachment before serving broker-backed provider requests.
              registerConnectedServiceTrackedSessionTargets(tracked);
            }
            await publishTrackedTerminalControlServiceability(tracked);
          },
        });
        const resolveCanonicalTrackedSessionId = (pid: number): string => {
          const session = pidToTrackedSession.get(pid);
          const sessionId = typeof session?.happySessionId === 'string' ? session.happySessionId.trim() : '';
          if (!sessionId) return '';
          if (/^PID-\d+$/.test(sessionId)) return '';
          return sessionId;
        };
        const normalizeSpawnNonceForAck = (value: unknown): string => {
          return typeof value === 'string' && value.trim().length > 0 ? value : '';
        };
        const buildSpawnAcceptedResult = (params: Readonly<{
          pid: number;
          spawnNonce?: string;
          fallbackSessionId?: string;
          requestedInitialTitle?: string;
        }>): Extract<SpawnSessionResult, { type: 'success' }> => {
          const trackedSessionId = resolveCanonicalTrackedSessionId(params.pid);
          const fallbackSessionId = typeof params.fallbackSessionId === 'string' ? params.fallbackSessionId.trim() : '';
          const sessionId = trackedSessionId || fallbackSessionId;
          const spawnNonce = normalizeSpawnNonceForAck(params.spawnNonce);
          const result: Extract<SpawnSessionResult, { type: 'success' }> = {
            type: 'success',
            runnerAcceptance: 'newly_accepted',
            ...(sessionId ? { sessionId } : { sessionIdStatus: 'pending' as const }),
            ...(spawnNonce ? { spawnNonce } : {}),
          };
          return sessionId && params.requestedInitialTitle
            ? withReportedInitialTitle(result, pidToTrackedSession.get(params.pid), params.requestedInitialTitle)
            : result;
        };
        const resolveTrackedSpawnByNonce = async (spawnNonce: string): Promise<SpawnSessionResult | null> => {
          for (const [pid, tracked] of pidToTrackedSession) {
            if (
              tracked.startedBy !== 'daemon'
              || tracked.pid !== pid
              || normalizeSpawnNonceForAck(tracked.spawnOptions?.spawnNonce) !== spawnNonce
            ) {
              continue;
            }
            const runner = readTrackedSessionRunner(tracked);
            const ownsTrackedRunner = () => pidToTrackedSession.get(pid) === tracked
              && tracked.pid === pid && tracked.startedBy === 'daemon'
              && isTrackedSessionRunnerCurrent(tracked, runner)
              && normalizeSpawnNonceForAck(tracked.spawnOptions?.spawnNonce) === spawnNonce;
            const runState = await readProcessRunState(runner.pid).catch(() => null);
            if (runState !== 'servable' || !ownsTrackedRunner()) continue;
            const result = buildSpawnAcceptedResult({
              pid,
              spawnNonce,
            });
            result.runnerAcceptance = 'same_request_runner';
            daemonSpawnAttemptRegistry.rememberAccepted({ spawnNonce, result });
            const sessionId = result.sessionId;
            if (!sessionId) return result;
            const ownsReadyRunner = () => ownsTrackedRunner()
              && resolveCanonicalTrackedSessionId(pid) === sessionId
              && !tracked.startupCustody
              && !shutdownInitiated && typeof tracked.stopRequestedAtMs !== 'number'
              && tracked.reportMarkerCustody?.retiring !== true;
            const markerMatchesRunner = (marker: Awaited<ReturnType<typeof readSessionMarkerForPid>>) => Boolean(
              marker && marker.pid === runner.pid && marker.happySessionId === sessionId
              && marker.happyHomeDir === configuration.happyHomeDir
              && marker.startedBy !== 'terminal'
              && normalizeSpawnNonceForAck(marker.respawn?.spawnNonce) === spawnNonce
              && (!marker.processInstanceFingerprint || marker.processInstanceFingerprint === runner.processInstanceFingerprint)
              && (!marker.processCommandHash || marker.processCommandHash === runner.processCommandHash)
            );
            const marker = await readSessionMarkerForPid(runner.pid);
            if (!ownsReadyRunner() || !markerMatchesRunner(marker)) return result;
            const readAttachment = () => readTerminalAttachmentState({ happyHomeDir: configuration.happyHomeDir, sessionId });
            const attachmentMatchesRunner = (attachment: Awaited<ReturnType<typeof readAttachment>>) => {
              if (attachment.status === 'unreadable') return false;
              const terminal = tracked.hostedTerminal ?? tracked.happySessionMetadataFromLocalWebhook?.terminal;
              if (terminal?.controlServiceabilityV1?.retired === true) return false;
              const actualTerminalMode = terminal?.mode ?? tracked.spawnOptions?.terminal?.mode;
              const needsAttachment = actualTerminalMode !== 'plain' && (
                actualTerminalMode !== undefined || !tracked.childProcess || Boolean(tracked.tmuxSessionId)
              );
              if (!needsAttachment) return true;
              const publishedId = tracked.publishedTerminalControlServiceabilityAttachmentId;
              if (attachment.status !== 'present' || !terminal) return false;
              return terminalAttachmentMatchesTerminal(attachment.info, terminal, publishedId);
            };
            const attachment = await readAttachment();
            if (!ownsReadyRunner() || !attachmentMatchesRunner(attachment)) return result;
            // Acceptance prevents duplicate launch. Readiness additionally needs
            // committed hosting evidence that still belongs to this runner after RPC.
            const probe = await probeSessionRunnerServiceability(sessionId);
            if (probe.state !== 'runner_present' || probe.control.state !== 'servable' || !ownsReadyRunner()) return result;
            const [currentMarker, currentAttachment] = await Promise.all([readSessionMarkerForPid(runner.pid), readAttachment()]);
            const attachmentUnchanged = attachment.status === 'present'
              ? currentAttachment.status === 'present' && (attachment.info.version === 1
                ? currentAttachment.info.version === 1 && matchesLegacyTerminalAttachmentSnapshot(currentAttachment.info, attachment.info)
                : currentAttachment.info.version !== 1 && currentAttachment.info.attachmentId === attachment.info.attachmentId)
              : currentAttachment.status === attachment.status;
            if (ownsReadyRunner() && markerMatchesRunner(marker) && markerMatchesRunner(currentMarker)
              && attachmentUnchanged && attachmentMatchesRunner(attachment) && attachmentMatchesRunner(currentAttachment)) {
              daemonSpawnAttemptRegistry.settle(spawnNonce, { type: 'success', sessionId });
            }
            return result;
          }
          return null;
        };
        const persistAcceptedSpawnMarker = async (params: Readonly<{
          pid: number;
          spawnOptions: SpawnSessionOptions;
          directory: string;
          existingSessionId?: string;
        }>): Promise<void> => {
          const respawn = buildSessionRunnerRespawnDescriptorV1FromSpawnOptions(
            {
              ...params.spawnOptions,
              directory: params.directory,
            },
            { encryptionMaterial: credentials.encryption ?? undefined },
          );
          if (!respawn) {
            throw new Error(`Could not persist accepted spawn custody for PID ${params.pid}`);
          }
          const existingSessionId = typeof params.existingSessionId === 'string'
            ? params.existingSessionId.trim()
            : '';
          const processInstanceFingerprint = readProcessInstanceFingerprintSync(params.pid) ?? undefined;
          await writeSessionMarker({
            pid: params.pid,
            happySessionId: existingSessionId || `PID-${params.pid}`,
            startedBy: 'daemon',
            cwd: params.directory,
            ...(processInstanceFingerprint ? { processInstanceFingerprint } : {}),
            respawn,
            // The bindings this accepted launch read: durable launch observation (HPI-31/32).
            launchedConnectedServices: structuredClone(params.spawnOptions.connectedServices),
          });
        };

        // Only the internal respawn resolver can mark an options object. No public
        // request field can bypass the ordinary persisted runtime snapshot.
        const credentialRespawns = new WeakMap<SpawnSessionOptions, Readonly<{ serviceId: string; profileId: string }>>();
        const quotaRespawnOptions = new WeakMap<SpawnSessionOptions, SpawnSessionOptions>();
        // Stop cancels automatic preflight, then waits for any already-entered
        // launch adapter to publish its owned runner before physical cleanup.
        const automaticSpawnPreparations = new Map<string, Set<Promise<void>>>();
            // Spawn a new session (sessionId reserved for future Happy session resume; vendor resume uses options.resume).
        const connectedServiceAuthQuotaFreshnessMs = resolvePositiveIntEnv(
          process.env.HAPPIER_CONNECTED_SERVICES_AUTH_GROUP_QUOTA_FRESHNESS_MS,
          5 * 60_000,
          { min: 1_000, max: 60 * 60_000 },
        );
        const createLaunchAuthGroupSwitchCoordinator = (sessionId: string) => createDaemonConnectedServiceAuthGroupSwitchCoordinator({
          resolveProjectedCredentialHealth,
          resolveRequiredModelIdsForGroup: (input) => resolveConnectedServiceAuthGroupRequiredModelIds({
            ...input, targets: connectedServiceRuntimeRegistry.listTargets(), sessions: getCurrentChildren(),
          }),
          api,
          consumeAvailableRecoveryCreditForProfile: async (input) => connectedServiceQuotasCoordinator
            ? await connectedServiceQuotasCoordinator.consumeAvailableRecoveryCreditForProfile(input)
            : { ok: false, errorCode: 'connected_service_quota_recovery_credit_unavailable', error: 'Quota coordinator unavailable' },
          prepareCandidateForSwitch: prepareAuthGroupCandidateForSwitch,
          resolveCredentialRevision: (serviceId, profileId) => profileId
            ? latestConnectedServiceProjectionSnapshot?.resolveCredentialRevision(serviceId, profileId) ?? null
            : null,
          resolveCurrentCredentialRevision: resolveCurrentConnectedServiceCredentialRevision,
          runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
          accountUsageStore: providerAccountUsageStore,
          leases: connectedServiceAuthGroupSwitchLeases,
          quotaFreshnessMs: connectedServiceAuthQuotaFreshnessMs,
          nowMs: () => Date.now(),
          restartSession: async () => {},
          probeQuotaSnapshotsForGroup: async (input) => {
            if (!connectedServiceQuotasCoordinator) return {
              status: 'incomplete' as const,
              requestedProfileCount: input.profileIds.length,
              completedProfileCount: 0,
              completedProfileIds: [],
              reason: 'probe_unavailable' as const,
            };
            return await connectedServiceQuotasCoordinator.probeGroupQuotaSnapshots(input);
          },
          emitEvent: (event) => {
            if (!event.success || event.resultStatus !== 'switched') return;
            // Pre-turn/preemptive group switch — surface transcript event + notification
            // through the single choke point. The committer no-ops on an unknown session,
            // so the materialization-key fallback stays non-fatal when no session id exists.
            surfaceConnectedServiceAccountSwitchOutcomeForSession({
              sessionId,
              event,
            });
          },
        });

                const spawnSessionUnderPerSessionCustody = async (
                  options: SpawnSessionOptions,
                  acceptanceHooks: SpawnSessionRunnerAcceptanceHooks | undefined,
                  respawn: (SessionRunnerRespawnAdmission & { markLaunchAdmitted(): void }) | undefined,
                  perSessionSpawnCustody: PerSessionSpawnCustody,
                ): Promise<SpawnSessionResult> => {
          const automaticSessionId = typeof options.existingSessionId === 'string' ? options.existingSessionId.trim() : '';
          const assertRespawnCurrent = () => {
            if (respawn && !respawn.isCurrent()) {
              throw new SessionRunnerRespawnSuppressedError('stop_requested');
            }
          };
          const admitRespawnLaunch = () => {
            assertRespawnCurrent();
            respawn?.markLaunchAdmitted();
          };
          let finishAutomaticPreparation = () => {};
          let preparationEntered = false;
          const beginAutomaticPreparation = () => {
            assertRespawnCurrent();
            if (!respawn || preparationEntered) return;
            if (!automaticSessionId) throw new Error('automatic_respawn_session_missing');
            respawn.markLaunchAdmitted();
            preparationEntered = true;
            let complete!: () => void;
            const preparation = new Promise<void>((resolve) => { complete = resolve; });
            const pending = automaticSpawnPreparations.get(automaticSessionId) ?? new Set<Promise<void>>();
            pending.add(preparation);
            automaticSpawnPreparations.set(automaticSessionId, pending);
            finishAutomaticPreparation = () => {
              pending.delete(preparation);
              if (pending.size === 0 && automaticSpawnPreparations.get(automaticSessionId) === pending) {
                automaticSpawnPreparations.delete(automaticSessionId);
              }
              complete();
            };
          };
          try {
          const quotaPreservedOptions = quotaRespawnOptions.get(options);
          quotaRespawnOptions.delete(options);
          if (quotaPreservedOptions && !isDeepStrictEqual(options, quotaPreservedOptions)) {
            throw new Error('quota_recovery_respawn_options_changed');
          }
          let normalizedOptions: SpawnSessionOptions = {
            ...options,
            directory: normalizeSpawnSessionDirectory(options.directory, process.env),
          };
          const requestedSpawnNonce = normalizeSpawnNonceForAck(normalizedOptions.spawnNonce);
          if (requestedSpawnNonce) {
            normalizedOptions = {
              ...normalizedOptions,
              spawnNonce: requestedSpawnNonce,
            };
            const acceptedResult = daemonSpawnAttemptRegistry.replay(requestedSpawnNonce);
            if (acceptedResult) {
              return acceptedResult;
            }
            const trackedResult = await resolveTrackedSpawnByNonce(requestedSpawnNonce);
            if (trackedResult) {
              return trackedResult;
            }
          }
          const requestKey = computeDaemonSpawnRequestKey(normalizedOptions, acceptanceHooks ? requestedSpawnNonce || randomUUID() : undefined);
          const key = respawn
            ? { ...requestKey, key: `automatic-respawn:${randomUUID()}` }
            : requestKey;
          let transitionLaunch: ReturnType<typeof observeTransitionTargetSpawn>;
          return await spawnRequestCoalescer.run(key, async () => {
            if (typeof normalizedOptions.accountSettingsVersionHint === 'number') {
              try {
                await refreshDaemonAccountSettingsForHint({
                  credentials,
                  settingsVersion: normalizedOptions.accountSettingsVersionHint,
                });
              } catch (error) {
                logger.warn('[DAEMON RUN] Account settings freshness refresh failed before spawn; continuing with last available settings', serializeAxiosErrorForLog(error));
              }
            }
            let onExplicitResumeAccepted: (() => void) | undefined;
            const normalizedExistingSessionId = typeof normalizedOptions.existingSessionId === 'string' ? normalizedOptions.existingSessionId.trim() : '';
            if (normalizedExistingSessionId) {
              const authorization = normalizedOptions.executionAuthorization;
              transitionLaunch = observeTransitionTargetSpawn(
                normalizedExistingSessionId,
                requestedSpawnNonce,
                authorization?.provenance === 'user_request' ? authorization.requestId : undefined,
              );
            }
            if (!normalizedExistingSessionId && !normalizeSpawnNonceForAck(normalizedOptions.spawnNonce)) {
              normalizedOptions = {
                ...normalizedOptions,
                spawnNonce: randomUUID(),
              };
            }
            if (normalizedExistingSessionId) {
              const inFlightStop = stopSessionInFlightBySessionId.get(normalizedExistingSessionId);
              let precedingStopResult: StopSessionResult | null = null;
              if (inFlightStop) {
                if (respawn) throw new Error('automatic_respawn_stop_in_flight');
                precedingStopResult = await inFlightStop.operation;
              }
              // A new Resume attempt starts a new lifecycle generation. Never let a prior
              // completed Stop make a racing or subsequently failed stop look successful.
              if (!respawn) completedStopSessionIds.delete(normalizedExistingSessionId);
              if (unresolvedTerminalHostSessionIds.has(normalizedExistingSessionId)) {
                if (respawn) throw new Error('automatic_respawn_requires_explicit_terminal_repair');
                const repairResult = precedingStopResult ?? await stopSession(normalizedExistingSessionId);
                if (repairResult.status === 'stopped' || repairResult.status === 'not_found') {
                  unresolvedTerminalHostSessionIds.delete(normalizedExistingSessionId);
                } else {
                  logger.warn('[DAEMON RUN] Refusing Resume while preserved terminal topology is unreadable or legacy', {
                    sessionId: normalizedExistingSessionId,
                    stopStatus: repairResult.status,
                    ...(repairResult.status === 'incomplete' ? { stopReason: repairResult.reason } : {}),
                  });
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
                    errorMessage: 'This session has preserved terminal topology that is unreadable or legacy. Repair or migrate that topology before trying Resume again.',
                  };
                }
              }
              if (!respawn) {
                onExplicitResumeAccepted = sessionRunnerRespawnManager.prepareExplicitResumeAdmission(normalizedExistingSessionId);
              }
              const disconnectedHostCandidate = disconnectedTerminalHostCandidates.find(
                (candidate) => candidate.sessionId === normalizedExistingSessionId
                  && !terminalizedDisconnectedTerminalHostIds.has(candidate.attachmentId),
              );
              if (disconnectedHostCandidate) {
                await superviseStartupDisconnectedTerminalHosts();
                const supervision = disconnectedTerminalHostResultsBySessionId.get(normalizedExistingSessionId);
                const resumeGate = supervision
                  ? resolveDisconnectedTerminalHostResumeGate(supervision)
                  : { action: 'fence' as const, reason: 'supervision_unavailable' };
                const delegatesExactClaudeRunnerAbsenceToRecovery =
                  normalizedOptions.backendTarget?.kind === 'builtInAgent'
                  && normalizedOptions.backendTarget.agentId === 'claude'
                  && disconnectedHostCandidate.controlDescriptorStatus === 'available'
                  && supervision?.state === 'recoverable_unservable'
                  && supervision.reason === 'runner_absent';
                if (resumeGate.action === 'fence' && !delegatesExactClaudeRunnerAbsenceToRecovery) {
                  logger.warn('[DAEMON RUN] Refusing Resume while an exact preserved terminal host lacks recoverable controls', {
                    sessionId: normalizedExistingSessionId,
                    attachmentId: disconnectedHostCandidate.attachmentId,
                    reason: resumeGate.reason,
                  });
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
                    errorMessage: 'This session has a preserved terminal host that cannot be controlled safely. Reconnect to the original terminal host and retry Resume, or Stop the session if that action is available before resuming on a fresh host.',
                  };
                }
              }
              const acceptedExistingSessionStartup = await resolveAcceptedExistingSessionStartup(
                normalizedExistingSessionId,
                normalizedOptions,
                acceptanceHooks,
              );
              if (acceptedExistingSessionStartup) {
                if (respawn && acceptedExistingSessionStartup.type === 'success') {
                  throw new SessionRunnerRespawnSuppressedError('already_running');
                }
                if (acceptedExistingSessionStartup.type === 'success') {
                  registerRunner(normalizedExistingSessionId);
                  onExplicitResumeAccepted?.();
                  logger.debug('[DAEMON RUN] Rejoining accepted existing-session launch while its exact child awaits the session webhook', {
                    sessionId: normalizedExistingSessionId,
                  });
                }
                return acceptedExistingSessionStartup;
              }
              // Idempotency: a resume/attach request must never spawn a duplicate process.
              // This covers both:
              // - sessions we are tracking (including in-flight attaches), and
              // - runners started outside this daemon (lock file check).
              const initialServiceability = await waitForTerminatingSessionRunnerExit({
                initialProbe: await probeSessionRunnerServiceability(normalizedExistingSessionId),
                probe: async () => await probeSessionRunnerServiceability(normalizedExistingSessionId),
                timeoutMs: configuration.daemonSpawnExistingSessionWaitForExitMs,
                pollIntervalMs: configuration.daemonSpawnExistingSessionWaitForExitPollIntervalMs,
              });
              const initialResumeDecision = resolveSessionRunnerResumeDecision(initialServiceability);
              // A local runner that itself reports `publisher_lost` is alive but can never claim the
              // queued input again. Replace it: stop exactly that runner incarnation, then the ordinary
              // spawn below, once the session's runner is proven absent. This is not an explicit Stop
              // of the session, so it leaves automatic recovery, including any that requested this
              // Resume, to continue against the successor.
              const replacePublisherLostRunner = async (
                target: MatchedLostPublisherRunner,
              ): Promise<Extract<SpawnSessionResult, { type: 'error' }> | null> => {
                const refusal = {
                  type: 'error' as const,
                  errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
                  errorMessage: 'The existing session runtime can no longer receive queued messages and could not be safely replaced. Stop the session, then Resume again.',
                };
                // Re-check before Stop's side effects: the reporting runner must still be the only
                // tracked process Stop would signal.
                if (!isExactStopRunnerSoleTrackedRunner({
                  pidToTrackedSession,
                  sessionId: normalizedExistingSessionId,
                  exactRunner: target,
                })) {
                  logger.warn('[DAEMON RUN] Refusing to replace a lost-publisher runner that is no longer the session\'s only tracked runner', {
                    sessionId: normalizedExistingSessionId,
                    pid: target.pid,
                  });
                  return refusal;
                }
                logger.warn('[DAEMON RUN] Resume target reported a lost pending publisher; replacing its runner', {
                  sessionId: normalizedExistingSessionId,
                  pid: target.pid,
                });
                const stopResult = await stopSession(normalizedExistingSessionId, {
                  intent: { kind: 'replace_runner_incarnation', exactRunner: target },
                });
                if (
                  (stopResult.status === 'stopped' || stopResult.status === 'not_found')
                  && (await probeSessionRunnerServiceability(normalizedExistingSessionId)).state === 'runner_absent'
                ) {
                  return null;
                }
                logger.warn('[DAEMON RUN] Refusing Resume because the lost-publisher runner was not proven stopped', {
                  sessionId: normalizedExistingSessionId,
                  pid: target.pid,
                  stopStatus: stopResult.status,
                  ...(stopResult.status === 'incomplete' ? { stopReason: stopResult.reason } : {}),
                });
                return refusal;
              };
              if (initialResumeDecision.action === 'replace') {
                const replacementRefusal = await replacePublisherLostRunner(initialResumeDecision.target);
                if (replacementRefusal) return replacementRefusal;
              }
              if (initialResumeDecision.action === 'fence') {
                await publishSessionRunnerControlServiceability(normalizedExistingSessionId, initialServiceability);
                logger.debug('[DAEMON RUN] Resume target serviceability is unknown; refusing an unsafe duplicate spawn', {
                  sessionId: normalizedExistingSessionId,
                  reason: initialResumeDecision.reason,
                });
                return {
                  type: 'error',
                  errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
                  errorMessage: describeResumeFence(initialResumeDecision.reason),
                };
              }
              if (initialResumeDecision.action === 'wait_for_exit') {
                await publishSessionRunnerControlServiceability(normalizedExistingSessionId, initialServiceability);
                return {
                  type: 'error',
                  errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
                  errorMessage: 'The previous session runtime is still shutting down. Retry resume after it exits.',
                };
              }
              if (initialResumeDecision.action === 'adopt') {
                if (respawn) throw new SessionRunnerRespawnSuppressedError('already_running');
                // If the daemon has *just* requested the runner to stop (e.g. aborting a handoff),
                // a best-effort "restart on source" can race and leave the session stopped. When
                // we detect an in-flight stop marker, wait briefly for the runner to exit before
                // applying the idempotent "already running" rule.
                if (configuration.daemonSpawnExistingSessionWaitForExitMs > 0) {
                  await waitForExistingSessionExitIfStopRequested({
                    sessionId: normalizedExistingSessionId,
                    pidToTrackedSession,
                    timeoutMs: configuration.daemonSpawnExistingSessionWaitForExitMs,
                    pollIntervalMs: configuration.daemonSpawnExistingSessionWaitForExitPollIntervalMs,
                  });
                }

                const serviceabilityAfterWait = await probeSessionRunnerServiceability(normalizedExistingSessionId);
                const resumeDecisionAfterWait = resolveSessionRunnerResumeDecision(serviceabilityAfterWait);
                if (resumeDecisionAfterWait.action === 'replace') {
                  const replacementRefusal = await replacePublisherLostRunner(resumeDecisionAfterWait.target);
                  if (replacementRefusal) return replacementRefusal;
                }
                if (resumeDecisionAfterWait.action === 'fence') {
                  await publishSessionRunnerControlServiceability(normalizedExistingSessionId, serviceabilityAfterWait);
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
                    errorMessage: describeResumeFence(resumeDecisionAfterWait.reason),
                  };
                }
                if (resumeDecisionAfterWait.action === 'wait_for_exit') {
                  await publishSessionRunnerControlServiceability(normalizedExistingSessionId, serviceabilityAfterWait);
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
                    errorMessage: 'The previous session runtime is still shutting down. Retry resume after it exits.',
                  };
                }
                if (resumeDecisionAfterWait.action === 'adopt') {
                  if (!await waitForDaemonSessionArchiveAdmission({
                    sessionId: normalizedExistingSessionId, credentials,
                    isShutdownRequested: () => shutdownInitiated,
                  })) {
                    return {
                      type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED,
                      errorMessage: 'Cannot resume an archived session. Unarchive it explicitly before resuming.',
                    };
                  }
                  let trackedSessions = Array.from(pidToTrackedSession.values())
                    .filter((tracked) => tracked.happySessionId === normalizedExistingSessionId);
                  const tracked = trackedSessions.length === 1 ? trackedSessions[0] : undefined;
                  const refusal = await validateExistingRunnerWorkspace(normalizedOptions, tracked);
                  if (refusal) return refusal;
                  if (acceptanceHooks?.onBeforeExistingRunnerAccepted) {
                    const acceptance = await acceptExistingRunner(
                      normalizedExistingSessionId, tracked, acceptanceHooks.onBeforeExistingRunnerAccepted,
                    );
                    if (acceptance.type === 'error') return acceptance;
                    if (acceptance.tracked) trackedSessions = [acceptance.tracked];
                  }
                  const runnerAcceptance = resolveExistingRunnerAcceptance({
                    requestedSpawnNonce: normalizedOptions.spawnNonce,
                    trackedSpawnNonces: trackedSessions.map((tracked) => tracked.spawnOptions?.spawnNonce),
                  });
                  logger.debug(`[DAEMON RUN] Resume requested for ${normalizedExistingSessionId}, but session is already running`);
                  await refreshTrackedSessionsRuntimeSnapshot({
                    sessionId: normalizedExistingSessionId,
                    incomingOptions: normalizedOptions,
                    trackedSessions,
                    credentials,
                  });
                  await sessionMachineControlRecovery.reconcileSession(normalizedExistingSessionId);
                  // Best-effort: wake the live runner's pending queue so a queued message is
                  // delivered promptly on resume. The RESULT is intentionally advisory only.
                  //
                  // Root-cause invariant (daemon-restart mass-kill, Family A2): a session that
                  // passes the canonical `isSessionRunnerActive` check above is alive and servable
                  // and MUST be adopted. A transient pending-queue probe failure (the RPC handler
                  // is not yet registered during a startup/reattach window, or the runtime is mid
                  // turn) is NOT proof of a stale runner. Stopping + respawning here was the
                  // destructive escape hatch that killed live Claude runners en masse after a daemon
                  // restart marked them (falsely) inactive. Never kill a live, servable runner over
                  // a momentary probe result; it will drain its queue once its handler is ready.
                  // The one exception is decided before adoption: the exact local runner that itself
                  // reports `publisher_lost` has spent its one reconnect, and the server refuses its
                  // every claim, so it can never drain. Only that positive, incarnation-bound report
                  // replaces a runner; a missing, failed, foreign or unbindable probe never implies it.
                  const hasExplicitCatchUpCursor = typeof normalizedOptions.initialTranscriptAfterSeq === 'number';
                  const hasFreshUserRequestAuthorization =
                    normalizedOptions.executionAuthorization?.provenance === 'user_request'
                    && typeof normalizedOptions.executionAuthorization.requestId === 'string'
                    && normalizedOptions.executionAuthorization.requestId.trim().length > 0;
                  if (hasExplicitCatchUpCursor && hasFreshUserRequestAuthorization) {
                    try {
                      await inactiveUsageLimitRecoveryScheduler.checkNow({
                        sessionId: normalizedExistingSessionId,
                      });
                    } catch (error) {
                      // Recovery selection is advisory to prompt delivery. A transient store or
                      // provider-check failure must not strand the fresh user-authored prompt;
                      // the runner can still consume it and report the provider outcome normally.
                      logger.warn('[DAEMON RUN] Explicit user-request recovery check failed; continuing with the one-shot pending queue wake', {
                        sessionId: normalizedExistingSessionId,
                        error: serializeAxiosErrorForLog(error),
                      });
                    }
                  }
                  const pendingQueueNudge = await nudgeAttachedExistingSessionPendingQueue({
                    requestedExistingSessionId: normalizedExistingSessionId,
                    resolved: { type: 'success', sessionId: normalizedExistingSessionId },
                    credentials,
                    isShutdownRequested: () => shutdownInitiated,
                  });
                  if (pendingQueueNudge.type === 'error') {
                    logger.debug('[DAEMON RUN] Resume target pending-queue wake was unavailable; adopting the live runner without replacement (it will drain once its queue handler is ready)', {
                      sessionId: normalizedExistingSessionId,
                      reason: pendingQueueNudge.errorMessage,
                    });
                  }
                  await publishSessionRunnerControlServiceability(normalizedExistingSessionId, serviceabilityAfterWait);
                  const result = {
                    type: 'success',
                    sessionId: normalizedExistingSessionId,
                    runnerAcceptance,
                  } satisfies Extract<SpawnSessionResult, { type: 'success' }>;
                  registerRunner(normalizedExistingSessionId);
                  onExplicitResumeAccepted?.();
                  daemonSpawnAttemptRegistry.rememberAccepted({ spawnNonce: normalizedOptions.spawnNonce, result });
                  daemonSpawnAttemptRegistry.settle(normalizedOptions.spawnNonce ?? '', result);
                  return result;
                }
              }
            }

            // Only a failed no-effect archive read is retried. Release the physical-spawn
            // slot between reads so one unavailable session cannot block unrelated starts.
            const retryArchiveAdmission = createBackoff({
              maxFailureCount: Number.POSITIVE_INFINITY,
              shouldRetry: (error) => error instanceof SessionArchiveAdmissionUnavailableError && !shutdownInitiated,
              retryAfterMs: (error) => error instanceof SessionArchiveAdmissionUnavailableError ? error.retryAfterMs : undefined,
            });
            return await retryArchiveAdmission(async () => await spawnConcurrencyGate.run(async () => {
              const resolvedDirectory = normalizedOptions.directory;
              let {
                directory,
                sessionId,
                machineId,
                approvedNewDirectoryCreation = true,
                existingSessionAttachPayload,
                resume,
                existingSessionId,
                permissionMode,
                permissionModeUpdatedAt,
                agentModeId,
                agentModeUpdatedAt,
                modelId,
                modelUpdatedAt,
                initialTranscriptAfterSeq,
                initialGoal,
                initialTitle,
                pendingFirstInput,
                experimentalCodexAcp,
                codexBackendMode,
                agentRuntimeDescriptorV1,
                backendTarget,
              } = normalizedOptions;
              const normalizedResume = typeof resume === 'string' ? resume.trim() : '';
              const normalizedExistingSessionId = typeof existingSessionId === 'string' ? existingSessionId.trim() : '';
              const freshInitialTitle = normalizedExistingSessionId ? undefined : initialTitle;
              // This read belongs after the queue: a pre-queue snapshot cannot authorize
              // a later physical start, and a supplied attach payload is not archive authority.
              if (normalizedExistingSessionId && !await readDaemonSessionArchiveAdmission({
                sessionId: normalizedExistingSessionId, credentials,
                isShutdownRequested: () => shutdownInitiated,
              })) {
                return {
                  type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED,
                  errorMessage: 'Cannot resume an archived session. Unarchive it explicitly before resuming.',
                };
              }
              const canonicalCodexBackendMode = resolveCanonicalCodexBackendMode({
                codexBackendMode,
                experimentalCodexAcp,
                agentRuntimeDescriptorV1,
              });

              // NOTE: existing-session idempotency is handled before entering the spawn concurrency gate.
              let effectiveResume = normalizedResume;
              const catalogAgentId = resolveCatalogAgentIdFromBackendTarget(backendTarget);

              // A disabled backend never gets a new runner: fresh, forked/replayed, or resumed.
              // Live runners were already adopted above and are not relaunched. Refuse before any
              // existing-session recovery can retire terminal state for a launch that will not happen.
              const launchAccountSettings = getActiveAccountSettingsSnapshot()?.settings as Record<string, unknown> | undefined;
              const backendDisabledError = resolveBackendDisabledSpawnError({
                backendTarget: backendTarget ?? { kind: 'builtInAgent', agentId: catalogAgentId },
                settings: launchAccountSettings,
              });
              if (backendDisabledError) return backendDisabledError;

              let sessionAttachPayload: import('@/agent/runtime/sessionAttachPayload').SessionAttachFilePayload | null = null;
              let existingSessionPersistedMetadata: Record<string, unknown> | null = null;
              // The daemon's own authenticated read of the resumed session. It is made for every
              // existing session, so the session's persisted options, materialization identity and
              // connected-service source authority always come from it. A caller-supplied attach
              // payload only names the attach file; it is never that read and never skips it.
              let existingSessionAttachContext: ExistingSessionAttachContext | null = null;
              let savedCreateEnvironment: Record<string, string> = {};
              if (normalizedExistingSessionId) {
                const storedCredentials = await readCredentials().catch(() => null);
                const effectiveCredentials = storedCredentials ?? credentials;
                const tokenForFetch = effectiveCredentials?.token ?? '';

                const attachContext = await resolveExistingSessionAttachContext({
                  token: tokenForFetch,
                  sessionId: normalizedExistingSessionId,
                  backendTarget: backendTarget ?? { kind: 'builtInAgent', agentId: catalogAgentId },
                  credentials: effectiveCredentials,
                });

                if (!attachContext.ok) {
                  return mapExistingSessionAttachFailureToSpawnError(attachContext.reason);
                }
                try {
                  savedCreateEnvironment = await readSessionCreateEnvironment(
                    configuration.activeServerDir, normalizedExistingSessionId, effectiveCredentials.encryption,
                  );
                } catch {
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED,
                    errorMessage: 'Could not restore the environment saved when this session was created.',
                  };
                }

                existingSessionAttachContext = attachContext;
                existingSessionPersistedMetadata = attachContext.metadata;
                if (existingSessionAttachPayload) {
                  sessionAttachPayload = existingSessionAttachPayload;
                } else {
                  sessionAttachPayload = attachContext.attachPayload;
                  if (!effectiveResume) {
                    const derivedResume = typeof attachContext.vendorResumeId === 'string' ? attachContext.vendorResumeId.trim() : '';
                    if (derivedResume) {
                      effectiveResume = derivedResume;
                    }
                  }
                }

                sessionAttachPayload = applyInitialTranscriptAfterSeqToAttachPayload(sessionAttachPayload, initialTranscriptAfterSeq);
              }

              if (normalizedExistingSessionId && !quotaPreservedOptions) {
                const requestExecutionAuthorization = normalizedOptions.executionAuthorization;
                const runtimeSnapshot = resolveSessionRuntimeSnapshot({
                  incomingOptions: {
                    ...normalizedOptions,
                    ...(effectiveResume ? { resume: effectiveResume } : {}),
                  },
                  persistedMetadata: existingSessionPersistedMetadata,
                  persistedVendorResumeId: effectiveResume || null,
                });
                normalizedOptions = {
                  ...runtimeSnapshot.spawnOptions,
                  ...(requestExecutionAuthorization ? { executionAuthorization: requestExecutionAuthorization } : {}),
                };
                if (normalizedOptions.connectedServices) {
                  // Resume keeps only this session's own per-session assignment, from its persisted record.
                  normalizedOptions = {
                    ...normalizedOptions,
                    connectedServices: restoreConnectedServicePerSessionAssignmentFromPersisted(
                      normalizedOptions.connectedServices,
                      existingSessionPersistedMetadata?.connectedServices,
                    ),
                  };
                }
                resume = normalizedOptions.resume;
                permissionMode = normalizedOptions.permissionMode;
                permissionModeUpdatedAt = normalizedOptions.permissionModeUpdatedAt;
                agentModeId = normalizedOptions.agentModeId;
                agentModeUpdatedAt = normalizedOptions.agentModeUpdatedAt;
                modelId = normalizedOptions.modelId;
                modelUpdatedAt = normalizedOptions.modelUpdatedAt;
                effectiveResume = typeof resume === 'string' ? resume.trim() : '';
              }

              // A terminal restart can give one vendor conversation a new Happier
              // identity. Per-Happier-id admission above cannot see that sibling.
              if (effectiveResume) {
                for (const tracked of pidToTrackedSession.values()) {
                  if (tracked.happySessionId === normalizedExistingSessionId) continue;
                  const trackedResume = tracked.vendorResumeId ?? tracked.spawnOptions?.resume
                    // Terminal registration can precede its provider-id report.
                    ?? extractResumeIdFromCommand(tracked.processCommand ?? '');
                  if (trackedResume !== effectiveResume) continue;
                  const trackedTarget = tracked.spawnOptions?.backendTarget;
                  const sameTarget = backendTarget?.kind === 'configuredAcpBackend'
                    ? trackedTarget?.kind === 'configuredAcpBackend' && trackedTarget.backendId === backendTarget.backendId
                    : trackedTarget?.kind !== 'configuredAcpBackend' && resolveTrackedSessionCatalogAgentId(tracked) === catalogAgentId;
                  if (!sameTarget) continue;
                  const presence = await classifyTrackedSessionRunnerPresence({ tracked });
                  if (presence === 'absent') continue;
                  logger.warn('[DAEMON RUN] Refusing a second entry for an existing provider conversation', {
                    sessionId: normalizedExistingSessionId || null,
                    existingSessionId: tracked.happySessionId,
                    presence,
                  });
                  return {
                    type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.INVALID_REQUEST,
                    errorMessage: 'This conversation already has another session runner. Open its existing session, or stop that runner before resuming.',
                  };
                }
              }

              const nativeSpawnSelection = resolveAgentNativeSpawnDefinitiveRejection({
                agentId: catalogAgentId,
                selection: {
                  modelId: normalizedOptions.modelId,
                  acpSessionModeId: normalizedOptions.agentModeId,
                  sessionConfigOptionOverrides: normalizedOptions.sessionConfigOptionOverrides,
                },
              });
              if (!nativeSpawnSelection.ok) {
                return {
                  type: 'error',
                  errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED,
                  errorMessage: 'Agent-native selection is invalid.',
                };
              }

              if (
                normalizedExistingSessionId
                && backendTarget?.kind === 'builtInAgent'
                && backendTarget.agentId === 'claude'
              ) {
                try {
                  normalizedOptions = await resolveClaudeEndpointRecoverySpawnOptions({
                    happyHomeDir: configuration.happyHomeDir,
                    sessionId: normalizedExistingSessionId,
                    defaultOptions: normalizedOptions,
                    loadTerminalHostAdapters,
                    retireExactTerminalControlServiceability: retireTerminalControlServiceabilityForAttachment,
                    proveExactSessionRunnerAbsent: async () => (
                      await probeSessionRunnerServiceability(normalizedExistingSessionId)
                    ).state === 'runner_absent',
                  });
                } catch (error) {
                  if (!(error instanceof ClaudeEndpointRecoveryFenceError)) throw error;
                  logger.warn('[DAEMON RUN] Refusing Claude Resume before spawn because exact terminal recovery is fenced', {
                    sessionId: normalizedExistingSessionId,
                    reason: error.reason,
                  });
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
                    errorMessage: error.message,
                  };
                }
              }

              const piResumeEnvironment = preparePiResumeEnvironment({
                options: normalizedOptions,
                catalogAgentId,
                happyHomeDir: configuration.happyHomeDir,
                logger,
                savedPiPath: savedCreateEnvironment.HAPPIER_PI_PATH,
              });
              if (!piResumeEnvironment.ok) {
                return { type: 'error', errorCode: piResumeEnvironment.errorCode, errorMessage: piResumeEnvironment.errorMessage };
              }
              normalizedOptions = piResumeEnvironment.options;
              if (quotaPreservedOptions && !isDeepStrictEqual(normalizedOptions, quotaPreservedOptions)) {
                throw new Error('quota_recovery_respawn_options_changed');
              }

              // This is the single final environment owner. Existing-session recovery and every
              // other spawn normalization must complete before validation snapshots the child env.
              const envKeysPreview = normalizedOptions.environmentVariables && typeof normalizedOptions.environmentVariables === 'object'
                ? Object.keys(normalizedOptions.environmentVariables as Record<string, unknown>)
                : [];
              const environmentVariablesValidation = validateEnvVarRecordStrict(normalizedOptions.environmentVariables);
              logger.debugLargeJson('[DAEMON RUN] Spawning session', {
                directory: resolvedDirectory,
                sessionId: normalizedOptions.sessionId,
                machineId: normalizedOptions.machineId,
                approvedNewDirectoryCreation: normalizedOptions.approvedNewDirectoryCreation,
                backendTarget: normalizedOptions.backendTarget,
                profileId: normalizedOptions.profileId,
                hasPendingFirstInput: normalizedOptions.pendingFirstInput !== undefined,
                hasInitialTranscriptAfterSeq: typeof normalizedOptions.initialTranscriptAfterSeq === 'number',
                hasInitialGoal: normalizedOptions.initialGoal !== undefined,
                hasResume: typeof normalizedOptions.resume === 'string' && normalizedOptions.resume.trim().length > 0,
                windowsRemoteSessionLaunchMode: normalizedOptions.windowsRemoteSessionLaunchMode,
                windowsRemoteSessionConsole: normalizedOptions.windowsRemoteSessionConsole,
                windowsTerminalWindowName: normalizedOptions.windowsTerminalWindowName,
                environmentVariableCount: envKeysPreview.length,
                environmentVariableKeys: envKeysPreview,
                environmentVariablesValid: environmentVariablesValidation.ok,
                environmentVariablesError: environmentVariablesValidation.ok ? null : environmentVariablesValidation.error,
              });

              if (!environmentVariablesValidation.ok) {
                return {
                  type: 'error',
                  errorCode: SPAWN_SESSION_ERROR_CODES.INVALID_ENVIRONMENT_VARIABLES,
                  errorMessage: environmentVariablesValidation.error,
                };
              }

              // Configured ACP resume is catalog-declared policy plus ACP initialize negotiation.
              // Never turn an inactive resume into a fresh provider session when either proof is absent.
              if (backendTarget?.kind === 'configuredAcpBackend' && (effectiveResume || normalizedExistingSessionId)) {
                const configuredBackend = launchAccountSettings
                  ? resolveConfiguredAcpBackendFromAccountSettings(launchAccountSettings, backendTarget.backendId)
                  : null;
                const supportsConfiguredResume = Boolean(configuredBackend?.capabilities.supportsLoadSession);
                if (!supportsConfiguredResume) {
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.RESUME_NOT_SUPPORTED,
                    errorMessage: `Resume is not supported for configured ACP backend '${backendTarget.backendId}'.`,
                  };
                }
                if (normalizedExistingSessionId && !effectiveResume) {
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.RESUME_NOT_SUPPORTED,
                    errorMessage: `Configured ACP backend '${backendTarget.backendId}' cannot resume because its matching provider session ID is missing.`,
                  };
                }
              } else if (effectiveResume) {
                const vendorResumeSupport = await getVendorResumeSupport(
                  catalogAgentId,
                );
                const ok = vendorResumeSupport(
                  canonicalCodexBackendMode
                    ? { codexBackendMode: canonicalCodexBackendMode }
                    : { experimentalCodexAcp },
                );
                if (!ok) {
                  const supportLevel = requireCatalogEntry(catalogAgentId).vendorResumeSupport;
                  const qualifier = supportLevel === 'experimental' ? ' (experimental and not enabled)' : '';
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.RESUME_NOT_SUPPORTED,
                    errorMessage: `Resume is not supported for agent '${catalogAgentId}'${qualifier}.`,
                  };
                }
              }
              let directoryCreated = false;

              const catalogEntry = requireCatalogEntry(catalogAgentId);
              const daemonSpawnHooks = catalogEntry.getDaemonSpawnHooks
                ? await catalogEntry.getDaemonSpawnHooks()
                : null;

              let spawnResourceCleanupOnFailure: (() => void) | null = null;
              let spawnResourceCleanupOnExit: (() => void) | null = null;
              let spawnResourceCleanupArmed = false;
              let sessionAttachCleanup: (() => Promise<void>) | null = null;
              const cleanupSessionAttachResources = async (primaryError?: unknown): Promise<void> => {
                const cleanup = sessionAttachCleanup;
                sessionAttachCleanup = null;
                try { await cleanup?.(); } catch (cleanupError) {
                  if (primaryError !== undefined) {
                    throw new AggregateError([primaryError, cleanupError], 'Session launch failed with incomplete attach-file cleanup', { cause: primaryError });
                  }
                  throw cleanupError;
                }
              };

              const ensuredDirectory = await ensureSessionDirectory({
                directory: resolvedDirectory,
                approvedNewDirectoryCreation,
              });
              if (!ensuredDirectory.ok) {
                logger.debug(`[DAEMON RUN] Directory setup failed for ${resolvedDirectory}`, ensuredDirectory.response);
                return ensuredDirectory.response;
              }
              directoryCreated = ensuredDirectory.directoryCreated;

              try {

                const cleanupSpawnResources = () => {
                  if (spawnResourceCleanupOnFailure && !spawnResourceCleanupArmed) {
                    const cleanup = spawnResourceCleanupOnFailure;
                    spawnResourceCleanupOnFailure = null;
                    spawnResourceCleanupOnExit = null;
                    cleanup();
                  }
                };

                let connectedServiceAuth: Awaited<ReturnType<typeof resolveConnectedServiceAuthForSpawn>> = null;
                const fallbackMaterializationKey =
                  normalizedExistingSessionId ||
                  (typeof sessionId === 'string' ? sessionId.trim() : '') ||
                  `spawn-${Date.now()}-${randomBytes(8).toString('hex')}`;
                let materializationKey = fallbackMaterializationKey;
                const connectedServiceAuthSessionId =
                  normalizedExistingSessionId ||
                  (typeof sessionId === 'string' ? sessionId.trim() : '') ||
                  undefined;

                if (
                  catalogAgentId === 'claude'
                  && shouldResolveConnectedServiceAuthForSpawn(normalizedOptions)
                  && spawnBringsClaudeEndpoint({
                    profileId: normalizedOptions.profileId,
                    environmentVariables: environmentVariablesValidation.env,
                    accountSettings: launchAccountSettings,
                    processEnv: process.env,
                  })
                ) {
                  // The profile's own address and key count. The runner reports the empty selection, so a continued
                  // Session doesn't show its earlier account any more.
                  normalizedOptions = {
                    ...normalizedOptions,
                    connectedServices: { v: 1, bindingsByServiceId: {} },
                    connectedServicesUpdatedAt: Math.max(Date.now(), (normalizedOptions.connectedServicesUpdatedAt ?? 0) + 1),
                    connectedServiceMaterializationIdentityV1: undefined,
                  };
                }

                if (shouldResolveConnectedServiceAuthForSpawn(normalizedOptions)) {
                  let repairedMissingMaterializationIdentity: Readonly<{
                    bindings: ConnectedServiceBindingsV1;
                    identity: ConnectedServiceMaterializationIdentityV1;
                  }> | null = null;
                  let connectedServiceMaterializationIdentityV1 =
                    readConnectedServiceMaterializationIdentityV1(
                      normalizedOptions.connectedServiceMaterializationIdentityV1,
                    );
                  if (!connectedServiceMaterializationIdentityV1) {
                    if (normalizedExistingSessionId) {
                      const normalizedConnectedServiceBindings = readConnectedServiceBindingsOrEmpty(
                        normalizedOptions.connectedServices,
                      );
                      const canRepairMissingIdentity = Boolean(effectiveResume) && Object.values(
                        normalizedConnectedServiceBindings.bindingsByServiceId,
                      ).some((binding) => binding.source === 'connected');
                      if (!canRepairMissingIdentity) {
                        return buildMaterializationIdentityMissingSpawnErrorResult({
                          agentId: catalogAgentId,
                          reason: 'missing_identity_and_resume_state',
                        });
                      }
                      connectedServiceMaterializationIdentityV1 = createConnectedServiceMaterializationIdentity();
                      repairedMissingMaterializationIdentity = {
                        bindings: normalizedConnectedServiceBindings,
                        identity: connectedServiceMaterializationIdentityV1,
                      };
                    } else {
                      connectedServiceMaterializationIdentityV1 = createConnectedServiceMaterializationIdentity();
                    }
                  }
                  materializationKey = connectedServiceMaterializationIdentityV1.id;
                  normalizedOptions = {
                    ...normalizedOptions,
                    connectedServiceMaterializationIdentityV1,
                  };
                  try {
                    const connectedServiceSpawnQuotaProbeDeadlineAtMs = Date.now()
                      + DEFAULT_CONNECTED_SERVICE_QUOTA_FETCH_TIMEOUT_MS;
                    const activeAccountSettings = getActiveAccountSettingsSnapshot();
                    // K1 §2: only continuity-gate the spawn when shared-state continuity was requested
                    // for this agent. The gate proves the post-materialization target the vendor reads;
                    // a fresh (no-resume) spawn or an isolated spawn is not gated.
                    // RD-OPI-3: clamp the REQUESTED policy to the provider-EFFECTIVE state mode —
                    // providers whose descriptor reports `state.supported: false` (always-false
                    // reachability verifiers) must not enroll in the hard resume gate.
                    const spawnSharedStateContinuityRequested = resolveEffectiveProviderStateMode({
                      requestedStateMode: resolveConnectedServicesProviderStateSharingPolicyV1(
                        (activeAccountSettings?.settings as { connectedServicesProviderStateSharingSettingsV1?: unknown } | null)
                          ?.connectedServicesProviderStateSharingSettingsV1,
                        catalogAgentId,
                      ).stateMode,
                      descriptor: await getConnectedServiceStateSharingDescriptor(catalogAgentId),
                    }) === 'shared';
                    // A session is only ever bound to its provider's one account pool (Eric, 2026-12-08):
                    // the resolver maps a single-account binding onto that pool, and the session takes
                    // the pool binding it returns (`connectedServicesBindings`, below).
                    const admittedAuth = transitionLaunch?.admittedAuth;
                    connectedServiceAuth = await resolveConnectedServiceAuthForSpawn({
                      ...(admittedAuth && admittedAuth.materializationId === connectedServiceMaterializationIdentityV1.id
                        ? { admittedAuth: admittedAuth.credentials } : {}),
                      agentId: catalogAgentId,
                      sessionDirectory: resolvedDirectory,
                      connectedServicesBindingsRaw: normalizedOptions.connectedServices,
                      materializationKey,
                      connectedServiceMaterializationIdentityV1,
                      activeServerDir: configuration.activeServerDir,
                      baseDir: connectedServicesMaterializationBaseDir,
                      credentials,
                      api,
                      accountUsageStore: providerAccountUsageStore,
                      runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
                      quotaFreshnessMs: connectedServiceAuthQuotaFreshnessMs,
                      nowMs: () => Date.now(),
                      sessionId: connectedServiceAuthSessionId,
                      authGroupSwitchCoordinator: createLaunchAuthGroupSwitchCoordinator(connectedServiceAuthSessionId ?? materializationKey),
                      quotaProbeDeadlineAtMs: connectedServiceSpawnQuotaProbeDeadlineAtMs,
                      perSessionAssignment: credentialRespawns.has(options)
                        ? { ...perSessionAssignmentRuntime.spawnDeps, credentialRestart: credentialRespawns.get(options) }
                        : perSessionAssignmentRuntime.spawnDeps,
                      modelId: normalizedOptions.modelId ?? null,
                      accountSettings: activeAccountSettings?.settings ?? null,
                      processEnv: process.env,
                      nativeSource: normalizedExistingSessionId && existingSessionAttachContext
                        ? resolveExistingSessionSpawnNativeSource({
                            existingSessionId: normalizedExistingSessionId,
                            attachContext: existingSessionAttachContext,
                            materializationIdentity: connectedServiceMaterializationIdentityV1,
                          })
                        : NEW_CALLER_SPAWN_NATIVE_SOURCE,
                      credentialRefreshService: connectedServiceRefreshCoordinator,
                      vendorResumeId: effectiveResume || null,
                      existingSessionMetadata: existingSessionPersistedMetadata,
                      resumeReachabilityRequired: spawnSharedStateContinuityRequested,
                      userInitiated: normalizedOptions.executionAuthorization?.provenance === 'user_request',
                      sessionStateMode: normalizedOptions.handoffStateTransfer,
                      candidatePersistedSessionFile: normalizedOptions.handoffStateTransfer === 'existing'
                        ? null
                        : resolveConnectedServiceCandidatePersistedSessionFile(
                            catalogAgentId,
                            existingSessionPersistedMetadata,
                          ),
                    });
                    perSessionSpawnCustody.claim(connectedServiceAuth?.perSessionSpawnDecisionIds ?? []);
                    perSessionSpawnCustody.claimLaunched(connectedServiceAuth?.perSessionLaunchDecisionIds ?? []);
                    if (repairedMissingMaterializationIdentity && normalizedExistingSessionId) {
                      try {
                        await persistTrackedSessionBindings({
                          credentials,
                          sessionId: normalizedExistingSessionId,
                          normalizedBindings: repairedMissingMaterializationIdentity.bindings,
                          connectedServiceMaterializationIdentityV1:
                            repairedMissingMaterializationIdentity.identity,
                        });
                      } catch (error) {
                        const cleanup = connectedServiceAuth?.cleanupOnFailure
                          ?? connectedServiceAuth?.cleanupMaterializationRoot
                          ?? null;
                        cleanup?.();
                        logger.warn('[DAEMON RUN] Failed to persist repaired connected-service materialization identity after exact existing-session materialization', error);
                        return buildMaterializationIdentityMissingSpawnErrorResult({
                          agentId: catalogAgentId,
                          reason: 'identity_repair_persist_failed',
                        });
                      }
                      logger.warn('[DAEMON RUN] Repaired missing connected-service materialization identity after exact existing-session materialization', {
                        sessionId: normalizedExistingSessionId,
                        agentId: catalogAgentId,
                      });
                    }
                  } catch (error) {
                    // K1 §2: the post-materialization re-verify proved the resumed session is
                    // unreachable in the REAL materialized target. Fail closed BEFORE the vendor
                    // launches with the concrete structured continuity reason, instead of respawning
                    // into a missing session file ("Pi process exited"). D2: we keep the verbatim
                    // SPAWN_VALIDATION_FAILED code + message (legacy consumers unchanged) AND attach a
                    // structured `errorDetail` so the client can programmatically recognize "resume
                    // unreachable" and offer "start fresh under the new account".
                    if (error instanceof ConnectedServiceSpawnResumeUnreachableError) {
                      logger.warn('[DAEMON RUN] Connected services resume reachability re-verify failed; failing closed before spawn', {
                        agentId: error.agentId,
                        errorCode: error.errorCode,
                        failurePhase: error.failurePhase,
                        vendorResumeId: error.vendorResumeId,
                        cwd: error.cwd,
                        targetMaterializedRoot: error.targetMaterializedRoot,
                        reason: error.reason,
                      });
                      return buildSpawnResumeUnreachableErrorResult(error);
                    }
                    if (error instanceof ConnectedServiceSpawnAuthGroupAuthorityError && error.kind === 'quota_proof_unavailable') {
                      logger.warn('[DAEMON RUN] Connected-service quota evidence refresh did not complete before spawn; failing closed', {
                        agentId: catalogAgentId,
                        reason: error.kind,
                      });
                      return {
                        type: 'error',
                        errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED,
                        errorMessage: 'Connected service account availability could not be verified before launch. Please retry.',
                      };
                    }
                    if (error instanceof ConnectedServiceSpawnMaterializationError) {
                      logger.warn('[DAEMON RUN] Connected services materialization failed; failing closed before spawn', {
                        agentId: error.agentId,
                        diagnostics: error.diagnostics.map((diagnostic) => ({
                          code: diagnostic.code,
                          providerId: diagnostic.providerId,
                          serviceId: diagnostic.serviceId,
                          reason: diagnostic.reason,
                          severity: diagnostic.severity,
                        })),
                      });
                      return buildConnectedServiceMaterializationSpawnErrorResult(error);
                    }
                    if (error instanceof ConnectedServiceProviderPoolError) {
                      logger.warn('[DAEMON RUN] The service has no single account pool; refusing the spawn', {
                        agentId: catalogAgentId, errorCode: error.errorCode, serviceId: error.serviceId, groupIds: error.groupIds,
                      });
                      return {
                        type: 'error',
                        errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED,
                        errorMessage: `Connected service ${error.serviceId} needs exactly one account pool (${error.errorCode}).`,
                      };
                    }
                    if (error instanceof ConnectedServicePerSessionSpawnError) {
                      logger.warn('[DAEMON RUN] Per-session account assignment refused the spawn', {
                        agentId: catalogAgentId, code: error.code, retryAtMs: error.retryAtMs,
                      });
                      return buildPerSessionSpawnErrorResult(error, catalogAgentId);
                    }
                    const credentialRefreshErrorResult = buildConnectedServiceCredentialSpawnErrorResult({
                      agentId: catalogAgentId,
                      error,
                    });
                    if (credentialRefreshErrorResult) {
                      logger.warn('[DAEMON RUN] Connected services credential preflight failed; failing closed before spawn', {
                        agentId: catalogAgentId,
                        code: credentialRefreshErrorResult.errorMessage,
                        // Which account refused the spawn: the code alone cannot say.
                        ...readConnectedServiceSpawnFailureLogFields(credentialRefreshErrorResult),
                      });
                      if (!effectiveResume) transitionLaunch?.credentialRefused();
                      return credentialRefreshErrorResult;
                    }
                    logger.debug('[DAEMON RUN] Connected services resolution failed', error);
                    return {
                      type: 'error',
                      errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED,
                      errorMessage:
                        error instanceof Error
                          ? `Connected services resolution failed: ${error.message}`
                          : 'Connected services resolution failed.',
                    };
                  }
                }

                const effectiveConnectedServicesBindings =
                  connectedServiceAuth?.connectedServicesBindings ?? normalizedOptions.connectedServices;
                const effectiveSpawnOptionsBase: SpawnSessionOptions = {
                  ...normalizedOptions,
                  ...(effectiveConnectedServicesBindings
                    ? { connectedServices: effectiveConnectedServicesBindings }
                    : {}),
                };
                // A launch that only re-resolves the record it read keeps that record's stamp; a new choice is
                // stamped after every stamp it was chosen over (resolveLaunchConnectedServicesStamp).
                const launchConnectedServicesStamp = resolveLaunchConnectedServicesStamp({
                  read: normalizedOptions,
                  launched: effectiveConnectedServicesBindings,
                  stored: existingSessionPersistedMetadata,
                  nowMs: Date.now(),
                });
                if (launchConnectedServicesStamp === null) delete effectiveSpawnOptionsBase.connectedServicesUpdatedAt;
                else effectiveSpawnOptionsBase.connectedServicesUpdatedAt = launchConnectedServicesStamp;
                const sessionChildProcessEnv: NodeJS.ProcessEnv = { ...process.env };
                delete sessionChildProcessEnv[HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY];
                const childServerSelectionEnv = {
                  activeServerId: configuration.activeServerId,
                  canonicalServerUrl: configuration.serverUrl,
                  apiServerUrl: configuration.apiServerUrl,
                  webappUrl: configuration.webappUrl,
                };

                const spawnEnvironment = await resolveSpawnChildEnvironment({
                  options: { ...effectiveSpawnOptionsBase, directory: resolvedDirectory },
                  savedCreateEnvironment,
                  profileEnvironmentVariables: environmentVariablesValidation.env,
                  daemonSpawnHooks,
                  processEnv: sessionChildProcessEnv,
                  logDebug: (message) => logger.debug(message),
                  logInfo: (message) => logger.info(message),
                  logWarn: (message) => logger.warn(message),
                  connectedServiceAuth,
                  existingSessionMetadata: existingSessionPersistedMetadata,
                  accountSettings: launchAccountSettings,
                  credentials,
                });
                spawnResourceCleanupOnFailure = spawnEnvironment.cleanupOnFailure;
                spawnResourceCleanupOnExit = spawnEnvironment.cleanupOnExit;
                if (!spawnEnvironment.ok) {
                  cleanupSpawnResources();
                  return {
                    type: 'error',
                    errorCode: spawnEnvironment.errorCode,
                    errorMessage: spawnEnvironment.errorMessage,
                  };
                }
                const extraEnv = spawnEnvironment.expandedEnvironmentVariables;
                const downgradeLegacyImplicitTmuxRequest = shouldDowngradeLegacyImplicitTmuxRequest({
                  terminal: normalizedOptions.terminal,
                  backendTarget,
                });
                const terminalRequest = resolveTerminalRequestFromSpawnOptions({
                  happyHomeDir: configuration.happyHomeDir,
                  terminal: downgradeLegacyImplicitTmuxRequest ? undefined : normalizedOptions.terminal,
                  environmentVariables: extraEnv,
                });
                const selectedHost = isSelectableTerminalHost(terminalRequest.requested) ? terminalRequest.requested : null;
                const terminalPresentation = selectedHost
                  ? resolveDaemonTerminalPresentation({
                    hooks: daemonSpawnHooks,
                    host: selectedHost,
                    agentId: catalogAgentId,
                    configuredAcpBackend: backendTarget?.kind === 'configuredAcpBackend',
                    existingSessionId: normalizedExistingSessionId,
                    accountSettings: getActiveAccountSettingsSnapshot()?.settings ?? null,
                    runtimeSelection: {
                      experimentalCodexAcp,
                      codexBackendMode,
                      agentRuntimeDescriptorV1,
                      directory: resolvedDirectory,
                      environmentVariables: extraEnv,
                    },
                    processEnv: { ...sessionChildProcessEnv, ...spawnEnvironment.extraEnvForChild },
                  })
                  : null;
                // Resolve the selected host in the daemon's terminal context, before
                // provider authentication can replace the child's configuration root.
                // The same admitted endpoint serves hosted runners and optional clients.
                // agent-manager publishes no availability capability, so every presentation it would host
                // is refused here, before a controller or row can start without it. The registry is
                // probed per spawn so an install or upgrade is admitted without a daemon restart.
                const agentManagerAdmission = selectedHost === 'agent_manager' && terminalPresentation?.kind !== 'none'
                  ? resolveTerminalHost({
                    preference: 'agent_manager',
                    platform: { os: process.platform, arch: process.arch },
                    adapters: await createDefaultTerminalHostRegistry({ preference: selectedHost }),
                    tmuxAvailable: false,
                    zellijAvailable: false,
                  })
                  : null;
                if (agentManagerAdmission && agentManagerAdmission.status !== 'resolved') {
                  throw new TerminalHostStartupError({
                    hostKind: 'agent_manager',
                    reason: 'installation_unavailable',
                    message: agentManagerAdmission.message,
                    launchFailure: { launchDisposition: 'not_started', cleanupIncomplete: false },
                  });
                }
                const admittedAgentManagerAdapter = agentManagerAdmission?.status === 'resolved' ? agentManagerAdmission.adapter : null;
                const admittedHerdrContext = terminalRequest.requested === 'herdr' && terminalPresentation?.kind !== 'none'
                  ? await prepareHerdrTerminalContext({ sessionName: terminalRequest.herdr.sessionName,
                    existingSessionId: normalizedExistingSessionId || undefined })
                  : null;
                const extraEnvForChild = {
                  ...spawnEnvironment.extraEnvForChild,
                  ...(terminalPresentation?.childEnv ?? {}),
                };
                const materializationDiagnostics = spawnEnvironment.materializationDiagnostics;
                const trackedSessionEnvironmentVariables = buildTrackedSessionRespawnEnvironmentVariables({
                  expandedEnvironmentVariables: extraEnv,
                  extraEnvForChild,
                });
                const trackedSpawnOptions = buildTrackedSpawnOptions({
                  options: effectiveSpawnOptionsBase,
                  environmentVariables: trackedSessionEnvironmentVariables,
                  materializationDiagnostics,
                  terminalPresentation: terminalPresentation ?? undefined,
                });

            let sessionAttachFilePath: string | null = null;
            let initialTitleFilePath: string | null = null;
            if (normalizedExistingSessionId) {
              if (!sessionAttachPayload) {
                throw new Error('Missing session attach payload for existing session');
              }
              const attach = await createSessionAttachFile({
                happySessionId: normalizedExistingSessionId,
                payload: sessionAttachPayload,
              });
              sessionAttachFilePath = attach.filePath;
              sessionAttachCleanup = attach.cleanup;
            } else if (freshInitialTitle) {
              try {
                const titleFile = await createInitialSessionTitleFile(freshInitialTitle);
                initialTitleFilePath = titleFile.filePath;
                sessionAttachCleanup = titleFile.cleanup;
              } catch {
                logger.infoFile('[DAEMON RUN] Initial title handoff unavailable (initial_title_handoff_failed)');
              }
            }
            const requestedInitialTitle = initialTitleFilePath ? freshInitialTitle : undefined;

            const stackProcessKindOverride = resolveStackProcessKindOverrideForSessionSpawn(process.env);
            // Read at every spawn: `happier daemon session-debug-log` changes one session's runner
            // level from its next start without a daemon restart.
            // A failure to read the switch leaves it off and is logged; it never fails the spawn.
            const sessionRunnerDebugLogEnv = normalizedExistingSessionId
              ? await resolveSessionRunnerDebugLogEnvForSpawn({
                sessionId: normalizedExistingSessionId,
                resolveDaemonStateDir: () => dirname(configuration.daemonStateFile),
                warn: (message, details) => logger.warn(message, details),
              })
              : {};
            if (sessionRunnerDebugLogEnv.HAPPIER_LOG_LEVEL) {
              logger.infoFile('[DAEMON RUN] Session runner debug log switch is on; spawning this runner at debug level', {
                sessionId: normalizedExistingSessionId,
              });
            }
            const extraEnvForChildWithMessage = {
              ...extraEnvForChild,
              ...(sessionAttachFilePath
                ? { HAPPIER_SESSION_ATTACH_FILE: sessionAttachFilePath }
                : {}),
              ...(pendingFirstInput
                ? { [HAPPIER_DAEMON_PENDING_FIRST_INPUT_ENV_KEY]: serializePendingFirstInputForEnv(pendingFirstInput) }
                : {}),
              ...(initialTitleFilePath
                ? { [HAPPIER_DAEMON_INITIAL_TITLE_FILE_ENV_KEY]: initialTitleFilePath }
                : {}),
              ...(initialGoal
                ? { [HAPPIER_DAEMON_INITIAL_GOAL_ENV_KEY]: serializeDaemonInitialGoalForEnv(initialGoal) }
                : {}),
              ...stackProcessKindOverride,
              ...sessionRunnerDebugLogEnv,
            };

            const tmuxRequested = terminalRequest.requested === 'tmux';
            const tmuxRunnerRequested = tmuxRequested && terminalPresentation?.kind === 'runner';
            const tmuxAvailable = tmuxRunnerRequested ? await isTmuxAvailable() : false;
            let useTmux = tmuxAvailable && tmuxRunnerRequested;

            const tmuxSessionName = tmuxRequested ? terminalRequest.tmux.sessionName : undefined;
            const tmuxTmpDir = tmuxRequested ? terminalRequest.tmux.tmpDir : null;
            const tmuxCommandEnv: Record<string, string> = {};
            if (tmuxTmpDir) {
              tmuxCommandEnv.TMUX_TMPDIR = tmuxTmpDir;
            }

            let tmuxFallbackReason: string | null = null;

            if (!tmuxAvailable && tmuxRunnerRequested) {
              tmuxFallbackReason = 'tmux is not available on this machine';
              logger.debug('[DAEMON RUN] tmux requested but tmux is not available; falling back to regular spawning');
            }

            const acceptanceFailure = await runRunnerAcceptanceHook(acceptanceHooks?.onBeforeRunnerLaunchAccepted);
            if (acceptanceFailure) {
              cleanupSpawnResources();
              await cleanupSessionAttachResources(new Error(acceptanceFailure.errorMessage));
              return acceptanceFailure;
            }
            assertRespawnCurrent();
            // From here a launch adapter may create a process whose existence is not yet observable;
            // a later failure no longer proves the decisions were never used (spec A.4, T17).
            await perSessionSpawnCustody.markLaunchAttempted();

            assertRespawnCurrent();
            const liveRunnerSnapshotFingerprints = resolveLiveRunnerSnapshotFingerprints(getCurrentChildren());
            const runtimeDecision = resolveHappyCliSubprocessRuntimeDecision({ liveRunnerSnapshotFingerprints });
            const runnerLaunchOptions: HappyCliSubprocessLaunchOptions = {
              preferWindowsPackagedBinary: true,
              liveRunnerSnapshotFingerprints,
              ...(runtimeDecision ? { runtimeDecision } : {}),
            };
            const sessionControlArgs = buildHappySessionControlArgs({
              resume: effectiveResume,
              existingSessionId: normalizedExistingSessionId,
              backendTarget,
              permissionMode,
              permissionModeUpdatedAt,
              agentModeId,
              agentModeUpdatedAt,
              modelId,
              modelUpdatedAt,
            });

            // A runner process now owns this attempt's per-session decisions; its proved absence
            // (not elapsed time) is what later lets them be released.
            const recordPerSessionSpawnRunner = async (pid: number) => {
              const processInstanceFingerprint = readProcessInstanceFingerprintSync(pid);
              await perSessionSpawnCustody.recordRunner({ pid, ...(processInstanceFingerprint ? { processInstanceFingerprint } : {}) })
                .catch((error) => logger.warn('[ConnectedServices] Failed to record per-session spawn runner', error));
            };
            let observedSpawnExit: Parameters<typeof onChildExited>[1] | null = null;
            let runnerWebhookCompletion: ReturnType<typeof waitForSessionWebhook> | undefined;
            const exitedBeforeFinalizationResult = (): Extract<SpawnSessionResult, { type: 'error' }> => ({
              type: 'error',
              errorCode: SPAWN_SESSION_ERROR_CODES.CHILD_EXITED_BEFORE_WEBHOOK,
              errorMessage: 'Child process exited before session startup was finalized',
            });
            // Launch adapters own process creation; every accepted runner has the same daemon custody.
            const registerAcceptedRunner = async (
              trackedSession: TrackedSession,
              actualSpawnOptions: SpawnSessionOptions,
              createWebhookCompletion: () => ReturnType<typeof waitForSessionWebhook>,
            ): Promise<Readonly<{ acceptedResult: SpawnSessionResult; webhookCompletion: ReturnType<typeof waitForSessionWebhook> }>> => {
              const pid = trackedSession.pid;
              // Begin the per-session runner record without yielding: tracking and the webhook
              // finalizer below must be registered synchronously, because each launch site arms
              // finalization right after this call returns (a yield here made every spawn fail
              // with 'Accepted runner tracking is unavailable').
              const perSessionRunnerRecorded = recordPerSessionSpawnRunner(pid);
              trackedSession.spawnOptionsCustody = 'accepted_live_launch';
              pidToTrackedSession.set(pid, trackedSession);
              respawn?.trackReplacement(trackedSession);
              if (spawnResourceCleanupOnExit) {
                spawnResourceCleanupByPid.set(pid, spawnResourceCleanupOnExit);
                spawnResourceCleanupArmed = true;
              }
              if (sessionAttachCleanup) {
                sessionAttachCleanupByPid.set(pid, sessionAttachCleanup);
                sessionAttachCleanup = null;
              }
              // Arm before the first asynchronous custody write: a fast child's exact
              // report must use the same finalization callback as every later report.
              const webhookCompletion = createWebhookCompletion();
              runnerWebhookCompletion = webhookCompletion;
              // Take the accepted marker's place in the per-PID marker queue before yielding, so
              // a fast child's report marker is written after it and is never replaced by it.
              const acceptedMarkerPersisted = persistAcceptedSpawnMarker({
                pid,
                spawnOptions: actualSpawnOptions,
                directory: resolvedDirectory,
                existingSessionId: normalizedExistingSessionId,
              }).then(() => ({ ok: true as const }), (error: unknown) => ({ ok: false as const, error }));
              try {
                if (normalizedExistingSessionId && (!respawn || respawn.isCurrent())) {
                  registerRunner(normalizedExistingSessionId, !respawn);
                }
                await perSessionRunnerRecorded;
                const acceptedMarker = await acceptedMarkerPersisted;
                if (!acceptedMarker.ok) throw acceptedMarker.error;
              } catch (error) {
                const currentPid = webhookCompletion.getCurrentPid();
                const timeout = pidToSpawnWebhookTimeout.get(currentPid);
                if (timeout) clearTimeout(timeout);
                pidToSpawnWebhookTimeout.delete(currentPid);
                pidToAwaiter.delete(currentPid);
                const resolveSpawn = pidToSpawnResultResolver.get(currentPid);
                pidToSpawnResultResolver.delete(currentPid);
                resolveSpawn?.({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
                  errorMessage: 'Accepted runner custody could not be persisted' });
                throw error;
              }
              // Only an explicit Resume supersedes Stop. Automatic launches that
              // entered an adapter before cancellation remain owned for Stop to reap.
              if (normalizedExistingSessionId && !respawn) {
                onExplicitResumeAccepted?.();
              }
              if (connectedServiceAuth && effectiveConnectedServicesBindings) {
                registerConnectedServiceRuntimeTargetForDaemon({
                  runtimeRegistry: connectedServiceRuntimeRegistry,
                  pid: webhookCompletion.getCurrentPid(),
                  agentId: catalogAgentId,
                  sessionId: connectedServiceAuthSessionId,
                  connectedServicesBindingsRaw: effectiveConnectedServicesBindings,
                  connectedServiceSelectionsEnv: connectedServiceAuth.env,
                  materializationKey,
                  connectedServiceMaterializationIdentityV1: normalizedOptions.connectedServiceMaterializationIdentityV1,
                  sessionDirectory: resolvedDirectory,
                  runtimeAccountIdentitySelections: connectedServiceAuth.runtimeAccountIdentitySelections,
                  onRegisteredTarget: clearMemberRuntimeStateWithSuccessfulSpawnEvidence,
                });
              }
              const acceptedResult = buildSpawnAcceptedResult({
                pid: webhookCompletion.getCurrentPid(),
                spawnNonce: trackedSpawnOptions.spawnNonce,
                fallbackSessionId: normalizedExistingSessionId,
                ...(requestedInitialTitle ? { requestedInitialTitle } : {}),
              });
              daemonSpawnAttemptRegistry.rememberAccepted({
                spawnNonce: trackedSpawnOptions.spawnNonce,
                result: acceptedResult,
              });
              finishAutomaticPreparation();
              return { acceptedResult, webhookCompletion };
            };

            // Host-specific binding/publication finishes before the common exact-session wake.
            const monitorRunnerWebhook = (params: {
              pid: number;
              logLabel: string;
              webhookCompletion: NonNullable<typeof runnerWebhookCompletion>;
              onSuccess?: (result: Extract<SpawnSessionResult, { type: 'success' }>) => Promise<void>;
            }): Promise<void> => {
              return params.webhookCompletion.then(async (result) => {
                let resolved = resolveSpawnWebhookResult({
                  pid: params.webhookCompletion.getCurrentPid(),
                  result,
                  pidToTrackedSession,
                  ...(requestedInitialTitle ? { requestedInitialTitle } : {}),
                  warn: (message) => logger.warn(message),
                });
                if (resolved.type === 'success' && observedSpawnExit) resolved = exitedBeforeFinalizationResult();
                if (resolved.type === 'success' && params.onSuccess) {
                  try {
                    await params.onSuccess(resolved);
                  } catch (error) {
                    logger.warn(`[DAEMON RUN] Failed to finalize spawned terminal attachment for PID ${params.pid} (${params.logLabel})`);
                    resolved = {
                      type: 'error',
                      errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
                      errorMessage: error instanceof Error ? error.message : String(error),
                    };
                  }
                }
                if (resolved.type === 'error' && resolved.errorCode === SPAWN_SESSION_ERROR_CODES.SESSION_WEBHOOK_TIMEOUT) {
                  const tracked = pidToTrackedSession.get(params.webhookCompletion.getCurrentPid());
                  if (tracked) tracked.launchWebhookTimedOut = true;
                  logger.debug(`[DAEMON RUN] Session webhook timeout for PID ${params.pid} (${params.logLabel})`);
                }
                if (resolved.type === 'success' && resolved.sessionId && !normalizedExistingSessionId) {
                  try {
                    registerRunner(resolved.sessionId);
                    await saveSessionCreateEnvironment(
                      configuration.activeServerDir, resolved.sessionId, spawnEnvironment.createEnvironment, credentials.encryption,
                    );
                  } catch {
                    resolved = {
                      type: 'error',
                      errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
                      errorMessage: 'Could not save the environment for restarting this session.',
                    };
                  }
                }
                if (resolved.type === 'success' && observedSpawnExit) resolved = exitedBeforeFinalizationResult();
                if (resolved.type === 'success' && resolved.sessionId) {
                  const registered = pidToTrackedSession.get(params.webhookCompletion.getCurrentPid());
                  if (registered) registered.registeredLaunchSessionId = resolved.sessionId;
                }
                daemonSpawnAttemptRegistry.settle(trackedSpawnOptions.spawnNonce ?? '', resolved);
                await nudgeAttachedExistingSessionPendingQueue({
                  requestedExistingSessionId: normalizedExistingSessionId,
                  credentials,
                  isShutdownRequested: () => shutdownInitiated,
                  resolved,
                });
              }).catch((error) => {
                logger.warn(`[DAEMON RUN] Session webhook monitor failed for PID ${params.pid} (${params.logLabel}): ${error instanceof Error ? error.message : String(error)}`);
                daemonSpawnAttemptRegistry.settle(trackedSpawnOptions.spawnNonce ?? '', {
                  type: 'error',
                  errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
                  errorMessage: error instanceof Error ? error.message : String(error),
                });
              });
            };
            const armRunnerWebhookFinalization = (
              registration: ReturnType<typeof registerAcceptedRunner>,
              params: Omit<Parameters<typeof monitorRunnerWebhook>[0], 'webhookCompletion'>,
            ): void => {
              const finalization = registration.then(({ webhookCompletion }) => monitorRunnerWebhook({
                ...params, webhookCompletion,
              }), () => undefined);
              const tracked = pidToTrackedSession.get(params.pid);
              if (!tracked) throw new Error('Accepted runner tracking is unavailable');
              const completion = runnerWebhookCompletion;
              if (!completion) throw new Error('Accepted runner waiter is unavailable');
              const custody: NonNullable<TrackedSession['startupCustody']> = { finalization, promotePid: completion.promotePid, observeExit: (exit) => {
                observedSpawnExit = exit;
                const currentPid = completion.getCurrentPid();
                const resolveSpawn = pidToSpawnResultResolver.get(currentPid);
                const timeout = pidToSpawnWebhookTimeout.get(currentPid);
                if (timeout) clearTimeout(timeout);
                pidToSpawnResultResolver.delete(currentPid);
                pidToSpawnWebhookTimeout.delete(currentPid);
                pidToAwaiter.delete(currentPid);
                resolveSpawn?.({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.CHILD_EXITED_BEFORE_WEBHOOK,
                  errorMessage: `Child process exited before session startup was finalized (pid=${params.pid})` });
              } };
              tracked.startupCustody = custody;
              void finalization.then(() => {
                if (tracked.startupCustody === custody) delete tracked.startupCustody;
                for (const current of pidToTrackedSession.values()) {
                  if (current.startupCustody === custody) delete current.startupCustody;
                }
              });
            };

            if (useTmux && tmuxSessionName !== undefined) {
              // Resolve empty-string session name (legacy "current/most recent") deterministically.
              let resolvedTmuxSessionName = tmuxSessionName;
              if (tmuxSessionName === '') {
                try {
                  const tmuxForDiscovery = new TmuxUtilities(undefined, tmuxCommandEnv);
                  const listResult = await tmuxForDiscovery.executeTmuxCommand([
                    'list-sessions',
                    '-F',
                    '#{session_name}\t#{session_attached}\t#{session_last_attached}',
                  ]);
                  resolvedTmuxSessionName =
                    selectPreferredTmuxSessionName(listResult?.stdout ?? '') ?? TmuxUtilities.DEFAULT_SESSION_NAME;
                } catch (error) {
                  logger.debug('[DAEMON RUN] Failed to resolve current/most-recent tmux session; defaulting to "happy"', error);
                  resolvedTmuxSessionName = TmuxUtilities.DEFAULT_SESSION_NAME;
                }
              }

              // Try to spawn in tmux session
              const sessionDesc = resolvedTmuxSessionName || 'current/most recent session';
              logger.debug(`[DAEMON RUN] Attempting to spawn session in tmux: ${sessionDesc}`);

              const agentSubcommand = resolveCliSubcommandFromBackendTarget(backendTarget);
              const windowName = `happy-${Date.now()}-${agentSubcommand}`;
              const tmuxTarget = `${resolvedTmuxSessionName}:${windowName}`;

              const terminalRuntimeArgs = [
                '--happy-terminal-mode',
                'tmux',
                '--happy-terminal-requested',
                'tmux',
                '--happy-tmux-target',
                tmuxTarget,
                ...(tmuxTmpDir ? ['--happy-tmux-tmpdir', tmuxTmpDir] : []),
              ];

                  // One launch identity per physical attempt; a failed tmux attempt that
                  // falls back to a regular spawn gets a fresh one there.
                  const tmuxLaunchId = createSessionLaunchId();
                  const { commandTokens, tmuxEnv, placement: tmuxPlacementIntent } = await buildTmuxSpawnConfig({
                    launchId: tmuxLaunchId,
                    agent: agentSubcommand,
                    directory: resolvedDirectory,
                    extraEnv: extraEnvForChildWithMessage,
                    startingMode: terminalPresentation?.startingMode ?? 'remote',
                    processEnv: sessionChildProcessEnv,
                    homeDir: configuration.happyHomeDir,
                    serverSelectionEnv: childServerSelectionEnv,
                    tmuxCommandEnv,
                    launchOptions: runnerLaunchOptions,
                    extraArgs: [
                      ...terminalRuntimeArgs,
                  ...sessionControlArgs,
                    ],
                  });
              const tmux = new TmuxUtilities(resolvedTmuxSessionName, tmuxCommandEnv);

          // Spawn in tmux with environment variables
          // Use merged env so tmux mode matches regular process spawn behavior.
          // Note: this may add many `-e` flags; if it becomes a problem we can optimize
          // by diffing against `tmux show-environment` in a follow-up.
              beginAutomaticPreparation();
              const tmuxResult = await tmux.spawnInTmux(commandTokens, {
                sessionName: resolvedTmuxSessionName,
                windowName: windowName,
                cwd: resolvedDirectory
              }, tmuxEnv);  // Pass complete environment for tmux session

          if (tmuxResult.success) {
            logger.debug(`[DAEMON RUN] Successfully spawned in tmux session: ${tmuxResult.sessionId}, PID: ${tmuxResult.pid}`);

            // Validate we got a PID from tmux
            if (!tmuxResult.pid) {
              throw new Error('Tmux window created but no PID returned');
            }
            const tmuxPid = tmuxResult.pid;
            // tmuxPid is the pane process. The pane runs a quoted shell command, so its
            // shell may stay outside while its child enters the scope; observing only
            // this PID then yields `unknown`, which best-effort coverage accepts.
            const tmuxLaunchOutcomeLog = startSessionLaunchOutcomeLog({
              launchId: tmuxLaunchId,
              mode: 'tmux',
              existingSessionId: normalizedExistingSessionId,
              pid: tmuxPid,
              placement: resolveSessionLaunchPlacement({
                intent: tmuxPlacementIntent,
                pid: tmuxPid,
                uid: process.getuid?.() ?? null,
              }),
              write: sessionLaunchOutcomeLogWriter,
            });

            // Resolve the actual tmux session name used (important when sessionName was empty/undefined)
            const tmuxSession = tmuxResult.sessionName ?? (resolvedTmuxSessionName || 'happy');
            const tmuxTrackedSpawnOptions = buildTrackedSpawnOptions({
              options: trackedSpawnOptions,
              actualTerminal: {
                mode: 'tmux',
                tmux: { sessionName: tmuxSession, isolated: terminalRequest.requested === 'tmux' && terminalRequest.tmux.isolated, tmpDir: tmuxTmpDir },
              },
            });

                // Create a tracked session for tmux windows - now we have the real PID!
                const trackedSession: TrackedSession = {
                  startedBy: 'daemon',
                  happySessionId: normalizedExistingSessionId || undefined,
                  pid: tmuxPid, // Real PID from tmux -P flag
                  launchedConnectedServices: structuredClone(tmuxTrackedSpawnOptions.connectedServices),
                  spawnOptions: tmuxTrackedSpawnOptions,
                  tmuxSessionId: tmuxResult.sessionId,
                  tmuxTmpDir: typeof tmuxTmpDir === 'string' && tmuxTmpDir.trim().length > 0 ? tmuxTmpDir.trim() : undefined,
                  vendorResumeId: effectiveResume || undefined,
                  directoryCreated,
                  message: directoryCreated
                    ? `The path '${resolvedDirectory}' did not exist. We created a new folder and spawned a new session in tmux session '${tmuxSession}'. Use 'tmux attach -t ${tmuxSession}' to view the session.`
                    : `Spawned new session in tmux session '${tmuxSession}'. Use 'tmux attach -t ${tmuxSession}' to view the session.`
                };

            const registration = registerAcceptedRunner(trackedSession, tmuxTrackedSpawnOptions,
              () => waitForSessionWebhook({
                pid: tmuxPid,
                pidToAwaiter,
                pidToSpawnResultResolver,
                pidToSpawnWebhookTimeout,
                timeoutErrorMessage: `Session webhook timeout for PID ${tmuxPid} (tmux)`,
                onTimeout: () => {
                  logger.debug(`[DAEMON RUN] Session webhook timeout for PID ${tmuxPid} (tmux)`);
                  tmuxLaunchOutcomeLog.webhookTimedOut();
                },
                onSuccess: (completedSession) => {
                  logger.debug(`[DAEMON RUN] Session ${completedSession.happySessionId} fully spawned with webhook (tmux)`);
                },
              }));
            // Preserve fast acknowledgement; the durable Pending row and server event own delivery.
            logger.debug(`[DAEMON RUN] Waiting for session webhook for PID ${tmuxPid} (tmux)`);
            armRunnerWebhookFinalization(registration, {
              pid: tmuxPid,
              logLabel: 'tmux',
              onSuccess: async (resolved) => {
                if (!resolved.sessionId) return;
                tmuxLaunchOutcomeLog.sessionBound(resolved.sessionId);
                await bindSpawnedTmuxTerminalAttachment({
                  happyHomeDir: configuration.happyHomeDir,
                  sessionId: resolved.sessionId,
                  tmuxSessionName: tmuxSession,
                  tmuxWindowId: tmuxResult.windowId ?? '',
                  ...(tmuxTmpDir ? { tmuxTmpDir } : {}),
                  disposeUnboundHost: async () => {
                    const target = `${tmuxSession}:${tmuxResult.windowId ?? ''}`;
                    if (!await tmux.killWindow(target)) {
                      throw new Error(`Failed to dispose unbound tmux window ${target}`);
                    }
                  },
                });
              },
            });
            const { acceptedResult } = await registration;
            return acceptedResult;
              } else {
                if (tmuxResult.launchDisposition !== 'not_started' || tmuxResult.cleanupIncomplete) {
                  // Preserve launch inputs while an already-submitted command may
                  // still consume them. The report path can identify a live runner.
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
                    errorMessage: 'Tmux runner launch could not be safely completed. Inspect tmux before retrying; no fallback runner was started.',
                  };
                }
                tmuxFallbackReason = tmuxResult.error ?? 'tmux spawn failed';
                logger.debug(`[DAEMON RUN] Failed to spawn in tmux: ${tmuxResult.error}, falling back to regular spawning`);
                useTmux = false;
              }
            }

            // Regular process spawning (fallback or if tmux not available)
            if (!useTmux) {
              logger.debug(`[DAEMON RUN] Using regular process spawning`);

          const agentCommand = resolveCliSubcommandFromBackendTarget(backendTarget);
              const args = [
                agentCommand,
                '--happy-starting-mode', terminalPresentation?.startingMode ?? 'remote',
                '--started-by', 'daemon'
              ];

              if (selectedHost && (terminalPresentation?.kind === 'provider' || terminalPresentation?.kind === 'provider_attach')) {
                args.push('--happy-terminal-mode', 'plain', '--happy-terminal-requested', selectedHost);
                if (terminalRequest.requested === 'herdr' && admittedHerdrContext) args.push(
                  '--happy-herdr-session-name', admittedHerdrContext.herdrSessionName,
                  '--happy-herdr-socket-path', admittedHerdrContext.herdrSocketPath);
                if (terminalRequest.requested === 'tmux') {
                  args.push('--happy-tmux-target', terminalRequest.tmux.sessionName);
                  if (terminalRequest.tmux.tmpDir) args.push('--happy-tmux-tmpdir', terminalRequest.tmux.tmpDir);
                }
              } else if (tmuxRunnerRequested) {
                const reason = tmuxFallbackReason ?? 'tmux was not used';
                args.push(
                  '--happy-terminal-mode',
                  'plain',
              '--happy-terminal-requested',
              'tmux',
                  '--happy-terminal-fallback-reason',
                  reason,
                );
              }

              args.push(...sessionControlArgs);
              const windowsLaunchMode = resolveWindowsRemoteSessionConsoleMode({
                platform: process.platform,
                requested: normalizedOptions.windowsRemoteSessionLaunchMode ?? normalizedOptions.windowsRemoteSessionConsole,
                env: process.env,
              });

              const waitForHostedRunnerSession = async (params: {
                pid: number;
                logLabel: string;
                /** The daemon hosts runners only in modes it can pass back through `--happy-terminal-mode`. */
                terminal: NonNullable<Metadata['terminal']> & { mode: TerminalMode };
                handle?: TerminalHostHandle;
                disposeUnboundHost?: () => Promise<void>;
              }): Promise<SpawnSessionResult> => {
                const hostedTrackedSpawnOptions = buildTrackedSpawnOptions({
                  options: trackedSpawnOptions,
                  actualTerminal: {
                    ...(trackedSpawnOptions.terminal?.mode === params.terminal.mode ? trackedSpawnOptions.terminal : {}),
                    mode: params.terminal.mode,
                  },
                });
                const trackedSession: TrackedSession = {
                  startedBy: 'daemon',
                  happySessionId: normalizedExistingSessionId || undefined,
                  pid: params.pid,
                  spawnOptions: hostedTrackedSpawnOptions,
                  launchedConnectedServices: structuredClone(hostedTrackedSpawnOptions.connectedServices),
                  vendorResumeId: effectiveResume || undefined,
                  hostedTerminal: params.terminal,
                  directoryCreated,
                  message: directoryCreated ? `The path '${resolvedDirectory}' did not exist. We created a new folder and spawned a new session there.` : undefined,
                };
                const pollMsRaw = typeof process.env.HAPPIER_DAEMON_VISIBLE_CONSOLE_EXIT_POLL_MS === 'string'
                  ? process.env.HAPPIER_DAEMON_VISIBLE_CONSOLE_EXIT_POLL_MS.trim()
                  : '';
                const pollMsParsed = pollMsRaw ? Number(pollMsRaw) : NaN;
                const pollMs = Number.isFinite(pollMsParsed) && pollMsParsed > 0 ? pollMsParsed : 5000;

                logger.debug(`[DAEMON RUN] Waiting for session webhook for PID ${params.pid} (${params.logLabel})`);

                const registration: ReturnType<typeof registerAcceptedRunner> = registerAcceptedRunner(trackedSession, hostedTrackedSpawnOptions,
                  () => waitForVisibleConsoleSessionWebhook({
                    pid: params.pid,
                    pollMs,
                    pidToAwaiter,
                    pidToSpawnResultResolver,
                    pidToSpawnWebhookTimeout,
                    onChildExited,
                  }));
                armRunnerWebhookFinalization(registration, {
                  pid: params.pid,
                  logLabel: params.logLabel,
                  onSuccess: async (resolved) => {
                    logger.debug(
                      `[DAEMON RUN] Session ${resolved.sessionId} fully spawned with webhook (${params.logLabel})`,
                    );
                    const resolvedSessionId =
                      typeof resolved.sessionId === 'string' ? resolved.sessionId.trim() : '';
                    if (resolvedSessionId) {
                      if (params.handle && params.disposeUnboundHost) {
                        await bindSpawnedTerminalHostAttachment({
                          happyHomeDir: configuration.happyHomeDir,
                          sessionId: resolvedSessionId,
                          handle: params.handle,
                          disposeUnboundHost: params.disposeUnboundHost,
                        });
                      }
                      if (!params.handle || !params.disposeUnboundHost) {
                        await writeTerminalAttachmentInfo({
                          happyHomeDir: configuration.happyHomeDir,
                          sessionId: resolvedSessionId,
                          terminal: params.terminal,
                        });
                      }
                      if (observedSpawnExit) return;
                      try {
                        await publishCurrentTerminalControlServiceability({
                          credentials,
                          happyHomeDir: configuration.happyHomeDir,
                          sessionId: resolvedSessionId,
                          state: 'servable',
                        });
                      } catch (error) {
                        logger.debug('[DAEMON RUN] Failed to publish spawned terminal control serviceability', {
                          sessionId: resolvedSessionId,
                          error: serializeAxiosErrorForLog(error),
                        });
                      }
                    }
                  },
                });
                const { acceptedResult } = await registration;
                return acceptedResult;
              };

              const buildWindowsHostedLaunchEnv = (launchSpec: ReturnType<typeof buildHappyCliSubprocessLaunchSpec>) =>
                buildSpawnChildProcessEnv({
                  homeDir: configuration.happyHomeDir,
                  processEnv: sessionChildProcessEnv,
                  extraEnv: {
                    ...extraEnvForChildWithMessage,
                    ...(launchSpec.env ?? {}),
                  },
                  serverSelectionEnv: childServerSelectionEnv,
                });

              const launchRunnerInTerminalHost = async (params: Readonly<{
                host: 'zellij' | 'herdr' | 'agent_manager';
                sessionName: string;
                startingMode: 'local' | 'remote';
              }>): Promise<SpawnSessionResult> => {
                const adapter = params.host === 'herdr'
                  ? (await createDefaultTerminalHostRegistry({
                    herdrSessionName: admittedHerdrContext?.herdrSessionName,
                    herdrSocketPath: admittedHerdrContext?.herdrSocketPath,
                  })).herdr
                  : params.host === 'agent_manager'
                    ? admittedAgentManagerAdapter
                    : (await loadTerminalHostAdapters())[params.host];
                const displayName = { zellij: 'Zellij', herdr: 'Herdr', agent_manager: 'agent-manager' }[params.host];
                if (!adapter) {
                  cleanupSpawnResources();
                  await cleanupSessionAttachResources(new Error(`${displayName} installation unavailable`));
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
                    errorMessage: `${displayName} hosting requires a supported ${displayName} installation on this machine.`,
                    errorDetail: { kind: 'terminal_host_unavailable', host: params.host, reason: 'installation_unavailable' },
                  };
                }
                const attachmentId = createTerminalAttachmentId();
                const { commandTokens, childEnv } = await buildHostedRunnerSpawnConfig({
                  host: params.host,
                  launchId: createSessionLaunchId(),
                  agent: agentCommand,
                  directory: resolvedDirectory,
                  extraEnv: extraEnvForChildWithMessage,
                  startingMode: params.startingMode,
                  processEnv: sessionChildProcessEnv,
                  homeDir: configuration.happyHomeDir,
                  serverSelectionEnv: childServerSelectionEnv,
                  launchOptions: runnerLaunchOptions,
                  extraArgs: [
                    '--happy-terminal-mode', params.host,
                    '--happy-terminal-requested', params.host,
                    ...(params.host === 'herdr'
                      ? ['--happy-herdr-session-name', admittedHerdrContext?.herdrSessionName ?? params.sessionName,
                        ...(admittedHerdrContext ? ['--happy-herdr-socket-path', admittedHerdrContext.herdrSocketPath] : [])]
                      : []),
                    '--happy-terminal-attachment-id', attachmentId,
                    ...sessionControlArgs,
                  ],
                });
                let handle: TerminalHostHandle | null = null;
                admitRespawnLaunch();
                try {
                  beginAutomaticPreparation();
                  const createdHandle = await adapter.createOrAttachHost({
                    sessionName: params.sessionName,
                    workingDirectory: resolvedDirectory,
                    spawnArgv: commandTokens,
                    spawnEnv: childEnv,
                    isolatedEnv: true,
                  });
                  handle = { ...createdHandle, attachmentId };
                  const liveness = await adapter.evaluateLiveness(handle);
                  if (!liveness.panePid) throw new Error(`${displayName} did not report the launched runner PID`);
                  const terminal = buildTerminalAttachmentMetadataFromHostHandle(handle);
                  if (terminal?.mode !== params.host) throw new Error(`${displayName} did not report a complete terminal attachment`);
                  return await waitForHostedRunnerSession({
                    pid: liveness.panePid,
                    logLabel: displayName,
                    terminal: { ...terminal, mode: params.host },
                    handle,
                    disposeUnboundHost: async () => await adapter.dispose(handle!),
                  });
                } catch (error) {
                  let launchFailure = resolveTerminalHostLaunchFailure(error);
                  let safeToDiscardInputs = launchFailure !== null && launchFailure.launchDisposition !== 'unconfirmed';
                  if (handle) {
                    try {
                      await adapter.dispose(handle);
                      safeToDiscardInputs = true;
                    } catch {
                      safeToDiscardInputs = false;
                    }
                  }
                  let failure = error;
                  if (safeToDiscardInputs) {
                    try {
                      cleanupSpawnResources();
                      await cleanupSessionAttachResources();
                    } catch (cleanupError) {
                      failure = new AggregateError([error, cleanupError], 'Terminal host runner launch failed with incomplete cleanup', { cause: error });
                      launchFailure = { launchDisposition: launchFailure?.launchDisposition ?? 'stopped', cleanupIncomplete: true };
                    }
                  }
                  logger.infoFile('[DAEMON RUN] Terminal host runner launch failed', {
                    host: params.host,
                    launchDisposition: safeToDiscardInputs ? launchFailure?.launchDisposition ?? 'stopped' : 'unconfirmed',
                    cleanupIncomplete: !safeToDiscardInputs || launchFailure?.cleanupIncomplete === true || failure !== error,
                  });
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
                    errorMessage: `${displayName} runner launch failed. Check ${displayName} before retrying: ${failure instanceof Error ? failure.message : String(failure)}`,
                    errorDetail: resolveTerminalHostUnavailableSpawnErrorDetail(error),
                  };
                }
              };

              if (selectedHost && terminalPresentation && !isTerminalPresentationHostable(selectedHost, terminalPresentation)) {
                cleanupSpawnResources();
                await cleanupSessionAttachResources(new Error('Terminal host cannot present this session'));
                return {
                  type: 'error',
                  errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
                  errorMessage: 'Herdr Core hosts only Claude sessions that use the unified terminal. Choose another terminal host for this session, or, for a Claude session, turn on the Claude unified terminal.',
                };
              }

              // The runner creates the herdr-core terminal after it starts; without a usable core the
              // session would fail there, so refuse here with the setup reason instead.
              if (selectedHost === 'herdr_core' && terminalPresentation?.kind === 'provider') {
                try {
                  await admitHerdrCore({
                    // Resolve from the runner's environment: a session or profile environment can
                    // name a different core than the daemon's own.
                    socketPath: resolveHerdrCoreSocketPath({
                      env: { ...sessionChildProcessEnv, ...extraEnvForChildWithMessage },
                      cwd: resolvedDirectory,
                    }),
                    actionTimeoutMs: configuration.claudeUnifiedTerminalHostActionTimeoutMs,
                  });
                } catch (error) {
                  cleanupSpawnResources();
                  await cleanupSessionAttachResources(error);
                  return {
                    type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
                    errorMessage: error instanceof Error ? error.message : 'herdr-core is not available on this machine.',
                    errorDetail: resolveTerminalHostUnavailableSpawnErrorDetail(error),
                  };
                }
              }

              if ((terminalRequest.requested === 'zellij' || terminalRequest.requested === 'agent_manager')
                && terminalPresentation?.kind === 'runner') {
                return await launchRunnerInTerminalHost({
                  host: terminalRequest.requested,
                  sessionName: `happier-${agentCommand}-${Date.now()}`,
                  startingMode: terminalPresentation.startingMode ?? 'local',
                });
              }

              if (terminalRequest.requested === 'herdr' && terminalPresentation?.kind === 'runner') {
                return await launchRunnerInTerminalHost({
                  host: 'herdr',
                  sessionName: admittedHerdrContext?.herdrSessionName ?? terminalRequest.herdr.sessionName,
                  startingMode: terminalPresentation.startingMode ?? 'local',
                });
              }

              if (windowsLaunchMode === 'windows_terminal' || windowsLaunchMode === 'console') {
                const windowsTerminalIdentity = buildWindowsTerminalWindowIdentity({
                  existingSessionId: normalizedExistingSessionId,
                  reservedSessionId: typeof sessionId === 'string' ? sessionId : undefined,
                  agentCommand,
                  windowName: resolveWindowsTerminalWindowName({
                    requested: normalizedOptions.windowsTerminalWindowName,
                    env: process.env,
                  }),
                });

                const tryConsoleLaunch = async (params: {
                  requested: 'windows_terminal' | 'console';
                  fallbackReason?: string;
                }): Promise<SpawnSessionResult> => {
                  const consoleArgs = buildWindowsHostedTerminalArgs({
                    baseArgs: args,
                    actualMode: 'windows_console',
                    requestedMode: params.requested,
                    fallbackReason: params.fallbackReason,
                  });
                  const launchSpec = buildHappyCliSubprocessLaunchSpec(consoleArgs, runnerLaunchOptions);
                  beginAutomaticPreparation();
                  const started = await startHappySessionInVisibleWindowsConsole({
                    filePath: launchSpec.filePath,
                    args: launchSpec.args,
                    workingDirectory: resolvedDirectory,
                    env: buildWindowsHostedLaunchEnv(launchSpec),
                  });

                  if (!started.ok) {
                    logger.debug('[DAEMON RUN] Failed to spawn visible Windows console session', { error: started.errorMessage });
                    cleanupSpawnResources();
                    await cleanupSessionAttachResources(new Error(started.errorMessage));
                    return {
                      type: 'error',
                      errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
                      errorMessage: started.errorMessage,
                    };
                  }

                  logger.debug(`[DAEMON RUN] Spawned visible-console session with PID ${started.pid}`);
                  return await waitForHostedRunnerSession({
                    pid: started.pid,
                    logLabel: params.requested === 'windows_terminal' ? 'windows console fallback' : 'visible console',
                    terminal: buildWindowsHostedTerminalAttachment({
                      actualMode: 'windows_console',
                      requestedMode: params.requested,
                      pid: started.pid,
                      fallbackReason: params.fallbackReason,
                    }),
                  });
                };

                if (windowsLaunchMode === 'windows_terminal') {
	                  const windowsTerminalArgs = buildWindowsHostedTerminalArgs({
	                    baseArgs: args,
	                    actualMode: 'windows_terminal',
	                    requestedMode: 'windows_terminal',
	                    windowId: windowsTerminalIdentity.windowId,
	                    title: windowsTerminalIdentity.title,
	                  });
                  const launchSpec = buildHappyCliSubprocessLaunchSpec(windowsTerminalArgs, runnerLaunchOptions);
                  beginAutomaticPreparation();
                  const started = await startHappySessionInWindowsTerminal({
                    filePath: launchSpec.filePath,
                    args: launchSpec.args,
                    workingDirectory: resolvedDirectory,
                    env: buildWindowsHostedLaunchEnv(launchSpec),
                    windowId: windowsTerminalIdentity.windowId,
                    title: windowsTerminalIdentity.title,
                  });

                  if (started.ok) {
                    logger.debug(`[DAEMON RUN] Spawned Windows Terminal session with PID ${started.pid}`);
                    return await waitForHostedRunnerSession({
                      pid: started.pid,
                      logLabel: 'windows terminal',
                      terminal: buildWindowsHostedTerminalAttachment({
                        actualMode: 'windows_terminal',
                        requestedMode: 'windows_terminal',
                        pid: started.pid,
                        windowId: windowsTerminalIdentity.windowId,
                        title: windowsTerminalIdentity.title,
                      }),
                    });
                  }

                  logger.debug('[DAEMON RUN] Failed to spawn Windows Terminal session; falling back to console', {
                    error: started.errorMessage,
                  });
                  return await tryConsoleLaunch({
                    requested: 'windows_terminal',
                    fallbackReason: started.errorMessage,
                  });
                }

                return await tryConsoleLaunch({ requested: 'console' });
              }

                  // NOTE: sessionId is reserved for future Happy session resume; we currently ignore it.
              const childProcessEnv = buildSpawnChildProcessEnv({
                homeDir: configuration.happyHomeDir,
                processEnv: sessionChildProcessEnv,
                extraEnv: extraEnvForChildWithMessage,
                serverSelectionEnv: childServerSelectionEnv,
              });
              const spawnOptions = {
                cwd: resolvedDirectory,
                // Daemon-managed session runners must survive daemon replacement and shutdown.
                // Keep them detached from the daemon lifecycle instead of piping them through it.
                detached: true,
                stdio: 'ignore' as const,
                windowsHide: true,
                env: childProcessEnv,
              };
              const childLaunchId = createSessionLaunchId();
              const childLaunchPlan = await resolveSystemdUserSessionLaunchSpec({
                launchId: childLaunchId,
                args,
                environment: childProcessEnv,
                launchOptions: runnerLaunchOptions,
              });
              const scopedLaunchSpec = childLaunchPlan.launchSpec;
              const childPlacementIntent: SessionLaunchPlacementIntent = childLaunchPlan.placement;
              beginAutomaticPreparation();
              const happyProcess = scopedLaunchSpec
                ? spawnChildProcess(
                  scopedLaunchSpec.filePath,
                  scopedLaunchSpec.args,
                  {
                    ...spawnOptions,
                    env: {
                      ...childProcessEnv,
                      ...(scopedLaunchSpec.env ?? {}),
                    },
                  },
                )
                : spawnHappyCLI(args, spawnOptions, runnerLaunchOptions);

              if (!happyProcess.pid) {
                logger.debug('[DAEMON RUN] Failed to spawn process - no PID returned');
                if (spawnResourceCleanupOnFailure && !spawnResourceCleanupArmed) {
                  spawnResourceCleanupOnFailure();
                  spawnResourceCleanupOnFailure = null;
                  spawnResourceCleanupOnExit = null;
                }
                await cleanupSessionAttachResources(new Error('Failed to spawn Happier process - no PID returned'));
                return {
                  type: 'error',
                errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_NO_PID,
                  errorMessage: 'Failed to spawn Happier process - no PID returned'
                };
              }

              logger.debug(`[DAEMON RUN] Spawned process with PID ${happyProcess.pid}`);
              happyProcess.unref();
              const childProcessKnownGone = () => happyProcess.exitCode !== null || happyProcess.signalCode !== null;
              // Observation runs beside the fast acknowledgement and never delays or gates it.
              const childLaunchOutcomeLog = startSessionLaunchOutcomeLog({
                launchId: childLaunchId,
                mode: 'child',
                existingSessionId: normalizedExistingSessionId,
                pid: happyProcess.pid,
                placement: resolveSessionLaunchPlacement({
                  intent: childPlacementIntent,
                  pid: happyProcess.pid,
                  uid: process.getuid?.() ?? null,
                  isKnownGone: childProcessKnownGone,
                }),
                write: sessionLaunchOutcomeLogWriter,
              });
              void applySpawnedChildOomScoreAdjustment({
                pid: happyProcess.pid,
                startupSource,
                logDebug: (message, context) => logger.debug(message, context),
              });
              const regularTrackedSpawnOptions = buildTrackedSpawnOptions({
                options: trackedSpawnOptions,
                ...(terminalPresentation?.kind === 'provider' || terminalPresentation?.kind === 'provider_attach'
                  ? {} : { actualTerminal: { mode: 'plain' as const } }),
              });
                  const trackedSession: TrackedSession = {
                    startedBy: 'daemon',
                    happySessionId: normalizedExistingSessionId || undefined,
                    pid: happyProcess.pid,
                    childProcess: happyProcess,
                    launchedConnectedServices: structuredClone(regularTrackedSpawnOptions.connectedServices),
                    spawnOptions: regularTrackedSpawnOptions,
                    vendorResumeId: effectiveResume || undefined,
                    directoryCreated,
                    message: directoryCreated ? `The path '${resolvedDirectory}' did not exist. We created a new folder and spawned a new session there.` : undefined
                  };

          const registration: ReturnType<typeof registerAcceptedRunner> = registerAcceptedRunner(trackedSession, regularTrackedSpawnOptions,
            () => {
              const completion = waitForSessionWebhook({
              pid: happyProcess.pid!,
              pidToAwaiter,
              pidToSpawnResultResolver,
              pidToSpawnWebhookTimeout,
              timeoutErrorMessage: `Session webhook timeout for PID ${happyProcess.pid}`,
              onTimeout: () => {
                logger.debug(`[DAEMON RUN] Session webhook timeout for PID ${happyProcess.pid}`);
                childLaunchOutcomeLog.webhookTimedOut({ processRunning: !childProcessKnownGone() });
              },
              onSuccess: (completedSession) => {
                logger.debug(`[DAEMON RUN] Session ${completedSession.happySessionId} fully spawned with webhook`);
              },
              });

          happyProcess.on('exit', (code, signal) => {
            logger.debug(`[DAEMON RUN] Child PID ${happyProcess.pid} exited with code ${code}, signal ${signal}`);
            if (happyProcess.pid) {
              // Observe only; canonical startup custody still owns settlement.
              if (pidToSpawnResultResolver.has(happyProcess.pid)) {
                childLaunchOutcomeLog.childExitedBeforeWebhook({ code, signal });
              }
              const exit = { reason: 'process-exited', code, signal };
              void onChildExited(happyProcess.pid, exit).catch((error) => {
                logger.warn('[DAEMON RUN] Failed to complete child-exit lifecycle after process exit', { pid: happyProcess.pid, error });
              });
            }
          });

          happyProcess.on('error', (error) => {
            logger.debug(`[DAEMON RUN] Child process error:`, error);
            if (happyProcess.pid) {
              if (pidToSpawnResultResolver.has(happyProcess.pid)) {
                childLaunchOutcomeLog.childErrorBeforeWebhook(error);
              }
              const exit = { reason: 'process-error', code: null, signal: null };
              void onChildExited(happyProcess.pid, exit).catch((error) => {
                logger.warn('[DAEMON RUN] Failed to complete child-exit lifecycle after process error', { pid: happyProcess.pid, error });
              });
            }
          });
              return completion;
            });
          // The durable Pending row survives process startup and owns provider delivery.
          logger.debug(`[DAEMON RUN] Waiting for session webhook for PID ${happyProcess.pid}`);
          armRunnerWebhookFinalization(registration, {
            pid: happyProcess.pid,
            logLabel: 'regular',
            onSuccess: async (resolved) => {
              if (resolved.sessionId) childLaunchOutcomeLog.sessionBound(resolved.sessionId);
            },
          });
          const { acceptedResult } = await registration;
          return acceptedResult;
        }

        // This should never be reached, but TypeScript requires a return statement
        return {
          type: 'error',
          errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
          errorMessage: 'Unexpected error in session spawning'
        };
              } catch (error) {
                let failure = error;
                try {
                  if (spawnResourceCleanupOnFailure && !spawnResourceCleanupArmed) {
                    const cleanup = spawnResourceCleanupOnFailure;
                    spawnResourceCleanupOnFailure = null;
                    spawnResourceCleanupOnExit = null;
                    cleanup();
                  }
                } catch (cleanupError) {
                  logger.infoFile('[DAEMON RUN] Spawn resource cleanup incomplete (spawn_resource_cleanup_incomplete)');
                  failure = new AggregateError([failure, cleanupError], 'Session launch failed with incomplete resource cleanup', { cause: failure });
                }
                try { await cleanupSessionAttachResources(); } catch (cleanupError) {
                  failure = new AggregateError([failure, cleanupError], 'Session launch failed with incomplete attach-file cleanup', { cause: failure });
                }
                if (failure instanceof SessionRunnerRespawnSuppressedError) throw failure;
                const errorMessage = failure instanceof Error ? failure.message : String(failure);
                logger.debug('[DAEMON RUN] Failed to spawn session:', failure);
                    return {
                      type: 'error',
                    errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
                      errorMessage: `Failed to spawn session: ${errorMessage}`,
                      errorDetail: resolveTerminalHostUnavailableSpawnErrorDetail(error),
                    };
                  }
              }));
          }).finally(() => transitionLaunch?.finish());
          } finally {
            finishAutomaticPreparation();
          }
                };
                // Per-session decisions created by a spawn attempt stay owned until a runner exists;
                // an attempt that ends without launching one releases them (spec A.4, T17).
                const spawnSessionNow = async (
                  options: SpawnSessionOptions,
                  acceptanceHooks?: SpawnSessionRunnerAcceptanceHooks,
                  respawn?: SessionRunnerRespawnAdmission & { markLaunchAdmitted(): void },
                ): Promise<SpawnSessionResult> => {
                  const perSessionSpawnCustody = perSessionAssignmentRuntime.createSpawnCustody({ launch: 'session_runner' });
                  let result: SpawnSessionResult;
                  try {
                    result = await spawnSessionUnderPerSessionCustody(options, acceptanceHooks, respawn, perSessionSpawnCustody);
                  } catch (error) {
                    await perSessionSpawnCustody.releaseIfNeverLaunched().catch((releaseError) => {
                      logger.debug('[ConnectedServices] Per-session spawn decision release failed (non-fatal)', releaseError);
                    });
                    throw error;
                  }
                  if (result.type !== 'success') {
                    await perSessionSpawnCustody.releaseIfNeverLaunched().catch((releaseError) => {
                      logger.debug('[ConnectedServices] Per-session spawn decision release failed (non-fatal)', releaseError);
                    });
                  }
                  return result;
                };

        // Resume spawns of an existing session read its connected-service binding before their
        // runner is tracked. An inactive auth switch that persists a new binding meanwhile waits for
        // these spawns so it can apply the accepted binding to the runner they register.
        const inFlightResumeSpawnsBySessionId = new Map<string, Map<Promise<SpawnSessionResult>, () => boolean>>();
        const spawnSession = async (
          options: SpawnSessionOptions,
          acceptanceHooks?: SpawnSessionRunnerAcceptanceHooks,
          respawnAdmission?: SessionRunnerRespawnAdmission,
        ): Promise<SpawnSessionResult> => {
          const resumeSessionId = typeof options.existingSessionId === 'string' ? options.existingSessionId.trim() : '';
          let automaticLaunchAdmitted = false;
          const spawn = spawnSessionNow(options, acceptanceHooks, respawnAdmission ? {
            ...respawnAdmission,
            markLaunchAdmitted: () => { automaticLaunchAdmitted = true; },
          } : undefined);
          if (!resumeSessionId) return await spawn;
          const spawns = inFlightResumeSpawnsBySessionId.get(resumeSessionId) ?? new Map();
          spawns.set(spawn, () => automaticLaunchAdmitted);
          inFlightResumeSpawnsBySessionId.set(resumeSessionId, spawns);
          try {
            return await spawn;
          } finally {
            spawns.delete(spawn);
            if (spawns.size === 0 && inFlightResumeSpawnsBySessionId.get(resumeSessionId) === spawns) {
              inFlightResumeSpawnsBySessionId.delete(resumeSessionId);
            }
          }
        };
        const settleRacingSessionSpawns = async ({ sessionId }: Readonly<{ sessionId: string }>): Promise<void> => {
          const spawns = inFlightResumeSpawnsBySessionId.get(sessionId.trim());
          if (!spawns || spawns.size === 0) return;
          await Promise.allSettled([...spawns.keys()]);
        };

        const temporaryThrottleResumeSnapshotsBySessionId = new Map<string, TrackedSession>();
        const findTemporaryThrottleTrackedSession = (sessionId: string): TrackedSession | null => {
          const normalizedSessionId = typeof sessionId === 'string' ? sessionId.trim() : '';
          if (!normalizedSessionId) return null;
          return getCurrentChildren().find((child) => child.happySessionId === normalizedSessionId)
            ?? temporaryThrottleResumeSnapshotsBySessionId.get(normalizedSessionId)
            ?? null;
        };
        // RD-REC-16: the throttle intent is durable but the in-memory resume snapshot is
        // not (and must not be persisted: spawn options can carry secret environment
        // values). After a daemon restart, rebuild the resume source from persisted
        // session metadata instead of dead-lettering the hydrated intent.
        const resolveTemporaryThrottleResumeSource = async (
          sessionId: string,
        ): Promise<TemporaryThrottleResumeSource | null> => {
          const tracked = findTemporaryThrottleTrackedSession(sessionId);
          if (tracked) return tracked;
          const effectiveCredentials = (await readCredentials().catch(() => null)) ?? credentials;
          const token = typeof effectiveCredentials?.token === 'string' ? effectiveCredentials.token.trim() : '';
          if (!effectiveCredentials || !token) return null;
          return await resolveInactiveTemporaryThrottleResumeSource({
            sessionId,
            fallbackMachineId: machineId,
            fetchSession: async (id) => await fetchSessionByIdCompat({ token, sessionId: id }),
            decryptSessionMetadata: (rawSession) => tryDecryptSessionMetadata({
              credentials: effectiveCredentials,
              rawSession,
            }),
          });
        };
        const temporaryThrottleRecoveryScheduler = new TemporaryThrottleRecoveryScheduler({
          nowMs: () => Date.now(),
          onStateChange: async (sessionId, intent, previous) => {
            try {
            const effectiveCredentials = (await readCredentials().catch(() => null)) ?? credentials;
            if (!effectiveCredentials) return;
            const rawSession = await fetchSessionByIdCompat({ token: effectiveCredentials.token, sessionId });
            if (!rawSession || rawSession.id !== sessionId) return;
            await updateSessionMetadataWithRetry({
              token: effectiveCredentials.token, credentials: effectiveCredentials, sessionId, rawSession,
              updater: (metadata) => projectTemporaryThrottleRecoveryMetadata(metadata, intent, previous),
            });
            } catch {
              logger.debug('[DAEMON RUN] Temporary throttle recovery presentation could not be published');
            }
          },
          baseBackoffMs: resolvePositiveIntEnv(
            process.env.HAPPIER_CONNECTED_SERVICES_TEMPORARY_THROTTLE_BASE_BACKOFF_MS,
            1_000,
            { min: 100, max: 60_000 },
          ),
          maxBackoffMs: resolvePositiveIntEnv(
            process.env.HAPPIER_CONNECTED_SERVICES_TEMPORARY_THROTTLE_MAX_BACKOFF_MS,
            60_000,
            { min: 1_000, max: 10 * 60_000 },
          ),
          store: createRecoveryIntentFileStore<TemporaryThrottleRecoveryIntent>(join(
            configuration.activeServerDir,
            'connected-services',
            'temporary-throttle-recovery.json',
          )),
          retry: async (_intent, { sessionId }) => {
            const tracked = await resolveTemporaryThrottleResumeSource(sessionId);
            if (!tracked) {
              temporaryThrottleResumeSnapshotsBySessionId.delete(sessionId);
              return {
                status: 'exhausted',
                lastError: 'temporary_throttle_session_not_found',
              };
            }
            return { status: 'ready' };
          },
          resume: async (intent, { sessionId }) => {
            const tracked = await resolveTemporaryThrottleResumeSource(sessionId);
            if (!tracked) {
              temporaryThrottleResumeSnapshotsBySessionId.delete(sessionId);
              throw new Error('temporary_throttle_session_not_found');
            }
            if (!intent.continuation) {
              return {
                status: 'terminal' as const,
                lastError: 'temporary_throttle_continuation_identity_missing',
              };
            }
            const result = await continueTrackedTemporaryThrottleSession({
              tracked,
              sessionId,
              credentials,
              readCredentials,
              spawnSession,
              attemptId: intent.issueFingerprint,
              continuation: intent.continuation,
            });
            if (result.status === 'continued') {
              temporaryThrottleResumeSnapshotsBySessionId.delete(sessionId);
              logger.debug('[DAEMON RUN] Temporary throttle recovery handed continuation to Pending', {
                sessionId,
              });
              return result;
            }
            if (result.status === 'superseded' || result.status === 'terminal') {
              temporaryThrottleResumeSnapshotsBySessionId.delete(sessionId);
              return result;
            }
            const runtimeResult = result.runtimeResult;
            if (runtimeResult.status === 'unavailable') {
              throw new Error(`temporary_throttle_resume_unavailable:${runtimeResult.reason}`);
            }
            throw new Error(`temporary_throttle_resume_failed:${runtimeResult.errorCode ?? runtimeResult.reason}`);
          },
        });
        temporaryThrottleRecoveryScheduler.hydrate();
        const temporaryThrottleRecovery = {
          enable: async (input: Parameters<typeof temporaryThrottleRecoveryScheduler.enable>[0]) => {
            const tracked = getCurrentChildren().find((child) => child.happySessionId === input.sessionId) ?? null;
            if (tracked) {
              temporaryThrottleResumeSnapshotsBySessionId.set(
                input.sessionId,
                snapshotTrackedSessionForTemporaryThrottleResume(tracked),
              );
            }
            return await temporaryThrottleRecoveryScheduler.enable(input);
          },
        };

        // Generic crash respawn remains opt-in. Deliberate recovery operations pass forcedRestart
        // through the manager and are bounded by their own intended-restart policy.
        const sessionRespawnEnabled = parseBooleanEnv(process.env.HAPPIER_DAEMON_SESSION_RESPAWN_ENABLED, false);
        const sessionRespawnMaxAttempts = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SESSION_RESPAWN_MAX_ATTEMPTS,
          10,
          { min: 0, max: 100 },
        );
        const sessionRespawnBaseDelayMs = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SESSION_RESPAWN_BASE_DELAY_MS,
          1_000,
          { min: 50, max: 5 * 60_000 },
        );
        const sessionRespawnMaxDelayMs = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SESSION_RESPAWN_MAX_DELAY_MS,
          60_000,
          { min: 50, max: 30 * 60_000 },
        );
        const sessionRespawnJitterMs = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SESSION_RESPAWN_JITTER_MS,
          250,
          { min: 0, max: 10_000 },
        );

        const isSessionAlreadyRunning = async (sessionId: string): Promise<boolean> => {
          return await isSessionRunnerActive(sessionId);
        };
        // A stopped runner marker is diagnostic state, not authorization to
        // recreate provider execution after a later daemon start.
        const prepareStopSessionForDaemonStop = (): void => {};
        const clearConnectedServiceRestartIntentForPid = (pid: number, logMessage: string): void => {
          void clearSessionMarkerConnectedServiceRestartIntent(pid).catch((error) => {
            logger.debug(logMessage, error);
          });
        };
        const recordConnectedServiceRestartIntent = async (tracked: TrackedSession): Promise<void> => {
          try {
            if (tracked.spawnOptions) {
              await refreshSessionMarkerRespawn({
                pid: tracked.pid,
                spawnOptions: tracked.spawnOptions,
                encryptionMaterial: credentials.encryption ?? undefined,
              });
            }
            await markSessionMarkerConnectedServiceRestartIntent({ pid: tracked.pid, requestedAtMs: Date.now() });
          } catch (error) {
            // The restart still runs in this daemon; only its survival across a daemon restart is lost.
            logger.warn('[DAEMON RUN] Failed to record connected-service restart intent before deferral', {
              sessionId: tracked.happySessionId,
              pid: tracked.pid,
              error: error instanceof Error ? error.message : String(error),
            });
          }
        };
        const sessionRespawnMaxRestarts = sessionRespawnMaxAttempts === 0 ? null : sessionRespawnMaxAttempts;
        const sessionIntendedRestartMaxAttempts = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SESSION_INTENDED_RESTART_MAX_ATTEMPTS,
          20,
          { min: 0, max: 200 },
        );
        const sessionIntendedRestartWindowMs = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SESSION_INTENDED_RESTART_WINDOW_MS,
          30 * 60_000,
          { min: 60_000, max: 24 * 60 * 60_000 },
        );
        const sessionRunnerRestartCompletionTimeoutMs = resolvePositiveIntEnv(
          process.env.HAPPIER_DAEMON_SESSION_RUNNER_RESTART_COMPLETION_TIMEOUT_MS,
          TIMEOUT_FLOOR_MS,
          { min: 1_000, max: 10 * 60_000 },
        );
        // Restart exit watches span the whole completion window and each probe spawns a process listing, so
        // poll at most twice a second; sub-second exit detection is well inside the restart UI budget.
        const sessionRunnerRestartExitPollIntervalMs = Math.max(
          configuration.daemonSpawnExistingSessionWaitForExitPollIntervalMs,
          500,
        );
        const sessionRunnerRestartCompletionWaiters = createRestartCompletionWaiters({
          timeoutMs: sessionRunnerRestartCompletionTimeoutMs,
        });
        const buildSessionRunnerRestartTerminalCompletion = (
          reason: SessionRunnerRespawnTerminalReason,
          detail?: string,
        ): RestartSessionRunnerCompletion => {
          const diagnostics = {
            respawnTerminalReason: reason,
            ...(detail ? { detail } : {}),
          };
          if (reason === 'not_authenticated') {
            return { ok: false, status: 'spawn_failed', reasonCode: 'missing_credentials', diagnostics };
          }
          if (reason === 'missing_spawn_options') {
            return { ok: false, status: 'spawn_failed', reasonCode: 'missing_spawn_options', diagnostics };
          }
          if (reason === 'already_running') {
            return { ok: false, status: 'partial_failure', reasonCode: 'restart_already_running', diagnostics };
          }
          if (reason === 'stop_requested' || reason === 'superseded_waiter') {
            return { ok: false, status: 'partial_failure', diagnostics };
          }
          return { ok: false, status: 'spawn_failed', diagnostics };
        };
        const connectedServiceRestartAmplificationGuard = createConnectedServiceSessionRestartAmplificationGuard();
        // Carry the exact credential and any forced recovery work across runner replacement.
        const credentialRestartWorkByPid = new Map<number, Readonly<{
          sessionId: string;
          work: CredentialRestartRunnerWork;
          profileId: string;
          serviceId: string;
          groupId: string;
        }>>();
        const continueAfterCredentialRestart = async (sessionId: string, previousPid: number): Promise<void> => {
          const entry = credentialRestartWorkByPid.get(previousPid);
          credentialRestartWorkByPid.delete(previousPid);
          if (!entry || entry.sessionId !== sessionId || entry.work.kind === 'idle') return;
          const effectiveCredentials = (await readCredentials().catch(() => null)) ?? credentials;
          const result = await continueSessionAfterCredentialRestart({
            sessionId,
            previousPid,
            work: entry.work,
            serviceId: entry.serviceId,
            resumePromptMode: await resolveContinuationResumePromptMode({
              credentials: effectiveCredentials,
              serviceId: ConnectedServiceIdSchema.safeParse(entry.serviceId).data,
              groupId: entry.groupId || null,
            }),
            customResumePrompt: readContinuationCustomResumePrompt(getActiveAccountSettingsSnapshot()?.settings ?? null),
            dispatcher: createConnectedServiceContinuationMessageDispatcher({ credentials: effectiveCredentials }),
          });
          logger.infoFile('[DAEMON RUN] Credential-restart continuation', {
            sessionId,
            previousPid,
            evidence: entry.work.evidence,
            interruptedOriginId: entry.work.interruptedOriginId,
            status: result.status,
          });
        };
        const guardedQuotaRecovery = createGuardedQuotaRecovery({
          core: connectedServiceSessionAuthSwitchCore,
          getChildren: getCurrentChildren,
          readRecoveryIntents: (sessionId) => runtimeAuthRecoveryScheduler?.readForSession(sessionId) ?? [],
          isTurnInFlight: (sessionId) => connectedServiceTurnDeferralQueue.isTurnInFlight(sessionId),
          nowMs: () => Date.now(),
        });

        const sessionRunnerRespawnManager = createSessionRunnerRespawnManager({
          enabled: sessionRespawnEnabled,
          maxRestarts: sessionRespawnMaxRestarts,
          maxIntendedRestarts: sessionIntendedRestartMaxAttempts,
          intendedRestartWindowMs: sessionIntendedRestartWindowMs,
          baseDelayMs: sessionRespawnBaseDelayMs,
          maxDelayMs: sessionRespawnMaxDelayMs,
          jitterMs: sessionRespawnJitterMs,
          isSessionAlreadyRunning,
          spawnSession: (options, admission) => spawnSession(options, undefined, admission),
          resolveRespawnOptions: async (input) => {
            const quotaRestart = guardedQuotaRecovery.restartForPid(input.previousPid);
            const options = await resolveRespawnSessionRuntimeSnapshot({
              ...input,
              ...(quotaRestart ? {
                preserveTrackedOptionsForQuotaRecovery: {
                  nativeId: quotaRestart.nativeId,
                },
              } : {}),
              credentials,
              readCredentials,
            });
            const refresh = credentialRestartWorkByPid.get(input.previousPid);
            if (refresh?.sessionId === input.sessionId && !quotaRestart) credentialRespawns.set(options, refresh);
            if (quotaRestart) quotaRespawnOptions.set(options, structuredClone(options));
            return options;
          },
          onRespawnSuccess: ({ sessionId, previousPid }) => {
            connectedServicesRestartRequestedPids.delete(previousPid);
            connectedServiceRestartAmplificationGuard.completePid(previousPid, { status: 'success' });
            clearConnectedServiceRestartIntentForPid(
              previousPid,
              '[DAEMON RUN] Failed to clear connected-service restart intent after respawn success',
            );
            const next = getCurrentChildren().find((child) => child.happySessionId === sessionId) ?? null;
            guardedQuotaRecovery.settleRestart(previousPid, next);
            sessionRunnerRestartCompletionWaiters.settle(sessionId, previousPid, {
              ok: true,
              ...(next ? { next: summarizeSessionRunnerEndpoint(next) } : {}),
            });
            void continueAfterCredentialRestart(sessionId, previousPid).catch((error) => {
              logger.warn('[DAEMON RUN] Credential-restart continuation failed', {
                sessionId,
                previousPid,
                error: serializeAxiosErrorForLog(error),
              });
            });
          },
          onRespawnTerminal: ({ sessionId, previousPid, reason, detail }) => {
            credentialRestartWorkByPid.delete(previousPid);
            guardedQuotaRecovery.failRestart(previousPid);
            connectedServicesRestartRequestedPids.delete(previousPid);
            connectedServiceRestartAmplificationGuard.completePid(
              previousPid,
              reason === 'not_authenticated'
                ? { status: 'terminal', reason }
                : { status: 'cleared' },
            );
            clearConnectedServiceRestartIntentForPid(
              previousPid,
              '[DAEMON RUN] Failed to clear connected-service restart intent after terminal respawn suppression',
            );
            sessionRunnerRestartCompletionWaiters.settle(
              sessionId,
              previousPid,
              buildSessionRunnerRestartTerminalCompletion(reason, detail),
            );
          },
          random: () => Math.random(),
          logDebug: (message, payload) => logger.debug(message, payload),
          logWarn: (message) => logger.warn(message),
        });

        let observeConnectedServiceRestartProcessMissing: ((tracked: TrackedSession) => Promise<void>) | null = null;

        const reconnectRevisionsBySession = new Map<string, Set<string>>();
        const wakePendingRestarts = pendingRunnerRestarts.wake;
        const connectedServiceTurnDeferralQueue = createConnectedServiceSwitchDeferralQueue({
          timeoutMs: CONNECTED_SERVICE_SWITCH_EXECUTION_TIMEOUT_MS,
          hasTrackedActiveTurn: (id) => getCurrentChildren().some((tracked) => tracked.happySessionId === id && Boolean(tracked.activeTurnId)),
          disableDeferral: String(process.env.HAPPIER_CONNECTED_SERVICES_DISABLE_TURN_DEFERRAL ?? '').trim() === '1',
          emitSessionEvent: (sessionId, event) => {
            void commitConnectedServiceAccountSwitchSessionEvent({
              credentials,
              sessionId,
              event,
              listConnectedServiceProfiles: api.listConnectedServiceProfiles.bind(api),
              getConnectedServiceAuthGroup: api.getConnectedServiceAuthGroup.bind(api),
            }).catch((error) => {
              logger.debug('[DAEMON RUN] Failed to commit connected-service switch deferral session event (non-fatal)', error);
            });
          },
        });

        // Lane F prevention: expose per-session turn-in-flight state to the OpenCode managed-server
        // auth-switch release path (a pure module that cannot import the daemon queue directly). The
        // release refuses to kill a server whose sole claimant is still mid-turn (closes the OQ-2
        // sole-claimant mid-turn-kill window). Cleared on shutdown (see cleanupAndShutdown).
        setOpenCodeConnectedServiceInFlightTurnProvider(
          (sessionId) => connectedServiceTurnDeferralQueue.isTurnInFlight(sessionId),
        );
        const resolveSessionRunnerActivityDisabledReason = (
          sessionId: string,
        ): SessionRunnerRestartDisabledReason | null => resolveSessionRunnerActivityDisabledReasonFromReaders(sessionId, {
          isTurnInProgress: (id) => connectedServiceTurnDeferralQueue.isTurnInFlight(id),
        });
        const readSessionRunnerServerRuntimeActivity = async (sessionId: string) => {
          try {
            const effectiveCredentials = (await readCredentials().catch(() => null)) ?? credentials;
            return await fetchSessionByIdCompat({ token: effectiveCredentials.token, sessionId });
          } catch (error) {
            logger.warn('[DAEMON RUN] Session runner restart skipped: server runtime activity unreadable', {
              sessionId,
              error: error instanceof Error ? error.message : String(error),
            });
            throw error;
          }
        };
        const isDaemonShuttingDown = (): boolean => shutdownInitiated || connectedServiceQuotaProducersQuiesced;

        const normalizeSwitchTarget = (input: Readonly<{
          serviceId?: string | null;
          profileId?: string | null;
          groupId?: string | null;
          generation?: number | null;
          credentialRevision?: string;
        }>): ConnectedServiceSwitchTarget => ({
          serviceId: typeof input.serviceId === 'string' ? input.serviceId : '',
          profileId: typeof input.profileId === 'string' ? input.profileId : '',
          groupId: typeof input.groupId === 'string' ? input.groupId : '',
          generation: typeof input.generation === 'number' && Number.isFinite(input.generation)
            ? Math.max(0, Math.trunc(input.generation))
            : 0,
          ...(input.credentialRevision === undefined ? {} : { credentialRevision: input.credentialRevision }),
        });

        const observePlannedRunnerRetirement = (waiter: RestartCompletionWaiter, sessionId: string): void => {
          const { tracked } = waiter;
          if (tracked.childProcess?.pid === readTrackedSessionRunner(tracked).pid) return;
          void waitForExistingSessionExitIfStopRequested({
            sessionId,
            pidToTrackedSession,
            timeoutMs: sessionRunnerRestartCompletionTimeoutMs,
            pollIntervalMs: sessionRunnerRestartExitPollIntervalMs,
            trackedPids: [tracked.pid],
            readCurrentTrackedSession: () => waiter.tracked,
            onExitObserved: (pid, exit) => onChildExited(pid, exit),
          }).catch((error) => {
            logger.warn('[DAEMON RUN] Failed to observe planned runner restart exit for reattached session', error);
          });
        };

        const requestConnectedServiceRestartWithDeferral = async (input: Readonly<{
          sessionId: string;
          tracked: TrackedSession;
          source: 'manual' | 'automatic';
          policy: 'defer_until_turn_boundary' | 'defer_until_idle';
          target: ConnectedServiceSwitchTarget;
          restartSignalDelayMs: number;
          restartDiagnostic: ConnectedServiceDaemonRestartDiagnosticInput;
          transcriptEventOwner: ConnectedServiceRestartRequestedTranscriptEventOwner;
          onSignalFailureLogMessage: string;
          awaitCompletion?: 'retirement' | 'replacement';
          allowRetiredRunner?: boolean;
          shouldSignal?: () => boolean | Promise<boolean>;
          /** The caller owns the boundary or supplies the final provider decision. */
          skipTurnDeferral?: boolean;
          attempt?: RestartAttempt;
          probeProviderRestart?: () => Promise<ClaudeRefreshRestartDecision>;
          providerRestartDecision?: () => ClaudeRefreshRestartDecision;
        }>): Promise<BoundaryResult & Readonly<{ signaled: boolean; notSignaledReason?: PlannedRunnerRestartNotSignaledReason; activityDisabledReason?: SessionRunnerRestartDisabledReason }>> => {
          // K5:gated_restart connected-service restarts route through the generic planned runner
          // restart primitive, preserving deferral, stale-owner checks, PID reservation, and respawn.
          const refreshRestart = input.restartDiagnostic.trigger === 'refresh_triggered_restart'
            || input.restartDiagnostic.trigger === 'reconnect_propagation';
          // A provider can report idle between messages while the server still owns the turn
          // or has queued input. Check both sources before retiring the runner.
          let workAtSignal: CredentialRestartRunnerWork = { kind: 'idle' };
          const request = (attempt: RestartAttempt) => requestPlannedRunnerRestart({
            completionWaiters: sessionRunnerRestartCompletionWaiters,
            awaitCompletion: input.awaitCompletion !== undefined,
            observeRunnerRetirement: observePlannedRunnerRetirement,
            sessionId: input.sessionId,
            tracked: input.tracked,
            reason: 'connected_service_switch',
            deferral: input.skipTurnDeferral === true
              ? { kind: 'none', target: input.attempt ? input.target : undefined }
              : {
                  kind: 'connected_service_switch',
                  source: input.source,
                  policy: input.policy,
                  requireTurnBoundary: refreshRestart,
                  target: input.target,
                  turnDeferralQueue: connectedServiceTurnDeferralQueue,
                },
            restartRequestedPids: connectedServicesRestartRequestedPids,
            pidToTrackedSession,
            canSignal: async () => {
              if (!attempt.current()) return false;
              if (!input.probeProviderRestart) attempt.watchBoundary();
              if (shutdownInitiated) return false;
              if (input.shouldSignal && !await input.shouldSignal()) return false;
              if (shutdownInitiated) return false;
              const activityDisabledReason = resolveSessionRunnerActivityDisabledReason(input.sessionId);
              if (!input.probeProviderRestart && activityDisabledReason) return activityDisabledReason;
              if (input.probeProviderRestart) {
                const decision = await input.probeProviderRestart();
                if (decision === 'defer' || decision === 'superseded') return false;
                if (input.shouldSignal && !await input.shouldSignal()) return false;
              }
              if (refreshRestart) {
                workAtSignal = await readCredentialRestartRunnerWork({
                  sessionId: input.sessionId,
                  previousPid: input.tracked.pid,
                  trackedActiveTurnId: input.tracked.activeTurnId,
                  readServerSession: async (sessionId) => {
                    const effectiveCredentials = (await readCredentials().catch(() => null)) ?? credentials;
                    return await fetchSessionByIdCompat({ token: effectiveCredentials.token, sessionId });
                  },
                });
              }
              return true;
            },
            isShuttingDown: isDaemonShuttingDown,
            requestSignal: async ({ runnerPid, shouldSignal, onSignalFailure, onProcessAlreadyMissing }) =>
              // K5:gated_restart raw signal is owned by planned runner restart deferral/reservation.
              await requestConnectedServiceSessionRestartSignal({
                pid: runnerPid,
                processGroupPid: resolveConnectedServiceRestartProcessGroupPid(input.tracked),
                delayMs: input.restartSignalDelayMs,
                shouldSignal,
                isShutdownRequested: () => shutdownInitiated,
                takeRestart: attempt.take,
                providerRestartDecision: input.providerRestartDecision,
                credentialRestartWork: refreshRestart ? () => workAtSignal : undefined,
                isTurnOpen: refreshRestart
                  ? () => Boolean(input.tracked.activeTurnId)
                    || connectedServiceTurnDeferralQueue.isTurnInFlight(input.sessionId)
                  : undefined,
                restartDiagnostic: input.restartDiagnostic,
                recordRestartDiagnostic: recordConnectedServiceRestartDiagnostic,
                restartAmplificationGuard: connectedServiceRestartAmplificationGuard,
                onSignalFailure,
                onProcessAlreadyMissing,
              }),
            observeProcessMissing: (tracked) => {
              if (observeConnectedServiceRestartProcessMissing) {
                void observeConnectedServiceRestartProcessMissing(tracked).catch((error) => {
                  logger.warn('[DAEMON RUN] Failed to stage connected-service restart process exit', { pid: tracked.pid, error });
                });
              } else {
                logger.warn('[DAEMON RUN] Connected-service restart process was already missing before exit observer was ready');
              }
            },
            clearRestartIntentForPid: (pid) => {
              clearConnectedServiceRestartIntentForPid(
                pid,
                '[DAEMON RUN] Failed to clear connected-service restart intent after skipped or failed signal',
              );
            },
            onRestartSignaled: () => {
              if (refreshRestart) {
                credentialRestartWorkByPid.set(input.tracked.pid, {
                  sessionId: input.sessionId,
                  work: workAtSignal,
                  profileId: input.target.profileId,
                  serviceId: input.target.serviceId,
                  groupId: input.target.groupId,
                });
              }
              if (shouldEmitConnectedServiceRestartRequestedSessionEvent({
                owner: input.transcriptEventOwner,
                signaled: true,
              })) {
                void commitConnectedServiceAccountSwitchSessionEvent({
                  credentials,
                  sessionId: input.sessionId,
                  event: buildConnectedServiceRestartRequestedSessionEvent(input.restartDiagnostic),
                }).catch((error) => {
                  logger.debug('[DAEMON RUN] Connected-service restart transcript event failed (non-fatal)', error);
                });
              }
            },
            onSignalFailureLogMessage: input.onSignalFailureLogMessage,
            logDebug: (message, payload) => logger.debug(message, payload),
            logWarn: (message, payload) => logger.warn(message, payload),
          });
          // A daemon stopping during a boundary wait leaves the target bindings and intent for recovery.
          const restart = await requestRestartAtTurnBoundary({
            tracked: input.tracked,
            pending: pendingRunnerRestarts,
            attempt: input.attempt,
            superseded: { signaled: false, notSignaledReason: 'superseded' as const },
            defer: refreshRestart,
            recordIntent: () => recordConnectedServiceRestartIntent(input.tracked),
            request: (attempt) => {
              workAtSignal = { kind: 'idle' };
              return request(attempt);
            },
            hasServerWork: () => workAtSignal.kind === 'interrupted',
            isCurrent: () => refreshRestart && !isDaemonShuttingDown()
              && pidToTrackedSession.get(input.tracked.pid) === input.tracked,
          });
          // A revoked idle grant returns to the same slot before retirement is required.
          if (!input.awaitCompletion || (input.probeProviderRestart && restart.notSignaledReason === 'activity_in_progress')) return restart;
          if (!restart.signaled) {
            throw Object.assign(
              new Error(`connected_service_restart_not_signaled:${restart.notSignaledReason ?? 'unknown'}`),
              { code: 'connected_service_restart_not_signaled', retryable: true },
            );
          }
          const completion = restart.completion;
          const accepted = input.awaitCompletion === 'replacement'
            ? completion && (completion.ok || isRegisteredRestartReplacement(
              completion, readTrackedSessionRunner(input.tracked).pid, input.target,
              connectedServiceRuntimeRegistry.getBySessionId(input.sessionId),
            ))
            : completion && doesRestartCompletionProvePreviousRunnerRetired(completion);
          if (!accepted) {
            const reason = completion?.ok ? undefined : completion?.diagnostics?.respawnTerminalReason;
            const code = input.awaitCompletion === 'replacement'
              ? 'connected_service_replacement_failed'
              : 'connected_service_previous_runner_retirement_unproven';
            throw Object.assign(new Error(`${code}:${reason ?? 'unknown'}`), { code, retryable: true });
          }
          return restart;
        };

        const requestCredentialRestart = (
          input: Parameters<typeof requestConnectedServiceRestartWithDeferral>[0],
          requireClaudeProviderIdle: boolean,
          authFailed = false,
          rejection?: ClaudeRefreshRejection,
        ) => {
          // K5:gated_restart via credential or resumed turn deferral
          if (!requireClaudeProviderIdle) return requestConnectedServiceRestartWithDeferral(input);
          const { tracked, sessionId, target: { profileId } } = input;
          const pid = readTrackedSessionRunner(tracked).pid;
          const launch = findConnectedServiceChildSelection(tracked.spawnOptions?.environmentVariables ?? {}, 'claude-subscription');
          const probe = createClaudeProviderTaskProbe(credentials, sessionId, pid, configuration.activeServerDir);
          const turnInProgress = () => Boolean(tracked.activeTurnId || connectedServiceTurnDeferralQueue.isTurnInFlight(sessionId));
          return claudeRefreshRestart.run<Awaited<ReturnType<typeof requestConnectedServiceRestartWithDeferral>>>({
            ...probe, owner: tracked, profileId, authFailed, rejection, turnInProgress,
            launchRevision: launch?.kind === 'profile' && launch.profileId === profileId ? launch.credentialRevision : null,
            // K5:gated_restart via credential or resumed turn deferral
            request: (probeProviderRestart, providerRestartDecision, attempt) => requestConnectedServiceRestartWithDeferral({
              ...input, attempt, probeProviderRestart, providerRestartDecision, skipTurnDeferral: true,
              shouldSignal: () => readTrackedSessionRunner(tracked).pid === pid && (input.shouldSignal?.() ?? true),
            }),
            superseded: { signaled: false, notSignaledReason: 'superseded' },
            log: (reason) => logger.infoFile('[ConnectedServiceRefresh] Claude credential restart decision', { sessionId, pid, reason }),
            stuck: () => logger.infoFile('[ConnectedServiceRefresh] Claude credential restart still waiting', {
              sessionId, pid, profileId, turnInProgress: turnInProgress(), taskKinds: probe.taskKinds(),
            }),
          });
        };

        const requestVersionRuntimeRefreshWithDeferral = async (input: Readonly<{
          sessionId: string;
          tracked: TrackedSession;
        }>): Promise<Readonly<{
          signaled: boolean;
          notSignaledReason?: PlannedRunnerRestartNotSignaledReason;
          completion?: RestartSessionRunnerCompletion;
        }>> => await requestPlannedRunnerRestart({
          completionWaiters: sessionRunnerRestartCompletionWaiters,
          awaitCompletion: true,
          observeRunnerRetirement: observePlannedRunnerRetirement,
          sessionId: input.sessionId,
          tracked: input.tracked,
          reason: 'version_runtime_refresh',
          deferral: { kind: 'none' },
          restartRequestedPids: connectedServicesRestartRequestedPids,
          pidToTrackedSession,
          canSignal: () => resolveSessionRunnerActivityDisabledReason(input.sessionId) ?? true,
          isShuttingDown: isDaemonShuttingDown,
          requestSignal: async ({ runnerPid, shouldSignal, onSignalFailure, onProcessAlreadyMissing }) =>
            // K5:gated_restart version refresh uses the planned restart primitive without
            // connected-service deferral/target metadata; this call is only the signal adapter.
            await requestConnectedServiceSessionRestartSignal({
              pid: runnerPid,
              processGroupPid: resolveConnectedServiceRestartProcessGroupPid(input.tracked),
              delayMs: 0,
              shouldSignal: async () => {
                const signal = await shouldSignal();
                // Named before the signal, so the exit it causes is already known as a version refresh.
                if (signal) versionRuntimeRefreshRestartPids.add(input.tracked.pid);
                return signal;
              },
              onSignalFailure: (error) => {
                versionRuntimeRefreshRestartPids.delete(input.tracked.pid);
                onSignalFailure(error);
              },
              onProcessAlreadyMissing,
            }),
          observeProcessMissing: (tracked) => {
            if (observeConnectedServiceRestartProcessMissing) {
              void observeConnectedServiceRestartProcessMissing(tracked).catch((error) => {
                logger.warn('[DAEMON RUN] Failed to stage planned runner restart process exit', { pid: tracked.pid, error });
              });
            } else {
              logger.warn('[DAEMON RUN] Planned session runner restart process was already missing before exit observer was ready');
            }
          },
          onSignalFailureLogMessage: '[DAEMON RUN] Failed to restart session runner for version refresh',
          logDebug: (message, payload) => logger.debug(message, payload),
          logWarn: (message, payload) => logger.warn(message, payload),
        });
        const verifyConnectedServiceAccountAdoption = createSessionConnectedServiceAccountAdoptionVerifier();

        /**
         * K2: build the FSM hot-apply/gated apply callback used by BOTH the reactive
         * runtime-auth failure coordinator AND the proactive quota coordinator. Routing
         * the proactive quota switch through this (instead of a bare respawn) gives it:
         *  - the same fail-closed reachability gate at respawn (K1) via the FSM's restart path,
         *  - Codex appServer hot-apply IN PLACE when eligible (no respawn, no
         *    ConnectedServiceRestartRequested) + X4 transport invalidation (carried by the
         *    materializer into the hot-apply selection),
         * Automatic application is silent. The recovery owner continues after settlement using
         * its durable origin and current-work admission; Pending owns subsequent delivery.
         */
        const buildConnectedServiceApplyAuthGeneration = (applyParams: Readonly<{
          commitAccountSwitchEvents: boolean;
          dryRun?: boolean;
          executionAuthority: ConnectedServiceExecutionAuthorityV1;
          transitionLockMode?: ConnectedServiceTransitionLockMode;
        }>) => {
        const applyNow = async (generationInput: Readonly<{
          sessionId: string;
          serviceId: ConnectedServiceId;
          groupId: string | null;
          activeProfileId: string | null;
          generation: number | null;
          credentialRevision?: ConnectedServiceCredentialRevisionV1 | null;
          reason: string;
          switchReason: ConnectedServiceSessionAuthSwitchReason;
          fromProfileId?: string | null;
          /** Per-session recovery: the session's own group binding carrying its new target. */
          perSessionBinding?: PerSessionApplyBinding;
        }>, holdUntilTurnEnd: boolean): Promise<Readonly<{
          ok: boolean;
          action?: string;
          errorCode?: string;
          restartRequirement?: HotApplyRestartRequirement;
          // Failure diagnostics OR the INC-6 success continuity proof for switch telemetry.
          diagnostics?: SessionConnectedServiceAuthSwitchDiagnostics | Readonly<{ continuity: ConnectedServiceResumeContinuityProofDiagnostics }>;
        }>> => {
          const activeProfileId = typeof generationInput.activeProfileId === 'string'
            ? generationInput.activeProfileId.trim()
            : '';
          if (!activeProfileId) {
            return { ok: false, errorCode: 'profile_missing' };
          }
          const liveTracked = getCurrentChildren().find((child) => child.happySessionId === generationInput.sessionId) ?? null;
          const tracked = liveTracked ?? await resolveDurableConnectedServiceRuntimeAuthRecoverySession({
            credentials,
            sessionId: generationInput.sessionId,
            serviceId: generationInput.serviceId,
          });
          if (!tracked) {
            return { ok: false, errorCode: 'session_not_found' };
          }
          const getSwitchChildren = liveTracked
            ? getCurrentChildren
            : () => [...getCurrentChildren(), tracked];
          const agentId = resolveTrackedSessionCatalogAgentId(tracked);
          const serviceId = ConnectedServiceIdSchema.parse(generationInput.serviceId);
          const switchBinding = resolveAppliedGenerationSwitchBinding({
            serviceId,
            groupId: generationInput.groupId,
            activeProfileId,
            perSessionBinding: generationInput.perSessionBinding ?? null,
            currentBindingsRaw: resolveTrackedConnectedServiceBindingsRaw(tracked),
          });
          if (switchBinding.kind === 'refused') {
            return { ok: false, errorCode: switchBinding.errorCode };
          }
          // K5:fsm_switch reactive + proactive-quota auth-generation apply routes through the FSM
          // (hot-apply-in-place when eligible, else gated restart-resume with reachability + deferral).
		          const result = await switchSessionConnectedServiceAuth({
		            core: connectedServiceSessionAuthSwitchCore,
	            transitionLockMode: applyParams.transitionLockMode,
	            executionPolicy: {
	              allowRestartResume: applyParams.executionAuthority !== 'passive_projection',
	              allowContinuation: applyParams.executionAuthority !== 'passive_projection',
	              source: applyParams.executionAuthority === 'passive_projection' ? 'startup_reconciliation' : 'runtime',
	            },
	            switchReason: generationInput.switchReason,
            ...(
              applyParams.dryRun === true || generationInput.credentialRevision == null
                ? {}
                : {
                    expectedCredentialRevisionByServiceId: {
                      [serviceId]: generationInput.credentialRevision,
                    },
                  }
            ),
            // RD-SW-9: thread the group-switch trigger reason so a predictive soft-threshold
            // switch that cannot hot-apply fails inside the FSM BEFORE side effects, instead of
            // being classified by the post-apply backstop.
            groupSwitchTriggerReason: generationInput.reason,
            sessionEventReason: generationInput.reason,
            getChildren: getSwitchChildren,
            api,
            resolveContinuity: async ({
              tracked: switchTracked,
              sessionId,
              agentId: switchAgentId,
              serviceId: switchServiceId,
              previous,
              next,
              previousBindings,
              normalizedBindings,
              runtimeAuthSelection,
              connectedServiceMaterializationIdentityV1,
              vendorResumeId,
            }) => {
              const persistedSessionMetadata = await resolvePersistedConnectedServiceSwitchSessionMetadata({
                credentials,
                sessionId,
                agentId: switchAgentId,
              });
              const continuityContext = resolveTrackedConnectedServiceSwitchContinuityContext({
                agentId: switchAgentId,
                baseDir: connectedServicesMaterializationBaseDir,
                tracked: switchTracked,
                persistedSessionMetadata,
                connectedServiceMaterializationIdentityV1,
                vendorResumeId,
                resolveCandidatePersistedSessionFile: resolveConnectedServiceCandidatePersistedSessionFile,
                // RD-SW-2 (Rule A): the proof context must target the POST-switch materialized
                // home, not the tracked session's pre-switch env.
                runtimeAuthSelection,
              });
              return await resolveSessionConnectedServiceSwitchContinuity({
                sessionId,
                agentId: switchAgentId,
                serviceId: switchServiceId,
                previousBinding: previous,
                nextBinding: next,
                fromBindingsRaw: switchTracked
                  ? resolveTrackedConnectedServiceBindingsRaw(switchTracked) ?? previousBindings
                  : previousBindings,
                toBindings: normalizedBindings,
                accountSettings: getActiveAccountSettingsSnapshot()?.settings ?? null,
                connectedServiceMaterializationIdentityV1: continuityContext.connectedServiceMaterializationIdentityV1,
                vendorResumeId: continuityContext.vendorResumeId,
                targetMaterializedRoot: continuityContext.targetMaterializedRoot,
                targetMaterializedEnv: continuityContext.targetMaterializedEnv,
                cwd: continuityContext.cwd,
                candidatePersistedSessionFile: continuityContext.candidatePersistedSessionFile,
                ...(runtimeAuthSelection === undefined ? {} : { runtimeAuthSelection }),
              });
            },
            materializeRuntimeAuthSelection: async (materializerInput) => {
              return await materializeSessionConnectedServiceRuntimeAuthSelection({
                credentials,
                api,
                activeServerDir: configuration.activeServerDir,
                input: materializerInput,
                accountSettings: getActiveAccountSettingsSnapshot()?.settings ?? null,
                processEnv: process.env,
              });
            },
            runtimeAuthApplyCapabilityResolver: async ({ agentId }) => {
              // A per-session assignment moves the session to another home (a member's own home, or
              // the group home when converting). A provider's direct live auth surface is the home the
              // runner already uses, so it cannot apply such a move: only a restart onto the new home
              // can (spec A.5 C3, T7). Declaring the descriptor's capability here would make the switch
              // policy demand a hot apply and leave the session on its failed member.
              if (generationInput.perSessionBinding) return DEFAULT_CONNECTED_SERVICE_RUNTIME_AUTH_APPLY_CAPABILITY;
              const lifecycleDescriptor = await resolveConnectedServiceCredentialLifecycleDescriptor(agentId);
              return lifecycleDescriptor.runtimeAuthApply;
            },
            restartSession: async (restartTracked) => {
              if (generationInput.groupId === null || generationInput.generation === null) {
                throw new Error('connected_service_direct_profile_restart_requires_lifecycle_owner');
              }
              const restartSignalDelayMs = resolvePositiveIntEnv(
                process.env.HAPPIER_CONNECTED_SERVICES_AUTH_GROUP_RESTART_SIGNAL_DELAY_MS,
                250,
                { min: 0, max: 5_000 },
              );
              // K5:fsm_switch the FSM's restart-resume fallback when hot-apply is ineligible;
              // gated through deferral + spawn-time reachability (K1).
              await requestConnectedServiceRestartWithDeferral({
                sessionId: generationInput.sessionId,
                tracked: restartTracked,
                source: 'automatic',
                policy: 'defer_until_turn_boundary',
                // The turn already ended (applyConnectedServiceGenerationAtTurnEnd). If a new turn
                // has started since, the activity gate refuses the signal and the apply is retried
                // later; it never closes that turn after a forced deadline.
                skipTurnDeferral: holdUntilTurnEnd,
                target: normalizeSwitchTarget({
                  serviceId,
                  profileId: activeProfileId,
                  groupId: generationInput.groupId,
                  generation: generationInput.generation,
                }),
                restartSignalDelayMs,
                awaitCompletion: 'retirement',
                allowRetiredRunner: true,
                restartDiagnostic: {
                  trigger: 'automatic_group_switch',
                  sessionId: generationInput.sessionId,
                  agentId,
                  serviceId,
                  profileId: activeProfileId,
                  groupId: generationInput.groupId,
                  generation: generationInput.generation,
                  reason: generationInput.reason,
                },
                transcriptEventOwner: 'switch_fsm',
                onSignalFailureLogMessage: '[DAEMON RUN] Failed to restart connected-service auth group session through shared switch primitive',
              });
            },
            hotApply: createSessionConnectedServiceAuthHotApply({
              validateGroupMutationCurrentness: validateConnectedServiceGroupMutationCurrentness,
            }),
            recoverAfterRuntimeAuthSwitch: recoverTrackedSessionConnectedServiceRuntimeAuthSwitch,
            verifyProviderAccountAdoption: verifyConnectedServiceAccountAdoption,
            persistSessionBindings: async ({
              sessionId,
              normalizedBindings,
              connectedServiceMaterializationIdentityV1,
            }) => {
              await persistTrackedSessionBindings({
                credentials,
                sessionId,
                normalizedBindings,
                connectedServiceMaterializationIdentityV1,
              });
            },
            registerHotApplyTargets: (switchTracked, context) => {
              claudeRefreshRestart.hotApplied(switchTracked, [serviceId]);
              // Hot-apply keeps the runner alive, so no webhook will rewrite the durable
              // session marker — refresh it here or a daemon restart restores the
              // pre-switch bindings and treats real switch requests as 'unchanged'.
              if (switchTracked.spawnOptions) {
                void refreshSessionMarkerRespawn({
                  pid: switchTracked.pid,
                  spawnOptions: switchTracked.spawnOptions,
                  encryptionMaterial: credentials.encryption ?? undefined,
                }).catch((error) => {
                  logger.debug('[DAEMON RUN] Failed to refresh session marker after hot-applied auth switch', error);
                });
              }
              const materializationIdentity = readConnectedServiceMaterializationIdentityV1(
                switchTracked.spawnOptions?.connectedServiceMaterializationIdentityV1,
              );
              if (!materializationIdentity) return;
              registerConnectedServiceRuntimeTargetForDaemon({
                runtimeRegistry: connectedServiceRuntimeRegistry,
                pid: switchTracked.pid,
                agentId,
                sessionId: switchTracked.happySessionId,
                connectedServicesBindingsRaw: switchTracked.spawnOptions?.connectedServices,
                materializationKey: materializationIdentity.id,
                // RD-MAT-6: keep refresh-driven rematerialization on the live identity root and
                // the session's working directory (workspace-trust projection target).
                connectedServiceMaterializationIdentityV1: materializationIdentity,
                sessionDirectory: switchTracked.spawnOptions?.directory ?? null,
                ...(switchTracked.spawnOptions?.environmentVariables
                  ? { connectedServiceSelectionsEnv: switchTracked.spawnOptions.environmentVariables }
                  : {}),
                runtimeAccountIdentitySelections: buildRuntimeAccountIdentitySelectionsFromHotApply(
                  context?.runtimeAuthSelectionsByServiceId,
                ),
              });
            },
            emitSessionEvent: (sessionId, event) => {
              if (!shouldCommitAutomaticGroupApplySessionEvent(event, {
                commitAccountSwitchEvents: applyParams.commitAccountSwitchEvents,
                executionAuthority: applyParams.executionAuthority,
              })) return;
              // Automatic group-apply (now-live recovery/preemptive path): surface transcript event
              // AND user notification through the single choke point. Previously this path committed
              // the transcript event but never dispatched the notification — the silent-swap regression.
              surfaceConnectedServiceAccountSwitchOutcomeForSession({ sessionId, event });
            },
            // The persisted group binding does not track the live active member, so thread the
            // pre-switch member through to the transcript "from" (otherwise it renders as the
            // native / "CLI Auth" label even though the session was on a real group member).
	            emitFromProfileIdByServiceId: new Map([[serviceId, generationInput.fromProfileId ?? null]]),
	            dryRun: applyParams.dryRun === true,
	            request: {
              sessionId: generationInput.sessionId,
              agentId,
              bindings: {
                v: 1,
                bindingsByServiceId: {
                  [serviceId]: switchBinding.binding,
                },
              },
              ...(generationInput.perSessionBinding
                ? {}
                : generationInput.groupId === null || generationInput.generation === null
                ? { rematerializeServiceId: serviceId }
                : {
                    expectedGroupGenerationByServiceId: {
                      [serviceId]: generationInput.generation,
                    },
                  }),
            },
          });
          return result.ok
            ? {
                ok: true,
                action: result.action,
                ...(result.verificationByServiceId
                  ? { verificationByServiceId: result.verificationByServiceId }
                  : {}),
                // INC-6: thread the proven continuity context into switch telemetry.
                ...(result.diagnostics ? { diagnostics: result.diagnostics } : {}),
              }
            : {
                ok: false,
                errorCode: result.errorCode,
                ...(result.restartRequirement ? { restartRequirement: result.restartRequirement } : {}),
                ...(result.diagnostics ? { diagnostics: result.diagnostics } : {}),
              };
        };
        return async (
          generationInput: Parameters<typeof applyNow>[0],
        ): ReturnType<typeof applyNow> => {
          const liveTracked = applyParams.dryRun === true
            ? null
            : getCurrentChildren().find((child) => child.happySessionId === generationInput.sessionId) ?? null;
          if (!liveTracked) return await applyNow(generationInput, false);
          const lifecycleDescriptor = await resolveConnectedServiceCredentialLifecycleDescriptor(
            resolveTrackedSessionCatalogAgentId(liveTracked),
          );
          const outcome = await applyConnectedServiceGenerationAtTurnEnd({
            deferralQueue: connectedServiceTurnDeferralQueue,
            sessionId: generationInput.sessionId,
            target: normalizeSwitchTarget({
              serviceId: generationInput.serviceId,
              profileId: generationInput.activeProfileId,
              groupId: generationInput.groupId,
              generation: generationInput.generation,
            }),
            switchReason: generationInput.switchReason,
            executionAuthority: applyParams.executionAuthority,
            runtimeAuthApply: lifecycleDescriptor.runtimeAuthApply,
            apply: async (holdUntilTurnEnd) => await applyNow(generationInput, holdUntilTurnEnd),
            onDeferredApplyFailure: (error) => {
              logger.warn('[DAEMON RUN] Connected-service switch held until turn end failed', {
                sessionId: generationInput.sessionId,
                serviceId: generationInput.serviceId,
                groupId: generationInput.groupId,
                generation: generationInput.generation,
                error: serializeAxiosErrorForLog(error),
              });
            },
          });
          if ('status' in outcome) {
            logger.debug('[DAEMON RUN] Connected-service switch held until the turn ends', {
              sessionId: generationInput.sessionId,
              serviceId: generationInput.serviceId,
              groupId: generationInput.groupId,
              generation: generationInput.generation,
              switchReason: generationInput.switchReason,
            });
            return { ok: false, errorCode: CONNECTED_SERVICE_SWITCH_HELD_UNTIL_TURN_END };
          }
          return outcome;
        };
        };

            // Handle child process exit
            const onChildExitedBase = createOnChildExited({
              pidToTrackedSession,
              ownedRunnerGroupTails,
              spawnResourceCleanupByPid,
              sessionAttachCleanupByPid,
              getApiMachineForSessions: () => apiMachineForSessions,
          onUnexpectedExit: (tracked, exit) => {
            const forcedRestart: SessionRunnerForcedRestartCause | undefined = !connectedServicesRestartRequestedPids.has(tracked.pid)
              ? undefined
              : versionRuntimeRefreshRestartPids.has(tracked.pid) ? 'version_runtime_refresh' : 'connected_service';
            versionRuntimeRefreshRestartPids.delete(tracked.pid);
            sessionRunnerRespawnManager.handleUnexpectedExit(tracked, exit, {
              ...(forcedRestart ? { forcedRestart } : {}),
              ...(connectedServicesRestartRequestedPids.has(tracked.pid) && guardedQuotaRecovery.restartForPid(tracked.pid) ? {
                quotaRecoveryAttemptId: guardedQuotaRecovery.restartForPid(tracked.pid)!.requestId,
              } : {}),
            });
          },
          isExitUnexpectedOverride: (tracked, _exit) => {
            if (!connectedServicesRestartRequestedPids.has(tracked.pid)) return null;
            return true;
          },
          onPidPromoted: ({ fromPid, toPid, previousTrackedSession, trackedSession }) => {
            sessionRunnerRespawnManager.transferReplacement(previousTrackedSession, trackedSession);
            if (trackedSession.happySessionId) {
              sessionRunnerRestartCompletionWaiters.transferPid(trackedSession.happySessionId, previousTrackedSession, trackedSession);
            }
            connectedServiceRuntimeRegistry.transferPid(fromPid, toPid);
            if (connectedServicesRestartRequestedPids.delete(fromPid)) {
              connectedServicesRestartRequestedPids.add(toPid);
            }
            if (versionRuntimeRefreshRestartPids.delete(fromPid)) {
              versionRuntimeRefreshRestartPids.add(toPid);
            }
            connectedServiceRestartAmplificationGuard.transferPid(fromPid, toPid);
            const credentialRestartWork = credentialRestartWorkByPid.get(fromPid);
            if (credentialRestartWork) {
              credentialRestartWorkByPid.delete(fromPid);
              credentialRestartWorkByPid.set(toPid, credentialRestartWork);
            }
          },
          shouldPreserveSessionMarkerOnExit: async ({ pid, trackedSession }) => {
            if (connectedServicesRestartRequestedPids.has(pid)) return true;
            return await shouldRetainTrackedTerminalHostExitMarker({
              tracked: trackedSession, happyHomeDir: configuration.happyHomeDir,
            });
          },
          onFinalTrackedSessionExitStaged: async ({ pid, trackedSession }) => {
            if (connectedServicesRestartRequestedPids.has(pid)) return;
            const sessionId = typeof trackedSession.happySessionId === 'string'
              ? trackedSession.happySessionId.trim()
              : '';
            if (!sessionId) return;
            const terminal = trackedSession.happySessionMetadataFromLocalWebhook?.terminal
              ?? trackedSession.hostedTerminal;

            const attachmentInfo = await readTerminalAttachmentInfo({
              happyHomeDir: configuration.happyHomeDir,
              sessionId,
            }).catch((error) => {
              logger.debug('[DAEMON RUN] Preserved runner-exit marker but could not read its terminal attachment', {
                sessionId,
                pid,
                error,
              });
              throw error;
            });
            const borrowedAttachmentId = trackedSession.publishedTerminalControlServiceabilityAttachmentLifecycle === 'borrowed'
              ? trackedSession.publishedTerminalControlServiceabilityAttachmentId
              : attachmentInfo?.version === 3
                && (!trackedSession.publishedTerminalControlServiceabilityAttachmentId
                  || trackedSession.publishedTerminalControlServiceabilityAttachmentId === attachmentInfo.attachmentId)
                ? attachmentInfo.attachmentId
                : undefined;
            if (borrowedAttachmentId) {
              if (attachmentInfo?.version === 3 && attachmentInfo.attachmentId === borrowedAttachmentId) {
                const disposition = await executeTerminalHostDisposition({
                  happyHomeDir: configuration.happyHomeDir,
                  sessionId,
                  expectedAttachmentId: borrowedAttachmentId,
                  expectedAttachmentInfo: attachmentInfo,
                  intent: { kind: 'release_borrowed_host', reason: 'wrapper_exit' },
                  beforeDescriptorRetirement: async (target) => {
                    await retireTerminalControlServiceabilityForAttachment(target);
                  },
                });
                if (disposition.status !== 'retired') {
                  throw new Error('borrowed_terminal_attachment_retirement_failed');
                }
              } else if (terminal?.mode && terminal.mode !== 'plain') {
                await retireTerminalControlServiceabilityForCurrentAccount({
                  sessionId,
                  attachmentId: borrowedAttachmentId,
                  terminalMode: terminal.mode,
                });
              }
              return;
            }
            const candidate = await resolveTrackedSessionTerminalHostExitCandidate({
              tracked: trackedSession, pid, happyHomeDir: configuration.happyHomeDir, attachmentInfo,
            });
            if (!candidate) return;
            registerDisconnectedTerminalHostCandidate(candidate);
            await superviseStartupDisconnectedTerminalHosts();
            if (disconnectedTerminalHostResultsBySessionId.get(sessionId)?.state === 'stopped') {
              await retireDisconnectedTerminalHostCandidate({ sessionId, attachmentId: candidate.attachmentId });
            }
          },
            });
        const onChildExited = shareStoppedRunnerExit(pidToTrackedSession, async (pid, exit) => {
          const trackedBeforeExit = pidToTrackedSession.get(pid) ?? null;
          if (trackedBeforeExit) claudeRefreshRestart.forget(trackedBeforeExit);
          const wasConnectedServicesRestartRequested = connectedServicesRestartRequestedPids.has(pid);
          await onChildExitedBase(pid, exit);
          if (trackedBeforeExit?.happySessionId) wakePendingRestarts(trackedBeforeExit.happySessionId);
          if (!pidToTrackedSession.has(pid)) {
            connectedServiceRuntimeRegistry.unregisterPid(pid);
          }
          if (trackedBeforeExit?.happySessionId) {
            const stillLive = getCurrentChildren().some((child) => child.happySessionId === trackedBeforeExit.happySessionId);
            if (!stillLive) {
              // A connected-service forced restart respawns the session — treat the deferred switch as
              // applied-via-restart (settle, no misleading "Account switch cancelled"), not terminated.
              connectedServiceTurnDeferralQueue.cancelSession(
                trackedBeforeExit.happySessionId,
                wasConnectedServicesRestartRequested ? 'session_restarting' : 'session_terminated',
              );
            }
            if (!stillLive && !wasConnectedServicesRestartRequested) {
              reconnectRevisionsBySession.delete(trackedBeforeExit.happySessionId);
              connectedServiceRuntimeAuthSwitchAttempts.clearSession(trackedBeforeExit.happySessionId);
            }
          }
          if (trackedBeforeExit && !wasConnectedServicesRestartRequested) {
            // A runner exited with no requested replacement: the per-session decisions of every subject it
            // carried that no remaining child carries are retired. Subjects are materialization identities,
            // known before the session registers, so a pre-registration exit retires too (HPI-38).
            const liveSubjects = collectPerSessionLiveSubjectIds(getCurrentChildren());
            const retiredSubjects = [...collectPerSessionLiveSubjectIds([trackedBeforeExit])].filter((subject) => !liveSubjects.has(subject));
            if (retiredSubjects.length > 0) {
              await perSessionAssignmentRuntime.releaseForRetiredSubjects(retiredSubjects)
                .catch((error) => logger.debug('[ConnectedServices] Per-session decision release after session exit failed (non-fatal)', error));
            }
          }
          void connectedServiceGroupHomeCleanupScheduler.cleanupPendingDeletedGroupHomes().catch((error) => {
            logger.debug('[DAEMON RUN] Connected-service group home cleanup tick failed (non-fatal)', error);
          });
          void connectedServiceMaterializedHomeCleanupScheduler.cleanupPendingMaterializedHomes().catch((error) => {
            logger.debug('[DAEMON RUN] Connected-service materialized home cleanup tick failed (non-fatal)', error);
          });
        });

        observeConnectedServiceRestartProcessMissing = async (tracked) => {
          const exit = { reason: 'process-missing', code: null, signal: null };
          try {
            await onChildExited(tracked.pid, exit);
          } catch (error) {
            logger.warn('[DAEMON RUN] Failed to observe connected-service restart process exit through child-exit path', error);
          }
        };

        const supersedeAutomaticRecoveryForExplicitStop = async (normalizedSessionId: string): Promise<void> => {
          if (isPidPlaceholderSessionId(normalizedSessionId)) {
            const tracked = pidToTrackedSession.get(Number(normalizedSessionId.slice(4)));
            const existingId = tracked?.spawnOptions?.existingSessionId;
            if (tracked?.happySessionId) rebootRecovery.cancel(tracked.happySessionId);
            if (existingId) rebootRecovery.cancel(existingId);
          } else {
            rebootRecovery.cancel(normalizedSessionId);
          }
          const automaticRecoveryCancellations = await Promise.allSettled([
            inactiveUsageLimitRecoveryCheckOwner.cancelSession({
              sessionId: normalizedSessionId,
              scheduler: inactiveUsageLimitRecoveryScheduler,
            }),
            runtimeAuthRecoveryScheduler?.cancel({ sessionId: normalizedSessionId }) ?? Promise.resolve(null),
            temporaryThrottleRecoveryScheduler.stopRetrying({ sessionId: normalizedSessionId }),
          ]);
          const automaticRecoveryOwners = ['inactive_usage_limit', 'runtime_auth', 'temporary_throttle'] as const;
          automaticRecoveryCancellations.forEach((result, index) => {
            if (result.status !== 'rejected') return;
            logger.warn('[DAEMON RUN] Automatic recovery cancellation failed after explicit Stop', {
              sessionId: normalizedSessionId,
              owner: automaticRecoveryOwners[index],
              error: serializeAxiosErrorForLog(result.reason),
            });
          });
          temporaryThrottleResumeSnapshotsBySessionId.delete(normalizedSessionId);
          await clearConnectedServiceRecoveryAfterSupersession({
            sessionId: normalizedSessionId,
            event: {
              kind: 'manual_session_supersession',
              reason: 'stop',
            },
          });
          await persistExplicitSessionStopRecoveryCancellation({
            credentials,
            sessionId: normalizedSessionId,
          }).catch((error) => {
            logger.warn('[DAEMON RUN] Failed to publish usage-limit recovery cancellation after explicit Stop', {
              sessionId: normalizedSessionId,
              error: serializeAxiosErrorForLog(error),
            });
          });
        };

        const stopSession = async (
          sessionId: string,
          options: DaemonStopSessionOptions = {},
        ): Promise<StopSessionResult> => {
          const intent: DaemonSessionStopIntent = options.intent ?? { kind: 'explicit_stop' };
          const coreOptions: StopSessionOptions = {
            ...(options.source !== undefined ? { source: options.source } : {}),
            ...(options.transport !== undefined ? { transport: options.transport } : {}),
          };
          const normalizedSessionId = String(sessionId ?? '').trim();
          logger.infoFile('[DAEMON STOP] Received Stop', {
            event: 'session_stop_received',
            sessionId: normalizedSessionId,
            requestSource: options.source ?? null,
            requestTransport: options.transport ?? 'internal',
          });
          const existingStop = stopSessionInFlightBySessionId.get(normalizedSessionId);
          if (existingStop) {
            // A replacement in flight retires only its runner. An explicit Stop that joins it still
            // ends the session, so it supersedes automatic recovery itself before sharing the result.
            if (intent.kind === 'explicit_stop' && existingStop.intent === 'replace_runner_incarnation') {
              // Cancel queued auth applications before this Stop's asynchronous cleanup can wait on them.
              // The executing owner retains exclusion until its own operation unwinds.
              connectedServiceSessionAuthSwitchCore.clearSession(normalizedSessionId);
              await supersedeAutomaticRecoveryForExplicitStop(normalizedSessionId);
            }
            return await existingStop.operation;
          }

          // Cancel queued auth applications before any asynchronous Stop cleanup can wait on them.
          // The executing owner retains exclusion until its own operation unwinds.
          connectedServiceSessionAuthSwitchCore.clearSession(normalizedSessionId);
          const operation = Promise.resolve().then(async (): Promise<StopSessionResult> => {
            const stopStartedAtMs = Date.now();
            sessionRunnerRespawnManager.markStopRequested(normalizedSessionId, { reason: 'daemon_stop_session', requestedAtMs: Date.now() });
            await Promise.all(automaticSpawnPreparations.get(normalizedSessionId) ?? []);
            if (intent.kind === 'explicit_stop') {
              await supersedeAutomaticRecoveryForExplicitStop(normalizedSessionId);
            }
            physicallyRetiredTerminalAttachmentIdBySessionId.delete(normalizedSessionId);
            logger.infoFile('[DAEMON STOP] Recovery cancellation completed', {
              sessionId: normalizedSessionId,
              elapsedMs: Date.now() - stopStartedAtMs,
            });
            const trackedStopResult = intent.kind === 'replace_runner_incarnation'
              ? await stopSessionCore(normalizedSessionId, { ...coreOptions, exactRunner: intent.exactRunner })
              : await stopSessionCore(normalizedSessionId, coreOptions);
            logger.infoFile('[DAEMON STOP] Physical stop owner completed', {
              sessionId: normalizedSessionId,
              elapsedMs: Date.now() - stopStartedAtMs,
              status: trackedStopResult.status,
              ...(trackedStopResult.status === 'incomplete' ? { reason: trackedStopResult.reason } : {}),
            });
            const physicallyRetiredAttachmentId = physicallyRetiredTerminalAttachmentIdBySessionId.get(normalizedSessionId);
            physicallyRetiredTerminalAttachmentIdBySessionId.delete(normalizedSessionId);
            if (isTerminalHostPhysicallyRetiredStopResult(trackedStopResult) && physicallyRetiredAttachmentId) {
              await retireDisconnectedTerminalHostCandidate({
                sessionId: normalizedSessionId,
                attachmentId: physicallyRetiredAttachmentId,
              });
            }
            if (
              trackedStopResult.status !== 'incomplete'
              || trackedStopResult.reason !== 'tracked_runner_absent'
            ) {
              return trackedStopResult;
            }

            const disconnectedHostCandidate = disconnectedTerminalHostCandidates.find(
              (candidate) => candidate.sessionId === normalizedSessionId
                && !terminalizedDisconnectedTerminalHostIds.has(candidate.attachmentId),
            );
            if (!disconnectedHostCandidate) return trackedStopResult;

            const currentRunner = await probeSessionRunnerServiceability(normalizedSessionId);
            if (currentRunner.state !== 'runner_absent') return trackedStopResult;

            const terminalHostAdapters = await loadTerminalHostAdapters();
            const candidatePidToTrackedSession = new Map<number, TrackedSession>([[
              disconnectedHostCandidate.pid,
              {
                startedBy: 'daemon',
                happySessionId: normalizedSessionId,
                pid: disconnectedHostCandidate.pid,
              },
            ]]);
            const stopDisconnectedHost = createStopSession({
              pidToTrackedSession: candidatePidToTrackedSession,
              expectedTerminalAttachmentId: disconnectedHostCandidate.attachmentId,
              terminalHostAdapters,
              provenTerminalHostKindsByPid: new Map([[
                disconnectedHostCandidate.pid,
                disconnectedHostCandidate.handle.kind,
              ]]),
              requireTerminalTopologyProof: true,
              areTrackedRunnersExited: async ({ trackedPids }) => await waitForTrackedRunnerProcessesExit({
                runners: trackedPids.map((pid) => ({ pid })),
                timeoutMs: 0,
                pollIntervalMs: 0,
              }),
              waitForTrackedRunnersExit: async ({ trackedPids }) => await waitForTrackedRunnerProcessesExit({
                runners: trackedPids.map((pid) => ({ pid })),
                timeoutMs: configuration.daemonStopSessionWaitForExitMs,
                pollIntervalMs: configuration.daemonStopSessionWaitForExitPollIntervalMs,
              }),
              onExactTerminalAttachmentRetired: notifyTerminalAttachmentRetiredThroughCatalog,
              retireExactTerminalControlServiceability: retireTerminalControlServiceabilityForAttachment,
            });
            const disconnectedStopResult = await stopDisconnectedHost(normalizedSessionId, coreOptions);
            if (isTerminalHostPhysicallyRetiredStopResult(disconnectedStopResult)) {
              await retireDisconnectedTerminalHostCandidate({
                sessionId: normalizedSessionId,
                attachmentId: disconnectedHostCandidate.attachmentId,
              });
            }
            return disconnectedStopResult;
          }).then((result): StopSessionResult => {
            if (result.status === 'stopped') {
              completedStopSessionIds.add(normalizedSessionId);
              return result;
            }
            if (result.status === 'not_found' && completedStopSessionIds.has(normalizedSessionId)) {
              return { status: 'stopped' };
            }
            return result;
          });
          stopSessionInFlightBySessionId.set(normalizedSessionId, { intent: intent.kind, operation });
          try {
            return await operation;
          } finally {
            if (stopSessionInFlightBySessionId.get(normalizedSessionId)?.operation === operation) {
              stopSessionInFlightBySessionId.delete(normalizedSessionId);
            }
          }
        };

        let runtimeAuthRecoveryScheduler: RuntimeAuthRecoveryScheduler | null = null;
        let disconnectRuntimeAuthRecoveryWakes: (() => void) | null = null;
        // Canonical registered-binding resolver, with the lost-binding backstop of the 2026-12-01
        // incident (resumes unbound running role sessions; their limit switches were refused with
        // 503 registered_binding_absent / service_unbound). See the resolver for the source order.
        const resolveRegisteredRuntimeAuthFailureSourceForSession: NonNullable<
          Parameters<typeof authorizeConnectedServiceRuntimeAuthFailureSource>[0]['resolveRegisteredRuntimeAuthFailureSource']
        > = createRegisteredRuntimeAuthFailureSourceResolver({
          getTargetBySessionId: (liveSessionId) => connectedServiceRuntimeRegistry.getBySessionId(liveSessionId),
          registerTrackedSession: registerConnectedServiceTrackedSessionTargets,
          isGroupMember: async (serviceId, groupId, profileId) => {
            const group = await api.getConnectedServiceAuthGroup({ serviceId, groupId }).catch((error: unknown) => {
              logger.debug('[DAEMON RUN] Could not verify group membership for binding restoration', error);
              return null;
            });
            return group?.members.some(member => member.profileId === profileId) ?? false;
          },
          resolveAccountDefaultBindings: async (tracked) => {
            const defaults = await resolveSpawnConnectedServicesDefaultsForAccount({
              credentials,
              backendTarget: tracked.spawnOptions?.backendTarget
                ?? { kind: 'builtInAgent', agentId: resolveTrackedSessionCatalogAgentId(tracked) },
            }).catch((error: unknown) => {
              logger.debug('[DAEMON RUN] Could not read the account default pool to restore a lost binding', error);
              return null;
            });
            return defaults?.connectedServices ?? null;
          },
          onBindingRestored: (restoration, tracked) => {
            logger.warn('[DAEMON RUN] Re-established a lost connected-service binding for a limit switch', restoration);
            if (tracked.spawnOptions) {
              void refreshSessionMarkerRespawn({
                pid: tracked.pid,
                spawnOptions: tracked.spawnOptions,
                encryptionMaterial: credentials.encryption ?? undefined,
              }).catch((error) => {
                logger.debug('[DAEMON RUN] Failed to refresh session marker after restoring a lost binding', error);
              });
            }
          },
          onBindingRestorationFailed: (failure) => {
            logger.warn('[DAEMON RUN] Could not re-establish a lost connected-service binding for a limit switch', failure);
          },
        });
        const resolveRuntimeAuthApplyForFailureSource = async (input: Readonly<{
          sessionId: string;
          serviceId: ConnectedServiceId;
        }>) => {
          const tracked = getCurrentChildren().find(
            (candidate) => candidate.happySessionId === input.sessionId,
          ) ?? null;
          let ownerId: CatalogAgentId;
          if (tracked) {
            ownerId = resolveTrackedSessionCatalogAgentId(tracked);
          } else {
            const scope = await resolveConnectedServiceGenerationApplicationScope(input.serviceId);
            if (scope.status !== 'supported') return null;
            ownerId = scope.ownerId as CatalogAgentId;
          }
          const descriptor = await resolveConnectedServiceCredentialLifecycleDescriptor(ownerId);
          return descriptor.serviceIds.includes(input.serviceId)
            ? descriptor.runtimeAuthApply
            : null;
        };
        const resolveCurrentRuntimeAuthFailureSourceForSession: NonNullable<
          Parameters<typeof authorizeConnectedServiceRuntimeAuthFailureSource>[0]['resolveCurrentRuntimeAuthFailureSource']
        > = async ({ sessionId: liveSessionId, classification: liveClassification }) => {
          const runtimeTarget = connectedServiceRuntimeRegistry.getBySessionId(liveSessionId);
          const brokerSelectionIdentity = runtimeTarget?.brokerSelectionIdentity ?? null;
          if (brokerSelectionIdentity) {
            const serviceId = ConnectedServiceIdSchema.safeParse(liveClassification.serviceId);
            if (!serviceId.success) return null;
            const brokerSelection = getBrokerBridgeEffectiveSelection({
              selectionIdentity: brokerSelectionIdentity,
              serviceId: serviceId.data,
            });
            if (brokerSelection?.availability !== 'available') return null;
            const selection = brokerSelection.selection;
            return selection.kind === 'group'
              ? {
                  serviceId: selection.serviceId,
                  groupId: selection.groupId,
                  profileId: selection.activeProfileId,
                  generation: selection.generation,
                  credentialRevision: selection.credentialRevision ?? null,
                }
              : {
                  serviceId: selection.serviceId,
                  groupId: null,
                  profileId: selection.profileId,
                  generation: null,
                  credentialRevision: null,
                };
          }
          return await resolveCurrentCodexRuntimeAuthFailureSource({
            classification: liveClassification,
            readRuntimeIdentity: async (request) => await readConnectedServiceRuntimeIdentityForQuotaFanout({
              credentials,
              sessionId: liveSessionId,
              serviceId: request.serviceId,
              groupId: request.groupId,
              profileId: request.profileId,
              expectedGroupGeneration: request.generation,
              credentialRevision: request.credentialRevision,
            }),
            resolveCurrentCredential: async (serviceId, profileId) =>
              await resolveConnectedServiceCredentialsWithRevisions({
                credentials,
                api,
                bindings: [{ serviceId, profileId }],
              }).then((byServiceId) => {
                const resolved = byServiceId.get(serviceId);
                return resolved?.revisionSemantics === 'revisioned'
                  ? {
                      record: resolved.record,
                      credentialRevision: resolved.credentialRevision,
                    }
                  : null;
              }),
          });
        };

        const authorizeRuntimeAuthFailureForSession = async (input: Readonly<{
          reportingPid?: number;
          sessionId: string;
          classification: ConnectedServiceRuntimeFailureClassification | null;
          recoveryInvocationSource?: 'scheduler_retry';
        }>) => {
          const { sessionId, classification } = input;

          const runtimeAuthApply = classification
            ? await resolveRuntimeAuthApplyForFailureSource({
                sessionId,
                serviceId: ConnectedServiceIdSchema.parse(classification.serviceId),
              })
            : null;
          return await authorizeConnectedServiceRuntimeAuthFailureSource({
            reportingPid: input.reportingPid,
            recoveryInvocationSource: input.recoveryInvocationSource,
            getChildren: getCurrentChildren,
            sessionId,
            classification,
            resolveDurableSessionForRuntimeAuthRecovery: async ({ sessionId: durableSessionId, classification: durableClassification }) =>
              await resolveDurableConnectedServiceRuntimeAuthRecoverySession({
                credentials,
                sessionId: durableSessionId,
                serviceId: durableClassification.serviceId,
              }),
            matchesPendingClaudeRefresh: claudeRefreshRestart.matchesLaunch,
            resolveRegisteredRuntimeAuthFailureSource: resolveRegisteredRuntimeAuthFailureSourceForSession,
            resolveCurrentRuntimeAuthFailureSource: resolveCurrentRuntimeAuthFailureSourceForSession,
            resolveProviderQualifiedRuntimeAuthFailureSource,
            runtimeAuthApply,
          });
        };

        const handleConnectedServiceRuntimeAuthRecovery = async (input: Readonly<{
          sessionId: string;
          switchesThisTurn: number;
          classification: ConnectedServiceRuntimeFailureClassification;
          interruptedOriginId?: string;
          resumePromptMode?: SessionContinuationResumePromptModeV1;
          source?: 'scheduler_retry';
        }>): Promise<unknown> => {
          // Daemon-lifecycle guard: never run switch/restart/continuation while the daemon is
          // shutting down. Post-shutdown recovery work can never reach provider-outcome proof and
          // races a dying control endpoint. Return a degraded, non-success, non-terminal result; the
          // recovery intent is left untouched so a healthy future daemon re-hydrates and re-drives it.
          // This deferral must NOT be counted as a recovery attempt.
          if (shutdownInitiated) {
            return {
              status: 'daemon_lifecycle_unavailable' as const,
              reason: 'recovery_deferred_shutdown' as const,
            };
          }
          const runtimeFailureAtMs = Date.now();
          const continuationRecoveryKey = buildRuntimeAuthRecoveryKey({ sessionId: input.sessionId, ...input.classification });
          const continuationRecovery = runtimeAuthRecoveryScheduler?.readByKeyPassive(continuationRecoveryKey);
          const runtimeAuthRecovery: RuntimeAuthRecoveryContinuationAdmission | undefined = input.source === 'scheduler_retry' || continuationRecovery
            ? {
                armedAtMs: continuationRecovery?.armedAtMs ?? Number.NaN,
                groupId: input.classification.groupId,
                runtimeIssueFingerprint: input.classification.runtimeIssueFingerprint,
                isCurrent: () => {
                  const current = runtimeAuthRecoveryScheduler?.readByKeyPassive(continuationRecoveryKey);
                  return Boolean(current && (current.attemptId ?? continuationRecoveryKey) === input.interruptedOriginId
                    && (current.status === 'waiting' || current.status === 'checking' || current.status === 'resumed_awaiting_proof'));
                },
                readActiveTurnId: () => getCurrentChildren().find((child) => child.happySessionId === input.sessionId)?.activeTurnId ?? null,
              }
            : undefined;
          const interruptedOriginId = resolveConnectedServiceContinuationOriginId({
            source: input.source === 'scheduler_retry' ? 'scheduler_retry' : 'daemon_report',
            activeTurnId: getCurrentChildren()
              .find((child) => child.happySessionId === input.sessionId)
              ?.activeTurnId,
            reportId: input.interruptedOriginId,
          });
          const interruptedContinuation = interruptedOriginId
            ? {
                interruptedOriginId,
                resumePromptMode: await resolveContinuationResumePromptMode({
                  credentials,
                  serviceId: ConnectedServiceIdSchema.safeParse(input.classification.serviceId).data,
                  groupId: input.classification.groupId,
                  explicit: input.resumePromptMode,
                }),
                customResumePrompt: readContinuationCustomResumePrompt(
                  getActiveAccountSettingsSnapshot()?.settings ?? null,
                ),
                recoveryKind: input.classification.kind,
                runtimeAuthRecovery,
              }
            : null;
          const markRuntimeAuthRecoverySucceeded = async (
            source: ReactiveRuntimeAuthRecoverySource,
            signal: ReactiveRuntimeAuthRecoverySignal,
          ): Promise<void> => {
            // B1 PROOF GATE: a reactive recovery source (committed CAS switch, switch
            // event, group-switch observer) is a LOCAL substep, not provider-outcome
            // proof. Clear the recovery intent ONLY when the signal carries accepted
            // proof (account-adoption verified, or a genuinely fresh candidate).
            // Otherwise the recovery stays provider-outcome-waiting under the scheduler
            // backoff/exhaustion lifecycle. Routing every entrypoint through this one
            // shared gate prevents the metadata-only "switched/observed_generation =
            // recovered" loop that this plan exists to kill.
            const decision = resolveReactiveRuntimeAuthRecoveryClear(signal);
            if (!decision.clear) {
              logger.debug('[DAEMON RUN] Connected-service runtime-auth reactive recovery without provider-outcome proof; staying provider-outcome-waiting', {
                source,
                sessionId: input.sessionId,
                serviceId: input.classification.serviceId,
              });
              return;
            }
            const recoveryKey = buildRuntimeAuthRecoveryKey({
              sessionId: input.sessionId,
              serviceId: input.classification.serviceId,
              profileId: input.classification.profileId,
              groupId: input.classification.groupId,
            });
            const serviceId = ConnectedServiceIdSchema.parse(input.classification.serviceId);
            const intents = runtimeAuthRecoveryScheduler?.readForSession(input.sessionId) ?? [];
            const matches = listMatchingRuntimeAuthRecoveryIntents(intents, {
              serviceId,
              groupId: input.classification.groupId,
              profileId: signal.activeProfileId ?? input.classification.profileId,
            });
            const recoveryKeys = matches.length > 0
              ? matches.map((intent) => buildRuntimeAuthRecoveryKey({
                sessionId: intent.sessionId,
                serviceId: intent.serviceId,
                profileId: intent.profileId,
                groupId: intent.groupId,
              }))
              : [recoveryKey];
            await Promise.all(recoveryKeys.map(async (key) => {
              await runtimeAuthRecoveryScheduler?.markProviderOutcomeProofByKey({
                recoveryKey: key,
                proofKind: decision.proof,
              }).catch((error) => {
                logger.debug('[DAEMON RUN] Connected-service runtime-auth recovery success cleanup failed (non-fatal)', {
                  source,
                  proof: decision.proof,
                  sessionId: input.sessionId,
                  recoveryKey: key,
                  serviceId,
                  error: serializeAxiosErrorForLog(error),
                });
              });
            }));
          };
          const applyConnectedServiceAuthGeneration = buildConnectedServiceApplyAuthGeneration({
            commitAccountSwitchEvents: true,
            executionAuthority: 'runtime_recovery',
          });
          const continueAfterRuntimeAuthSwitch = createConnectedServiceContinuationHandler({
            credentials,
            interruptedOriginId,
            resumePromptMode: interruptedContinuation?.resumePromptMode ?? 'off',
            customResumePrompt: interruptedContinuation?.customResumePrompt ?? null,
            recoveryKind: input.classification.kind,
            serviceId: input.classification.serviceId,
            runtimeAuthRecovery,
            resolveInterruption: ({ sessionId, action, switchReason }) =>
              resolveConnectedServiceContinuationInterruptionForSwitch({
                sessionId,
                interruptedSessionId: input.sessionId,
                action,
                switchReason,
                failureDriven: true,
              }),
          });
          const switchCoordinator = createDaemonConnectedServiceAuthGroupSwitchCoordinator({
            resolveProjectedCredentialHealth,
            resolveRequiredModelIdsForGroup: (input) => resolveConnectedServiceAuthGroupRequiredModelIds({
              ...input, targets: connectedServiceRuntimeRegistry.listTargets(), sessions: getCurrentChildren(),
            }),
            api,
            consumeAvailableRecoveryCreditForProfile: async (input) => connectedServiceQuotasCoordinator
              ? await connectedServiceQuotasCoordinator.consumeAvailableRecoveryCreditForProfile(input)
              : { ok: false, errorCode: 'connected_service_quota_recovery_credit_unavailable', error: 'Quota coordinator unavailable' },
            prepareCandidateForSwitch: prepareAuthGroupCandidateForSwitch,
            resolveCredentialRevision: (serviceId, profileId) => profileId
              ? latestConnectedServiceProjectionSnapshot?.resolveCredentialRevision(serviceId, profileId) ?? null
              : null,
            resolveCurrentCredentialRevision: resolveCurrentConnectedServiceCredentialRevision,
            runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
            accountUsageStore: providerAccountUsageStore,
            leases: connectedServiceAuthGroupSwitchLeases,
            quotaFreshnessMs: resolvePositiveIntEnv(
              process.env.HAPPIER_CONNECTED_SERVICES_AUTH_GROUP_QUOTA_FRESHNESS_MS,
              5 * 60_000,
              { min: 1_000, max: 60 * 60_000 },
            ),
            nowMs: () => Date.now(),
            probeQuotaSnapshotsForGroup: async (groupInput) => {
              return await connectedServiceQuotasCoordinator?.probeGroupQuotaSnapshots(groupInput);
            },
            onCommittedSwitch: async (committed) => {
              if (interruptedContinuation) {
                connectedServiceContinuationApplicationCorrelation.register({
                  sessionId: input.sessionId,
                  serviceId: committed.serviceId,
                  groupId: committed.groupId,
                  profileId: committed.activeProfileId,
                  generation: committed.generation,
                }, interruptedContinuation);
              }
              // The CAS commit carries only commit metadata (active profile +
              // generation) — no post-switch adoption verification and no proof the
              // adopted profile differs from the failed one. It maps to no proof, so
              // the gate keeps the recovery provider-outcome-waiting.
              await markRuntimeAuthRecoverySucceeded('committed_switch', {
                activeProfileId: committed.activeProfileId,
              });
            },
            restartSession: async (restartInput) => {
              const tracked = getCurrentChildren().find((child) => child.happySessionId === input.sessionId) ?? null;
              if (!tracked) return;
              const restartSignalDelayMs = resolvePositiveIntEnv(
                process.env.HAPPIER_CONNECTED_SERVICES_AUTH_GROUP_RESTART_SIGNAL_DELAY_MS,
                250,
                { min: 0, max: 5_000 },
              );
              // K5:fsm_switch reactive runtime-auth coordinator restartSession; the coordinator is
              // built WITH applyConnectedServiceAuthGeneration (the FSM), so this gated restart is
              // the coordinator's spawn_next_turn fallback inside the FSM-driven flow.
              await requestConnectedServiceRestartWithDeferral({
                sessionId: input.sessionId,
                tracked,
                source: 'automatic',
                policy: 'defer_until_turn_boundary',
                target: normalizeSwitchTarget({
                  serviceId: restartInput.serviceId,
                  profileId: restartInput.activeProfileId,
                  groupId: restartInput.groupId,
                  generation: restartInput.generation,
                }),
                restartSignalDelayMs,
                awaitCompletion: 'retirement',
                restartDiagnostic: {
                  trigger: 'automatic_group_switch',
                  sessionId: input.sessionId,
                  agentId: resolveTrackedSessionCatalogAgentId(tracked),
                  serviceId: restartInput.serviceId,
                  profileId: restartInput.activeProfileId,
                  groupId: restartInput.groupId,
                  generation: restartInput.generation,
                  reason: restartInput.reason ?? input.classification?.kind ?? null,
                },
                transcriptEventOwner: 'switch_fsm',
                onSignalFailureLogMessage: '[DAEMON RUN] Failed to restart connected-service auth group session',
              });
            },
            // K5:fsm_switch reactive runtime-auth failure routes through the shared FSM apply builder.
            // K2: reactive runtime-auth failure routes through the shared FSM apply builder
            // (hot-apply-in-place when eligible, else gated restart-resume + mid-turn re-continue).
            applyConnectedServiceAuthGeneration: async (generationInput) => {
              if (interruptedContinuation) {
                connectedServiceContinuationApplicationCorrelation.register({
                  sessionId: input.sessionId,
                  serviceId: generationInput.serviceId,
                  groupId: generationInput.groupId,
                  profileId: generationInput.activeProfileId ?? '',
                  generation: generationInput.generation,
                }, interruptedContinuation);
              }
              return await applyConnectedServiceAuthGeneration(generationInput);
            },
            preflightConnectedServiceAuthGeneration: buildConnectedServiceApplyAuthGeneration({
              commitAccountSwitchEvents: false,
              dryRun: true,
              executionAuthority: 'runtime_recovery',
            }),
            emitEvent: (event) => {
              if (
                event.success
                && (event.resultStatus === 'switched' || event.resultStatus === 'observed_generation')
                && event.serviceId === input.classification.serviceId
              ) {
                // The switch event carries from/to profile but no adoption
                // verification. Only a genuinely fresh candidate (to !== from) is
                // proof here; an observed_generation / same-account event maps to no
                // proof and stays provider-outcome-waiting.
                void markRuntimeAuthRecoverySucceeded('event', {
                  fromProfileId: event.fromProfileId,
                  activeProfileId: event.toProfileId,
                });
              }
            },
          });
          // per_session_softmax groups: each session recovers onto its own member; the shared
          // pointer never moves (spec A.4). Other groups keep the shared switch pipeline.
          const buildPerSessionFailoverState = async (
            group: Parameters<typeof buildPerSessionGroupSwitchState>[0]['group'],
            stateSessionId: string,
          ) => ({
              ...buildPerSessionGroupSwitchState({
                group,
                accountUsageStore: providerAccountUsageStore,
                runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
                nowMs: Date.now(),
                // Holds govern per-session failover draws as well (t_1b770ae5 HOLD-01/02).
                memberHolds: await readConfiguredConnectedServiceMemberHolds(group.serviceId),
                // A lapsed sign-in is never a failover destination, as on the shared switch path.
                credentialHealth: await readConnectedServiceProfileCredentialHealth({
                  serviceId: group.serviceId,
                  listConnectedServiceProfiles: api.listConnectedServiceProfiles.bind(api),
                  logUnreadable: (cause) => {
                  logger.warn('[ConnectedServices] Profile credential health unreadable; per-session failover proceeds without it', {
                    serviceId: group.serviceId, error: serializeAxiosErrorForLog(cause),
                  });
                },
                }),
              }),
              // This session's own model only (spec A.2): other sessions' models never exclude its destination.
              requiredModelIds: resolveConnectedServiceAuthGroupRequiredModelIds({
                serviceId: group.serviceId, groupId: group.groupId,
                targets: connectedServiceRuntimeRegistry.listTargets(), sessions: getCurrentChildren(),
                sessionId: stateSessionId,
              }),
            });
          const perSessionQuotaFreshnessMs = resolvePositiveIntEnv(
            process.env.HAPPIER_CONNECTED_SERVICES_AUTH_GROUP_QUOTA_FRESHNESS_MS,
            5 * 60_000,
            { min: 1_000, max: 60 * 60_000 },
          );
          const perSessionFailoverCoordinator = new PerSessionFailoverCoordinator({
            loadGroup: async (groupInput) => await api.getConnectedServiceAuthGroup(groupInput),
            // Stale members are probed before every per-session draw, as the shared switch does, so a
            // provider reset, plan change or re-sign-in is seen on the next draw (2026-12-05).
            buildState: async (group, stateSessionId) => await perSessionStaleQuotaRefresher({
              serviceId: group.serviceId,
              state: await buildPerSessionFailoverState(group, stateSessionId),
              nowMs: Date.now(),
              quotaFreshnessMs: perSessionQuotaFreshnessMs,
              reason: 'per_session_failover',
              rebuildState: async () => await buildPerSessionFailoverState(group, stateSessionId),
            }),
            switchSharedGroup: async (sharedInput) => await switchCoordinator.switchAfterClassifiedFailure(sharedInput),
            recordFailure: async (failure) => {
              await switchCoordinator.observeCurrentGenerationForRecovery({
                serviceId: failure.serviceId,
                groupId: failure.groupId,
                observedProfileId: failure.observedProfileId,
                perSession: true,
                failure,
              }).catch((error) => {
                logger.debug('[ConnectedServices] Per-session failure-state recording failed (non-fatal)', serializeAxiosErrorForLog(error));
              });
            },
            readSessionBinding: ({ sessionId: bindingSessionId, serviceId: bindingServiceId, groupId: bindingGroupId }) => {
              const tracked = getCurrentChildren().find((child) => child.happySessionId === bindingSessionId) ?? null;
              return tracked ? readPerSessionSessionBinding(tracked, bindingServiceId, bindingGroupId) : null;
            },
            applyAssignment: async (assignment) => await applyConnectedServiceAuthGeneration({
              sessionId: assignment.sessionId,
              serviceId: assignment.serviceId,
              groupId: assignment.groupId,
              activeProfileId: assignment.profileId,
              generation: assignment.generation,
              reason: assignment.reason,
              switchReason: 'automatic_runtime_failure',
              fromProfileId: assignment.fromProfileId,
              perSessionBinding: assignment.binding,
            }),
            ledger: perSessionAssignmentRuntime.spawnDeps.ledger,
            daemonState: perSessionFailoverDaemonState,
            releaseUnappliedDecision: async (decisionId) => await perSessionAssignmentRuntime.release(decisionId),
            ownerMachineId: machineId,
            reservationApi: api.connectedServiceAssignmentReservations,
            quotaFreshnessMs: perSessionQuotaFreshnessMs,
            nowMs: () => Date.now(),
            // Eric, 2026-12-09: timeouts are at least 60 s. Was 30 s: a missed deadline failed the switch and the next runtime
            // failure triggered another switch attempt.
            deadlineMs: TIMEOUT_FLOOR_MS,
            log: logPerSessionEvent,
          });
          const routedSwitchCoordinator = {
            switchAfterClassifiedFailure: async (
              switchInput: Parameters<typeof switchCoordinator.switchAfterClassifiedFailure>[0],
            ) => (await perSessionFailoverCoordinator.owns(switchInput)
              ? await perSessionFailoverCoordinator.switchAfterClassifiedFailure(switchInput)
              : await switchCoordinator.switchAfterClassifiedFailure(switchInput)),
            observeCurrentGenerationForRecovery: switchCoordinator.observeCurrentGenerationForRecovery.bind(switchCoordinator),
          };
          const runtimeAuthApply = await resolveRuntimeAuthApplyForFailureSource({
            sessionId: input.sessionId,
            serviceId: ConnectedServiceIdSchema.parse(input.classification.serviceId),
          });
          let supersedingSourceConverged = false;
          const result = await handleConnectedServiceRuntimeAuthFailureForSession({
            getChildren: getCurrentChildren,
            switchCoordinator: routedSwitchCoordinator,
            switchAttemptTracker: connectedServiceRuntimeAuthSwitchAttempts,
            switchCore: connectedServiceSessionAuthSwitchCore,
            resolveDurableSessionForRuntimeAuthRecovery: async ({ sessionId, classification }) =>
              await resolveDurableConnectedServiceRuntimeAuthRecoverySession({
                credentials,
                sessionId,
                serviceId: classification.serviceId,
              }),
            matchesPendingClaudeRefresh: claudeRefreshRestart.matchesLaunch,
            resolveRegisteredRuntimeAuthFailureSource: resolveRegisteredRuntimeAuthFailureSourceForSession,
            resolveCurrentRuntimeAuthFailureSource: resolveCurrentRuntimeAuthFailureSourceForSession,
            resolveProviderQualifiedRuntimeAuthFailureSource,
            listConnectedServiceAuthGroups: async (input) => await api.listConnectedServiceAuthGroups(input),
            runtimeAuthApply,
            temporaryThrottleRecovery: {
              enable: async (temporaryThrottleInput) => await temporaryThrottleRecovery.enable({
                ...temporaryThrottleInput,
                continuation: interruptedContinuation,
              }),
            },
            credentialRefreshService: connectedServiceRefreshCoordinator,
            wakePendingRefresh: claudeRefreshRestart.authFailed,
            restartSession: async (tracked, switchedProfileId) => {
              const restartSignalDelayMs = resolvePositiveIntEnv(
                process.env.HAPPIER_CONNECTED_SERVICES_RUNTIME_AUTH_REFRESH_RESTART_SIGNAL_DELAY_MS,
                250,
                { min: 0, max: 5_000 },
              );
              // K5:gated_restart Use the same provider decision as a proactive refresh.
              const claudeSubscription = resolveTrackedSessionCatalogAgentId(tracked) === 'claude'
                && input.classification.serviceId === 'claude-subscription';
              const liveRejection = input.source !== 'scheduler_retry' && input.classification.kind === 'auth_expired';
              const restart = await requestCredentialRestart({
                sessionId: input.sessionId,
                tracked,
                source: 'automatic',
                policy: 'defer_until_turn_boundary',
                target: normalizeSwitchTarget({
                  serviceId: input.classification?.serviceId ?? '',
                  profileId: switchedProfileId ?? input.classification?.profileId ?? '',
                  groupId: input.classification?.groupId ?? '',
                  generation: null,
                }),
                restartSignalDelayMs,
                awaitCompletion: 'replacement',
                allowRetiredRunner: true,
                restartDiagnostic: {
                  trigger: 'runtime_auth_recovery_restart',
                  sessionId: input.sessionId,
                  agentId: resolveTrackedSessionCatalogAgentId(tracked),
                  serviceId: input.classification?.serviceId ?? null,
                  profileId: input.classification?.profileId ?? null,
                  groupId: input.classification?.groupId ?? null,
                  reason: input.classification?.kind ?? null,
                },
                transcriptEventOwner: 'restart_signal',
                onSignalFailureLogMessage: '[DAEMON RUN] Failed to restart connected-service runtime-auth-refreshed session',
              }, claudeSubscription, liveRejection);
              if (!restart.signaled) throw new Error(`connected_service_restart_not_signaled:${restart.notSignaledReason ?? 'unknown'}`);
            },
            // Recipient acknowledgements may also deliver this context early.
            // Pending owns replay deduplication; correlation cannot veto the owner.
            continueAfterRuntimeAuthSwitch,
            settleSupersedingRuntimeGroupGeneration: async (settlementInput) => {
              const consumer = connectedServiceAuthGroupGenerationConsumer;
              if (!consumer) {
                throw Object.assign(
                  new Error('connected_service_generation_consumer_unavailable'),
                  { code: 'connected_service_generation_consumer_unavailable', retryable: true },
                );
              }
              const adopted = await settleSupersedingRuntimeAuthGenerationForSource({
                recovery: { status: 'switch_attempted', result: settlementInput.result },
                serviceId: settlementInput.serviceId,
                groupId: settlementInput.groupId,
                sessionId: settlementInput.sessionId,
                fromProfileId: settlementInput.fromProfileId,
                consumeCommittedAuthGroupGeneration: async (consumeInput) => await consumer.consume(consumeInput),
              });
              supersedingSourceConverged = true;
              return adopted;
            },
            emitSessionEvent: (sessionId, event) => {
              // Runtime-auth recovery switch — surface transcript event + notification through the
              // single choke point (reason-aware suppression owned by the committer/dispatcher).
              surfaceConnectedServiceAccountSwitchOutcomeForSession({ sessionId, event });
            },
            onRuntimeAuthRecoverySuccess: async (recoverySuccess) => {
              // The observer fires on local group-switch substeps
              // (switched/observed_generation) and on bare credential_refreshed.
              // Forward only the proof carriers it has (post-switch adoption
              // verification / from-profile); the shared gate clears recovery solely
              // on accepted proof. credential_refreshed carries neither and stays
              // provider-outcome-waiting.
              await markRuntimeAuthRecoverySucceeded('observer', {
                ...(recoverySuccess.verificationByServiceId
                  ? { verificationByServiceId: recoverySuccess.verificationByServiceId }
                  : {}),
                ...(recoverySuccess.fromProfileId ? { fromProfileId: recoverySuccess.fromProfileId } : {}),
                activeProfileId: recoverySuccess.profileId,
              });
              const recoveryServiceId = ConnectedServiceIdSchema.safeParse(recoverySuccess.serviceId);
              const recoveryGroupId = typeof recoverySuccess.groupId === 'string' && recoverySuccess.groupId.trim().length > 0
                ? recoverySuccess.groupId.trim()
                : null;
              const recoveryProfileId = typeof recoverySuccess.profileId === 'string' && recoverySuccess.profileId.trim().length > 0
                ? recoverySuccess.profileId.trim()
                : null;
              const recoveryGeneration = typeof recoverySuccess.generation === 'number' && Number.isFinite(recoverySuccess.generation)
                ? Math.trunc(recoverySuccess.generation)
                : null;
              if (
                recoverySuccess.verificationByServiceId
                && recoveryServiceId.success
                && recoveryGroupId
                && recoveryProfileId
                && recoveryGeneration !== null
              ) {
                await persistMemberRuntimeStateWithPositiveEvidence({
                  api,
                  serviceId: recoveryServiceId.data,
                  groupId: recoveryGroupId,
                  profileId: recoveryProfileId,
                  generation: recoveryGeneration,
                  evidence: { kind: 'account_adoption', observedAtMs: Date.now() },
                  normalizePolicy: normalizeConnectedServiceAuthGroupPolicy,
                }).then((cleared) => {
                  if (cleared) {
                    connectedServiceRuntimeQuotaSnapshots.recordMemberBlockersCleared({
                      serviceId: recoveryServiceId.data, groupId: recoveryGroupId, profileId: recoveryProfileId,
                    });
                  }
                }).catch((error) => {
                  logger.debug('[DAEMON RUN] Failed to clear connected-service member runtime-state after account adoption', {
                    serviceId: recoveryServiceId.data,
                    groupId: recoveryGroupId,
                    profileId: recoveryProfileId,
                    error: serializeAxiosErrorForLog(error),
                  });
                });
              }
            },
            onRuntimeAuthRestartFailure: async (restartFailure) => {
              logger.warn('[DAEMON RUN] Connected-service runtime-auth restart failed after recovery response', {
                sessionId: restartFailure.sessionId,
                pid: restartFailure.tracked.pid,
                source: restartFailure.source,
                groupSwitchStatus: restartFailure.groupSwitchResult?.status,
                groupSwitchMode: restartFailure.groupSwitchResult && 'mode' in restartFailure.groupSwitchResult
                  ? restartFailure.groupSwitchResult.mode
                  : undefined,
                error: serializeAxiosErrorForLog(restartFailure.error),
              });
            },
            sessionId: input.sessionId,
            switchesThisTurn: input.switchesThisTurn,
            recoveryInvocationSource: input.source,
            // Only the still-current durable attempt can vouch for the retired runner's launch.
            admittedClaudeLaunchRevision: input.source === 'scheduler_retry' && runtimeAuthRecovery?.isCurrent()
              && continuationRecovery?.classification.perSessionMemberHome === true
              && continuationRecovery.classification.kind === 'auth_expired'
              ? continuationRecovery.classification.credentialRevision : null,
            classification: input.classification,
          });
          if (isSupersededRuntimeAuthFailure({
            result,
          })) {
            return result;
          }
          try {
            await fanoutRuntimeAuthUsageLimitRecovery({
              sessionId: input.sessionId, classification: input.classification,
              recovery: result, quotaCoordinator: connectedServiceQuotasCoordinator, supersedingSourceConverged,
            });
          } catch (error) {
            logger.warn('[DAEMON RUN] Failed to fan out connected-service runtime usage-limit exhaustion (non-fatal)', error);
          }
          if (input.classification) {
            logger.debug('[DAEMON RUN] Connected-service reactive runtime-auth switch attempt', buildConnectedServiceRuntimeAuthSwitchAttemptLogContext({
              sessionId: input.sessionId,
              classification: input.classification,
              result,
              routedThroughFsm: true,
              startedAtMs: runtimeFailureAtMs,
              finishedAtMs: Date.now(),
            }));
          }
          return result;
        };
        requestPerSessionMemberRevocationRecovery = async (revocation) => {
          await handleConnectedServiceRuntimeAuthRecovery({
            sessionId: revocation.sessionId,
            switchesThisTurn: 0,
            classification: {
              kind: 'account_disabled',
              serviceId: revocation.serviceId,
              profileId: revocation.profileId,
              groupId: revocation.groupId,
              resetsAtMs: null,
              sourceKey: `per_session_member_revoked:${revocation.profileId}`,
              planType: null,
              rateLimits: null,
              // The daemon's own projection of the member's revocation, not a provider message.
              source: 'daemon_member_revocation',
            },
          });
        };

        const runtimeAuthRecoveryBaseBackoffMs = resolvePositiveIntEnv(
          process.env.HAPPIER_CONNECTED_SERVICES_RUNTIME_AUTH_RECOVERY_BASE_BACKOFF_MS,
          2_000,
          { min: 250, max: 60_000 },
        );
        const runtimeAuthRecoveryMaxBackoffMs = resolvePositiveIntEnv(
          process.env.HAPPIER_CONNECTED_SERVICES_RUNTIME_AUTH_RECOVERY_MAX_BACKOFF_MS,
          60_000,
          { min: 1_000, max: 10 * 60_000 },
        );
        const runtimeAuthRecoveryStormWindowMs = resolvePositiveIntEnv(
          process.env.HAPPIER_CONNECTED_SERVICES_RUNTIME_AUTH_RECOVERY_STORM_WINDOW_MS,
          60_000,
          { min: 1_000, max: 10 * 60_000 },
        );
        const runtimeAuthRecoveryStormThreshold = resolvePositiveIntEnv(
          process.env.HAPPIER_CONNECTED_SERVICES_RUNTIME_AUTH_RECOVERY_STORM_THRESHOLD,
          3,
          { min: 2, max: 100 },
        );
        const runtimeAuthRecoveryStorm = createLocalServerStormTracker({
          nowMs: () => Date.now(), windowMs: runtimeAuthRecoveryStormWindowMs, serverUrl: configuration.serverUrl,
        });
        localServerStormCleanup = runtimeAuthRecoveryStorm.dispose;
        const runtimeAuthRecoveryJitterMs = (): number => Math.trunc(Math.random() * Math.min(1_000, runtimeAuthRecoveryBaseBackoffMs));
        const recordRuntimeAuthRecoveryDiagnostic = (event: RuntimeAuthRecoveryDiagnostic): void => {
          runtimeAuthRecoveryStorm.recordRecoveryDiagnostic(event);
          const logPayload = {
            event: event.event,
            sessionId: event.sessionId,
            serviceId: event.serviceId,
            profileId: event.profileId,
            groupId: event.groupId,
            failurePhase: event.failurePhase,
            reason: event.reason,
            attemptCount: event.attemptCount,
            nextRetryAtMs: event.nextRetryAtMs,
            classification: event.classification,
          };
          if (event.transcriptEvent && runtimeAuthRecoveryScheduler) {
            runtimeAuthRecoveryScheduler.schedulePendingVisibleEventDrain({
              delayMs: 0,
              deliver: async (delivery) => {
                await commitRuntimeAuthRecoveryDiagnosticForDaemon({ credentials, delivery });
              },
              onError: (error) => {
                logger.warnFile('[DAEMON RUN] Failed to commit durable runtime-auth recovery session event; retrying (non-fatal)', {
                  sessionId: event.sessionId,
                  serviceId: event.serviceId,
                  error: serializeAxiosErrorForLog(error),
                });
              },
            });
          }
          if (
            event.event === 'runtime_auth_recovery_dead_letter'
            || event.event === 'runtime_auth_recovery_terminal'
            || event.event === 'runtime_auth_recovery_account_attempt_failed'
          ) {
            logger.warn('[DAEMON RUN] Connected-service runtime-auth recovery diagnostic', logPayload);
            return;
          }
          logger.debug('[DAEMON RUN] Connected-service runtime-auth recovery diagnostic', logPayload);
        };
        const runtimeAuthRecoveryComposition = createRuntimeAuthRecoverySchedulerForDaemon({
          activeServerDir: configuration.activeServerDir,
          onAttemptIntentCommitted: ({ after }) => {
            if (!after.attemptId) return;
            appendRuntimeAuthAttemptAccountEvent(buildRuntimeAuthAttemptTransitionEvent({
              attemptId: after.attemptId,
              transition: after.lastSettledTransition ?? 'unsettled',
              persistedAtMs: Date.now(),
              intent: after,
            }));
          },
          onProviderOutcomeProof: (report) => {
            const sessionId = report.before?.sessionId ?? report.after?.sessionId;
            if (!sessionId) return;
            appendRuntimeAuthAttemptAccountEvent({
              v: 1,
              kind: 'provider_outcome_proof',
              sessionId,
              attemptId: report.before?.attemptId ?? null,
              expectedAttemptId: report.expectedAttemptId,
              proofKind: report.proofKind,
              observedAtMs: report.observedAtMs === null ? null : Math.max(0, Math.trunc(report.observedAtMs)),
              turnOwnership: report.turnOwnership,
              completionContract: report.completionContract,
              statusBefore: report.before?.status ?? null,
              statusAfter: report.after?.status ?? null,
              attemptIdAfter: report.after?.attemptId ?? null,
              persistedAtMs: Date.now(),
            });
          },
          nowMs: () => Date.now(),
          baseBackoffMs: runtimeAuthRecoveryBaseBackoffMs,
          maxBackoffMs: runtimeAuthRecoveryMaxBackoffMs,
          jitterMs: runtimeAuthRecoveryJitterMs,
          providerOutcomePendingWaitMs: connectedServiceContinuationProviderActivityTimeoutMs,
          maxAttempts: resolvePositiveIntEnv(
            process.env.HAPPIER_CONNECTED_SERVICES_RUNTIME_AUTH_RECOVERY_MAX_ATTEMPTS,
            5,
            { min: 1, max: 25 },
          ),
          continueAfterUsageLimitReset: async (intent, nowMs, options) => {
            const rawSession = await fetchSessionByIdCompat({ token: credentials.token, sessionId: intent.sessionId });
            if (!rawSession) throw new Error('usage_limit_recovery_session_unavailable');
            const storedMetadata = tryDecryptSessionMetadata({ credentials, rawSession });
            const project = buildRuntimeAuthUsageLimitRecoveryMetadataUpdater({ intent, nowMs, issue: rawSession.lastRuntimeIssue });
            if (!storedMetadata || !project) return { status: 'recovery_superseded', reason: 'usage_limit_recovery_source_unavailable' };
            const metadata = project(storedMetadata);
            const recovery = SessionUsageLimitRecoveryV1Schema.safeParse(metadata.sessionUsageLimitRecoveryV1);
            if (!recovery.success) return { status: 'recovery_superseded', reason: 'usage_limit_recovery_source_unavailable' };
            const recoveryKey = buildRuntimeAuthRecoveryKey(intent);
            const isCurrentRecovery = () => {
              const current = runtimeAuthRecoveryScheduler?.readByKey(recoveryKey);
              if (!current || current.attemptId !== intent.attemptId
                || current.status === 'cancelled' || current.status === 'exhausted' || current.status === 'recovered'
                || current.classification.resetsAtMs !== intent.classification.resetsAtMs
                || (current.resumePromptMode ?? 'standard') !== (intent.resumePromptMode ?? 'standard')) return false;
              return true;
            };
            const isCurrent = async () => {
              const binding = connectedServiceRuntimeRegistry.getBySessionId(intent.sessionId)
                ?.activeBindings.find((candidate) => candidate.serviceId === intent.serviceId);
              if (binding && (binding.profileId !== intent.profileId || binding.groupId !== intent.groupId)) return false;
              const hasLiveRunner = Boolean(connectedServiceRuntimeRegistry.getBySessionId(intent.sessionId)
                || getCurrentChildren().some((child) => child.happySessionId === intent.sessionId));
              return await isCurrentUsageLimitRecoverySource({
                classification: intent.classification, isCurrentRecovery,
                resolveCredential: async () => {
                  if (!intent.profileId) return null;
                  const serviceId = ConnectedServiceIdSchema.parse(intent.serviceId);
                  const credential = (await resolveConnectedServiceCredentialsWithRevisions({
                    credentials, api, bindings: [{ serviceId, profileId: intent.profileId }],
                  })).get(serviceId);
                  return credential ? { record: credential.record,
                    credentialRevision: credential.revisionSemantics === 'revisioned' ? credential.credentialRevision : null } : null;
                },
                ...(hasLiveRunner ? { authorizeLiveSource: async () => {
                  const authorization = await authorizeRuntimeAuthFailureForSession({
                    sessionId: intent.sessionId, classification: intent.classification, recoveryInvocationSource: 'scheduler_retry',
                  });
                  return authorization.status === 'authorized' || authorization.status === 'current_credential_revision';
                } } : {}),
              });
            };
            const spawnOptions = buildInactiveUsageLimitResumeSpawnOptions({
              sessionId: intent.sessionId, fallbackMachineId: machineId, rawSession, metadata,
            });
            if (options?.probeBeforeReset) {
              const agentId = resolveAgentIdFromSessionMetadata(metadata);
              const affinity = agentId === 'codex' ? readSessionMetadataRuntimeDescriptor(metadata, agentId) : null;
              // A background profile check must not fall back to the machine's native home.
              if (!agentId || !affinity || affinity.home !== 'connectedService' || !affinity.homePath
                || affinity.connectedServiceId !== intent.serviceId || affinity.connectedServiceProfileId !== intent.profileId
                || affinity.connectedServiceGroupId !== null) {
                return { status: 'not_ready' };
              }
              if (!await isCurrent()) return { status: 'recovery_superseded' };
              const adapter = await getSessionUsageLimitRecoveryControlAdapter(agentId);
              const probe = await adapter?.checkNow?.({
                credentials, token: credentials.token, sessionId: intent.sessionId, rawSession, metadata,
                currentMachineId: machineId, sessionMachineId: typeof metadata.machineId === 'string' ? metadata.machineId : null,
                cwd: typeof metadata.path === 'string' ? metadata.path : null,
                ctx: resolveSessionEncryptionContextFromCredentials(credentials, rawSession),
                mode: resolveSessionStoredContentEncryptionMode(rawSession),
                resumePromptMode: recovery.data.resumePromptMode,
              });
              if (!probe || typeof probe !== 'object' || !('ok' in probe) || probe.ok !== true
                || !('status' in probe) || probe.status !== 'ready') return { status: 'not_ready' };
            }
            const result = await continueSessionAfterUsageLimitReset({
              credentials, sessionId: intent.sessionId, rawSession, metadata, recovery: recovery.data,
              customResumePrompt: readContinuationCustomResumePrompt(getActiveAccountSettingsSnapshot()?.settings ?? null),
              nowMs: Date.now(), isCurrent,
              ...(options?.probeBeforeReset ? { readiness: 'provider_ready' as const } : {}),
              ensureRuntime: async () => Boolean(spawnOptions && (await spawnSession(spawnOptions)).type === 'success'),
            });
            if (result.status === 'continued') return { ok: true, status: 'continuation_enqueued' };
            if (result.status === 'runtime_unavailable') return { status: 'daemon_lifecycle_unavailable' };
            if (result.status === 'suppressed' || result.status === 'disabled') {
              return { status: 'continuation_cancelled', reason: `usage_limit_continuation_${result.status}` };
            }
            return { status: 'recovery_superseded', reason: `usage_limit_continuation_${result.status}` };
          },
          recover: handleConnectedServiceRuntimeAuthRecovery,
          readLimitResetCustomResumePrompt: () => readContinuationCustomResumePrompt(getActiveAccountSettingsSnapshot()?.settings ?? null),
          retryAfterLimitReset: async (retry) => await retryRuntimeAuthLimitAfterReset({
            ...retry,
            isCurrent: () => !shutdownInitiated && retry.isCurrent(),
            resolveResumeSource: resolveTemporaryThrottleResumeSource,
            credentials,
            readCredentials,
            spawnSession,
            switchCore: connectedServiceSessionAuthSwitchCore,
            authorizeSource: () => authorizeRuntimeAuthFailureForSession({ sessionId: retry.sessionId,
              classification: retry.classification, recoveryInvocationSource: 'scheduler_retry' }),
          }),
          gate: createRuntimeAuthRecoveryLocalServerGate({
            nowMs: () => Date.now(), isShuttingDown: () => shutdownInitiated,
            storm: runtimeAuthRecoveryStorm, threshold: runtimeAuthRecoveryStormThreshold,
            baseBackoffMs: runtimeAuthRecoveryBaseBackoffMs, maxBackoffMs: runtimeAuthRecoveryMaxBackoffMs,
            jitterMs: runtimeAuthRecoveryJitterMs,
          }),
          recordDiagnostic: recordRuntimeAuthRecoveryDiagnostic,
        });
        runtimeAuthRecoveryScheduler = runtimeAuthRecoveryComposition.scheduler;
        disconnectRuntimeAuthRecoveryWakes = connectRuntimeAuthRecoveryWakes({
          scheduler: runtimeAuthRecoveryScheduler,
          runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
          runtimeRegistry: connectedServiceRuntimeRegistry,
          onWakeFailure: (failure) => {
            logger.warn('[DAEMON RUN] Failed to wake waiting runtime-auth recoveries; they keep their durable timer', {
              kind: failure.kind,
              ...(failure.kind === 'member_room_gain'
                ? { gain: failure.gain }
                : { sessionId: failure.sessionId, serviceId: failure.serviceId, groupId: failure.groupId, profileId: failure.profileId }),
              error: serializeAxiosErrorForLog(failure.cause),
            });
          },
        });
        const logEarlyQuotaRecoveryError = (error: unknown) => {
          logger.warn('[DAEMON RUN] Early quota recovery could not progress', serializeAxiosErrorForLog(error));
        };
        wakeParkedRecoveryAfterPoolSwitch = (input) => {
          void (async () => {
            if (shutdownInitiated || !await resolveUsageLimitRecoveryFeatureEnabled()) return;
            await runtimeAuthRecoveryScheduler?.wakeAfterPoolSwitch(input);
          })().catch(logEarlyQuotaRecoveryError);
        };
        onQuotaRecoveryObservation = (previous, snapshot) => {
          const isAvailable = () => !shutdownInitiated && daemonServerWorkOnline && !connectedServiceQuotaProducersQuiesced;
          if (!isAvailable()) return;
          const matchesAllowance = readQuotaRecoveryTrigger(previous, snapshot, Date.now());
          if (!matchesAllowance) return;
          void (async () => {
            if (!await resolveUsageLimitRecoveryFeatureEnabled() || !isAvailable()) return;
            const provider = resolveAgentIdFromFlavor(snapshot.providerId);
            const usableMembersByPool = new Map<string, readonly string[]>();
            await Promise.all((runtimeAuthRecoveryScheduler?.listParkedUsageLimitPools() ?? []).map(async (pool) => {
              const serviceId = ConnectedServiceIdSchema.safeParse(pool.serviceId);
              if (!serviceId.success) return;
              const group = await api.getConnectedServiceAuthGroup({ serviceId: serviceId.data, groupId: pool.groupId })
                .catch((error) => { logEarlyQuotaRecoveryError(error); return null; });
              if (!group) return;
              usableMembersByPool.set(JSON.stringify([pool.serviceId, pool.groupId]),
                listQuotaUsablePoolMembers({ group, snapshot, accountUsageStore: providerAccountUsageStore }));
            }));
            if (!isAvailable()) return;
            await Promise.all([
              inactiveUsageLimitRecoveryScheduler.wakeMatchingQuotaRecoveries({
                fetchedAtMs: snapshot.fetchedAtMs,
                matches: (intent, sessionId) => {
                  if (!provider || !inactiveUsageLimitRecoveryCheckOwner.hasRunner(sessionId)
                    || intent.runtimeAuthRecoveryAttemptId
                    || resolveAgentIdFromFlavor(readUsageLimitIssueFingerprintAgentId(intent.issueFingerprint)) !== provider) return false;
                  const auth = intent.selectedAuth;
                  if (auth.kind === 'group') return false;
                  const linked = auth.kind === 'profile' ? providerAccountUsageStore.resolveBySource({
                    serviceId: auth.serviceId, profileId: auth.profileId, bindingKind: 'profile',
                  }) : null;
                  return !linked || linked.recordId === snapshot.recordId;
                },
              }),
              runtimeAuthRecoveryScheduler?.wakeMatchingQuotaRecoveries({
                providerAccountId: snapshot.accountSubject.kind === 'providerSubject'
                  ? snapshot.recordKey.accountSubjectId : null,
                providerOrganizationId: snapshot.recordKey.quotaScope === 'organization'
                  ? snapshot.recordKey.quotaScopeId ?? null : null,
                fetchedAtMs: snapshot.fetchedAtMs,
                matchesSource: ({ serviceId, profileId, groupId, groupGeneration }) => {
                  const service = ConnectedServiceIdSchema.safeParse(serviceId);
                  if (!service.success || !profileId || !groupId || groupGeneration == null) return false;
                  return providerAccountUsageStore.resolveBySource({
                    serviceId: service.data, profileId, bindingKind: 'group_member', groupId, groupGeneration,
                  })?.recordId === snapshot.recordId;
                },
                matchesProfile: ({ serviceId, profileId }) => {
                  const service = ConnectedServiceIdSchema.safeParse(serviceId);
                  if (!service.success || !profileId || !provider
                    || !AGENTS_CORE[provider].connectedServices?.supportedServiceIds.some(id => id === service.data)) return false;
                  const linked = providerAccountUsageStore.resolveBySource({
                    serviceId: service.data, profileId, bindingKind: 'profile',
                  });
                  return !linked || linked.recordId === snapshot.recordId;
                },
                matchesAllowance,
                matchesRecoveredPoolMember: ({ serviceId, groupId, profileId }) => {
                  const members = usableMembersByPool.get(JSON.stringify([serviceId, groupId])) ?? [];
                  // The failed account itself is matched by its exact source and allowance above.
                  return members.length > 0 && !members.some(member => member === profileId);
                },
              }),
            ]);
          })().catch(logEarlyQuotaRecoveryError);
        };
        runtimeAuthRecoveryScheduler.schedulePendingVisibleEventDrain({
          delayMs: 0,
          deliver: async (delivery) => {
            await commitRuntimeAuthRecoveryDiagnosticForDaemon({ credentials, delivery });
          },
          onError: (error) => {
            logger.warnFile('[DAEMON RUN] Failed to drain durable runtime-auth recovery session events; retrying (non-fatal)', {
              error: serializeAxiosErrorForLog(error),
            });
          },
        });
        if (runtimeAuthRecoveryComposition.hydratedIntents.length > 0) {
          logger.debug('[DAEMON RUN] Hydrated runtime-auth recovery intents passively', {
            count: runtimeAuthRecoveryComposition.hydratedIntents.length,
          });
        }
        // QAE-1: single daemon-side owner for a user "Stop waiting" (wait-resume
        // cancel). It must clear BOTH durable recovery stores (runtime-auth
        // recovery + inactive usage-limit) and superseded report-outbox /
        // pending-continuation state — a `waiting` intent left armed in either
        // store resumes the session involuntarily at the provider reset time.
        const cancelConnectedServiceUsageLimitWaitResumeForSession = async (
          input: Readonly<{ sessionId: string; attemptId: string }>,
        ): Promise<Readonly<{ ok: true }>> => {
          const { sessionId } = input;
          const settled = await Promise.allSettled([
            runtimeAuthRecoveryScheduler?.cancelExact(input) ?? Promise.resolve([]),
          ]);
          for (const result of settled) {
            if (result.status === 'rejected') {
              logger.warn('[DAEMON RUN] Failed to clear connected-service recovery wait state after user wait-resume cancel', {
                sessionId,
                error: serializeAxiosErrorForLog(result.reason),
              });
            }
          }
          return { ok: true };
        };

    const controlToken = randomBytes(32).toString('base64url');
    let selfRestartFileState: DaemonLocallyPersistedState | null = null;

    // Run-materialization bridge for execution runs (ER-CS): the daemon stays the sole CS owner —
    // the bridge closes the daemon's spawn-resolution singletons over the EXISTING
    // `resolveConnectedServiceAuthForSpawn` owner (no parallel resolver) and registers run PIDs in the
    // runtime registry so refresh distribution / canonical group-home ownership cover run homes.
    const executionRunConnectedServicesBridge = createExecutionRunConnectedServicesBridge({
      resolveAuthForSpawn: async (params) => {
        const resolved = await resolveConnectedServiceAuthForSpawn({
          agentId: params.agentId,
          sessionDirectory: params.sessionDirectory ?? null,
          connectedServicesBindingsRaw: params.connectedServicesBindingsRaw,
          materializationKey: params.materializationKey,
          ...(params.previousMaterializedRoot ? { previousMaterializedRoot: params.previousMaterializedRoot } : {}),
          activeServerDir: configuration.activeServerDir,
          baseDir: connectedServicesMaterializationBaseDir,
          credentials,
          api,
          accountUsageStore: providerAccountUsageStore,
          runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
          ...(params.sessionId ? { sessionId: params.sessionId } : {}),
          ...(params.modelId ? { modelId: params.modelId } : {}),
          accountSettings: getActiveAccountSettingsSnapshot()?.settings ?? null,
          processEnv: process.env,
          nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
          credentialRefreshService: connectedServiceRefreshCoordinator,
          perSessionAssignment: perSessionAssignmentRuntime.spawnDeps,
        });
        // The run's runner already exists: it owns the decisions this materialization created, and
        // its proved exit releases them (spec A.4).
        if ((resolved?.perSessionSpawnDecisionIds?.length || resolved?.perSessionLaunchDecisionIds?.length) && params.runnerPid) {
          const custody = perSessionAssignmentRuntime.createSpawnCustody({ launch: 'execution_run' });
          custody.claim(resolved.perSessionSpawnDecisionIds ?? []);
          custody.claimLaunched(resolved.perSessionLaunchDecisionIds ?? []);
          const processInstanceFingerprint = readProcessInstanceFingerprintSync(params.runnerPid);
          await custody.recordRunner({ pid: params.runnerPid, ...(processInstanceFingerprint ? { processInstanceFingerprint } : {}) });
        }
        return resolved;
      },
      runtimeRegistry: connectedServiceRuntimeRegistry,
      createAdoptedRootCleanup: ({ materializedRoot, materializationKey, agentId, retentionPolicy }) => {
        return createAdoptedExecutionRunRootCleanup({
          materializationBaseDir: connectedServicesMaterializationBaseDir,
          materializedRoot,
          materializationKey,
          agentId,
          retentionPolicy,
          retireRoot: async (rootDir) => await deleteConnectedServiceHomeCredentials({ rootDir, agentId, kind: 'materialized_home' }),
        });
      },
    });
    await rehydrateLiveExecutionRunRuntimeTargets({
      markers: listExecutionRunMarkers,
      runtimeRegistry: connectedServiceRuntimeRegistry,
      adoptCleanup: executionRunConnectedServicesBridge.adoptLiveMaterialization,
      proveRunnerLive: async (marker) => {
        const tracked = pidToTrackedSession.get(marker.pid);
        if (!tracked || tracked.happySessionId !== marker.happySessionId) return false;
        return await isSessionRunnerActiveInDaemon({
          sessionId: marker.happySessionId,
          trackedSessions: [tracked],
        });
      },
    }).catch((error) => {
      logger.debug('[DAEMON RUN] Passive execution-run target re-registration failed (non-fatal)', error);
    });
    const resolveExecutionRunBridgeAgentId = (agentIdRaw: string): CatalogAgentId => {
      const agentId = agentIdRaw.trim();
      if (!(AGENT_IDS as readonly string[]).includes(agentId)) {
        // Fail closed: an unknown agent id must never silently materialize nothing.
        throw new Error(`execution_run_connected_service_unknown_agent:${agentId}`);
      }
      return agentId as CatalogAgentId;
    };

    const refreshTrackedSessionRuntimeSnapshotForPlannedRestart = async (input: Readonly<{
      sessionId: string;
      tracked: TrackedSession;
    }>): Promise<void> => {
      if (!input.tracked.spawnOptions) return;
      try {
        await refreshTrackedSessionsRuntimeSnapshot({
          sessionId: input.sessionId,
          incomingOptions: input.tracked.spawnOptions,
          trackedSessions: [input.tracked],
          credentials,
        });
      } catch (error) {
        logger.warn('[DAEMON RUN] Failed to refresh session runtime snapshot before planned restart', {
          sessionId: input.sessionId,
          error,
        });
      }
    };

    const resolveRuntimeAuthReportResumePromptMode: NonNullable<
      Parameters<typeof createRuntimeAuthFailureReportIntake>[0]['resolveConnectedServiceRuntimeAuthResumePromptMode']
    > = async ({ classification, explicit }) => await resolveContinuationResumePromptMode({
      credentials,
      serviceId: ConnectedServiceIdSchema.parse(classification.serviceId),
      groupId: classification.groupId,
      explicit,
    });
    const sessionRuntimeAuthFailureReportIntake = createRuntimeAuthFailureReportIntake({
      handleConnectedServiceRuntimeAuthFailure: handleConnectedServiceRuntimeAuthRecovery,
      authorizeConnectedServiceRuntimeAuthFailure: authorizeRuntimeAuthFailureForSession,
      resolveConnectedServiceRuntimeAuthResumePromptMode: resolveRuntimeAuthReportResumePromptMode,
      runtimeAuthRecoveryScheduler: runtimeAuthRecoveryScheduler ?? undefined,
      isShuttingDown: () => shutdownInitiated || connectedServiceQuotaProducersQuiesced,
    });
    const controlSwitchQuotaFreshnessMs = resolvePositiveIntEnv(
        process.env.HAPPIER_CONNECTED_SERVICES_AUTH_GROUP_QUOTA_FRESHNESS_MS,
        5 * 60_000,
        { min: 1_000, max: 60 * 60_000 },
      );
    const controlSwitchCoordinator = createDaemonConnectedServiceAuthGroupSwitchCoordinator({
      resolveProjectedCredentialHealth,
      resolveRequiredModelIdsForGroup: (input) => resolveConnectedServiceAuthGroupRequiredModelIds({
        ...input, targets: connectedServiceRuntimeRegistry.listTargets(), sessions: getCurrentChildren(),
      }),
      api,
      runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
      accountUsageStore: providerAccountUsageStore,
      leases: connectedServiceAuthGroupSwitchLeases,
      quotaFreshnessMs: controlSwitchQuotaFreshnessMs,
      nowMs: () => Date.now(),
      resolveCredentialRevision: (serviceId, profileId) => profileId
        ? latestConnectedServiceProjectionSnapshot?.resolveCredentialRevision(serviceId, profileId) ?? null
        : null,
      resolveCurrentCredentialRevision: resolveCurrentConnectedServiceCredentialRevision,
      prepareCandidateForSwitch: prepareAuthGroupCandidateForSwitch,
      consumeAvailableRecoveryCreditForProfile: async (input) => connectedServiceQuotasCoordinator
        ? await connectedServiceQuotasCoordinator.consumeAvailableRecoveryCreditForProfile(input)
        : { ok: false, errorCode: 'connected_service_quota_recovery_credit_unavailable', error: 'Quota coordinator unavailable' },
      probeQuotaSnapshotsForGroup: async (input) => await connectedServiceQuotasCoordinator?.probeGroupQuotaSnapshots(input),
      // A run consumes only the pool decision; its controller owns rematerialization/continuation.
      restartSession: async () => {},
    });
    const runtimeAuthFailureReportIntake = createExecutionRunRuntimeAuthFailureReportIntake({
      runtimeRegistry: connectedServiceRuntimeRegistry,
      sessionIntake: sessionRuntimeAuthFailureReportIntake,
      resolveResumePromptMode: resolveRuntimeAuthReportResumePromptMode,
      isShuttingDown: () => shutdownInitiated || connectedServiceQuotaProducersQuiesced,
      switchCoordinator: controlSwitchCoordinator,
    });

    // Start control server
    const { port: controlPort, stop: stopControlServer } = await startDaemonControlServer({
      getChildren: getCurrentChildren,
      machineId,
      runtimeId,
      stopSession,
      finishSession: (sessionId, pid) => {
        const owners = getCurrentChildren().filter(child => trackedSessionMatchesSessionIdInDaemon(child, sessionId));
        if (owners.some(child => readTrackedSessionRunner(child).pid !== pid)) return;
        rebootRecovery.cancel(sessionId);
      },
      prepareStopSession: prepareStopSessionForDaemonStop,
      handleSessionPendingQueueWake: async ({ sessionId }) => {
        if (shutdownInitiated || connectedServiceQuotaProducersQuiesced) {
          return { type: 'unavailable', reason: 'shutdown' };
        }
        return await requestPendingQueueWake({
          sessionId,
          credentials,
          isShutdownRequested: () => shutdownInitiated || connectedServiceQuotaProducersQuiesced,
        });
      },
      spawnSession,
      resolveSpawnSessionByNonce: async (spawnNonce) => {
        const resolved = daemonSpawnAttemptRegistry.resolve(spawnNonce);
        if (resolved.status === 'success' || resolved.status === 'error') return resolved;
        await resolveTrackedSpawnByNonce(spawnNonce);
        return daemonSpawnAttemptRegistry.resolve(spawnNonce);
      },
      requestShutdown: () => requestShutdown('happier-cli'),
      beforeShutdown,
      onHappySessionWebhook,
      controlToken,
      handleExecutionRunConnectedServiceMaterialize: async (input) => {
        return await executionRunConnectedServicesBridge.materialize({
          runId: input.runId,
          agentId: resolveExecutionRunBridgeAgentId(input.agentId),
          pid: input.pid,
          materializationKey: input.materializationKey,
          connectedServicesBindingsRaw: input.connectedServicesBindingsRaw,
          sessionDirectory: input.sessionDirectory ?? null,
          ...(input.previousMaterializedRoot ? { previousMaterializedRoot: input.previousMaterializedRoot } : {}),
          ...(input.sessionId ? { sessionId: input.sessionId } : {}),
          ...(input.modelId ? { modelId: input.modelId } : {}),
        });
      },
      handleExecutionRunConnectedServiceRelease: async (input) => {
        return await executionRunConnectedServicesBridge.release({
          runId: input.runId,
          pid: input.pid,
          materializationKey: input.materializationKey,
        });
      },
      isShuttingDown: () => shutdownInitiated || connectedServiceQuotaProducersQuiesced,
      handleSessionRunnerRestart: async (request: RestartSessionRunnerRequestV1) => {
        const tracked = getCurrentChildren().find((child) => child.happySessionId === request.sessionId) ?? null;
          const result = await restartSessionRunnerOnCurrentRuntime({
            request,
            tracked,
            currentIdentity: resolveCurrentSessionRunnerLaunchIdentity(),
            requestRestart: requestVersionRuntimeRefreshWithDeferral,
            resolveActivityDisabledReason: resolveSessionRunnerActivityDisabledReason,
            refreshTrackedSessionRuntimeSnapshot: refreshTrackedSessionRuntimeSnapshotForPlannedRestart,
            readServerRuntimeActivity: readSessionRunnerServerRuntimeActivity,
          });
        return RestartSessionRunnerResultV1Schema.parse(result);
      },
      handleSessionRunnerRestartAll: async (request) => {
        const result = await restartAllSessionRunnersOnCurrentRuntime({
          mode: request.mode,
          reason: request.reason,
          dryRun: true,
          currentIdentity: resolveCurrentSessionRunnerLaunchIdentity(),
          trackedSessions: getCurrentChildren(),
          requestRestart: requestVersionRuntimeRefreshWithDeferral,
          resolveActivityDisabledReason: resolveSessionRunnerActivityDisabledReason,
          refreshTrackedSessionRuntimeSnapshot: refreshTrackedSessionRuntimeSnapshotForPlannedRestart,
          readServerRuntimeActivity: readSessionRunnerServerRuntimeActivity,
        });
        return RestartAllSessionRunnersResultV1Schema.parse(result);
      },
      handleSessionRunnerStatusGet: async (request) => {
        const tracked = getCurrentChildren().find((child) => child.happySessionId === request.sessionId) ?? null;
        if (shouldRefreshSessionRunnerResumeIdentity(tracked)) {
          await refreshTrackedSessionRuntimeSnapshotForPlannedRestart({
            sessionId: request.sessionId,
            tracked,
          });
        }
        return resolveSessionRunnerRuntimeState({
          sessionId: request.sessionId,
          tracked,
          currentIdentity: resolveCurrentSessionRunnerLaunchIdentity(),
          resolveActivityDisabledReason: resolveSessionRunnerActivityDisabledReason,
          machineId,
          daemonId: runtimeId,
          observedAtMs: Date.now(),
        });
      },
      handleConnectedServiceUsageLimitWaitResumeCancel: cancelConnectedServiceUsageLimitWaitResumeForSession,
      inspectSessionQuotaRecovery: ({ sessionId, requestId }) => guardedQuotaRecovery.inspect(sessionId, requestId),
      beginQuotaFailureSource: (failure) => guardedQuotaRecovery.beginFailureSource(failure),
      handleSessionConnectedServiceAuthSwitch: async (input, drawForService) => {
        const singleAccountRefusal = refuseSingleAccountBindings(input.bindings);
        if (singleAccountRefusal) return singleAccountRefusal;
        const ownedDecisions = new Set<string>();
        const execute = async (quotaRecoveryGuard?: QuotaRecoveryGuard) => {
        let diagnostics: SessionConnectedServiceAuthSwitchDiagnostics | undefined;
        const switchStartedAtMs = Date.now();
        const serviceIds = Object.keys(input.bindings.bindingsByServiceId);
        if (!quotaRecoveryGuard) {
        await clearConnectedServiceRecoveryAfterSupersession({
          sessionId: input.sessionId,
          event: {
            kind: 'manual_session_supersession',
            reason: 'switch',
          },
        });
        }
        const trackedForSwitch = getCurrentChildren().find((child) => child.happySessionId === input.sessionId) ?? null;
        const previousBindings = readConnectedServiceBindingsOrEmpty(
          trackedForSwitch ? resolveTrackedConnectedServiceBindingsRaw(trackedForSwitch) : undefined,
        );
        // Thread the live pre-switch member for any group binding so a manual group-member switch's
        // transcript "from" is the real account (the persisted group binding does not track it) —
        // mirrors the automatic path. Best-effort; falls back to the previous binding's profile.
        const manualSwitchPreviousGroupMembers = await resolveManualSwitchPreviousGroupMembers({
          api,
          previousBindings,
        });
        if (typeof input.accountSettingsVersionHint === 'number') {
          try {
            await refreshDaemonAccountSettingsForHint({
              credentials,
              settingsVersion: input.accountSettingsVersionHint,
            });
            diagnostics = {
              accountSettingsFreshness: {
                requestedVersion: input.accountSettingsVersionHint,
                status: 'succeeded',
              },
            };
          } catch (error) {
            logger.warn('[DAEMON RUN] Account settings freshness refresh failed before connected-service auth switch', serializeAxiosErrorForLog(error));
            diagnostics = {
              accountSettingsFreshness: {
                requestedVersion: input.accountSettingsVersionHint,
                status: 'failed',
                error: toConnectedServiceAuthSwitchDiagnosticError(error),
              },
            };
          }
        }
        // K5:fsm_switch manual (RPC-driven, user-initiated) auth switch through the FSM.
        const result = await switchSessionConnectedServiceAuth({
          core: connectedServiceSessionAuthSwitchCore,
          ...(drawForService ? {
            prepareAccountSwitch: async (tracked: TrackedSession) => {
              const sessionId = input.sessionId;
              const agentId = resolveTrackedSessionCatalogAgentId(tracked);
              const services: readonly string[] = AGENTS_CORE[agentId].connectedServices?.supportedServiceIds ?? [];
              if (!services.includes(drawForService)) return { ok: false as const, errorCode: 'unsupported_service' as const };
              const supportsResume = await getVendorResumeSupport(agentId);
              const codexBackendMode = resolveCanonicalCodexBackendMode({
                ...tracked.spawnOptions,
                agentRuntimeDescriptorV1: tracked.happySessionMetadataFromLocalWebhook?.agentRuntimeDescriptorV1
                  ?? tracked.spawnOptions?.agentRuntimeDescriptorV1,
              });
              if (!supportsResume({ codexBackendMode })) return { ok: false as const, errorCode: 'provider_resume_unsupported' as const };
              if (!(agentId === 'codex' && drawForService === 'openai-codex')
                && !resolveTrackedConnectedServiceVendorResumeId({ agentId, tracked })) {
                return { ok: false as const, errorCode: 'provider_session_state_unavailable_for_resume' as const };
              }
              const nowMs = Date.now();
              const deadline = nowMs + DEFAULT_CONNECTED_SERVICE_QUOTA_FETCH_TIMEOUT_MS;
              const descriptor = await resolveConnectedServiceCredentialLifecycleDescriptor(agentId);
              const selected = await prepareSessionSwitchAccount({
                serviceId: drawForService, bindings: input.bindings,
                tracked,
                spawn: {
                  api, accountUsageStore: providerAccountUsageStore, runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
                  quotaFreshnessMs: controlSwitchQuotaFreshnessMs, nowMs, sessionId,
                  authGroupSwitchCoordinator: controlSwitchCoordinator, predictiveSoftSwitchMode: descriptor.predictiveSoftSwitch.mode,
                  quotaProbeDeadlineAtMs: deadline, perSessionDeadlineAtMs: deadline,
                  perSessionAssignment: perSessionAssignmentRuntime.spawnDeps,
                  perSessionSubjectId: readConnectedServiceMaterializationIdentityV1(tracked.spawnOptions?.connectedServiceMaterializationIdentityV1)?.id ?? sessionId,
                  clock: Date.now, readMemberHolds: readConfiguredConnectedServiceMemberHolds,
                },
              });
              if (selected.ok) for (const id of selected.ownedDecisions) ownedDecisions.add(id);
              return selected;
            },
          } : {}),
          quotaRecoveryGuard,
          ...(quotaRecoveryGuard ? { executionPolicy: { allowRestartResume: true, allowContinuation: false, source: 'runtime' as const } } : {}),
          getChildren: getCurrentChildren,
          emitFromProfileIdByServiceId: manualSwitchPreviousGroupMembers,
          settleRacingSessionSpawns,
          resolveInactiveSession: async ({ sessionId }) => {
            const inactiveAgentId = resolveCatalogAgentId(
              (CATALOG_AGENT_IDS as readonly string[]).includes(input.agentId)
                ? input.agentId as Parameters<typeof resolveCatalogAgentId>[0]
                : null,
            );
            const inactive = await resolveInactiveConnectedServiceSessionForAuthSwitch({
              credentials,
              sessionId,
              agentId: inactiveAgentId,
            });
            if (!inactive) return null;
            // Derive the persisted session-file hint from the inactive session metadata via the SAME
            // provider-agnostic catalog helper the tracked/spawn paths use, so the continuity check
            // can prove shared-state resume reachability for an inactive (not-running) session.
            const candidatePersistedSessionFile = resolveConnectedServiceCandidatePersistedSessionFile(
              inactive.agentId,
              inactive.metadata ?? null,
            );
            return {
              ...inactive,
              ...(candidatePersistedSessionFile ? { candidatePersistedSessionFile } : {}),
            };
          },
          api,
          resolveContinuity: async ({
            tracked,
            sessionId,
            agentId,
            serviceId,
            previous,
            next,
            previousBindings,
            normalizedBindings,
            runtimeAuthSelection,
            connectedServiceMaterializationIdentityV1,
            vendorResumeId,
            cwd: inactiveCwd,
            candidatePersistedSessionFile: inactiveCandidatePersistedSessionFile,
            persistedSessionMetadata: inactivePersistedSessionMetadata,
            failedFirstLaunch,
          }) => {
            const persistedSessionMetadata = tracked
              ? await resolvePersistedConnectedServiceSwitchSessionMetadata({
                  credentials,
                  sessionId,
                  agentId,
                })
              : inactivePersistedSessionMetadata ?? null;
            const continuityContext = resolveTrackedConnectedServiceSwitchContinuityContext({
              agentId,
              baseDir: connectedServicesMaterializationBaseDir,
              tracked,
              persistedSessionMetadata,
              connectedServiceMaterializationIdentityV1,
              vendorResumeId,
              cwd: inactiveCwd,
              candidatePersistedSessionFile: inactiveCandidatePersistedSessionFile,
              resolveCandidatePersistedSessionFile: resolveConnectedServiceCandidatePersistedSessionFile,
              // RD-SW-2 (Rule A): the proof context must target the POST-switch materialized
              // home, not the tracked session's pre-switch env.
              runtimeAuthSelection,
            });
            return await resolveSessionConnectedServiceSwitchContinuity({
              failedFirstLaunch,
              sessionId,
              agentId,
              serviceId,
              previousBinding: previous,
              nextBinding: next,
              fromBindingsRaw: tracked
                ? resolveTrackedConnectedServiceBindingsRaw(tracked) ?? previousBindings
                : previousBindings,
              toBindings: normalizedBindings,
              accountSettings: getActiveAccountSettingsSnapshot()?.settings ?? null,
              connectedServiceMaterializationIdentityV1: continuityContext.connectedServiceMaterializationIdentityV1,
              vendorResumeId: continuityContext.vendorResumeId,
              targetMaterializedRoot: continuityContext.targetMaterializedRoot,
              targetMaterializedEnv: continuityContext.targetMaterializedEnv,
              cwd: continuityContext.cwd,
              candidatePersistedSessionFile: continuityContext.candidatePersistedSessionFile,
              ...(runtimeAuthSelection === undefined ? {} : { runtimeAuthSelection }),
            });
          },
          materializeRuntimeAuthSelection: async (materializerInput) =>
            await materializeSessionConnectedServiceRuntimeAuthSelection({
              credentials,
              api,
              activeServerDir: configuration.activeServerDir,
              input: materializerInput,
              accountSettings: getActiveAccountSettingsSnapshot()?.settings ?? null,
              processEnv: process.env,
          }),
          runtimeAuthApplyCapabilityResolver: async ({ agentId }) => {
            const lifecycleDescriptor = await resolveConnectedServiceCredentialLifecycleDescriptor(agentId);
            return lifecycleDescriptor.runtimeAuthApply;
          },
          restartSession: async (tracked) => {
            const primaryServiceId = serviceIds.length === 1 ? serviceIds[0] ?? '' : '__multi_service_switch__';
            const primaryBinding = serviceIds.length === 1
              ? input.bindings.bindingsByServiceId[primaryServiceId]
              : null;
            const primaryGeneration = serviceIds.length === 1
              ? input.expectedGroupGenerationByServiceId?.[primaryServiceId]
              : undefined;
            const restartSignalDelayMs = resolvePositiveIntEnv(
              process.env.HAPPIER_CONNECTED_SERVICES_AUTH_SWITCH_RESTART_SIGNAL_DELAY_MS,
              250,
              { min: 0, max: 5_000 },
            );
            // K5:fsm_switch the FSM's restartSession callback for the manual switch; the FSM
            // owns reachability/continuity and only calls this when a restart-resume is chosen.
            await requestConnectedServiceRestartWithDeferral({
              sessionId: input.sessionId,
              tracked,
              source: 'manual',
              policy: 'defer_until_turn_boundary',
              target: normalizeSwitchTarget({
                serviceId: primaryServiceId,
                profileId: primaryBinding && primaryBinding.source === 'connected' ? primaryBinding.profileId : '',
                groupId: primaryBinding && primaryBinding.source === 'connected' && primaryBinding.selection === 'group'
                  ? primaryBinding.groupId
                  : '',
                generation: serviceIds.length === 1
                  ? input.expectedGroupGenerationByServiceId?.[primaryServiceId]
                  : 0,
              }),
              restartSignalDelayMs,
              restartDiagnostic: {
                trigger: 'manual_switch',
                sessionId: input.sessionId,
                agentId: input.agentId,
                serviceId: serviceIds.length === 1 ? serviceIds[0] ?? null : null,
                profileId: primaryBinding && primaryBinding.source === 'connected'
                  ? primaryBinding.profileId
                  : null,
                groupId: primaryBinding && primaryBinding.source === 'connected' && primaryBinding.selection === 'group'
                  ? primaryBinding.groupId
                  : null,
                generation: typeof primaryGeneration === 'number' && Number.isFinite(primaryGeneration)
                  ? Math.max(0, Math.trunc(primaryGeneration))
                  : null,
                reason: 'manual',
              },
              transcriptEventOwner: 'switch_fsm',
              onSignalFailureLogMessage: '[DAEMON RUN] Failed to restart connected-service auth-switched session',
              ...(quotaRecoveryGuard ? { shouldSignal: () => { quotaRecoveryGuard.assertCurrent(); return true; } } : {}),
            });
          },
          hotApply: createSessionConnectedServiceAuthHotApply({
            validateGroupMutationCurrentness: validateConnectedServiceGroupMutationCurrentness,
          }),
          recoverAfterRuntimeAuthSwitch: recoverTrackedSessionConnectedServiceRuntimeAuthSwitch,
          verifyProviderAccountAdoption: verifyConnectedServiceAccountAdoption,
          persistSessionBindings: async ({
            sessionId,
            normalizedBindings,
            connectedServiceMaterializationIdentityV1,
          }) => {
            await persistTrackedSessionBindings({
              credentials,
              sessionId,
              normalizedBindings,
              connectedServiceMaterializationIdentityV1,
            });
          },
          registerHotApplyTargets: (tracked, context) => {
            claudeRefreshRestart.hotApplied(tracked, serviceIds);
            // Hot-apply keeps the runner alive, so no webhook will rewrite the durable
            // session marker — refresh it here or a daemon restart restores the
            // pre-switch bindings and treats real switch requests as 'unchanged'.
            if (tracked.spawnOptions) {
              void refreshSessionMarkerRespawn({
                pid: tracked.pid,
                spawnOptions: tracked.spawnOptions,
                encryptionMaterial: credentials.encryption ?? undefined,
              }).catch((error) => {
                logger.debug('[DAEMON RUN] Failed to refresh session marker after hot-applied auth switch', error);
              });
            }
            const catalogAgentId = resolveTrackedSessionCatalogAgentId(tracked);
            const materializationIdentity = readConnectedServiceMaterializationIdentityV1(
              tracked.spawnOptions?.connectedServiceMaterializationIdentityV1,
            );
            if (!materializationIdentity) return;
            registerConnectedServiceRuntimeTargetForDaemon({
              runtimeRegistry: connectedServiceRuntimeRegistry,
              pid: tracked.pid,
              agentId: catalogAgentId,
              sessionId: tracked.happySessionId,
              connectedServicesBindingsRaw: tracked.spawnOptions?.connectedServices,
              materializationKey: materializationIdentity.id,
              // RD-MAT-6: keep refresh-driven rematerialization on the live identity root and
              // the session's working directory (workspace-trust projection target).
              connectedServiceMaterializationIdentityV1: materializationIdentity,
              sessionDirectory: tracked.spawnOptions?.directory ?? null,
              ...(tracked.spawnOptions?.environmentVariables
                ? { connectedServiceSelectionsEnv: tracked.spawnOptions.environmentVariables }
                : {}),
              runtimeAccountIdentitySelections: buildRuntimeAccountIdentitySelectionsFromHotApply(
                context?.runtimeAuthSelectionsByServiceId,
              ),
            });
          },
          emitSessionEvent: (sessionId, event) => {
            // Manual switch — surface through the single choke point. The event reason defaults to
            // 'manual', which the dispatcher suppresses, so manual switches stay notification-silent
            // while still committing the transcript switch event.
            surfaceConnectedServiceAccountSwitchOutcomeForSession({ sessionId, event });
          },
          request: input,
        });
        const resultWithDiagnostics = attachConnectedServiceAuthSwitchDiagnostics(result, diagnostics);
        logConnectedServiceAuthSwitchResult({
          logger,
          sessionId: input.sessionId,
          agentId: input.agentId,
          serviceIds,
          result: resultWithDiagnostics,
          startedAtMs: switchStartedAtMs,
          finishedAtMs: Date.now(),
          previousBindings,
          expectedGroupGenerationByServiceId: input.expectedGroupGenerationByServiceId,
        });
        return resultWithDiagnostics;
        };
        if (input.quotaRecovery) return await guardedQuotaRecovery.run({ ...input, quotaRecovery: input.quotaRecovery }, execute);
        // The recovery a switch may settle is the one present before it began, read now.
        const preSwitchRecovery = await readSessionPreSwitchUsageLimitRecovery({ credentials, sessionId: input.sessionId })
          .catch((error) => {
            logger.warn('[DAEMON RUN] Could not read usage-limit recovery before an account switch; none will be settled', {
              sessionId: input.sessionId,
              error: serializeAxiosErrorForLog(error),
            });
            return { kind: 'none' as const };
          });
        const result = await execute();
        if (result.ok) {
          await settleUsageLimitRecoveryAfterAccountSwitch({
            sessionId: input.sessionId,
            switchAction: result.action,
            preSwitchRecovery,
            persistSettlement: async (preSwitchIdentity) => {
              const rawSession = await fetchSessionByIdCompat({ token: credentials.token, sessionId: input.sessionId });
              return rawSession
                ? await persistUsageLimitRecoverySettlementAfterAccountSwitch({
                    token: credentials.token,
                    credentials,
                    sessionId: input.sessionId,
                    rawSession,
                    preSwitchRecovery: preSwitchIdentity,
                  })
                : { kind: 'nothing_to_settle' as const };
            },
            cancelRuntimeAuthRecoveryAttempt: async (attempt) => await runtimeAuthRecoveryScheduler?.cancelExact(attempt),
            inactiveUsageLimitRecovery: {
              owner: inactiveUsageLimitRecoveryCheckOwner,
              scheduler: inactiveUsageLimitRecoveryScheduler,
            },
          }).catch((error) => {
            logger.warn('[DAEMON RUN] Failed to settle usage-limit recovery after a completed account switch', {
              sessionId: input.sessionId,
              error: serializeAxiosErrorForLog(error),
            });
          });
        }
        if (drawForService) {
          if (!result.ok) {
            if (!result.diagnostics?.partialState && result.diagnostics?.failurePhase !== 'restart') {
              for (const id of ownedDecisions) await perSessionAssignmentRuntime.releaseAfterDefinitePreLaunchFailure(id);
            }
            return { ok: false as const, errorCode: result.errorCode };
          }
          const applied = result.normalizedBindings.bindingsByServiceId[drawForService];
          if (applied?.source !== 'connected' || !applied.profileId) throw new Error('Switch returned no applied account');
          return { ok: true as const, profileId: applied.profileId };
        }
        return result;
      },
      handleConnectedServiceRuntimeAuthFailure: handleConnectedServiceRuntimeAuthRecovery,
      authorizeConnectedServiceRuntimeAuthFailure: authorizeRuntimeAuthFailureForSession,
      resolveConnectedServiceRuntimeAuthResumePromptMode: resolveRuntimeAuthReportResumePromptMode,
      runtimeAuthFailureReportIntake,
      runtimeAuthRecoveryScheduler: runtimeAuthRecoveryScheduler ?? undefined,
      handleClaudeProviderTaskActivity: ({ sessionId, pid }) => {
        const owner = getCurrentChildren().find((child) => child.happySessionId === sessionId && readTrackedSessionRunner(child).pid === pid);
        if (owner && resolveTrackedSessionCatalogAgentId(owner) === 'claude') claudeRefreshRestart.revisit(owner);
      },
      handleConnectedServiceTurnLifecycle: async (input) => {
        if (input.event === 'provider_identity_observed') {
          const tracked = getCurrentChildren().find((child) => child.happySessionId === input.sessionId) ?? null;
          const observation = input.providerIdentity;
          const agentId = tracked ? resolveTrackedSessionCatalogAgentId(tracked) : null;
          const sourceSessionId = tracked && agentId
            ? resolveTrackedConnectedServiceVendorResumeId({ agentId, tracked })
            : null;
          const getCurrentProviderSessionId = () => {
            const current = getCurrentChildren().find((child) => child.happySessionId === input.sessionId);
            const currentAgentId = current ? resolveTrackedSessionCatalogAgentId(current) : null;
            return current && currentAgentId
              ? resolveTrackedConnectedServiceVendorResumeId({ agentId: currentAgentId, tracked: current })
              : null;
          };
          // Evidence from a process other than the session's current runner (a delayed report of a
          // replaced runner shares its native session id) proves nothing about the current launch.
          const resolvedProvenance = tracked && observation
            ? resolveProviderObservationProvenance({
              tracked,
              runnerPid: observation.runnerPid,
              launchHome: observation.launchHome,
              isDecisionLaunchedInRunner: (decisionId, runner, options) => perSessionAssignmentRuntime.isDecisionLaunchedInRunner(decisionId, runner, options),
              readParentProcess: readLiveParentProcessSync,
              readProcessInstance: (pid) => readLinuxProcProcessInstanceFingerprintSync(pid),
            })
            : null;
          if (tracked && observation && resolvedProvenance?.kind === 'not_current_runner') {
            logger.warn('[ConnectedServices] Provider account observation is not from the current runner', {
              sessionId: input.sessionId, runnerPid: observation.runnerPid, trackedPid: tracked.pid,
              errorCode: 'provider_session_account_observation_runner_not_current',
            });
          } else if (tracked && observation && sourceSessionId === observation.sourceSessionId) {
            const provenance = resolvedProvenance?.kind === 'evidence' ? resolvedProvenance.provenance : null;
            const { runnerPid: _runnerPid, launchHome: _launchHome, ...identity } = observation;
            await handleProviderObservedSessionAccount({
              runtimeRegistry: connectedServiceRuntimeRegistry,
              sessionId: input.sessionId,
              ...identity,
              getCurrentProviderSessionId,
              getGroup: async () => await api.getConnectedServiceAuthGroup({
                serviceId: observation.serviceId, groupId: observation.groupId,
              }),
              resolveProviderAccountIdentity: async (profileId) => {
                const resolved = await resolveConnectedServiceCredentialsWithRevisions({
                  credentials, api,
                  bindings: [{ serviceId: observation.serviceId, profileId }],
                }).then((byServiceId) => byServiceId.get(observation.serviceId) ?? null);
                return resolved ? readCredentialAccountIdentity(resolved.record) : null;
              },
              onResolution: (resolution, adoption) => {
                appendRuntimeAuthAttemptAccountEvent({
                  v: 1,
                  kind: 'provider_account_observed',
                  sessionId: input.sessionId,
                  serviceId: observation.serviceId,
                  groupId: observation.groupId,
                  nativeSessionId: observation.sourceSessionId,
                  providerOrganizationId: observation.providerOrganizationId ?? null,
                  resolution: resolution.kind === 'ambiguous'
                    ? { kind: 'ambiguous', matchingProfileIds: [...resolution.matchingProfileIds] }
                    : resolution,
                  adoption,
                  observedAtMs: observation.observedAtMs,
                });
              },
              publishAccount: async (target) => {
                const binding = target.activeBindings.find((candidate) => (
                  candidate.serviceId === observation.serviceId && candidate.groupId === observation.groupId
                ));
                if (!binding) return;
                const published = await persistTrackedSessionBindings({
                  credentials, sessionId: input.sessionId,
                  providerObservedAccount: {
                    serviceId: binding.serviceId, groupId: observation.groupId, profileId: binding.profileId, provenance,
                  },
                  isCurrent: () => connectedServiceRuntimeRegistry.getBySessionId(input.sessionId) === target
                    && getCurrentProviderSessionId() === observation.sourceSessionId,
                });
                if (published.adoptedPerSessionDecisionId) {
                  // Provider-observed adoption proved the pending per-session target (spec A.5 C5).
                  await perSessionAssignmentRuntime.markAdopted({
                    serviceId: binding.serviceId,
                    groupId: observation.groupId,
                    decisionId: published.adoptedPerSessionDecisionId,
                    profileId: binding.profileId,
                  }).catch((error) => logger.warn('[ConnectedServices] Per-session adoption settlement failed; renewal will retry', error));
                }
                const tracked = pidToTrackedSession.get(target.pid) ?? null;
                const convertedRunner = tracked ? readTrackedLauncherIdentity(tracked) : null;
                const conversions = published.provedSharedConversion
                  ? [{
                      ...published.provedSharedConversion, serviceId: binding.serviceId, groupId: observation.groupId,
                      ...(convertedRunner ? { convertedRunner } : {}),
                    }]
                  // An identical observation re-checks committed metadata against this runner's launch,
                  // completing a conversion settlement interrupted after the commit.
                  : published.unchangedConnectedServices && tracked
                    ? resolveLaunchedSharedConversions(tracked, published.unchangedConnectedServices)
                      .filter((conversion) => conversion.serviceId === binding.serviceId && conversion.groupId === observation.groupId)
                    : [];
                for (const conversion of conversions) {
                  // Proved conversion to the group home ends the per-session decisions it retires.
                  await perSessionAssignmentRuntime.settleProvedSharedConversion(conversion)
                    .catch((error) => logger.warn('[ConnectedServices] Per-session shared-conversion settlement failed', error));
                }
              },
              reconcileGeneration: async (target) => {
                await enqueueConnectedServiceRuntimeTargetRegistrationReconciliation({
                  key: { kind: 'session', pid: target.pid }, target,
                }, true);
              },
            });
          } else {
            logger.warn('[ConnectedServices] Provider account observation session does not match current runner', {
              sessionId: input.sessionId, errorCode: 'provider_session_account_observation_source_mismatch',
            });
          }
          return connectedServiceTurnLifecycleContinue({
            status: tracked ? 'ignored_missing_exact_turn' : 'ignored_session_not_found',
            activeTurnId: tracked?.activeTurnId ?? null,
          });
        }
        const lifecycleObservedAtMs = Date.now();
        const event = input.event;
        const isAcpSettlement = event === 'acp_prompt_completed' || event === 'acp_turn_settled';
        const commitQuotaNativeCompletion = isAcpSettlement ? null : guardedQuotaRecovery.prepareNativeCompletion(input);
        // Keep restart deferral conservative while persistence is outstanding.
        // Only the committed tracked marker below conveys recovery ownership.
        const isTurnStart = event === 'prompt_or_steer' || event === 'task_started';
        if (isTurnStart) {
          connectedServiceTurnDeferralQueue.recordTurnLifecycleEvent({
            sessionId: input.sessionId,
            event,
            turnId: input.turnId,
          });
        }
        const trackedTurnResult = await applyTrackedSessionTurnLifecycle({
          trackedSessions: getCurrentChildren(),
          commitTurn: rebootRecovery.recordTurn,
          sessionId: input.sessionId,
          runnerBoundarySource: input.runnerBoundarySource,
          acpPromptStopReason: input.acpPromptStopReason,
          event,
          ...(input.turnId ? { turnId: input.turnId } : {}),
          onTurnBoundary: () => {
            connectedServiceTurnDeferralQueue.recordTurnLifecycleEvent({ sessionId: input.sessionId, event, turnId: input.turnId });
            wakePendingRestarts(input.sessionId);
          },
        });
        if (isAcpSettlement) return connectedServiceTurnLifecycleContinue(trackedTurnResult);
        if (trackedTurnResult.status === 'recorded') {
          commitQuotaNativeCompletion?.();
          await temporaryThrottleRecoveryScheduler.recordTurnLifecycle({ ...input, observedAtMs: lifecycleObservedAtMs });
        }
        // REV-1: failTurn emits `assistant_message_end` too — a FAILED turn (the
        // usage-limit interruption itself) is not provider-activity proof and must
        // not clear the recovery intents the failure report just armed.
        // A stale completion the exact-turn owner rejected must not certify the current attempt.
        const providerActivity = await recordTurnLifecycleProviderActivity({
          sessionId: input.sessionId,
          event,
          ...(input.terminalStatus ? { terminalStatus: input.terminalStatus } : {}),
          turnLifecycle: trackedTurnResult,
          completionContract: input.turnCompletionContract ?? null,
          resolveRecoveryIdentities: () => resolveTrackedContinuationRecoveryIdentities({
            sessionId: input.sessionId,
            runtimeBindings: connectedServiceRuntimeRegistry.getBySessionId(input.sessionId)?.activeBindings ?? [],
            recoveryIntents: runtimeAuthRecoveryScheduler?.readForSession(input.sessionId) ?? [],
          }),
          record: recordConnectedServiceContinuationProviderActivity,
        });
        if (providerActivity.admitted) {
          // Spec A.3: the first proved provider activity on the session's applied per-session member
          // starts its reservation's release; the next fresh snapshot of that member completes it.
          await perSessionAssignmentRuntime.recordProviderActivity({
            decisions: collectPerSessionLiveDecisions(getCurrentChildren().filter((child) => child.happySessionId === input.sessionId)),
            observedAtMs: lifecycleObservedAtMs,
          }).catch((error) => logger.warn('[ConnectedServices] Per-session provider-activity record failed', error));
        }
        if (input.event === 'assistant_message_end' && input.terminalStatus !== 'failed') {
          await clearMemberRuntimeStateWithPositiveEvidenceForTarget(
            connectedServiceRuntimeRegistry.getBySessionId(input.sessionId),
            { kind: 'successful_turn', observedAtMs: Date.now() },
          );
        }
        // Runtime-auth report-outbox supersession remains owned by its canonical cleaner.
        await clearConnectedServiceRecoveryAfterSupersession({
          sessionId: input.sessionId,
          event: {
            kind: 'turn_lifecycle',
            event,
            ...(input.terminalStatus ? { terminalStatus: input.terminalStatus } : {}),
          },
        });
        return connectedServiceTurnLifecycleContinue(trackedTurnResult);
      },
      handleConnectedServiceQuotaSnapshot: async (input) => await recordConnectedServiceRuntimeQuotaSnapshotForSession({
        accountUsageRecorder: {
          store: providerAccountUsageStore,
          persistence: providerAccountUsagePersistence,
          publishRecordId: async ({ sessionId, recordId }) => await publishProviderAccountUsageRecordIdToSessionMetadata({
            credentials,
            sessionId,
            recordId,
          }),
        },
        getChildren: getCurrentChildren,
        notifyAccountUsageChanged: async (change) => {
          await connectedServiceQuotasCoordinator?.handleAccountUsageChanged(change);
        },
        runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
        sessionId: input.sessionId,
        serviceId: input.serviceId,
        groupId: input.groupId,
        groupGeneration: input.groupGeneration,
        sourceProviderAccountId: input.sourceProviderAccountId,
        credentialFingerprint: input.credentialFingerprint,
        policyDisposition: input.policyDisposition,
        resolveProviderQualifiedGroupSource: async (candidate) => {
          const group = await api.getConnectedServiceAuthGroup({
            serviceId: candidate.serviceId,
            groupId: candidate.groupId,
          });
          if (!group) return null;
          const profileId = await resolveConnectedServiceGroupMemberByProviderAccountId({
            providerAccountId: candidate.providerAccountId,
            providerOrganizationId: candidate.providerOrganizationId,
            members: group.members,
            resolveProviderAccountIdentity: async (memberProfileId) => {
              const resolved = await resolveConnectedServiceCredentialsWithRevisions({
                credentials,
                api,
                bindings: [{ serviceId: candidate.serviceId, profileId: memberProfileId }],
              }).then((byServiceId) => byServiceId.get(candidate.serviceId) ?? null);
              return resolved ? readCredentialAccountIdentity(resolved.record) : null;
            },
          });
          return profileId ? { profileId, groupGeneration: group.generation } : null;
        },
        verifyCredentialFingerprint: async (candidate) => {
          const record = await resolveConnectedServiceCredentials({
            credentials,
            api,
            bindings: [{ serviceId: candidate.serviceId, profileId: candidate.profileId }],
          }).then((byServiceId) => byServiceId.get(candidate.serviceId) ?? null);
          return matchesCurrentQuotaObservationCredential({ record, ...candidate });
        },
        resolveCurrentGroupGenerationForProfile: async (candidate) => {
          const currentBinding = connectedServiceRuntimeRegistry
            .getBySessionId(input.sessionId)
            ?.activeBindings.find((binding) => (
              binding.serviceId === candidate.serviceId
              && binding.groupId === candidate.groupId
              && binding.profileId === candidate.profileId
            )) ?? null;
          return currentBinding?.generation ?? null;
        },
        ...(connectedServiceQuotasCoordinator ? {
          resolveExpectedQuotaProbeAppliedIdentity: async (candidate) => {
            const record = await resolveConnectedServiceCredentials({
              credentials,
              api,
              bindings: [{ serviceId: candidate.serviceId, profileId: candidate.profileId }],
            }).then((byServiceId) => byServiceId.get(candidate.serviceId) ?? null).catch(() => null);
            if (record?.kind !== 'oauth') return null;
            return {
              serviceId: candidate.serviceId,
              profileId: candidate.profileId,
              groupId: candidate.groupId,
              groupGeneration: candidate.groupGeneration,
              providerAccountId: record.oauth.providerAccountId,
              materialFingerprint: computeConnectedServiceAccessTokenFingerprint(record.oauth.accessToken),
            };
          },
          resolveQuotaProbeFreshProof: (proofInput) => {
            const coordinator = connectedServiceQuotasCoordinator;
            return coordinator
              ? coordinator.resolveQuotaProbeFreshProof(proofInput)
              : { status: 'no_proof', reason: 'provider_operation_identity_missing' };
          },
          recordQuotaProbeFreshProof: async (proof) => {
            const intents = runtimeAuthRecoveryScheduler?.readForSession(proof.sessionId) ?? [];
            const matches = listMatchingRuntimeAuthRecoveryIntents(intents, {
              serviceId: proof.serviceId,
              groupId: proof.groupId,
              profileId: proof.profileId,
            });
            await Promise.all(matches.map(async (intent) => {
              await runtimeAuthRecoveryScheduler?.markProviderOutcomeProofByKey({
                recoveryKey: buildRuntimeAuthRecoveryKey({
                  sessionId: intent.sessionId,
                  serviceId: intent.serviceId,
                  profileId: intent.profileId,
                  groupId: intent.groupId,
                }),
                proofKind: proof.proofKind,
                ...(intent.attemptId ? { expectedAttemptId: intent.attemptId } : {}),
                observedAtMs: proof.observedAtMs,
              });
            }));
            await inactiveUsageLimitRecoveryScheduler.markProviderOutcomeProofForSession({
              ...proof,
              observedAtMs: proof.observedAtMs,
            });
          },
        } : {}),
        snapshot: input.snapshot,
      }),
      handleConnectedServiceQuotaRecoveryCreditConsume: async (input) => {
        if (!connectedServiceQuotaRuntime) {
          return {
            ok: false as const,
            errorCode: 'connected_service_quota_recovery_credit_unavailable',
            error: 'connected_service_quota_recovery_credit_unavailable',
          };
        }
        return await connectedServiceQuotaRuntime.consumeRecoveryCreditForProfile(input);
      },
      handleCodexChatGptAuthTokensRefresh: async (input) => {
        if (!connectedServiceRefreshCoordinator) {
          throw new Error('connected_service_chatgpt_refresh_handler_unavailable');
        }
        return await connectedServiceRefreshCoordinator.refreshOpenAiCodexChatGptTokensForBridge({
          sessionId: input.sessionId,
          brokerSelectionIdentity: input.brokerSelectionIdentity ?? null,
          selection: input.selection,
          chatgptPlanType: input.chatgptPlanType,
          forceRefresh: input.forceRefresh,
          failingAccessTokenFingerprint: input.failingAccessTokenFingerprint ?? null,
        });
      },
      handleClaudeSubscriptionAuthTokensRefresh: async (input) => {
        if (!connectedServiceRefreshCoordinator) {
          throw new Error('connected_service_claude_subscription_refresh_handler_unavailable');
        }
        return await connectedServiceRefreshCoordinator.refreshClaudeSubscriptionTokensForBridge({
          sessionId: input.sessionId,
          brokerSelectionIdentity: input.brokerSelectionIdentity ?? null,
          selection: input.selection,
          forceRefresh: input.forceRefresh,
          failingAccessTokenFingerprint: input.failingAccessTokenFingerprint ?? null,
        });
      },
      requestSelfRestart: async ({ successorDistClosureFingerprint } = {}) => {
        const state = selfRestartFileState;
        const result = await requestDaemonSelfRestartWithLockHandoff({
          getCurrentDaemonLockHandle: () => daemonLockHandle,
          setCurrentDaemonLockHandle: (lockHandle) => {
            daemonLockHandle = lockHandle;
          },
          releaseDaemonLock,
          acquireDaemonLock: () => acquireDaemonLock(5, 200),
          requestShutdown,
          selfRestartParams: {
            runtimeId: state?.runtimeId ?? runtimeId,
            expectedCliVersion: '',
            ownPid: process.pid,
            timeoutMs: readDaemonRestartVerifyTimeoutMs(),
            pollMs: readDaemonRestartVerifyPollMs(),
            postConfirmationOverlapMs: resolvePositiveIntEnv(
              process.env.HAPPIER_DAEMON_RESTART_OVERLAP_EXIT_GRACE_MS,
              1_000,
              { min: 0, max: 5_000 },
            ),
            takeover: true,
            env: successorDistClosureFingerprint
              ? {
                  ...process.env,
                  HAPPIER_CLI_SUBPROCESS_DAEMON_DIST_CLOSURE_FINGERPRINT: successorDistClosureFingerprint,
                }
              : undefined,
          },
        });
        if (result.status !== 'exited') {
          throw new Error(`Daemon self-restart did not exit current process (${result.status})`);
        }
      },
    });
    const directPeerRuntimeConfig = resolveMachineTransferRuntimeConfig();
    const directPeerFeatureEnabled = directPeerRuntimeConfig.directPeer.featureEnabled;
    const directPeerServerEnabled = directPeerRuntimeConfig.directPeer.serverEnabled;
    let directPeerRegistry: ReturnType<typeof createDirectPeerTransferRegistry> | null = null;
    let stopDirectPeerServer: () => Promise<void> = async () => {};
    if (directPeerServerEnabled) {
      const { port: directPeerPort, stop } = await startDirectPeerTransferServer({
        readPublishedTransfer: (input) => directPeerRegistry?.readPublishedTransfer(input) ?? null,
        resolveOnDemandTransfer: async (input) => await directPeerRegistry?.resolveOnDemandTransferOnOpen(input) ?? null,
      });
      stopDirectPeerServer = stop;
      directPeerRegistry = createDirectPeerTransferRegistry({
        advertisedPort: directPeerPort,
      });
    }

    // Persist daemon.state.json after the control server is available so:
    // - `happier daemon status` can reliably detect the running process, and
    // - callers can reach `/ping` even if machine registration is slow/unavailable.
    //
    // Note: the presence of daemon.state.json does NOT imply that machine sync is ready.
    const fileState: DaemonLocallyPersistedState = {
      pid: process.pid,
      httpPort: controlPort,
      startedAt: Date.now(),
      startedWithCliVersion: packageJson.version,
      startedWithPublicReleaseChannel: getReleaseRingCatalogEntry(configuration.publicReleaseRing).publicLabel,
      runtimeId,
      ...(selfRestartCorrelationId ? { selfRestartCorrelationId } : {}),
      startupSource,
      serviceLabel,
      machineId,
      daemonLogPath: logger.logFilePath,
      controlToken,
    };
    selfRestartFileState = fileState;
    const connectedServiceBrokerState = {
      httpPort: controlPort,
      connectedServiceBrokerRefreshToken: deriveConnectedServiceBrokerRefreshToken(controlToken),
    };
    let didWriteDaemonState = false;
    const writeDaemonStateOnce = () => {
      if (didWriteDaemonState) return;
      didWriteDaemonState = true;
      if (!writeDaemonStateIfLockOwned(fileState)) {
        throw new Error('Daemon state publication rejected because the process no longer owns the lifecycle lock');
      }
      publishedDaemonStateOwner = {
        pid: fileState.pid,
        startedAt: fileState.startedAt,
      };
      writeConnectedServiceBrokerState(connectedServiceBrokerState);
      logger.debug('[DAEMON RUN] Daemon state written');
    };
    writeDaemonStateOnce();
    // Restore deadlines only after publication. hydrate() arms the shared scheduler's
    // timers; it never runs recovery synchronously or replays disk restart markers.
    runtimeAuthRecoveryScheduler?.hydrate();
    inactiveUsageLimitRecoveryScheduler.hydrate();
    void drainRuntimeAuthFailureReportOutboxToDaemon({
      notify: runtimeAuthFailureReportIntake,
    }).then((result) => {
      logger.infoFile('[DAEMON RUN] Drained runtime-auth failure report outbox at startup', result);
    }).catch((error) => {
      logger.warn('[DAEMON RUN] Runtime-auth failure report outbox startup drain failed; reports remain pending', {
        error: serializeAxiosErrorForLog(error),
      });
    });
	        // Prepare initial daemon state
	        const initialDaemonState: DaemonState = {
          status: 'offline',
          pid: process.pid,
          httpPort: controlPort,
          startedAt: Date.now(),
          startedWithCliVersion: packageJson.version,
          daemonPendingSessionActivationSupported: true,
        };

      const restartOnAuthUpdate = parseBooleanEnv(
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_RESTART_ENABLED,
        true,
      );
      const restartAfterAuthUpdated = createConnectedServicesAuthUpdatedRestartHandler({
            pidToTrackedSession, reconnectRevisionsBySession,
            restartEnabled: restartOnAuthUpdate,
            resolveLifecycleDescriptor: resolveConnectedServiceCredentialLifecycleDescriptor,
            stopSessionForCredentialDeletion: async ({ tracked }) => {
              const sessionId = String(tracked.happySessionId ?? '').trim();
              if (!sessionId) {
                throw new Error(`Cannot invalidate deleted connected-service credential for pid ${tracked.pid}: session id is missing`);
              }
              return await stopSession(sessionId);
            },
            // K3: route credential-refresh / reconnect restarts through the gated
            // restart primitive (turn-deferral + spawn-time reachability gate)
            // instead of the raw SIGTERM primitive. The handler still owns the
            // eligibility/blocking decision; this adapter only enforces deferral.
            requestRestartSignal: async (signalParams) => {
              // O3: switch-attempt trace at the credential-refresh/reconnect restart decision
              // point. The restart is gated (deferral policy below) and re-verifies resume
              // reachability at respawn; this trace records the trigger + ids + deferral state.
              logger.debug('[DAEMON RUN] Connected-service refresh restart attempt', {
                trigger: signalParams.restartDiagnostic?.trigger ?? 'refresh_triggered_restart',
                decision: 'gated_refresh_restart',
                sessionId: signalParams.sessionId,
                serviceId: signalParams.target.serviceId,
                groupId: signalParams.target.groupId,
                generation: signalParams.target.generation,
                deferralPolicy: 'defer_until_turn_boundary',
                routedThroughGatedPrimitive: true,
              });
              // K5:gated_restart The provider gate owns Claude refresh and reconnect admission.
              // The planned restart owner reserves the pid and observes retirement.
              // A joined/cancelled caller cannot release another owner's reservation.
              return requestCredentialRestart({
                sessionId: signalParams.sessionId ?? signalParams.tracked.happySessionId ?? '',
                tracked: signalParams.tracked,
                source: 'automatic',
                policy: 'defer_until_turn_boundary',
                target: normalizeSwitchTarget({
                  serviceId: signalParams.target.serviceId,
                  profileId: signalParams.target.profileId,
                  groupId: signalParams.target.groupId,
                  generation: signalParams.target.generation,
                  ...(signalParams.target.credentialRevision === undefined
                    ? {} : { credentialRevision: signalParams.target.credentialRevision }),
                }),
                restartSignalDelayMs: signalParams.delayMs,
                shouldSignal: signalParams.shouldSignal,
                restartDiagnostic: signalParams.restartDiagnostic ?? {
                  trigger: 'refresh_triggered_restart',
                  sessionId: signalParams.sessionId,
                },
                transcriptEventOwner: 'restart_signal',
                onSignalFailureLogMessage: '[DAEMON RUN] Failed to restart connected-service credential-refreshed session',
              }, signalParams.requireClaudeProviderIdle, false, signalParams.rejection);
            },
            resolveProcessGroupPid: resolveConnectedServiceRestartProcessGroupPid,
            restartSignalDelayMs: resolvePositiveIntEnv(
              process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_RESTART_SIGNAL_DELAY_MS,
              250,
              { min: 0, max: 5_000 },
            ),
            recordRestartDiagnostic: recordConnectedServiceRestartDiagnostic,
            onRestartSignalFailure: (error) => {
              logger.warn('[DAEMON RUN] Failed to restart connected-service credential-refreshed session', error);
            },
            onRestartBlocked: (diagnostic) => {
              logger.debug('[DAEMON RUN] Connected-service credential refresh restart blocked', diagnostic);
            },
          });
      const applyRefreshedConnectedServiceAuth = buildConnectedServiceApplyAuthGeneration({
        commitAccountSwitchEvents: false,
        executionAuthority: 'passive_projection',
      });
      const onAuthUpdated: NonNullable<
        ConstructorParameters<typeof ConnectedServiceRefreshCoordinator>[0]['onAuthUpdated']
      > = createRefreshedConnectedServiceAuthUpdatedHandler({
        applyRefreshedAuth: applyRefreshedConnectedServiceAuth,
        restartAfterAuthUpdated,
        captureRestartTarget: (target) => {
          const tracked = pidToTrackedSession.get(target.pid);
          const sessionId = target.sessionId;
          if (!tracked || !sessionId || tracked.happySessionId !== sessionId) return null;
          const isLocallyCurrent = (requirement: HotApplyRestartRequirement): boolean => {
            const runtime = connectedServiceRuntimeRegistry.getByPid(target.pid);
            if (shutdownInitiated
              || pidToTrackedSession.get(target.pid) !== tracked || tracked.happySessionId !== sessionId
              || stopSessionInFlightBySessionId.has(sessionId)
              || runtime?.sessionId !== sessionId || runtime.runtimeIdentityKey !== target.runtimeIdentityKey
              || runtime.agentId !== target.agentId) return false;
            const current = findConnectedServiceChildSelection(tracked.spawnOptions?.environmentVariables ?? {}, requirement.serviceId);
            const captured = target.selectionsByServiceId.get(requirement.serviceId);
            const matches = (selection: typeof current): boolean => selection !== null && selection !== undefined && (
              selection.kind === 'profile'
                ? requirement.groupId === null && requirement.generation === null && selection.profileId === requirement.profileId
                : selection.groupId === requirement.groupId && selection.activeProfileId === requirement.profileId && selection.generation === requirement.generation
            );
            return matches(current) && matches(captured ?? null);
          };
          return {
            tracked,
            isCurrent: async (requirement) => {
              if (!isLocallyCurrent(requirement) || requirement.profileId === null || requirement.credentialRevision === null) return false;
              const requiredRevision = requirement.credentialRevision;
              const authoritative = requirement.groupId !== null && requirement.generation !== null
                ? await validateConnectedServiceGroupMutationCurrentness({
                    serviceId: requirement.serviceId, profileId: requirement.profileId,
                    groupId: requirement.groupId, generation: requirement.generation,
                    credentialRevision: requirement.credentialRevision,
                  }).then((result) => result.current).catch(() => false)
                : await resolveConnectedServiceCredentialsWithRevisions({
                    api, credentials, bindings: [{ serviceId: requirement.serviceId, profileId: requirement.profileId }],
                  }).then((records) => isProfileCredentialRestartStillNeeded({
                    requiredRevision,
                    currentRevision: records.get(requirement.serviceId)?.credentialRevision ?? null,
                    runningRevision: connectedServiceRuntimeRegistry.getByPid(target.pid)?.activeBindings
                      .find((binding) => binding.serviceId === requirement.serviceId)?.credentialRevision ?? null,
                  })).catch(() => false);
              // The authoritative read yields; never let its result authorize a replacement runner.
              return authoritative && isLocallyCurrent(requirement);
            },
          };
        },
        sessionLocks: connectedServiceSessionAuthSwitchLocks,
        // The live switch owner rewrites this environment when it switches the session.
        readCurrentSelection: (sessionId, serviceId) => {
          const tracked = getCurrentChildren().find((child) => child.happySessionId === sessionId);
          return tracked
            ? findConnectedServiceChildSelection(tracked.spawnOptions?.environmentVariables ?? {}, serviceId)
            : null;
        },
        onRestartRequired: (diagnostic) => {
          logger.warn(
            '[DAEMON RUN] Refreshed connected-service credential could not be hot-applied; restart requirement diagnostic',
            diagnostic,
          );
        },
      });
      const refreshStartup = startConnectedServiceRefreshStartup({
        storedProfiles: () => latestConnectedServiceProjectionSnapshot?.credentials ?? [],
        resolveProjectedCredentialHealth,
        projectedPoolProfilesProvider: () => latestConnectedServiceProjectionSnapshot?.listAccountPoolOauthProfiles() ?? [],
        env: process.env,
        api,
        credentials,
        runtimeRegistry: connectedServiceRuntimeRegistry,
        machineId,
        runtimeId,
        activeServerDir: configuration.activeServerDir,
        baseDir: connectedServicesMaterializationBaseDir,
        resolvePositiveIntEnv,
        parseBooleanEnv,
        accountSettingsProvider: () => getActiveAccountSettingsSnapshot()?.settings ?? null,
        onAuthUpdated,
        onCredentialHealthNotification: async ({ diagnostic, healthStatus, affectedTargets }) => {
          const settingsSnapshot = getActiveAccountSettingsSnapshot();
          const notificationTargets = affectedTargets.length > 0
            ? affectedTargets.map((target) => ({
              sessionId: target.sessionId,
              tracked: pidToTrackedSession.get(target.pid) ?? null,
            }))
            : [{
              sessionId: `connected-service:${diagnostic.serviceId}:${diagnostic.profileId}`,
              tracked: null,
            }];
          await Promise.all(notificationTargets.map(async (target) => {
            await dispatchConnectedServiceCredentialHealthNotificationAsync({
              settings: settingsSnapshot?.settings ?? null,
              settingsSecretsReadKeys: settingsSnapshot?.settingsSecretsReadKeys ?? [],
              expoPushSender: api.push(),
              listConnectedServiceProfiles: api.listConnectedServiceProfiles.bind(api),
              source: {
                sessionId: target.sessionId,
                sessionTitle: resolveTrackedSessionNotificationTitle(target.tracked),
                serviceId: diagnostic.serviceId,
                profileId: diagnostic.profileId,
                status: healthStatus,
                reason: diagnostic.category ?? diagnostic.status,
                providerStatus: diagnostic.providerStatus ?? null,
                providerErrorCode: diagnostic.providerErrorCode ?? null,
              },
              nowMs: () => Date.now(),
              dedupeWindowMs: resolvePositiveIntEnv(
                process.env.HAPPIER_CONNECTED_SERVICES_CREDENTIAL_HEALTH_NOTIFICATION_DEDUPE_MS,
                60_000,
                { min: 0, max: 24 * 60 * 60_000 },
              ),
            });
          }));
        },
        registerCurrentTargets: registerCurrentConnectedServiceTrackedSessionTargets,
        onTickError: (error) => {
          logger.debug('[DAEMON RUN] Connected services refresh tick failed (non-fatal)', error);
        },
      });
      connectedServiceRefreshCoordinator = refreshStartup.coordinator;
      connectedServiceRefreshLoopHandle = refreshStartup.loopHandle;
      perSessionAssignmentRuntime.start();

      const quotaGroupFreshnessMs = resolvePositiveIntEnv(
        process.env.HAPPIER_CONNECTED_SERVICES_AUTH_GROUP_QUOTA_FRESHNESS_MS,
        5 * 60_000,
        { min: 1_000, max: 60 * 60_000 },
      );
      const createQuotaAuthGroupSwitchCoordinatorForSession = (input: Readonly<{
        sessionId: string;
        switchReason: ConnectedServiceSessionAuthSwitchReason;
        executionAuthority: ConnectedServiceExecutionAuthorityV1;
      }>) => createQuotaDrivenConnectedServiceAuthGroupSwitchCoordinator({
        resolveProjectedCredentialHealth,
        resolveRequiredModelIdsForGroup: (input) => resolveConnectedServiceAuthGroupRequiredModelIds({
          ...input, targets: connectedServiceRuntimeRegistry.listTargets(), sessions: getCurrentChildren(),
        }),
        api,
        prepareCandidateForSwitch: prepareAuthGroupCandidateForSwitch,
        runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
        accountUsageStore: providerAccountUsageStore,
        leases: connectedServiceAuthGroupSwitchLeases,
        quotaFreshnessMs: quotaGroupFreshnessMs,
        nowMs: () => Date.now(),
        get quotaCoordinator() { return connectedServiceQuotasCoordinator; },
        switchReasonForApplyGeneration: input.switchReason,
        resolveCurrentCredentialRevision: resolveCurrentConnectedServiceCredentialRevision,
        applyConnectedServiceAuthGeneration: buildConnectedServiceApplyAuthGeneration({
          commitAccountSwitchEvents: false,
          executionAuthority: input.executionAuthority,
        }),
        preflightConnectedServiceAuthGeneration: buildConnectedServiceApplyAuthGeneration({
          commitAccountSwitchEvents: false,
          dryRun: true,
          executionAuthority: input.executionAuthority,
        }),
        restartSession: async (restartInput) => {
          const current = getCurrentChildren().find((child) => child.happySessionId === input.sessionId) ?? null;
          if (!current) return;
          const restartSignalDelayMs = resolvePositiveIntEnv(
            process.env.HAPPIER_CONNECTED_SERVICES_AUTH_GROUP_RESTART_SIGNAL_DELAY_MS,
            250,
            { min: 0, max: 5_000 },
          );
          // K5:gated_restart automatic group fallback uses deferral after FSM policy permits restart
          await requestConnectedServiceRestartWithDeferral({
            sessionId: input.sessionId,
            tracked: current,
            source: 'automatic',
            policy: 'defer_until_idle',
            target: normalizeSwitchTarget({
              serviceId: restartInput.serviceId,
              profileId: restartInput.activeProfileId,
              groupId: restartInput.groupId,
              generation: restartInput.generation,
            }),
            restartSignalDelayMs,
            restartDiagnostic: {
              trigger: 'automatic_group_switch',
              sessionId: input.sessionId,
              agentId: resolveTrackedSessionCatalogAgentId(current),
              serviceId: restartInput.serviceId,
              profileId: restartInput.activeProfileId,
              groupId: restartInput.groupId,
              generation: restartInput.generation,
              reason: restartInput.reason ?? 'soft_threshold',
            },
            transcriptEventOwner: 'switch_fsm',
            onSignalFailureLogMessage: '[DAEMON RUN] Failed to restart quota-driven connected-service auth group session',
          });
        },
        emitEvent: (event) => {
          if (!event.success || event.resultStatus !== 'switched') return;
          surfaceConnectedServiceAccountSwitchOutcomeForSession({ sessionId: input.sessionId, event });
        },
      });
      const activateConnectedServiceQuotaAutomation = (connectedServicesQuotasEnabled: boolean): void => {
      if (connectedServicesQuotasEnabled || connectedServicesSubscriptionEnabled) {
            const quotasTickMs = resolvePositiveIntEnv(
              process.env.HAPPIER_CONNECTED_SERVICES_QUOTAS_TICK_MS,
              60_000,
              { min: 5_000, max: 30 * 60_000 },
            );
            const {
              fetchTimeoutMs,
              discoveryEnabled,
              discoveryIntervalMs,
              failureBackoffMinMs,
              failureBackoffMaxMs,
              failureBackoffJitterPct,
              loopJitterMs,
              groupSwitchCheckJitterMs,
            } = resolveConnectedServiceQuotasDaemonOptions(process.env);
            const quotaCredentialRefreshWindowMs = resolvePositiveIntEnv(
              process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_WINDOW_MS,
              10 * 60_000,
              { min: 10_000, max: 60 * 60_000 },
            );
            const quotaFetchLeaseMs = resolvePositiveIntEnv(
              process.env.HAPPIER_CONNECTED_SERVICES_QUOTA_FETCH_LEASE_MS,
              DEFAULT_CONNECTED_SERVICE_QUOTA_FETCH_LEASE_MS,
              // The lease covers a fetch; its default is the raised fetch timeout plus 30 s.
              { min: 1_000, max: 5 * 60_000 },
            );
            const quotaFetchLeaseContentionWaitMaxMs = resolvePositiveIntEnv(
              process.env.HAPPIER_CONNECTED_SERVICES_QUOTA_FETCH_LEASE_CONTENTION_WAIT_MAX_MS,
              5_000,
              { min: 0, max: 60_000 },
            );
            const groupSwitchCheckMinIntervalMs = resolvePositiveIntEnv(
              process.env.HAPPIER_CONNECTED_SERVICES_QUOTA_GROUP_SWITCH_CHECK_MIN_INTERVAL_MS,
              quotaGroupFreshnessMs,
              { min: 0, max: 30 * 60_000 },
            );
            const accountFetchers = createConnectedServiceAccountFetchers(process.env);
            const quotaFetchers = connectedServicesQuotasEnabled ? accountFetchers.quotaFetchers : [];
            const subscriptionFetchers = connectedServicesSubscriptionEnabled ? accountFetchers.subscriptionFetchers : [];

            void activateConnectedServiceQuotaAutomationAfterProviderAccountUsageHydration({
              enabled: true,
              serverWorkScheduler: daemonServerWorkScheduler,
              retry: {
                signal: connectedServiceQuotaActivationAbort.signal,
                baseDelayMs: failureBackoffMinMs,
                maxDelayMs: failureBackoffMaxMs,
                jitterMs: failureBackoffMinMs * failureBackoffJitterPct,
              },
              quotaFetchers: [...quotaFetchers, ...subscriptionFetchers],
              awaitReadiness: async () => {
                await refreshAccountSettingsForMinimumVersion({
                  credentials,
                  // Require an authoritative snapshot; the best-effort null minimum can swallow HTTP failures.
                  minSettingsVersion: 0,
                  mode: 'blocking',
                });
              },
              hydrate: async ({ serviceIds }) => (
                await hydrateProviderAccountUsageStoreFromConnectedServiceInventory({
                  serviceIds,
                  api,
                  credentials,
                  store: providerAccountUsageStore,
                  nowMs: Date.now(),
                  resolveCurrentProviderAccountIdentityForSource: async (source) => {
                    const record = await resolveConnectedServiceCredentials({
                      credentials,
                      api,
                      bindings: [{ serviceId: source.serviceId, profileId: source.profileId }],
                    }).then((records) => records.get(source.serviceId) ?? null);
                    return record ? readCredentialAccountIdentity(record) : null;
                  },
                })
              ).hydration,
              createCoordinator: () => new ConnectedServiceQuotasCoordinator({
              resolveRequiredModelIdsForGroup: (input) => resolveConnectedServiceAuthGroupRequiredModelIds({
                ...input, targets: connectedServiceRuntimeRegistry.listTargets(), sessions: getCurrentChildren(),
              }),
              api,
              credentials,
              runtimeRegistry: connectedServiceRuntimeRegistry,
              quotaFetchers,
              subscriptionFetchers,
              subscriptionEnabled: connectedServicesSubscriptionEnabled,
              quotasEnabled: connectedServicesQuotasEnabled,
              fetchTimeoutMs,
              discoveryEnabled,
              discoveryIntervalMs,
              failureBackoffMinMs,
              failureBackoffMaxMs,
              failureBackoffJitterPct,
              runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
              accountUsageStore: providerAccountUsageStore,
              accountUsagePersistence: providerAccountUsagePersistence,
              listNativeUsageSessions: () => getCurrentChildren().flatMap((tracked) => tracked.happySessionId ? [{
                sessionId: tracked.happySessionId,
                agentId: resolveTrackedSessionCatalogAgentId(tracked),
                environmentVariables: tracked.spawnOptions?.environmentVariables,
              }] : []),
              publishAccountUsageRecordId: async ({ sessionId, recordId }) =>
                await publishProviderAccountUsageRecordIdToSessionMetadata({ credentials, sessionId, recordId }),
              credentialRefreshWindowMs: quotaCredentialRefreshWindowMs,
              machineIdProvider: () => machineId,
              ownerIdProvider: () => `${machineId}:${runtimeId}`,
              quotaFetchLeaseMs,
              quotaFetchLeaseContentionWaitMaxMs,
              quotaPersistenceServerWorkScheduler: daemonServerWorkScheduler,
              quotaPersistenceServerScope: configuration.serverUrl,
              quotaPersistenceMinIntervalMs: resolvePositiveIntEnv(
                process.env.HAPPIER_CONNECTED_SERVICES_QUOTA_IN_BAND_MIN_INTERVAL_MS,
                5_000,
                { min: 0, max: 60_000 },
              ),
              quotaPersistenceMaxKeys: resolvePositiveIntEnv(
                process.env.HAPPIER_CONNECTED_SERVICES_QUOTA_IN_BAND_MAX_KEYS,
                256,
                { min: 1, max: 10_000 },
              ),
              quotaPersistenceMaxKeyAgeMs: resolvePositiveIntEnv(
                process.env.HAPPIER_CONNECTED_SERVICES_QUOTA_IN_BAND_MAX_KEY_AGE_MS,
                60 * 60_000,
                { min: 60_000, max: 24 * 60 * 60_000 },
              ),
              quotaPersistenceMaxPendingPayloadAgeMs: resolvePositiveIntEnv(
                process.env.HAPPIER_CONNECTED_SERVICES_QUOTA_IN_BAND_MAX_PENDING_PAYLOAD_AGE_MS,
                5 * 60_000,
                { min: 1_000, max: 60 * 60_000 },
              ),
              quotaPersistenceMaxConsecutiveFailures: resolvePositiveIntEnv(
                process.env.HAPPIER_CONNECTED_SERVICES_QUOTA_IN_BAND_MAX_CONSECUTIVE_FAILURES,
                5,
                { min: 1, max: 100 },
              ),
              groupSwitchCheckMinIntervalMs,
              groupSwitchCheckJitterMs,
              softSwitchPolicyGuard: async (input) => {
                const tracked = getCurrentChildren().find((child) => child.happySessionId === input.sessionId) ?? null;
                const trackedRuntimePolicy = evaluatePredictiveSoftSwitchTrackedLiveSessionPolicy({
                  reason: input.reason,
                  hasTrackedRuntime: tracked !== null,
                });
                if (trackedRuntimePolicy.status !== 'allow') return trackedRuntimePolicy;
                if (!tracked) return trackedRuntimePolicy;
                const agentId = resolveTrackedSessionCatalogAgentId(tracked);
                const lifecycleDescriptor = await resolveConnectedServiceCredentialLifecycleDescriptor(agentId);
                const policy = evaluatePredictiveSoftSwitchPolicy({
                  context: 'live_session',
                  reason: input.reason,
                  predictiveSoftSwitchMode: lifecycleDescriptor.predictiveSoftSwitch.mode,
                  turnState: connectedServiceTurnDeferralQueue.getTurnLifecycleState(input.sessionId),
                  runtimeAuthApply: lifecycleDescriptor.runtimeAuthApply,
                });
                if (policy.status !== 'allow') return policy;
                return evaluatePredictiveSoftSwitchLiveSessionRequirement({
                  reason: input.reason,
                  requirement: lifecycleDescriptor.predictiveSoftSwitch.liveSessionRequirement,
                  activeServerDir: configuration.activeServerDir,
                  agentId,
                  serviceId: input.serviceId,
                  groupId: input.groupId,
                  activeProfileId: input.activeProfileId,
                  env: tracked.spawnOptions?.environmentVariables ?? {},
                });
              },
              sameAccountFanoutStrategyResolver: async (input) => {
                const tracked = getCurrentChildren().find((child) => child.happySessionId === input.sourceSessionId) ?? null;
                if (!tracked) return 'none';
                const agentId = resolveTrackedSessionCatalogAgentId(tracked);
                const lifecycleDescriptor = await resolveConnectedServiceCredentialLifecycleDescriptor(agentId);
                return lifecycleDescriptor.sameAccountFanoutStrategy;
              },
              runtimeAuthApplyCapabilityResolver: async (input) => {
                const tracked = getCurrentChildren().find((child) => (
                  child.happySessionId === (input.targetSessionId ?? input.sourceSessionId)
                )) ?? null;
                if (!tracked) return { directLiveHotAuth: 'unsupported' };
                const agentId = resolveTrackedSessionCatalogAgentId(tracked);
                const lifecycleDescriptor = await resolveConnectedServiceCredentialLifecycleDescriptor(agentId);
                return lifecycleDescriptor.runtimeAuthApply;
              },
              readRuntimeAccountIdentity: async (input) => await readConnectedServiceRuntimeIdentityForQuotaFanout({
                credentials,
                sessionId: input.sessionId,
                serviceId: input.serviceId,
                groupId: input.groupId,
                profileId: input.profileId,
                expectedGroupGeneration: input.expectedGroupGeneration,
	              }),
              // Durable same-account fanout fallback (codex): when the live runtime-identity probe cannot
              // verify a sibling's account, prove it from PERSISTED artifacts that survive daemon restarts
              // — the session's persisted materialization identity (canonical reader) plus the persisted
              // profile's credential provider-account id (canonical resolver). Best-effort under a bounded
              // timeout: any read failure yields null so the candidate stays suppressed.
              readPersistedSessionAccountIdentity: async (input) => {
                // Eric, 2026-12-09: timeouts are at least 60 s. Was 2 s; expiry suppressed the candidate until the next fanout.
                const boundedMs = TIMEOUT_FLOOR_MS;
                const withTimeout = async <T>(work: Promise<T>): Promise<T | null> => {
                  let timer: ReturnType<typeof setTimeout> | null = null;
                  try {
                    return await Promise.race<T | null>([
                      work,
                      new Promise<null>((resolve) => {
                        timer = setTimeout(() => resolve(null), boundedMs);
                        (timer as unknown as { unref?: () => void })?.unref?.();
                      }),
                    ]);
                  } catch {
                    return null;
                  } finally {
                    if (timer) clearTimeout(timer);
                  }
                };
                const tracked = getCurrentChildren().find((child) => child.happySessionId === input.sessionId) ?? null;
                const agentId = tracked ? resolveTrackedSessionCatalogAgentId(tracked) : resolveCatalogAgentId(null);
                // Reuse the canonical persisted-session-metadata reader; require durable evidence the
                // session persists (do NOT introduce a second metadata reader).
                const persistedMetadata = await withTimeout(resolvePersistedConnectedServiceSwitchSessionMetadata({
                  credentials,
                  sessionId: input.sessionId,
                  agentId,
                }));
                if (!persistedMetadata) return null;
                const record = await withTimeout(resolveConnectedServiceCredentials({
                  credentials,
                  api,
                  bindings: [{ serviceId: input.serviceId, profileId: input.profileId }],
                }).then((byServiceId) => byServiceId.get(input.serviceId) ?? null));
                if (!record) return null;
                const providerAccountId = readCredentialAccountIdentity(record)?.providerAccountId ?? null;
                if (!providerAccountId) return null;
                return {
                  providerAccountId,
                  serviceId: input.serviceId,
                  groupId: input.groupId,
                  profileId: input.profileId,
                  groupGeneration: input.expectedGroupGeneration,
                };
              },
	              quotaWorkGate: () => {
	                if (shutdownInitiated || connectedServiceQuotaProducersQuiesced) {
	                  return { status: 'deferred' as const, reason: 'shutdown' };
	                }
	                if (!daemonServerWorkOnline) return { status: 'deferred' as const, reason: 'offline' };
                const stormCount = runtimeAuthRecoveryStorm.failureCount();
                if (stormCount < runtimeAuthRecoveryStormThreshold) return { status: 'open' as const };
                return {
                  status: 'deferred' as const,
                  reason: 'local_server_storm',
                  retryAfterMs: Math.min(
                    runtimeAuthRecoveryMaxBackoffMs,
                    runtimeAuthRecoveryBaseBackoffMs * (2 ** Math.min(6, stormCount - runtimeAuthRecoveryStormThreshold + 1)),
                  ) + runtimeAuthRecoveryJitterMs(),
                };
              },
              recordDiagnostic: (event) => {
                if (event.phase === 'probe_group' && (event.successfulTargetCount ?? 0) > 0) {
                  runtimeAuthRecoveryStorm.recordSuccess();
                }
                logger.infoFile('[DAEMON RUN] Connected-service quota diagnostic', event);
              },
              // RD-QUO-13: produce the (previously consumer-only) quota blocked/recovered
              // surfaces from the coordinator's edge-triggered lifecycle transitions —
              // notification topics + provider-quota-wait/recovered transcript events.
              onQuotaLifecycleTransition: async (transition) => {
                const settingsSnapshot = getActiveAccountSettingsSnapshot();
                await dispatchConnectedServiceQuotaLifecycleNotificationAsync({
                  settings: settingsSnapshot?.settings ?? null,
                  settingsSecretsReadKeys: settingsSnapshot?.settingsSecretsReadKeys ?? [],
                  expoPushSender: api.push(),
                  transition,
                }).catch((error) => {
                  logger.debug('[DAEMON RUN] Connected-service quota lifecycle notification failed (non-fatal)', error);
                });
                await commitConnectedServiceQuotaLifecycleSessionEvents({
                  credentials,
                  transition,
                }).catch((error) => {
                  logger.debug('[DAEMON RUN] Connected-service quota lifecycle transcript event failed (non-fatal)', error);
                });
              },
              onAutomaticQuotaResetConsumed: async (event) => {
                const settingsSnapshot = getActiveAccountSettingsSnapshot();
                await dispatchConnectedServiceAutomaticQuotaResetNotificationAsync({
                  settings: settingsSnapshot?.settings ?? null,
                  settingsSecretsReadKeys: settingsSnapshot?.settingsSecretsReadKeys ?? [],
                  expoPushSender: api.push(),
                  event,
                });
              },
              authGroupSwitchCoordinator: {
                async switchBeforeTurn(input) {
                  const sessionId = typeof input.sessionId === 'string' ? input.sessionId.trim() : '';
                  if (!sessionId) return { status: 'session_not_found' };
                  const tracked = getCurrentChildren().find((child) => child.happySessionId === sessionId) ?? null;
                  if (!tracked) return { status: 'session_not_found' };
                  const switchCoordinator = createQuotaAuthGroupSwitchCoordinatorForSession({
                    sessionId,
                    switchReason: 'pre_turn_group_policy',
                    executionAuthority: 'runtime_recovery',
                  });
                  const runProactiveSwitch = async () => {
                    return await switchCoordinator.switchBeforeTurn(input);
                  };
                  const proactiveSwitchResult = input.deferUntilTurnBoundary === true
                    ? await requestConnectedServiceSwitchBeforeTurnWithDeferral({
                        deferralQueue: connectedServiceTurnDeferralQueue,
                        sessionId,
                        source: 'automatic',
                        policy: 'defer_until_turn_boundary',
                        target: normalizeSwitchTarget({
                          serviceId: input.serviceId,
                          profileId: input.observedProfileId ?? '',
                          groupId: input.groupId,
                          generation: 0,
                        }),
                        runSwitch: runProactiveSwitch,
                        onDeferredSwitchFailure: (error) => {
                          logger.debug('[DAEMON RUN] Deferred connected-service proactive quota switch failed', error);
                        },
                      })
                    : await runProactiveSwitch();
                  if (proactiveSwitchResult.status === 'deferred') {
                    logger.debug('[DAEMON RUN] Connected-service proactive quota switch attempt', {
                      trigger: 'automatic_group_switch',
                      decision: 'proactive_quota_switch_before_turn',
                      sessionId,
                      serviceId: input.serviceId,
                      groupId: input.groupId,
                      reason: input.reason,
                      resultStatus: proactiveSwitchResult.status,
                      generation: null,
                      mode: null,
                      errorCode: null,
                      routedThroughFsm: true,
                      policy: proactiveSwitchResult.policy,
                    });
                  }
                  return proactiveSwitchResult;
                },
                async applyCommittedGeneration(input) {
                  const sessionId = typeof input.sessionId === 'string' ? input.sessionId.trim() : '';
                  const tracked = getCurrentChildren().find((child) => child.happySessionId === sessionId) ?? null;
                  if (!sessionId || !tracked) {
                    return {
                      status: 'session_not_found',
                      generation: input.generation,
                      errorCode: 'session_not_found',
                    };
                  }
                  const recipientCoordinator = createQuotaAuthGroupSwitchCoordinatorForSession({
                    sessionId,
                    switchReason: input.reason === 'same_provider_account_exhausted'
                      ? 'automatic_runtime_failure'
                      : 'pre_turn_group_policy',
                    executionAuthority: 'runtime_recovery',
                  });
                  return await recipientCoordinator.applyCommittedGeneration(input);
                },
              },
              consumeCommittedAuthGroupGeneration: async (input) => {
                const consumer = connectedServiceAuthGroupGenerationConsumer;
                if (!consumer) throw new Error('durable_generation_consumer_unavailable');
                return await consumer.consume(input);
              },
              refreshConnectedServiceCredentialForQuota: async (input) =>
                connectedServiceRefreshCoordinator?.refreshConnectedServiceCredentialForQuota(input) ?? null,
              now: () => Date.now(),
              randomBytes: (length) => randomBytes(length),
              }),
              onCoordinatorReady: (coordinator) => { connectedServiceQuotaRuntime = coordinator; },
              startLoop: (coordinator) => {
                registerCurrentConnectedServiceTrackedSessionTargets();
                const loopHandle = startConnectedServiceQuotasLoop({
                  enabled: true,
                  tickMs: quotasTickMs,
                  tickJitterMs: loopJitterMs,
                  coordinator,
                  onTickError: (error) => {
                    logger.debug('[DAEMON RUN] Connected services quotas tick failed (non-fatal)', error);
                  },
                });
                if (!loopHandle) {
                  throw new Error('Connected-service quota loop did not start after successful hydration');
                }
                return loopHandle;
              },
              onActivationError: (error) => {
                logger.warn('[DAEMON RUN] Connected-service quota policy remains disabled because startup hydration failed', {
                  error: serializeAxiosErrorForLog(error),
                });
              },
            }).then((quotaActivation) => {
              if (quotaActivation.status !== 'active') return;
              connectedServiceQuotasCoordinator = quotaActivation.coordinator;
              connectedServiceQuotasLoopHandle = quotaActivation.loopHandle;
              if (!daemonServerWorkOnline) connectedServiceQuotasLoopHandle.pause();
            }).catch((error) => {
              logger.warn('[DAEMON RUN] Connected-service quota activation failed', { error: serializeAxiosErrorForLog(error) });
            });
          }
      };
      // Quota automation (hydration, then the quota poll that renews expired OAuth access tokens
      // and links provider-account usage sources) starts once both features are decided. A
      // feature read before the server answered is `unknown`, not disabled: it is read again
      // on the next server connection.
      await serverConnectedStartupSteps.runAtStartup({
        name: 'connectedServiceQuotaAutomation',
        run: async (trigger) => {
          if (trigger === 'server_connected') forgetServerFeaturesErrorSnapshot(configuration.serverUrl);
          const quotasState = await resolveConnectedServicesQuotasDaemonFeatureState({
            env: process.env,
            serverUrl: configuration.serverUrl,
          });
          const subscriptionState = await resolveConnectedServicesQuotasDaemonFeatureState({
            env: process.env,
            serverUrl: configuration.serverUrl,
            featureId: 'connectedServices.subscription',
          });
          if (quotasState === 'unknown' || subscriptionState === 'unknown') {
            logger.debug('[DAEMON RUN] Connected-service quota features not yet readable from the server', {
              quotasState,
              subscriptionState,
            });
            return 'awaiting_server';
          }
          connectedServicesSubscriptionEnabled = subscriptionState === 'enabled';
          activateConnectedServiceQuotaAutomation(quotasState === 'enabled');
          return 'settled';
        },
      });

      const continueAfterExactConnectedServiceGenerationApplication = async (input: Readonly<{
        sessionId: string;
        target: Readonly<{
          serviceId: ConnectedServiceId;
          groupId: string;
          profileId: string;
          generation: number;
        }>;
      }>): Promise<void> => {
        const correlationKey = {
          sessionId: input.sessionId,
          serviceId: input.target.serviceId,
          groupId: input.target.groupId,
          profileId: input.target.profileId,
          generation: input.target.generation,
        };
        const continued = await connectedServiceContinuationApplicationCorrelation.settle(
          correlationKey,
          async (correlatedContinuation) => {
            const normalizedBindings = {
              v: 1,
              bindingsByServiceId: {
                [input.target.serviceId]: {
                  source: 'connected',
                  selection: 'group',
                  groupId: input.target.groupId,
                  profileId: input.target.profileId,
                },
              },
            } satisfies ConnectedServiceBindingsV1;
            const serviceIds = new Set<ConnectedServiceId>([input.target.serviceId]);
            const attemptId = buildConnectedServiceSwitchContinuationAttemptId({
              action: 'hot_applied',
              serviceIds,
              normalizedBindings,
              expectedGroupGenerationByServiceId: {
                [input.target.serviceId]: input.target.generation,
              },
            });
            await createConnectedServiceContinuationHandler({
              credentials,
              ...correlatedContinuation,
              resolveInterruption: () => 'provider_failed_turn',
            })({
              sessionId: input.sessionId,
              attemptId,
              action: 'hot_applied',
              switchReason: 'automatic_runtime_failure',
            });
          },
        );
        // No recovery asked for this switch (the user made it, or another session did). A session still
        // parked on the previous account resumes through its own recovery, outside this application:
        // that recovery may apply a generation itself.
        if (!continued) wakeParkedRecoveryAfterPoolSwitch(input);
      };

      const resolveGenerationModels: ResolveRequiredModelIdsForGroup = input => resolveConnectedServiceAuthGroupRequiredModelIds({
        ...input, targets: connectedServiceRuntimeRegistry.listTargets(), sessions: getCurrentChildren(),
      });
      connectedServiceAuthGroupGenerationConsumer = new ConnectedServiceAuthGroupGenerationConsumer({
        resolveRequiredModelIdsForGroup: resolveGenerationModels,
        // Canonical member holds govern every new automatic application effect this consumer dispatches.
        readMemberHolds: readConfiguredConnectedServiceMemberHolds,
        nowMs: () => Date.now(),
        notifyCurrentGroupTruth: createConnectedServiceCurrentGroupTruthNotifier({
          applyRequestTimeBrokerCurrentTruth: async (input) => {
            if (input.applicationOwnerId !== 'opencode' && input.applicationOwnerId !== 'pi') return null;
            const runtimeTarget = connectedServiceRuntimeRegistry.getBySessionId(input.sessionId);
            const selectionIdentity = runtimeTarget?.brokerSelectionIdentity ?? null;
            if (!selectionIdentity || input.isCurrent?.() === false) {
              return { ok: false, errorCode: 'broker_selection_identity_unavailable' };
            }
            if (input.currentTruth.kind === 'current_auth_group_unavailable') {
              markBrokerBridgeEffectiveSelectionUnavailable({
                selectionIdentity,
                serviceId: input.serviceId,
                groupId: input.currentTruth.groupId,
                unavailableReason: input.currentTruth.unavailableReason,
              });
              return { ok: true };
            }
            return isBrokerBridgeCurrentGroupTruthCompatible({
              selectionIdentity,
              serviceId: input.serviceId,
              groupId: input.currentTruth.groupId,
              generation: input.currentTruth.generation,
              credentialRevision: input.currentTruth.credentialRevision,
            })
              ? { ok: true }
              : { ok: false, errorCode: 'broker_current_truth_not_applied' };
          },
          resolveTransport: async (sessionId) => {
            const transport = await resolveSessionTransportContext({ credentials, idOrPrefix: sessionId });
            return transport.ok ? transport : null;
          },
          callRpc: async ({ transport, method, request }) => await callSessionRpc({
            token: credentials.token,
            sessionId: transport.sessionId,
            ctx: transport.ctx,
            mode: transport.mode,
            method,
            request,
          }),
        }),
        applySharedGenerationApplication: createSharedGenerationApplication({
          resolveRequiredModelIdsForGroup: resolveGenerationModels,
          activeServerDir: configuration.activeServerDir,
          resolveDescriptor: async (ownerId) => await resolveConnectedServiceCredentialLifecycleDescriptor(ownerId as CatalogAgentId),
          resolveTargetCredential: async (target) => await resolveConnectedServiceCredentialsWithRevisions({
            credentials,
            api,
            bindings: [{ serviceId: target.serviceId, profileId: target.profileId }],
          }).then((byServiceId) => byServiceId.get(target.serviceId) ?? null),
          validateCurrentness: validateConnectedServiceGroupMutationCurrentness,
          readMemberHolds: readConfiguredConnectedServiceMemberHolds,
          isPerSessionPool: async (pool) => isPerSessionConnectedServiceAuthGroupStrategy(
            (await api.getConnectedServiceAuthGroup(pool))?.policy?.strategy,
          ),
          nowMs: () => Date.now(),
          recordGroupGenerationApplied: appendRuntimeAuthAttemptAccountEvent,
        }),
        applyCommittedGeneration: async (input) => {
          const tracked = getCurrentChildren().find((child) => child.happySessionId === input.sessionId) ?? null;
          if (!tracked) {
            return { reconciliationDisposition: 'failed', errorCode: 'session_not_found' };
          }
          const target = input.committedGeneration.decisionCommittedTarget;
          const coordinator = createQuotaAuthGroupSwitchCoordinatorForSession({
            sessionId: input.sessionId,
            switchReason: input.switchReason,
            executionAuthority: input.executionAuthority,
          });
          const result = await coordinator.applyCommittedGeneration({
            sessionId: input.sessionId,
            serviceId: target.serviceId,
            groupId: target.groupId,
            activeProfileId: target.profileId,
            generation: target.generation,
            credentialRevision: target.credentialRevision,
            reason: input.generationApplyReason,
            fromProfileId: input.fromProfileId,
            holdAdmission: resolveConnectedServiceMemberHoldAdmission(input.executionAuthority),
          });
          const mapped = mapCommittedGenerationApplyResult({
            committedGeneration: input.committedGeneration,
            result,
          });
          return mapped;
        },
        settleExactRecipientApplication: async ({ sessionId, providerAdoptedTarget }) => {
          const settledRuntimeTarget = connectedServiceRuntimeRegistry.adoptExactGroupApplicationForSession({
            sessionId,
            serviceId: providerAdoptedTarget.serviceId,
            groupId: providerAdoptedTarget.groupId,
            profileId: providerAdoptedTarget.profileId,
            generation: providerAdoptedTarget.generation,
            credentialRevision: providerAdoptedTarget.credentialRevision,
          });
          if (!settledRuntimeTarget) {
            throw new Error('connected-service exact recipient runtime binding unavailable');
          }
          await persistTrackedSessionBindings({
            credentials, sessionId,
            providerObservedAccount: {
              serviceId: providerAdoptedTarget.serviceId,
              groupId: providerAdoptedTarget.groupId,
              profileId: providerAdoptedTarget.profileId,
              // A shared generation application is not a per-session runner's launch evidence.
              provenance: null,
            },
            isCurrent: () => connectedServiceRuntimeRegistry.getBySessionId(sessionId) === settledRuntimeTarget,
          });
        },
        continueAfterExactRecipientApplication: async ({ sessionId, providerAdoptedTarget }) => {
          await continueAfterExactConnectedServiceGenerationApplication({
            sessionId,
            target: providerAdoptedTarget,
          }).catch((error) => {
            logger.warn('[DAEMON RUN] Exact connected-service application settled but continuation enqueue failed', {
              sessionId,
              serviceId: providerAdoptedTarget.serviceId,
              groupId: providerAdoptedTarget.groupId,
              profileId: providerAdoptedTarget.profileId,
              generation: providerAdoptedTarget.generation,
              error: serializeAxiosErrorForLog(error),
            });
          });
        },
        verifySharedGenerationApplication: async (input) => {
          const runtimeTarget = connectedServiceRuntimeRegistry.getBySessionId(input.sessionId);
          if (!runtimeTarget) return null;
          const desired = input.committedGeneration.decisionCommittedTarget;
          const currentBinding = runtimeTarget.activeBindings.find((binding) => (
            binding.serviceId === desired.serviceId
            && binding.groupId === desired.groupId
          ));
          if (!currentBinding) return null;
          const credentialRevision = await resolveCurrentConnectedServiceCredentialRevision(
            desired.serviceId, desired.profileId,
          );
          // Without a current revision, reusing old surface proof cannot establish token
          // freshness. The apply owner re-reads and materializes the selected account instead.
          if (credentialRevision === null) return null;
          const registration: ConnectedServiceRuntimeTargetRegistration = {
            key: { kind: 'session', pid: runtimeTarget.pid },
            target: runtimeTarget,
          };
          const desiredBinding: RuntimeGenerationApplicationProofTarget['activeBindings'][number] = {
            ...currentBinding,
            profileId: desired.profileId,
            generation: desired.generation,
            credentialRevision,
            credentialFingerprint: null,
          };
          const proofs = await resolveRuntimeGenerationApplicationProofs({
            ...runtimeTarget,
            activeBindings: [desiredBinding],
          }, {
            isCurrent: (binding) => binding === desiredBinding
              && connectedServiceRuntimeRegistry.isCurrentTargetRegistration(registration)
              && runtimeTarget.activeBindings.some((candidate) => candidate === currentBinding),
          });
          return proofs.find((proof) => hasConnectedServiceAccountApplicationProof({
            target: desired, adopted: proof,
          })) ?? null;
        },
        resolveGenerationApplicationScope: async (input) => {
          const tracked = getCurrentChildren().find((child) => child.happySessionId === input.sessionId) ?? null;
          return await resolveConnectedServiceGenerationApplicationScope(
            input.serviceId,
            tracked ? resolveTrackedSessionCatalogAgentId(tracked) : input.applicationOwnerId as CatalogAgentId | null,
          );
        },
      });
      const machineRegistrationTimeoutMs = resolvePositiveIntEnv(
        process.env.HAPPIER_DAEMON_MACHINE_REGISTRATION_TIMEOUT_MS,
        TIMEOUT_FLOOR_MS,
        // Eric, 2026-12-09: timeouts are at least 60 s. Was 10 s; expiry retried the registration.
        { min: 250, max: 120_000 },
      );
      const machineRegistrationRetryBaseDelayMs = resolvePositiveIntEnv(
        process.env.HAPPIER_DAEMON_MACHINE_REGISTRATION_RETRY_BASE_DELAY_MS
          ?? process.env.HAPPIER_DAEMON_MACHINE_REGISTRATION_RETRY_DELAY_MS,
        10_000,
        { min: 0, max: 5 * 60_000 },
      );
      const machineRegistrationRetryMaxDelayMs = resolvePositiveIntEnv(
        process.env.HAPPIER_DAEMON_MACHINE_REGISTRATION_RETRY_MAX_DELAY_MS,
        5 * 60_000,
        { min: 0, max: 30 * 60_000 },
      );
      const machineRegistrationRetryJitterMs = resolvePositiveIntEnv(
        process.env.HAPPIER_DAEMON_MACHINE_REGISTRATION_RETRY_JITTER_MS,
        1_000,
        { min: 0, max: 60_000 },
      );
      const machineRegistrationRetryEffectiveMaxDelayMs = Math.max(
        machineRegistrationRetryBaseDelayMs,
        machineRegistrationRetryMaxDelayMs,
      );
      const machineRegistrationMaxAttempts = resolvePositiveIntEnv(
        process.env.HAPPIER_DAEMON_MACHINE_REGISTRATION_MAX_ATTEMPTS,
        0,
        { min: 0, max: 10_000 },
      );

      // Do machine bootstrap in the background so shutdown requests are not blocked by /v1/machines latency.
      void (async () => {
        const keptDueAtMs = await readLocalHistoryKeptDueAtMsThroughCatalog().catch(() => {
          logger.warn('[DAEMON RUN] Could not read the kept-session notice during machine registration');
          return undefined;
        });
        let attempts = 0;
        while (!shutdownInitiated) {
          try {
            const ensured = preflightMachineRegistration ?? await ensureMachineRegistered({
              api,
              machineId,
              metadata: metadataForRegistration,
              daemonState: { ...initialDaemonState, ...(keptDueAtMs === undefined ? {} : { keptDueAtMs }) },
              timeoutMs: machineRegistrationTimeoutMs,
              caller: 'startDaemon',
            });
            preflightMachineRegistration = null;
            if (shutdownInitiated) {
              return;
            }
            const ensuredMachineId = ensured.machineId;
            if (fileState.machineId !== ensuredMachineId) {
              const nextState: DaemonLocallyPersistedState = {
                ...fileState,
                machineId: ensuredMachineId,
              };
              if (!writeDaemonStateIfLockOwned(nextState)) {
                return;
              }
              fileState.machineId = ensuredMachineId;
            }
            machineId = ensuredMachineId;
            const machine = ensured.machine;
            logger.debug(`[DAEMON RUN] Machine registered: ${machine.id}`);

            // Create realtime machine session
            const connectedApiMachine = diagnosticSubsystemGates.disableMachineSync
              ? null
              : api.machineSyncClient(machine, {
                  runtimeId,
                  cliVersion: packageJson.version,
                  publicReleaseChannel: getReleaseRingCatalogEntry(configuration.publicReleaseRing).publicLabel,
                  startupSource,
                  serviceManaged: isDaemonStartupSourceServiceManaged(startupSource),
                  ...(serviceLabel ? { serviceLabel } : null),
                }, keptDueAtMs);
            apiMachine = connectedApiMachine;
            apiMachineForSessions = connectedApiMachine;
            // The existing onConnect recovery runs after the machine socket and heartbeat start.

            // Set RPC handlers
            if (diagnosticSubsystemGates.disableAutomationWorker) {
              logger.warn('[DAEMON RUN] Diagnostic gate enabled: automation worker disabled');
            } else {
              automationWorker = startAutomationWorker({
                token: credentials.token,
                machineId,
                encryption: credentials.encryption ?? undefined,
                spawnSession,
              });
            }

            memoryWorker = await (async () => {
              try {
                return await startMemoryWorker({
                  credentials,
                  machineId,
                });
              } catch (error) {
                logger.warn('[DAEMON RUN] Failed to start memory worker (best-effort)', error);
                return null;
              }
            })();

            if (connectedApiMachine) {
              await connectedApiMachine.recoverDaemonTerminalSessionMutationJournals().catch((error) => {
                logger.warn('[DAEMON RUN] Failed to recover daemon terminal mutation journals at startup', {
                  error: serializeAxiosErrorForLog(error),
                });
              });
              const wakeNativeUsageRefresh = () => {
                connectedServiceQuotasCoordinator?.requestNativeUsageRefresh();
                connectedServiceQuotasLoopHandle?.wake();
              };
              connectedApiMachine.onProviderAccountUsageRefreshRequested(wakeNativeUsageRefresh);
              connectedApiMachine.onConnectedServicesProjectionChange((notification) => {
                const reconciliation = connectedServiceGenerationReconciliationTail.then(async () => {
                  notification.signal.throwIfAborted();
                  const projectionSnapshot = parseConnectedServiceProjectionSnapshot({
                    connectedServicesV2: notification.connectedServicesV2,
                    connectedServiceCredentialRevisionsV1: notification.connectedServiceCredentialRevisionsV1,
                  });
                  notification.signal.throwIfAborted();
                  const projectionDelta = diffConnectedServiceProjectionSnapshots(
                    connectedServiceProjectionReconciliationBaseline,
                    projectionSnapshot,
                  );
                  const isInitialProjection = connectedServiceProjectionReconciliationBaseline === null;
                  if (
                    isInitialProjection
                    || projectionDelta.changedGroupScopes.length > 0
                    || projectionDelta.changedCredentialBoundaries.length > 0
                    || projectionDelta.revokedGroupMembers.length > 0
                  ) {
                    connectedServiceProjectionEpoch += 1;
                  }
                  latestConnectedServiceProjectionSnapshot = projectionSnapshot;
                  if (
                    isInitialProjection
                    || projectionDelta.changedGroupScopes.length > 0
                    || projectionDelta.changedCredentialBoundaries.length > 0
                  ) {
                    connectedServiceRefreshLoopHandle?.trigger?.();
                  }
                  if (isInitialProjection || projectionDelta.changedCredentialBoundaries.length > 0) {
                    const readyCredentials = isInitialProjection
                      ? projectionSnapshot.credentials
                      : projectionDelta.changedCredentialBoundaries;
                    connectedServiceQuotasLoopHandle?.wake(readyCredentials
                      .filter(credential => credential.boundary.status === 'present')
                      .map(({ serviceId, profileId }) => ({ serviceId, profileId, bindingKind: 'profile' as const })));
                  }
                  const projectionRegistrations = connectedServiceRuntimeRegistry.listTargetRegistrations();
                  // Changed projection scopes are owned by the global reconcilers below. The
                  // registration sweep is only for an unchanged replay, where a late/re-registered
                  // runtime still needs current truth without duplicating group effects or notices.
                  if (
                    projectionDelta.changedGroupScopes.length === 0
                    && projectionDelta.changedCredentialBoundaries.length === 0
                    && projectionDelta.revokedGroupMembers.length === 0
                  ) {
                    for (const registration of projectionRegistrations) {
                      notification.signal.throwIfAborted();
                      await reconcileConnectedServiceRuntimeTargetRegistrationNow(
                        registration,
                        projectionSnapshot,
                        notification.signal,
                      );
                    }
                  }
                  if (projectionDelta.changedGroupScopes.length > 0) {
                    await reconcileConnectedServiceAuthGroupGenerations({
                      consumer: connectedServiceAuthGroupGenerationConsumer,
                      listCurrentGroups: async (serviceId) => projectionSnapshot.groups.filter((group) => group.serviceId === serviceId),
                      resolveCredentialRevision: projectionSnapshot.resolveCredentialRevision,
                      listRuntimeTargets: () => listSessionGenerationRuntimeTargets(projectionRegistrations),
                      isCurrentRuntimeTarget: (target) => projectionRegistrations.some((registration) => (
                        registration.target === target
                        && connectedServiceRuntimeRegistry.isCurrentTargetRegistration(registration)
                      )),
                      executionAuthority: notification.executionAuthority,
                      groupScopes: projectionDelta.changedGroupScopes,
                      signal: notification.signal,
                    });
                  }
                  notification.signal.throwIfAborted();
                  if (projectionDelta.revokedGroupMembers.length > 0) {
                    await reconcileConnectedServicePerSessionMemberRevocations({
                      revokedGroupMembers: projectionDelta.revokedGroupMembers,
                      listRuntimeTargets: () => listSessionGenerationRuntimeTargets(projectionRegistrations),
                      isCurrentRuntimeTarget: (target) => projectionRegistrations.some((registration) => (
                        registration.target === target
                        && connectedServiceRuntimeRegistry.isCurrentTargetRegistration(registration)
                      )),
                      revokePerSessionMember,
                      signal: notification.signal,
                    });
                  }
                  notification.signal.throwIfAborted();
                  if (projectionDelta.changedCredentialBoundaries.length > 0) {
                    await reconcileConnectedServiceDirectCredentialRevisions({
                      credentialBoundaries: projectionDelta.changedCredentialBoundaries,
                      listRuntimeTargets: () => projectionRegistrations.map((registration) => registration.target),
                      isCurrentRuntimeTarget: (target) => projectionRegistrations.some((registration) => (
                        registration.target === target
                        && connectedServiceRuntimeRegistry.isCurrentTargetRegistration(registration)
                      )),
                      applyLiveCredentialBoundary: async (input) => {
                        if (!connectedServiceRefreshCoordinator) return;
                        await connectedServiceRefreshCoordinator.handleExternalCredentialUpdate(input);
                      },
                      executionAuthority: notification.executionAuthority,
                      signal: notification.signal,
                    });
                    if (connectedServiceRefreshCoordinator) {
                      await connectedServiceRefreshCoordinator.handleProjectedCredentialBoundariesChanged(
                        projectionDelta.changedCredentialBoundaries,
                      );
                    }
                  }
                  notification.signal.throwIfAborted();
                  // The global changed-scope owners just reconciled every currently registered
                  // target. Stamp their exact current objects only after all work succeeds so an
                  // identical replay is a no-op, while rejection leaves both epoch and projection
                  // baseline eligible for retry.
                  for (const registration of projectionRegistrations) {
                    stampConnectedServiceRuntimeTargetReconciliationEpoch(
                      registration,
                      connectedServiceProjectionEpoch,
                    );
                  }
                  connectedServiceProjectionReconciliationBaseline = projectionSnapshot;
                });
                connectedServiceGenerationReconciliationTail = reconciliation.catch(() => {});
                return reconciliation;
              });
              connectedApiMachine.onConnectedServicesProjectionChange(async () => {
                await providerAccountSettings.refresh();
              });
              connectedApiMachine.setRPCHandlers({
                spawnSession,
                connectedServiceAdmission: { api, credentialRefreshService: connectedServiceRefreshCoordinator,
                  accountUsageStore: providerAccountUsageStore, runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
                  quotaFreshnessMs: connectedServiceAuthQuotaFreshnessMs,
                  perSessionAssignment: perSessionAssignmentRuntime.spawnDeps,
                  createAuthGroupSwitchCoordinator: createLaunchAuthGroupSwitchCoordinator },
                spawnSessionForHandoff: spawnSession,
                resolveSpawnSessionByNonce: resolveDaemonSpawnSessionByNonce,
                abandonSpawnSessionByNonce: async (spawnNonce) => await abandonSpawnedSessionUntilCompleted({
                  spawnNonce,
                  resolveSpawnSessionByNonce: resolveDaemonSpawnSessionByNonce,
                  archiveSession: async (sessionId) => {
                    const archived = await setSessionArchivedState({
                      credentials,
                      idOrPrefix: sessionId,
                      archived: true,
                    });
                    if (!archived.ok || archived.archivedAt === null) return false;
                    rebootRecovery.cancel(sessionId);
                    return true;
                  },
                }),
                stopSession,
                isSessionActive: isSessionAlreadyRunning,
                loadLocalSessionMetadata: loadLocalSessionMetadataForHandoff,
                resolveExistingStateEnvironment: async ({ sessionId, metadata, targetPath }) => {
                  const agentId = resolveCatalogAgentId(resolveAgentIdFromSessionMetadata(metadata));
                  const materialized = await resolveConnectedServiceAuthForSpawn({
                    agentId,
                    sessionDirectory: targetPath,
                    connectedServicesBindingsRaw: metadata.connectedServices,
                    materializationKey: sessionId,
                    connectedServiceMaterializationIdentityV1: readConnectedServiceMaterializationIdentityV1(
                      metadata.connectedServiceMaterializationIdentityV1,
                    ),
                    activeServerDir: configuration.activeServerDir,
                    baseDir: connectedServicesMaterializationBaseDir,
                    credentials,
                    api,
                    accountUsageStore: providerAccountUsageStore,
                    runtimeQuotaSnapshots: connectedServiceRuntimeQuotaSnapshots,
                    sessionId,
                    accountSettings: getActiveAccountSettingsSnapshot()?.settings ?? null,
                    processEnv: process.env,
                    nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
                    credentialRefreshService: connectedServiceRefreshCoordinator,
                    sessionStateMode: 'existing',
                    existingSessionMetadata: metadata,
                    perSessionAssignment: perSessionAssignmentRuntime.spawnDeps,
                  });
                  return { ...process.env, ...materialized?.env };
                },
                requestShutdown: () => {
                  void beforeShutdown().finally(() => requestShutdown('happier-app'));
                },
                ...(memoryWorker ? { memory: memoryWorker } : {}),
                daemonServerWorkScheduler,
                machineTransferChannel: {
                  onEnvelope: (listener) => connectedApiMachine.onMachineTransferEnvelope(listener),
                  sendEnvelope: (payload) => connectedApiMachine.sendMachineTransferEnvelope(payload),
                },
                ...(directPeerRegistry
                  ? {
                      directPeerTransfer: {
                        publishTransfer: ({ transferId, payload: _payload, payloadSource, onDemandScope }) => {
                          if (!payloadSource) {
                            throw new Error('Direct peer handoff publish requires a file-backed payload source');
                          }
                          return directPeerRegistry!.publishTransfer({
                            transferId,
                            payloadSource,
                            ...(onDemandScope ? { onDemandScope } : {}),
                          }).endpointCandidates;
                        },
                        requestPayloadFile: async ({ transferId, endpointCandidates, destinationPath, openBody, timeoutMs, onProgress }) =>
                          await requestDirectPeerTransferToFile({
                            transferId,
                            endpointCandidates,
                            destinationPath,
                            ...(openBody !== undefined ? { openBody } : {}),
                            ...(typeof timeoutMs === 'number' ? { timeoutMs } : {}),
                            ...(onProgress ? { onProgress } : {}),
                          }),
                        clearPublishedTransfer: (transferId) => directPeerRegistry!.clearPublishedTransfer(transferId),
                      },
                    }
                  : {}),
              }, {
                checkRuntimeAuthUsageLimitRecovery: async (input) => await checkRuntimeAuthUsageLimitRecovery({
                  scheduler: runtimeAuthRecoveryScheduler, ...input,
                }),
                resumeInactiveSessionWhenUsageLimitReady: async ({ sessionId, rawSession, metadata, readiness }) =>
                  await resumeInactiveSessionWhenUsageLimitReady({
                    spawnSession,
                    fallbackMachineId: machineId,
                    credentials,
                    customResumePrompt: readContinuationCustomResumePrompt(getActiveAccountSettingsSnapshot()?.settings ?? null),
                    sessionId,
                    rawSession,
                    metadata,
                    ...(readiness ? { readiness } : {}),
                }),
                scheduleInactiveSessionUsageLimitRecoveryCheck: ({ sessionId, recovery, runCheckNow }) => {
                  inactiveUsageLimitRecoveryCheckOwner.schedule({
                    sessionId,
                    recovery,
                    runCheckNow,
                    scheduler: inactiveUsageLimitRecoveryScheduler,
                    onPersistenceError: (error) => {
                      logger.warn('[DAEMON RUN] Failed to schedule inactive usage-limit recovery check', {
                        sessionId,
                        error: serializeAxiosErrorForLog(error),
                      });
                    },
                  });
                },
                cancelInactiveSessionUsageLimitRecoveryCheck: ({
                  sessionId,
                  issueFingerprint,
                  armedAtMs,
                  runtimeAuthRecoveryAttemptId,
                }) => {
                  void inactiveUsageLimitRecoveryCheckOwner.cancelExact({
                    sessionId,
                    issueFingerprint,
                    armedAtMs,
                    ...(runtimeAuthRecoveryAttemptId ? { runtimeAuthRecoveryAttemptId } : {}),
                    scheduler: inactiveUsageLimitRecoveryScheduler,
                  }).catch((error) => {
                    logger.warn('[DAEMON RUN] Failed to cancel inactive usage-limit recovery check', {
                      sessionId,
                      error: serializeAxiosErrorForLog(error),
                    });
                  });
                },
                // QAE-1: user wait-resume cancel must clear the daemon runtime-auth
                // recovery store too (shared owner clears both stores).
                cancelConnectedServiceRuntimeAuthRecovery: cancelConnectedServiceUsageLimitWaitResumeForSession,
                notifyConnectedServiceRuntimeAuthFailure: async ({ sessionId, switchesThisTurn, classification }) => ({
                  ok: true as const,
                  result: await handleConnectedServiceRuntimeAuthRecovery({
                    sessionId,
                    switchesThisTurn: switchesThisTurn ?? 0,
                    classification: classification as ConnectedServiceRuntimeFailureClassification,
                  }),
                }),
                retryTemporaryThrottleNow: async ({ sessionId }) =>
                  await temporaryThrottleRecoveryScheduler.retryNow({ sessionId }),
                readTemporaryThrottleRecovery: (sessionId) => temporaryThrottleRecoveryScheduler.read(sessionId),
                cancelTemporaryThrottleRecovery: async (input) =>
                  await temporaryThrottleRecoveryScheduler.stopRetrying(input),
              });

              void hydrateInactiveUsageLimitRecoveryFromSessionMetadata({
                credentials,
                currentMachineId: machineId,
                currentMachineHost: preferredHost,
                currentMachineHomeDir: os.homedir(),
                runCheckNow: async (sessionId) => await connectedApiMachine.invokeLocalMachineAction(
                  RPC_METHODS.DAEMON_SESSION_USAGE_LIMIT_CHECK_NOW,
                  { sessionId },
                ),
                observe: ({ sessionId, recovery, runCheckNow }) => {
                  inactiveUsageLimitRecoveryCheckOwner.schedule({
                    sessionId, recovery, runCheckNow,
                    scheduler: inactiveUsageLimitRecoveryScheduler,
                    onPersistenceError: (error) => logger.warn(
                      '[DAEMON RUN] Failed to restore usage-limit recovery check',
                      { sessionId, error: serializeAxiosErrorForLog(error) },
                    ),
                  });
                },
              }).then((result) => {
                if (result.observed === 0) return;
                logger.debug('[DAEMON RUN] Restored inactive usage-limit recovery checks from session metadata', result);
              }).catch((error) => {
                logger.warn('[DAEMON RUN] Failed to rehydrate inactive usage-limit recovery checks from session metadata', {
                  error: serializeAxiosErrorForLog(error),
                });
              });

              connectedApiMachine.onUpdate((update) => {
                if (!automationWorker) return false;
                const t = (update?.body as any)?.t;
                if (t === 'automation-assignment-updated' || t === 'automation-run-updated') {
                  automationWorker.handleServerUpdate(update);
                  return true;
                }
                return false;
              });

              connectedApiMachine.onUpdate((update) => {
                const settingsVersion = readAccountSettingsChangedHintVersion(update);
                if (settingsVersion === null) return false;

                void refreshDaemonAccountSettingsForHint({ credentials, settingsVersion }).catch((error) => {
                  logger.warn('[DAEMON RUN] Failed to refresh account settings from live hint', error);
                });
                return true;
              });

              connectedApiMachine.onAccountSettingsVersionHint(async (hint) => {
                await refreshDaemonAccountSettingsForHint({
                  credentials,
                  settingsVersion: hint.settingsVersion,
                });
              });

              const activateExactPendingSession = async (hint: PendingSessionActivationInput): Promise<void> => {
                try {
                  const result = await activatePendingSessionRuntime({
                    credentials,
                    machineId,
                    sessionId: hint.sessionId,
                    requestId: hint.requestId,
                    pendingVersion: hint.pendingVersion,
                    spawnSession: async (options) => await spawnSession(options),
                  });
                  if (result.status === 'rejected') {
                    logger.warn('[DAEMON RUN] Exact Pending runtime activation was rejected', {
                      sessionId: hint.sessionId,
                      requestId: hint.requestId,
                      source: hint.source,
                      reason: result.reason,
                    });
                  }
                } catch (error) {
                  logger.warn('[DAEMON RUN] Exact Pending runtime activation failed; durable authorization retained', {
                    sessionId: hint.sessionId,
                    requestId: hint.requestId,
                    source: hint.source,
                    error: serializeAxiosErrorForLog(error),
                  });
                }
              };

              connectedApiMachine.onPendingSessionActivationHint(async (hint) => {
                await activateExactPendingSession(hint);
              });

              daemonConnectivityCoordinator = createDaemonConnectivityCoordinator({
                resources: [
                  ...(automationWorker
                    ? [{
                      name: 'automationWorker',
                      pause: () => automationWorker!.pause(),
                      resume: () => automationWorker!.resume(),
                    }]
                    : []),
                  {
                    name: 'connectedServiceQuotasLoop',
                    pause: () => connectedServiceQuotasLoopHandle?.pause(),
                    resume: () => {
                      wakeNativeUsageRefresh();
                      connectedServiceQuotasLoopHandle?.resume();
                    },
                  },
                  ...(connectedServiceRefreshLoopHandle
                    ? [{
                      name: 'connectedServiceRefreshLoop',
                      pause: () => connectedServiceRefreshLoopHandle!.pause(),
                      resume: () => connectedServiceRefreshLoopHandle!.resume(),
                    }]
                    : []),
                ],
              });

              machineConnectionStateCleanup = connectedApiMachine.onConnectionStateChange((state) => {
                const wasOnline = daemonServerWorkOnline;
                daemonServerWorkOnline = state.phase === 'online';
                if (daemonServerWorkOnline) {
                  runtimeAuthRecoveryStorm.recordSuccess();
                  connectedServiceQuotasCoordinator?.notifyQuotaPersistenceConnectivityChanged();
                }
                // A failure recorded while the server was unreachable is re-evaluated when it returns:
                // its cause may have been the outage itself (incident 2026-12-09, relay down 03:13 to 05:11).
                if (daemonServerWorkOnline && !wasOnline && runtimeAuthRecoveryScheduler && !shutdownInitiated) {
                  // Pending visible events whose delivery failed during the outage are drained now, not after their back-off.
                  runtimeAuthRecoveryScheduler.drainPendingVisibleEventsAfterServerReconnect();
                  void runtimeAuthRecoveryScheduler.wakeArmedPoolWaitsAfterServerReconnect().then((woken) => {
                    if (woken.length > 0) {
                      logger.debug('[DAEMON RUN] Woke runtime-auth recoveries after the server connection returned', { sessionIds: woken });
                    }
                  }).catch((error) => {
                    logger.warn('[DAEMON RUN] Failed to wake runtime-auth recoveries after the server connection returned; they keep their durable timer', {
                      error: serializeAxiosErrorForLog(error),
                    });
                  });
                }
                void daemonConnectivityCoordinator!.applyState(state).catch((error) => {
                  logger.warn('[DAEMON RUN] Failed to apply daemon connectivity state', error);
                });
              });

              // Daemon-owned metadata, K5 CLI update facts included: published on every (re)connect
              // and whenever an update attempt records its end (a failure before activation, or a
              // manual daemon the update did not restart) — a restarted daemon publishes on connect.
              cliUpdateMetadataPublisher?.stop();
              cliUpdateMetadataPublisher = createCliUpdateMetadataPublisher({
                updateMachineMetadata: async (handler) => await connectedApiMachine.updateMachineMetadata(handler),
                fallbackMetadata: () => (machine.metadata ?? {}) as Partial<MachineMetadata>,
                preferredHost,
                readFacts: readCliUpdateFactsForThisCli,
                onError: (message, error) => logger.warn(message, error),
              });
              cliUpdateMetadataPublisher.watch({
                channel: configuration.publicReleaseRing,
                processEnv: { ...process.env, HAPPIER_HOME_DIR: configuration.happyHomeDir },
              });
              const publishDaemonMetadata = cliUpdateMetadataPublisher.publish;
              const recoverBootSessions = async (): Promise<void> => {
                const ready = () => daemonServerWorkOnline && !shutdownInitiated && !isDaemonShutdownRequested();
                const remaining = await rebootRecovery.drain(async (entry, current, alreadyRunning) => {
                  const isCurrent = () => current() && !stopSessionInFlightBySessionId.has(entry.sessionId);
                  return await resumeRebootRunner({
                    entry, credentials, machineId, current: isCurrent,
                    alreadyRunning,
                    spawn: options => spawnSession(options, undefined, {
                      isCurrent, trackReplacement: () => {},
                    }),
                    resolveSpawn: async nonce => daemonSpawnAttemptRegistry.resolve(nonce),
                    present: async () => Boolean(await getActiveRegisteredRunner(entry.sessionId)) && isCurrent(),
                  });
                }, ready).catch(error => {
                  logger.infoFile('[DAEMON RUN] Recovery persistence failed, retrying', { error });
                  return true;
                });
                if (remaining && ready()) {
                  clearTimeout(rebootRetry);
                  rebootRetry = setTimeout(() => void recoverBootSessions(), 60_000);
                  rebootRetry.unref();
                }
              };
              connectedApiMachine.connect({
                takeover: takeoverRequested,
                onConnect: async () => {
                  if (shutdownInitiated) return;

                  wakePendingRestarts();
                  await sessionMachineControlRecovery.reconcilePending();
                  void recoverBootSessions();

                  await recoverPendingSessionActivations({
                    token: credentials.token,
                    activate: activateExactPendingSession,
                  }).catch((error) => {
                    logger.warn('[DAEMON RUN] Pending session activation reconnect scan failed; durable custody retained', {
                      error: serializeAxiosErrorForLog(error),
                    });
                  });

                  // FIX-1a (incident Jun-11 H-A): keep the account-settings snapshot fresh on
                  // (re)connect. Cheap no-op when a scope-matching snapshot is already active;
                  // populates it when the startup warm-up failed (e.g. started offline).
                  // A reconnect supersedes any Settings refresh backoff from the outage.
                  resetAccountSettingsRefreshBackoff();
                  await warmActiveAccountSettingsSnapshotBestEffort({ credentials });
                  await providerAccountSettings.refresh().catch((error) => {
                    logger.warn('[DAEMON RUN] Failed to apply provider account settings on reconnect', error);
                  });
                  // Startup steps the server could not complete before it answered.
                  await serverConnectedStartupSteps.onServerConnected();

                  if (automationWorker) {
                    await automationWorker.refreshAssignments().catch((error) => {
                      logger.warn('[DAEMON RUN] Failed to refresh automation assignments on machine reconnect', error);
                    });
                  }

                  // Keep machine metadata fresh without clobbering user-provided fields (e.g. displayName)
                  // on every (re)connect — a no-op write when nothing changed.
                  await publishDaemonMetadata().catch((error) => {
                    logger.warn('[DAEMON RUN] Failed to refresh machine metadata on reconnect', error);
                  });
                },
                onOwnershipConflict: () => {
                  logger.warn('[DAEMON RUN] Machine server ownership conflict detected; shutting down');
                  requestShutdown('happier-app');
                },
                onMachineReplaced: () => {
                  logger.warn('[DAEMON RUN] Machine identity was replaced on the server; shutting down');
                  requestShutdown('happier-app');
                },
                onContentKeyChanged: () => {
                  logger.warn('[DAEMON RUN] Machine content key changed; shutting down. Restart the daemon to load the current machine.');
                  requestShutdown('happier-app');
                },
              });

              void publishStartupOrphanedSessionEnds(connectedApiMachine).catch((error) => {
                logger.warn('[DAEMON RUN] Failed to stage orphaned startup session exits', {
                  error: serializeAxiosErrorForLog(error),
                });
              });
              void superviseStartupDisconnectedTerminalHosts(connectedApiMachine);
            } else {
              logger.warn('[DAEMON RUN] Diagnostic gate enabled: machine sync disabled');
            }

            return;
          } catch (error) {
            if (!shouldRetryMachineRegistrationError(error)) {
              logger.warn('[DAEMON RUN] Machine registration rejected (non-retryable); giving up', {
                ...(isMachineContentPublicKeyMismatchError(error) ? { reason: error.reason } : {}),
                ...(serializeAxiosErrorForLog(error) as any),
              });
              return;
            }

            attempts += 1;
            if (machineRegistrationMaxAttempts > 0 && attempts >= machineRegistrationMaxAttempts) {
              logger.warn('[DAEMON RUN] Machine registration failed too many times; giving up', {
                attempt: attempts,
              });
              return;
            }

            const retryDelayMs = Math.min(
              machineRegistrationRetryEffectiveMaxDelayMs,
              computeRestartDelayMs({
                attempt: attempts,
                baseDelayMs: machineRegistrationRetryBaseDelayMs,
                maxDelayMs: machineRegistrationRetryEffectiveMaxDelayMs,
                jitterMs: machineRegistrationRetryJitterMs,
                random: () => Math.random(),
              }),
            );

            // IMPORTANT: Do not log raw Axios errors here; they can contain bearer tokens.
            logger.warn(
              '[DAEMON RUN] Machine registration unavailable; retrying',
              {
                attempt: attempts,
                retryDelayMs,
                error: serializeAxiosErrorForLog(error),
              },
            );

            if (shutdownInitiated) {
              return;
            }

            const sleepResult = await sleepMsOrShutdown(retryDelayMs, resolvesWhenShutdownRequested);
            if (sleepResult === 'shutdown') {
              return;
            }
          }
        }
      })();

    // Every 60 seconds:
    // 1. Prune stale sessions
    // 2. Check if daemon needs update
    // 3. If outdated, restart with latest version
    // 4. Write heartbeat
    const restartOnStaleVersionAndHeartbeat = startDaemonHeartbeatLoop({
      pidToTrackedSession,
      spawnResourceCleanupByPid,
      sessionAttachCleanupByPid,
      getApiMachineForSessions: () => apiMachineForSessions,
      onChildExited,
      onTrackedSessionHealthy: async (tracked) => {
        await superviseTrackedOptionalTerminalPresentation({
          tracked, happyHomeDir: configuration.happyHomeDir,
          isCurrent: () => pidToTrackedSession.get(tracked.pid) === tracked
            && !shutdownInitiated && typeof tracked.stopRequestedAtMs !== 'number'
            && tracked.reportMarkerCustody?.retiring !== true,
          loadTerminalHostAdapters,
          probeSessionServiceability: probeSessionRunnerServiceability,
          retireExactTerminalControlServiceability: retireTerminalControlServiceabilityForAttachment,
        });
      },
      controlPort,
      fileState,
      currentCliVersion: configuration.currentCliVersion,
      requestShutdown,
      isShuttingDown: () => shutdownInitiated || daemonLockHandle === null,
      requestSelfRestart: async (selfRestartParams) =>
        await requestDaemonSelfRestartWithLockHandoff({
          getCurrentDaemonLockHandle: () => daemonLockHandle,
          setCurrentDaemonLockHandle: (lockHandle) => {
            daemonLockHandle = lockHandle;
          },
          releaseDaemonLock,
          acquireDaemonLock: () => acquireDaemonLock(5, 200),
          requestShutdown,
          selfRestartParams,
        }),
    });

            // Setup signal handlers
                const cleanupAndShutdown = async (source: 'happier-app' | 'happier-cli' | 'os-signal' | 'exception', errorMessage?: string) => {
          shutdownInitiated = true;
          clearTimeout(rebootRetry);
          claudeRefreshRestart.stop();
          connectedServiceQuotaActivationAbort.abort();
          eventLoopStallMonitor.stop();
          wakePendingRestarts();
          connectedServiceTurnDeferralQueue.cancelAll('daemon_shutdown');
          // Lane F: stop exposing turn-in-flight state once the queue is torn down so a tearing-down
          // daemon never reports a stale in-flight turn to the managed-server release path.
          setOpenCodeConnectedServiceInFlightTurnProvider(null);
          // Stop runtime-auth recovery timers so live-daemon recovery work cannot fire a
          // switch/restart into a tearing-down daemon. Daemon restart intentionally drops these
          // in-memory recovery intents.
          disconnectRuntimeAuthRecoveryWakes?.();
          runtimeAuthRecoveryScheduler?.dispose();
          temporaryThrottleRecoveryScheduler.dispose();
          const exitCode = getDaemonShutdownExitCode(source);
          const shutdownWatchdog = setTimeout(async () => {
            logger.debug(`[DAEMON RUN] Shutdown timed out, forcing exit with code ${exitCode}`);
            await new Promise((resolve) => setTimeout(resolve, 100));
            process.exit(exitCode);
          }, getDaemonShutdownWatchdogTimeoutMs());
          shutdownWatchdog.unref?.();

          logger.debug(`[DAEMON RUN] Starting proper cleanup (source: ${source}, errorMessage: ${errorMessage})...`);

          // Clear health check interval
          if (restartOnStaleVersionAndHeartbeat) {
            clearInterval(restartOnStaleVersionAndHeartbeat);
        logger.debug('[DAEMON RUN] Health check interval cleared');
      }

      // Clear daemon.state.json early in shutdown so callers observing "stop" don't race a later
      // heartbeat tick or long tail cleanup work (and to satisfy daemon stop integration tests).
      try {
        const didClearOwnedDaemonState = await clearDaemonState({
          expectedOwner: {
            pid: fileState.pid,
            startedAt: fileState.startedAt,
          },
        });
        if (didClearOwnedDaemonState) {
          publishedDaemonStateOwner = null;
        }
        logger.debug(
          didClearOwnedDaemonState
            ? '[DAEMON RUN] Daemon state file removed'
            : '[DAEMON RUN] Daemon state file preserved because shutdown no longer owns the publication',
        );
      } catch (error) {
        logger.debug('[DAEMON RUN] Error cleaning up daemon metadata', error);
      }
      try {
        await beforeShutdown();
      } catch (error) {
        logger.warn('[DAEMON RUN] Before-shutdown work failed during cleanup', serializeAxiosErrorForLog(error));
      }
      if (connectedServiceRefreshLoopHandle) {
        connectedServiceRefreshLoopHandle.stop();
        connectedServiceRefreshLoopHandle = null;
      }
      perSessionAssignmentRuntime.stop();
      if (connectedServiceQuotasLoopHandle) {
        await connectedServiceQuotasLoopHandle.stop();
        connectedServiceQuotasLoopHandle = null;
      }
      if (connectedServiceMaterializedHomeCleanupLoopHandle) {
        connectedServiceMaterializedHomeCleanupLoopHandle.stop();
        connectedServiceMaterializedHomeCleanupLoopHandle = null;
      }
      if (logRetentionLoopHandle) {
        logRetentionLoopHandle.stop();
        logRetentionLoopHandle = null;
      }
      connectedServiceQuotaRuntime?.dispose();
      connectedServiceQuotaRuntime = null;
      connectedServiceQuotasCoordinator = null;
      providerAccountSettings.stop();
      localServerStormCleanup?.();
      localServerStormCleanup = null;
      connectedServiceRuntimeRegistrationCleanup();
      providerAccountUsagePersistence.dispose();

      if (apiMachine) {
        machineConnectionStateCleanup?.();
        machineConnectionStateCleanup = null;
          const daemonStateUpdateTimeoutMs = resolvePositiveIntEnv(
            process.env.HAPPIER_DAEMON_SHUTDOWN_STATE_UPDATE_TIMEOUT_MS,
            250,
            { min: 50, max: 30_000 },
          );

          await publishShutdownStateBestEffort({
            apiMachine,
            source,
            timeoutMs: daemonStateUpdateTimeoutMs,
            warn: (message, error) => {
              if (error !== undefined) {
                logger.warn(message, error);
                return;
              }
              logger.warn(message);
            },
          });
      }
      if (automationWorker) {
        automationWorker.stop();
      }
      cliUpdateMetadataPublisher?.stop();
      if (memoryWorker) {
        memoryWorker.stop();
      }

      // Best-effort cleanup for provider-managed background processes (e.g. shared OpenCode server).
      // Important: do not tear down shared provider background processes while session runners are still
      // tracked by this daemon. Runner admission precedes durable marker persistence, so a tracked
      // startup runner may not yet appear in the managed-server custody scan. Some harnesses also
      // stop the daemon while externally-started sessions remain live.
      if (pidToTrackedSession.size === 0) {
        try {
          const { stopSharedManagedOpenCodeServerFromEnvBestEffort, resolveManagedOpenCodeDaemonOwnerIdFromState } = await import('@/backends/opencode/server/sharedManagedServer');
          await stopSharedManagedOpenCodeServerFromEnvBestEffort({
            daemonInstanceId: resolveManagedOpenCodeDaemonOwnerIdFromState(fileState, configuration.activeServerId),
          });
        } catch {
          logger.warn('[DAEMON RUN] Provider-managed server cleanup failed during shutdown');
        }
      }

      await stopDirectPeerServer();
      await stopControlServer();
          await stopCaffeinate();
          if (daemonLockHandle) {
            await releaseDaemonLock(daemonLockHandle);
          }

          logger.debug('[DAEMON RUN] Cleanup completed, exiting process');
          clearTimeout(shutdownWatchdog);
          process.exit(exitCode);
        };

    logger.debug('[DAEMON RUN] Daemon started successfully, waiting for shutdown request');

    // Connected-service restarts the previous daemon recorded but did not complete (it stopped before
    // the turn ended) are requested again; each runs at its runner's turn boundary.
    const resumedConnectedServiceRestarts = resumeDeferredConnectedServiceRestarts({
      intents: startupReattachResult.connectedServiceRestartIntents,
      trackedSessions: getCurrentChildren(),
      turnDeferralQueue: connectedServiceTurnDeferralQueue,
      requestRestart: async ({ sessionId, tracked }) => {
        const target = resolveResumedConnectedServiceRestartTarget(tracked.spawnOptions?.connectedServices);
        // K5:gated_restart via credential or resumed turn deferral
        return await requestConnectedServiceRestartWithDeferral({
          sessionId,
          tracked,
          source: 'automatic',
          policy: 'defer_until_turn_boundary',
          target,
          restartSignalDelayMs: CONNECTED_SERVICE_RESUMED_RESTART_SIGNAL_DELAY_MS,
          restartDiagnostic: {
            trigger: 'automatic_group_switch',
            sessionId,
            agentId: resolveTrackedSessionCatalogAgentId(tracked),
            serviceId: target.serviceId,
            profileId: target.profileId,
            groupId: target.groupId,
            generation: null,
            reason: 'resumed_after_daemon_restart',
          },
          transcriptEventOwner: 'restart_signal',
          onSignalFailureLogMessage: '[DAEMON RUN] Failed to restart a session for a connected-service restart resumed after daemon restart',
        });
      },
      onRestartFailed: ({ sessionId, pid, error }) => {
        logger.warn('[DAEMON RUN] Resumed connected-service restart failed', {
          sessionId,
          pid,
          error: error instanceof Error ? error.message : String(error),
        });
      },
    });
    if (resumedConnectedServiceRestarts.length > 0) {
      logger.warn('[DAEMON RUN] Resumed connected-service restarts recorded before daemon restart', {
        outcomes: resumedConnectedServiceRestarts,
      });
    }

    // Wait for shutdown request
    const shutdownRequest = await resolvesWhenShutdownRequested;
    await cleanupAndShutdown(shutdownRequest.source, shutdownRequest.errorMessage);
  } catch (error) {
    if (daemonLockHandle) {
      if (publishedDaemonStateOwner) {
        try {
          await clearDaemonState({
            expectedOwner: publishedDaemonStateOwner,
          });
          publishedDaemonStateOwner = null;
        } catch {
          // The process is terminating; lock release must still run so a later daemon can recover.
        }
      }
      try {
        await releaseDaemonLock(daemonLockHandle);
      } catch {
        // ignore
      }
    }
    if (error instanceof DaemonOwnershipConflictError) {
      process.exit(resolveDaemonOwnershipConflictExitCode(startupSource, error.owner));
    }
    if (error instanceof DaemonStartupConflictError) {
      process.exit(1);
    }
    // IMPORTANT: Do not log raw Axios errors here; they can contain bearer tokens.
    logger.debug('[DAEMON RUN][FATAL] Failed somewhere unexpectedly - exiting with code 1', serializeAxiosErrorForLog(error));
    process.exit(1);
  }
}
