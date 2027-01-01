import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ConnectedServiceAuthGroupPolicyV1Schema, V2SessionRecordSchema, type ConnectedServiceBindingsV1, type ConnectedServiceId } from '@happier-dev/protocol';

import { surfacePrimarySessionRuntimeIssue } from '@/agent/runtime/session/errors/surfacePrimarySessionRuntimeIssue';
import { ConnectedServiceRuntimeRegistry } from '../runtimeRegistry/registry';
import { classifyClaudeConnectedServiceRuntimeAuthFailure } from '@/backends/claude/connectedServices/classifyClaudeConnectedServiceRuntimeAuthFailure';
import { resumeInactiveRuntimeAuthSession } from './resumeInactiveRuntimeAuthSession';
import { createRegisteredRuntimeAuthFailureSourceResolver } from './registeredRuntimeAuthFailureSourceResolver';
import { resolveRuntimeAuthFailureSourceProfile } from './resolveRuntimeAuthFailureSourceProfile';
import { classifyCodexConnectedServiceAuthFailure } from '@/backends/codex/connectedServices/classifyCodexConnectedServiceAuthFailure';
import { classifyAgyRuntimeFailure } from '@/backends/agy/connectedServices/classifyAgyRuntimeFailure';
import {
  resolveConnectedServiceContinuationInterruptionForSwitch,
  resolveContinuationResumePromptMode,
} from '@/daemon/startDaemon';
import type { Credentials } from '@/persistence';
import type { TrackedSession } from '@/daemon/types';

import { HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY, type ConnectedServiceChildSelection } from '../connectedServiceChildEnvironment';
import { createConnectedServiceMemberHoldStore } from '../accountGroups/holds/connectedServiceMemberHolds';
import { buildObservedFailureMemberRuntimeState } from '../accountGroups/memberRuntimeState';
import { PerSessionAssignmentLedger } from '../accountGroups/perSession/PerSessionAssignmentLedger';
import { PerSessionFailoverCoordinator, PerSessionFailoverDaemonState } from '../accountGroups/perSession/PerSessionFailoverCoordinator';
import { readPerSessionSessionBinding } from '../accountGroups/perSession/readPerSessionSessionBinding';
import { normalizeConnectedServiceAuthGroupPolicy } from '../accountGroups/switching/buildConnectedServiceAuthGroupSwitchState';
import type { ConnectedServiceAuthGroupSwitchState } from '../accountGroups/switching/pipeline/switchPipeline';
import { USAGE_LIMIT_CONTINUATION_RESUME_PROMPT } from '../continuation/continuationResumePrompt';
import { createConnectedServiceContinuationHandler } from '../continuation/createConnectedServiceContinuationMessageDispatcher';
import type { ConnectedServiceRuntimeAuthApplyCapability } from '../credentials/lifecycleTypes';
import { switchSessionConnectedServiceAuth } from '../sessionAuthSwitch/switchSessionConnectedServiceAuth';
import {
  ConnectedServiceSessionAuthSwitchLockRegistry,
  createConnectedServiceSessionAuthSwitchCore,
} from './connectedServiceSessionAuthSwitchCore';
import { createRuntimeAuthFailureReportIntake } from '@/daemon/controlServer';
import { createDaemonRuntimeAuthReportOutbox, resetRuntimeAuthFailureReportOutboxDrainSchedulerForTests } from './reportOutbox/runtimeAuthFailureReportOutboxDrainScheduler';
import { resolveRuntimeAuthFailureReportOutboxDelivery } from './reportOutbox/resolveRuntimeAuthFailureReportOutboxDelivery';
import { enqueueRuntimeAuthFailureReportOutboxItem, drainRuntimeAuthFailureReportOutboxItems, readRuntimeAuthFailureReportOutboxItems } from './reportOutbox/runtimeAuthFailureReportOutbox';
import { RuntimeAuthRecoveryScheduler } from './RuntimeAuthRecoveryScheduler';
import { authorizeConnectedServiceRuntimeAuthFailureSource, handleConnectedServiceRuntimeAuthFailureForSession } from './handleConnectedServiceRuntimeAuthFailureForSession';
import { attributeMemberHomeFailure, withPerSessionMemberHomeReport } from './markPerSessionMemberHomeFailureReport';
import type { ConnectedServiceRuntimeFailureClassification } from './types';

/**
 * After a failure-driven per-session failover, the session is told to go on: the daemon queues the
 * usage-limit continuation prompt on the session, on its new member, as an ordinary Pending entry that
 * yields to any user message already queued (`continuation_if_no_queued_user_input`).
 *
 * Composed as the daemon composes it (startDaemon.ts, the runtime-auth failure handler): the runner's
 * member-home report, the real intake, the real per-session coordinator, decision and ledger with
 * holds and spent members, the daemon's per-session apply mapping onto the real switch FSM, and the
 * daemon's continuation handler with its own resume-prompt and interruption resolution. Only the
 * Happier server (session lookup and the Pending queue) and the provider process are synthetic.
 *
 * An automatic per-session application persists the new member and returns `metadata_updated`
 * (`spawn_next_turn`); the recovery owner (the intake) then restarts the runner and queues the
 * continuation itself. It does not go through the continuation-application correlation, which only
 * the shared generation consumer settles, so the daemon's unwrapped per-session apply loses nothing.
 */
const transport = vi.hoisted(() => ({
  fetchSessionById: vi.fn(),
  enqueuePendingQueueV2MessageViaHttp: vi.fn(),
  callSessionRpc: vi.fn(),
}));
vi.mock('@/session/transport/http/sessionsHttp', () => ({ fetchSessionById: transport.fetchSessionById, fetchSessionByIdCompat: transport.fetchSessionById }));
vi.mock('@/api/session/pendingQueueV2Transport', () => ({ enqueuePendingQueueV2MessageViaHttp: transport.enqueuePendingQueueV2MessageViaHttp }));
vi.mock('@/session/transport/rpc/sessionRpc', () => ({ callSessionRpc: transport.callSessionRpc }));

const credentials: Credentials = { token: 'token', encryption: { type: 'legacy', secret: new Uint8Array(32) } };
const CREDENTIAL_REVISION = 'csr_aaaaaaaaaaaaaaaaaaaaaa';
const NOW = 7_000_000;
const FAILED_AT_MS = NOW - 2_000;
const ARMED_AT_MS = NOW - 1_000;
const SPENT_UNTIL_MS = NOW + 6 * 24 * 60 * 60 * 1000;
const FAILED_TURN_ID = 'failed-turn';
/** The session whose member failed, and a session of the same group that did not fail. */
const FAILED_SESSION_ID = 'c123456789012345678901234';
const BYSTANDER_SESSION_ID = 'c999999999999999999999999';
/** Draws across the whole unit interval: no draw may land on the spent or the held member. */
const DRAW_SAMPLES = [0, 0.25, 0.5, 0.75, 0.999];

type Provider = Readonly<{
  label: string;
  serviceId: ConnectedServiceId;
  groupId: string;
  agentId: 'codex' | 'claude' | 'agy';
  /** What the provider's runner classifies on its member home, before the shared member-home marking. */
  observe: (profileId: string) => ConnectedServiceRuntimeFailureClassification;
}>;

const CODEX: Provider = {
  label: 'Codex',
  serviceId: 'openai-codex',
  groupId: 'codex-all',
  agentId: 'codex',
  observe: (profileId) => {
    const classification = classifyCodexConnectedServiceAuthFailure({
      providerErrorPath: true,
      error: { codexErrorInfo: 'usageLimitExceeded', message: 'You have hit your usage limit.' },
      serviceId: 'openai-codex',
      profileId,
      groupId: null,
      sourceAccountIdentity: { providerAccountId: `acct-${profileId}`, accountLabel: null, credentialRevision: CREDENTIAL_REVISION },
    });
    if (!classification) throw new Error('expected a Codex usage-limit classification');
    return classification;
  },
};

const CLAUDE: Provider = {
  label: 'Claude',
  serviceId: 'claude-subscription',
  groupId: 'pool',
  agentId: 'claude',
  observe: (profileId) => {
    const classification = classifyClaudeConnectedServiceRuntimeAuthFailure({
      selection: { kind: 'profile', serviceId: 'claude-subscription', profileId, credentialRevision: CREDENTIAL_REVISION },
      details: { v: 1, resetAtMs: null, retryAfterMs: null, quotaScope: 'account', recoverability: 'wait',
        planType: null, overage: null, action: null, utilization: 100, limitCategory: 'usage_limit', connectedService: null },
    });
    if (!classification) throw new Error('expected a Claude usage-limit classification');
    return classification;
  },
};

/** Antigravity: the runner's own classifier, on the exact diagnostic the agy CLI prints at its quota. */
const AGY: Provider = {
  label: 'Antigravity',
  serviceId: 'antigravity',
  groupId: 'all',
  agentId: 'agy',
  observe: (profileId) => {
    const classification = classifyAgyRuntimeFailure({
      target: { agentId: 'agy' },
      error: 'Individual quota reached.',
      selection: { kind: 'profile', serviceId: 'antigravity', profileId, credentialRevision: CREDENTIAL_REVISION },
    });
    if (!classification) throw new Error('expected an Antigravity usage-limit classification');
    return classification;
  },
};

type Deferred = Readonly<{ promise: Promise<void>; resolve: () => void }>;

function deferred(): Deferred {
  let resolve: () => void = () => { throw new Error('deferred resolved before construction'); };
  const promise = new Promise<void>((settle) => { resolve = settle; });
  return { promise, resolve };
}

/** The recovery owner's restart of the runner: `begun` when it is requested, `completed` when the test says. */
type RestartControl = Readonly<{ begun: Deferred; completed: Deferred }>;

/** A restart that completes as soon as it is requested. */
function immediateRestart(): RestartControl {
  const completed = deferred();
  completed.resolve();
  return { begun: deferred(), completed };
}

type PendingEntry = Readonly<{ localId: string; text: string; continuation: boolean }>;

/** The Happier server's Pending queue: a continuation is admitted only while no user message is queued. */
function serveSession(sessionId: string, connectedServices: unknown, queuedBefore: readonly PendingEntry[], lastRuntimeIssue: Awaited<ReturnType<typeof surfacePrimarySessionRuntimeIssue>>) {
  const pending: PendingEntry[] = [...queuedBefore];
  const continuationRequests: string[] = [];
  const rawSession = V2SessionRecordSchema.parse({
    id: sessionId, seq: 1, createdAt: 0, updatedAt: FAILED_AT_MS, active: true, activeAt: FAILED_AT_MS,
    encryptionMode: 'plain', metadata: JSON.stringify({ connectedServices }), metadataVersion: 1,
    agentState: null, agentStateVersion: 0, dataEncryptionKey: null,
    lastRuntimeIssue, latestTurnId: FAILED_TURN_ID, latestTurnStatus: 'failed', latestTurnStatusObservedAt: FAILED_AT_MS,
  });
  transport.fetchSessionById.mockImplementation(async () => rawSession);
  transport.callSessionRpc.mockResolvedValue({ ok: true });
  transport.enqueuePendingQueueV2MessageViaHttp.mockImplementation(async ({ body }: {
    body: { localId: string; deliveryMode?: string; content: { v: { content: { text: string } } } };
  }) => {
    const continuation = body.deliveryMode === 'continuation_if_no_queued_user_input';
    if (continuation) continuationRequests.push(body.localId);
    // Pending owns replay deduplication: a local id it already holds is not written again.
    if (pending.some((entry) => entry.localId === body.localId)) {
      return { didWrite: false, terminal: false, suppressed: false };
    }
    if (continuation && pending.some((entry) => !entry.continuation)) {
      return { didWrite: false, terminal: false, suppressed: true };
    }
    pending.push({ localId: body.localId, text: body.content.v.content.text, continuation });
    return { didWrite: true, terminal: false, suppressed: false };
  });
  return { pending, continuationRequests, rawSession };
}

const directories: string[] = [];

async function failOver(provider: Provider, options: Readonly<{
  queuedBefore: readonly PendingEntry[];
  uniformSample: number;
  restart: RestartControl;
  registered?: string;
  failedCredential?: 'removed' | 'rotated';
  legacy?: boolean;
  exited?: 'marked' | 'unmarked' | 'nonexact' | 'persisted';
  replaced?: boolean;
  unmarkedReport?: boolean;
  registrationSessionId?: string;
  registrationGroupId?: string;
}>) {
  const { serviceId, groupId } = provider;
  const sessionId = FAILED_SESSION_ID;
  const dir = await mkdtemp(join(tmpdir(), 'per-session-failover-continuation-'));
  directories.push(dir);
  const policy = ConnectedServiceAuthGroupPolicyV1Schema.parse({
    v: 1, strategy: 'per_session_softmax', autoSwitch: true, recoveryMode: 'switch_then_resume',
  });
  // a: the failing member. b: spent until its provider reset. c: held by an operator. d: the only
  // member a failover may draw. c carries the best score, so only the hold keeps it out.
  const includeAlias = provider === CODEX ? options.failedCredential !== 'removed' : options.registered && !options.failedCredential;
  const profiles = includeAlias ? ['a', 'alias', 'b', 'c', 'd'] : ['a', 'b', 'c', 'd'];
  const group: any = {
    v: 1, serviceId, groupId, displayName: null, activeProfileId: 'a', generation: 1, runtimeStateRevision: 0, state: { v: 1 },
    policy,
    members: profiles.map((profileId, index) => ({
      v: 1, serviceId, groupId, profileId, enabled: true, priority: index, state: { v: 1 }, createdAt: index, updatedAt: index,
    })),
    createdAt: 1, updatedAt: 1,
  };
  const holds = createConnectedServiceMemberHoldStore({ filePath: join(dir, 'holds.json') });
  await holds.set({ serviceId, profileId: 'c', reason: 'operator hold', source: 'test', heldAtMs: NOW - 1, lifetime: { kind: 'until_released' } });
  const scored = (score: number) => ({ quotaSnapshot: { capturedAtMs: NOW - 1, effectiveRemainingPercent: score } });
  const spent = buildObservedFailureMemberRuntimeState({
    existing: null, policy, reason: 'usage_limit', limitCategory: 'usage_limit',
    retryAtMs: SPENT_UNTIL_MS, providerResetsAtMs: SPENT_UNTIL_MS, planType: 'pro', observedAtMs: NOW - 5_000,
  });
  const memberStatesByProfileId = new Map<string, unknown>([['a', scored(60)], ['alias', scored(100)], ['b', spent], ['c', scored(95)], ['d', scored(40)]]);

  const member = { assignment: 'per_session', profileId: options.registered ?? 'a', decisionId: 'spawn-a', reason: 'initial_sampled', appliedAtMs: 1 } as const;
  const connectedServices = { v: 1, bindingsByServiceId: { [serviceId]: { source: 'connected', selection: 'group', groupId, member } } };
  const launchSelection: ConnectedServiceChildSelection = {
    kind: 'profile', serviceId, profileId: 'a', credentialRevision: CREDENTIAL_REVISION,
  };
  const tracked = {
    startedBy: 'daemon', pid: 4242, happySessionId: sessionId, vendorResumeId: 'native-fixture', activeTurnId: FAILED_TURN_ID,
    spawnOptions: {
      existingSessionId: sessionId, resume: 'native-fixture', directory: dir,
      backendTarget: { kind: 'builtInAgent', agentId: provider.agentId },
      connectedServices,
      environmentVariables: { [HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY]: JSON.stringify([launchSelection]) },
    },
  } as unknown as TrackedSession;
  // Another session of the same group, served by member d, listed beside the failed one.
  const bystanderMember = { assignment: 'per_session', profileId: 'd', decisionId: 'spawn-d', reason: 'initial_sampled', appliedAtMs: 1 } as const;
  const bystanderConnectedServices = {
    v: 1, bindingsByServiceId: { [serviceId]: { source: 'connected', selection: 'group', groupId, member: bystanderMember } },
  };
  const bystander = {
    startedBy: 'daemon', pid: 4343, happySessionId: BYSTANDER_SESSION_ID, vendorResumeId: 'native-bystander', activeTurnId: 'bystander-turn',
    spawnOptions: {
      existingSessionId: BYSTANDER_SESSION_ID, resume: 'native-bystander', directory: dir,
      backendTarget: { kind: 'builtInAgent', agentId: provider.agentId },
      connectedServices: bystanderConnectedServices,
      environmentVariables: { [HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY]: JSON.stringify([{ ...launchSelection, profileId: 'd' }]) },
    },
  } as unknown as TrackedSession;
  const session = { getMetadataSnapshot: () => ({ connectedServices }) };
  const env = { [HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY]: JSON.stringify([launchSelection]) };
  const registry = new ConnectedServiceRuntimeRegistry();
  const durable: TrackedSession = {
    startedBy: 'daemon', happySessionId: sessionId, pid: 0, reattachedFromDiskMarker: true,
    vendorResumeId: 'native-fixture', spawnOptions: { ...tracked.spawnOptions!, environmentVariables: undefined },
  };
  const recoverySession = options.exited ? durable : tracked;
  const children = () => options.exited ? [bystander] : [tracked, bystander];
  const resolveDurableSessionForRuntimeAuthRecovery = async () => options.exited ? durable : null;
  const registration = options.exited ? durable : registry.registerTarget({
    sessionId: options.registrationSessionId ?? sessionId, pid: tracked.pid, agentId: provider.agentId,
    connectedServiceSelectionsEnv: env,
    connectedServicesBindingsRaw: { v: 1, bindingsByServiceId: {
      [serviceId]: { ...connectedServices.bindingsByServiceId[serviceId], groupId: options.registrationGroupId ?? groupId },
    } },
  });
  // Older runners surfaced the provider error before marking the daemon report.
  const observed = provider.observe('a');
  const published = options.legacy ? observed : attributeMemberHomeFailure(session, env, observed);
  const records: Parameters<typeof serveSession>[3][] = [];
  await surfacePrimarySessionRuntimeIssue({
    provider: provider.agentId, cause: 'status_error', error: { runtimeAuthClassification: published }, occurredAt: FAILED_AT_MS,
    recordIssue: record => { records.push(record.lastRuntimeIssue ?? null); },
  });
  expect(records).toEqual([expect.objectContaining({ usageLimit: expect.objectContaining({
    connectedService: { serviceId, profileId: 'a', groupId: options.legacy ? null : groupId },
  }) })]);
  const server = serveSession(sessionId, connectedServices, options.queuedBefore, records[0]!);
  if (options.exited) {
    server.rawSession.active = false;
    server.rawSession.metadata = JSON.stringify({ path: dir, flavor: provider.agentId, machineId: 'machine-1', connectedServices });
  }
  const report = options.exited === 'nonexact' ? { ...observed, credentialRevision: null }
    : options.unmarkedReport || options.exited === 'unmarked' ? observed : withPerSessionMemberHomeReport({ session, launchSelection, classification: published });
  const accountId = (profileId: string) => {
    if (profileId === 'a' && options.failedCredential) return options.failedCredential === 'removed' ? null : 'acct-new';
    return profileId === 'alias' ? 'acct-a' : `acct-${profileId}`;
  };
  const effects: string[] = [];
  const persisted: Array<Readonly<{ sessionId: string; bindings: ConnectedServiceBindingsV1 }>> = [];

  const ledger = new PerSessionAssignmentLedger(join(dir, 'ledger.json'));
  const core = createConnectedServiceSessionAuthSwitchCore({ locks: new ConnectedServiceSessionAuthSwitchLockRegistry() });
  const api: any = {
    getConnectedServiceAuthGroup: async () => group,
    readConnectedServiceCredentialHealth: async () => ({ kind: 'found', status: 'connected', health: null }),
  };
  const coordinator = new PerSessionFailoverCoordinator({
    loadGroup: async () => group,
    resolveProviderAccountId: async (_serviceId, profileId) => accountId(profileId),
    buildState: async () => ({
      serviceId, groupId, activeProfileId: 'a', generation: 1, runtimeStateRevision: 0,
      lastSwitchAt: null, lastSwitchReason: null,
      policy: normalizeConnectedServiceAuthGroupPolicy(policy),
      members: profiles.map((profileId, index) => ({ profileId, priority: index, createdAtMs: index, enabled: true })),
      memberStatesByProfileId,
      memberHolds: await holds.readForService(serviceId),
    }) as unknown as ConnectedServiceAuthGroupSwitchState,
    recordFailure: async () => {},
    switchSharedGroup: async () => { throw new Error('unexpected shared switch'); },
    // The daemon's binding read (startDaemon.ts, readSessionBinding).
    readSessionBinding: ({ serviceId: bindingServiceId, groupId: bindingGroupId }) => (
      readPerSessionSessionBinding(recoverySession, bindingServiceId, bindingGroupId)
    ),
    // The daemon's per-session apply argument mapping (switchReason automatic_runtime_failure,
    // the session's own binding) onto the real switch FSM.
    applyAssignment: async (assignment) => await switchSessionConnectedServiceAuth({
      core,
      getChildren: () => [recoverySession, bystander],
      api,
      switchReason: 'automatic_runtime_failure',
      groupSwitchTriggerReason: assignment.reason,
      executionPolicy: { allowRestartResume: true, allowContinuation: true, source: 'runtime' },
      postSwitchVerificationMode: { kind: 'disabled_for_test_only', reason: 'no vendor child in this fixture' },
      resolveContinuity: async () => ({ mode: 'restart_rematerialize' }),
      restartSession: async () => { effects.push('restart'); },
      persistSessionBindings: async ({ sessionId: persistedSessionId, normalizedBindings }: Readonly<{ sessionId: string; normalizedBindings: ConnectedServiceBindingsV1 }>) => {
        effects.push('persist');
        persisted.push({ sessionId: persistedSessionId, bindings: normalizedBindings });
        if (options.exited) server.rawSession.metadata = JSON.stringify({
          path: dir, flavor: provider.agentId, machineId: 'machine-1', connectedServices: normalizedBindings,
        });
      },
      hotApply: async () => ({ ok: true }),
      registerHotApplyTargets: () => {},
      emitSessionEvent: () => {},
      emitFromProfileIdByServiceId: new Map([[serviceId, assignment.fromProfileId]]),
      request: { sessionId: assignment.sessionId, agentId: provider.agentId, bindings: { v: 1, bindingsByServiceId: { [serviceId]: assignment.binding } } },
    } as any),
    ledger,
    daemonState: new PerSessionFailoverDaemonState(),
    releaseUnappliedDecision: async (decisionId) => { await ledger.remove(decisionId); },
    ownerMachineId: 'machine-1',
    reservationApi: null,
    nowMs: () => NOW,
    deadlineMs: 30_000,
    quotaFreshnessMs: 300_000,
    uniformSample: () => options.uniformSample,
  });

  // The daemon's continuation handler for this failure (startDaemon.ts, continueAfterRuntimeAuthSwitch).
  const interruptedOriginId = `runtime-auth-attempt:${sessionId}`;
  const resumePromptMode = await resolveContinuationResumePromptMode({
    explicit: undefined, readAccountSettings: () => null, loadGroupPolicy: () => group.policy,
  });
  const continueAfterRuntimeAuthSwitch = createConnectedServiceContinuationHandler({
    credentials,
    interruptedOriginId,
    resumePromptMode,
    customResumePrompt: null,
    serviceId, recoveryKind: 'usage_limit',
    runtimeAuthRecovery: { groupId, registration, armedAtMs: ARMED_AT_MS, isCurrent: () => true, readActiveTurnId: () => options.exited ? null : FAILED_TURN_ID },
    resolveInterruption: ({ sessionId: continuedSessionId, action, switchReason }) =>
      resolveConnectedServiceContinuationInterruptionForSwitch({
        sessionId: continuedSessionId,
        interruptedSessionId: sessionId,
        action,
        switchReason,
        failureDriven: true,
      }),
  });
  const continuationTargets: unknown[] = [];

  const resolveProviderQualifiedRuntimeAuthFailureSource = ({ classification }: { classification: ConnectedServiceRuntimeFailureClassification }) =>
    resolveRuntimeAuthFailureSourceProfile({
      classification,
      getGroupMembers: async () => group.members,
      resolveProviderAccountIdentity: async profileId => {
        const providerAccountId = accountId(profileId);
        return providerAccountId ? { providerAccountId } : null;
      },
    });
  // The recovery owner as the daemon runs it; called again for a replay of the same failure (the
  // durable scheduler retrying the same recovery intent, or a duplicate report of the same failure).
  const runtimeAuthApply: ConnectedServiceRuntimeAuthApplyCapability = provider === CODEX && options.exited
    ? { directLiveHotAuth: {
        supportsInTurnApply: true, requiresExactRuntimeIdentity: true, refreshSelectionResync: 'required',
        authMode: { kind: 'external_token_injection', surface: 'codex_chatgpt_auth_tokens' },
      } }
    : { directLiveHotAuth: 'unsupported' };
  const registeredSource = options.exited ? createRegisteredRuntimeAuthFailureSourceResolver({
    getTargetBySessionId: id => registry.getBySessionId(id),
    registerTrackedSession: () => { throw new Error('inactive sessions must not register a live runner'); },
    resolveAccountDefaultBindings: async () => null,
    isGroupMember: async (service, pool, profile) => service === serviceId && pool === groupId && profiles.includes(profile),
    onBindingRestorationFailed: () => {},
  }) : () => ({
    status: 'bound' as const,
    binding: { serviceId, groupId, profileId: options.registered ?? 'a', generation: null,
      credentialRevision: options.registered ? 'csr_bbbbbbbbbbbbbbbbbbbbbb' : CREDENTIAL_REVISION },
    perSessionMemberHome: true,
  });
  const recover = (classification: ConnectedServiceRuntimeFailureClassification = report) => handleConnectedServiceRuntimeAuthFailureForSession({
    getChildren: children, resolveDurableSessionForRuntimeAuthRecovery,
    sessionId,
    switchesThisTurn: 0,
    classification,
    recoveryInvocationSource: options.registered ? 'scheduler_retry' : 'daemon_report',
    resolveRegisteredRuntimeAuthFailureSource: registeredSource, resolveProviderQualifiedRuntimeAuthFailureSource,
    runtimeAuthApply,
    switchCoordinator: coordinator,
    restartSession: async (source: TrackedSession, switchedProfileId?: string) => {
      if (source.pid === 0) {
        await resumeInactiveRuntimeAuthSession({
          credentials, machineId: 'machine-1', sessionId, serviceId, groupId, profileId: switchedProfileId,
          isCurrent: () => true, settleRacingSessionSpawns: async () => {},
          getRegistration: () => registry.getBySessionId(sessionId),
          spawnSession: async options => {
            expect(options.existingSessionId).toBe(sessionId);
            expect(options.connectedServices).toMatchObject({
              bindingsByServiceId: { [serviceId]: {
                groupId, [persisted.length ? 'materializedAssignment' : 'member']: { profileId: 'd' },
              } },
            });
            effects.push('spawn');
            server.rawSession.active = true;
            return { type: 'success', sessionId };
          },
        });
        return;
      }
      effects.push('outer-restart-begun');
      options.restart.begun.resolve();
      await options.restart.completed.promise;
      effects.push('outer-restart-completed');
    },
    continueAfterRuntimeAuthSwitch: async (value: Parameters<typeof continueAfterRuntimeAuthSwitch>[0] & Readonly<{ target?: unknown }>) => {
      continuationTargets.push(value.target);
      await continueAfterRuntimeAuthSwitch(value);
    },
    emitSessionEvent: () => {},
  } as any);
  const scheduled = async () => {
    const scheduler = new RuntimeAuthRecoveryScheduler({
      nowMs: () => NOW, recover: ({ classification }) => recover(classification),
    });
    try {
      let attached = !options.legacy || options.replaced === true;
      const sessionIntake = createRuntimeAuthFailureReportIntake({
        getRegistration: id => options.exited ? durable : attached ? registry.getBySessionId(id) : null,
        authorizeConnectedServiceRuntimeAuthFailure: input => authorizeConnectedServiceRuntimeAuthFailureSource({
          ...input, reportingPid: input.reportingPid ?? null,
          getChildren: () => attached ? children() : [bystander],
          resolveDurableSessionForRuntimeAuthRecovery, runtimeAuthApply,
          resolveRegisteredRuntimeAuthFailureSource: registeredSource, resolveProviderQualifiedRuntimeAuthFailureSource,
        }),
        handleConnectedServiceRuntimeAuthFailure: async () => { throw new Error('unexpected in-band switch'); },
        runtimeAuthRecoveryScheduler: scheduler,
      });
      const reportId = 'runtime-auth-report:member-home-switch';
      if (options.legacy) {
        const outboxDir = await mkdtemp(join(dir, 'outbox-'));
        const { intake, drainAtStartup } = createDaemonRuntimeAuthReportOutbox(
          sessionIntake, (_id, pid) => !children().some(child => child.pid === pid), outboxDir,
        );
        if (!options.unmarkedReport) {
          expect(await drainAtStartup()).toEqual({ delivered: 0, dropped: 0, retried: 0 });
        }
        const pending = Array.from({ length: options.unmarkedReport ? 1 : 10 }, (_, index) => {
          const reportKey = `runtime-auth-failure-report:v1:legacy-member-home-${index}`;
          const fileId = `report-${createHash('sha256').update(reportKey).digest('base64url').slice(0, 32)}`;
          return {
            schemaVersion: 1, fileId, reportId: `${reportId}-${index}`, reportKey, sessionId, classification: report,
            switchesThisTurn: 0, attemptCount: 1, createdAtMs: FAILED_AT_MS + index, updatedAtMs: FAILED_AT_MS + index,
          };
        });
        const writeCopies = () => Promise.all(pending.map(item =>
          writeFile(join(outboxDir, `${item.fileId}.json`), JSON.stringify(item))));
        if (options.exited === 'persisted' || options.replaced) {
          const staged = await enqueueRuntimeAuthFailureReportOutboxItem({
            outboxDir, report: { sessionId, classification: report, switchesThisTurn: 0 },
          });
          if (staged.status !== 'enqueued') throw new Error('report missing');
          const file = join(outboxDir, staged.item.fileId + '.json');
          // A substituted PID cannot transfer custody of the persisted failure.
          await writeFile(file, JSON.stringify({ ...staged.item, reportingPid: process.pid + 1 }));
          expect(await drainAtStartup()).toEqual({ delivered: 0, dropped: 0, retried: 1 });
          expect(scheduler.readForSession(sessionId)).toEqual([]);
          await writeFile(file, JSON.stringify(staged.item));
          expect(await drainAtStartup()).toEqual({ delivered: 1, dropped: 0, retried: 0 });
        } else {
          await writeCopies();
          vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
          if (options.unmarkedReport) {
            expect(await drainAtStartup()).toEqual({ delivered: 0, dropped: 0, retried: 1 });
          }
          attached = !options.exited;
          // d62e4968 (0.2.28), 1507e761 (0.2.29) and ac99957d share the same
          // delivery callback, response classifier and removal loop. Their client
          // supplies process.pid even when another runner wrote this file.
          const foreignStarted = deferred();
          const ownerStarted = deferred();
          const legacyDrain = (reportingPid: number, concurrent = false) => drainRuntimeAuthFailureReportOutboxItems({
            outboxDir, limit: 8, nowMs: () => NOW,
            deliver: async item => {
              if (concurrent) {
                const foreign = reportingPid === bystander.pid;
                (foreign ? foreignStarted : ownerStarted).resolve();
                await (foreign ? ownerStarted : foreignStarted).promise;
              }
              const response = await intake({
                reportingPid, reportId: item.reportId, sessionId: item.sessionId,
                switchesThisTurn: item.switchesThisTurn,
                ...(item.resumePromptMode ? { resumePromptMode: item.resumePromptMode } : {}),
                classification: item.classification,
              });
              // daemonPost wraps a non-2xx body under response.
              const envelope = response.ok ? response : { errorCode: response.errorCode, response };
              return { status: resolveRuntimeAuthFailureReportOutboxDelivery({ expectedReportId: item.reportId, response: envelope }) };
            },
          });
          const retry = { delivered: 0, dropped: 0, retried: Math.min(8, pending.length) };
          expect(await legacyDrain(bystander.pid)).toEqual(retry);
          expect(await readRuntimeAuthFailureReportOutboxItems({ outboxDir })).toHaveLength(pending.length);
          expect(scheduler.readForSession(sessionId)).toEqual([]);
          if (!options.unmarkedReport) {
            // No owner drain or runner wake. The daemon must reach even the
            // reports never submitted by the legacy eight-item pass.
            await vi.advanceTimersByTimeAsync(2000);
            vi.useRealTimers();
            await vi.waitFor(async () => {
              expect(await readRuntimeAuthFailureReportOutboxItems({ outboxDir })).toEqual([]);
            }, { timeout: 1500 });
            expect(scheduler.readForSession(sessionId)).toHaveLength(1);
            // Replay a legacy snapshot after the registration disappeared.
            attached = false;
            await writeCopies();
            expect(await legacyDrain(bystander.pid)).toEqual({ delivered: 8, dropped: 0, retried: 0 });
            expect(await legacyDrain(bystander.pid)).toEqual({ delivered: 2, dropped: 0, retried: 0 });
          } else {
            const [foreign, owner] = await Promise.all([
              legacyDrain(bystander.pid, true), legacyDrain(tracked.pid, true),
            ]);
            expect(foreign).toEqual(retry);
            expect(owner).toEqual({ delivered: 1, dropped: 0, retried: 0 });
          }
        }
        expect(await readRuntimeAuthFailureReportOutboxItems({ outboxDir })).toEqual([]);
      } else {
        expect(await sessionIntake({ sessionId, reportingPid: tracked.pid, reportId, classification: report }))
          .toMatchObject({ ok: true, result: { status: 'recovery_retry_scheduled' } });
      }
      expect(scheduler.readForSession(sessionId)).toMatchObject([{ profileId: 'a', status: 'waiting' }]);
      await scheduler.wake({ sessionId, reason: 'manual' });
      if (options.exited) expect(persisted[0]?.bindings.bindingsByServiceId[serviceId] ?? member)
        .toMatchObject(persisted.length ? { materializedAssignment: { profileId: 'd' } } : { profileId: 'd' });
    } finally {
      if (options.legacy) {
        resetRuntimeAuthFailureReportOutboxDrainSchedulerForTests();
        vi.useRealTimers();
      }
      scheduler.dispose();
    }
  };
  const recovery = options.registered ? scheduled() : recover();
  return { recovery, recover, tracked, effects, persisted, ledger, server, continuationTargets, resumePromptMode };
}

describe.each([CODEX, CLAUDE, AGY])('$label: a usage-limit failure on a per-session member continues on the new member', (provider) => {
  beforeEach(() => {
    vi.resetAllMocks();
  });
  afterEach(async () => {
    vi.resetAllMocks();
    for (const dir of directories.splice(0)) await rm(dir, { recursive: true, force: true });
  });

  it.each(['marked', 'unmarked', 'nonexact', 'persisted', 'replaced'] as const)(
    'delivers and restarts from session custody after reporter exit (%s)', async state => {
      const run = await failOver(provider, {
        legacy: true, registered: 'a', queuedBefore: [], uniformSample: 0, restart: immediateRestart(),
        ...(state === 'replaced' ? { replaced: true } : { exited: state }),
      });
      await run.recovery;
      if (state === 'replaced') expect(run.effects).toContain('outer-restart-completed');
      else expect(run.effects).toEqual(['persist', 'spawn']);
      expect(run.server.pending).toEqual([expect.objectContaining({ text: USAGE_LIMIT_CONTINUATION_RESUME_PROMPT })]);
    },
  );

  it.each([
    ['removed', 'd'], ['removed', 'a'], ['rotated', 'd'], ['rotated', 'a'],
  ] as const)('continues a legacy failure with credential %s and registered member %s', async (failedCredential, registered) => {
    const run = await failOver(provider, {
      legacy: true, registered, failedCredential, queuedBefore: [], uniformSample: 0, restart: immediateRestart(),
    });
    await run.recovery;
    expect(run.continuationTargets).toEqual([expect.objectContaining({ profileId: 'd' })]);
    expect(run.persisted).toHaveLength(registered === 'd' ? 0 : 1);
    expect(run.server.pending).toHaveLength(1);
  });

  it.each(['d', 'a'])('recovers after credential removal and runner exit with registered member %s', async registered => {
    const run = await failOver(provider, {
      legacy: true, exited: 'marked', registered, failedCredential: 'removed',
      queuedBefore: [], uniformSample: 0, restart: immediateRestart(),
    });
    await run.recovery;
    expect(run.effects).toEqual(registered === 'd' ? ['spawn'] : ['persist', 'spawn']);
    expect(run.server.pending).toHaveLength(1);
  });

  it('starts the eligible persisted successor when the reporter exited after a switch', async () => {
    const run = await failOver(provider, {
      legacy: true, exited: 'marked', registered: 'd', queuedBefore: [], uniformSample: 0, restart: immediateRestart(),
    });
    await run.recovery;
    expect(run.effects).toEqual(['spawn']);
    expect(run.server.pending).toHaveLength(1);
  });

  it.each([false, true])('continues a legacy failed turn using the registered pool (unmarked report %s)', async unmarkedReport => {
    const run = await failOver(provider, { legacy: true, unmarkedReport, registered: 'a', queuedBefore: [], uniformSample: 0, restart: immediateRestart() });
    await run.recovery;
    expect(run.server.pending).toEqual([expect.objectContaining({ text: USAGE_LIMIT_CONTINUATION_RESUME_PROMPT })]);
  });

  it.each([{ registrationSessionId: BYSTANDER_SESSION_ID }, { registrationGroupId: 'unrelated' }])(
    'cannot borrow a different registration for a legacy failure (%j)', async mismatch => {
      const run = await failOver(provider, { ...mismatch, legacy: true, queuedBefore: [], uniformSample: 0, restart: immediateRestart() });
      await expect(run.recovery).rejects.toMatchObject({ code: 'connected_service_continuation_failure_superseded' });
      expect(run.server.pending).toEqual([]);
    },
  );

  it.each(['a', 'alias', 'b', 'c', 'd'])('resumes the scheduled stale report only on an eligible different account (registered %s)', async (registered) => {
    const run = await failOver(provider, { registered, queuedBefore: [], uniformSample: 0, restart: immediateRestart() });
    await run.recovery;
    expect(run.continuationTargets).toEqual([expect.objectContaining({ profileId: 'd' })]);
    expect(run.server.pending).toHaveLength(1);
    expect(run.persisted).toHaveLength(registered === 'd' ? 0 : 1);
  });

  it.each(DRAW_SAMPLES)('fails over past the spent and the held member and queues the continuation on the session (draw sample %s)', async (uniformSample) => {
    const run = await failOver(provider, { queuedBefore: [], uniformSample, restart: immediateRestart() });
    const result = await run.recovery;
    expect(result).toMatchObject({ status: 'switch_attempted', result: { status: 'switched', activeProfileId: 'd' } });
    expect(run.ledger.list().map((entry) => entry.proposal.profileId)).toEqual(['d']);
    // What the switch FSM persisted for the session: its applied member stays a until the runner adopts
    // the new target, and the target it persisted is d.
    expect(run.persisted).toHaveLength(1);
    // Written for the failed session, never for the other session of the group.
    expect(run.persisted[0]!.sessionId).toBe(FAILED_SESSION_ID);
    expect(run.persisted.map((write) => write.sessionId)).not.toContain(BYSTANDER_SESSION_ID);
    const persistedBinding = run.persisted[0]!.bindings.bindingsByServiceId[provider.serviceId];
    expect(persistedBinding).toMatchObject({
      source: 'connected', selection: 'group', groupId: provider.groupId,
      member: { assignment: 'per_session', profileId: 'a' },
      materializedAssignment: { profileId: 'd', fromProfileId: 'a' },
    });
    // The new member is persisted, then the recovery owner restarts the runner onto it.
    expect(run.effects).toEqual(['persist', 'outer-restart-begun', 'outer-restart-completed']);
    expect(run.continuationTargets).toEqual([{ serviceId: provider.serviceId, groupId: provider.groupId, profileId: 'd', generation: 1 }]);
    expect(run.resumePromptMode).toBe('standard');
    expect(run.server.continuationRequests).toHaveLength(1);
    expect(run.server.pending).toEqual([
      { localId: run.server.continuationRequests[0], text: USAGE_LIMIT_CONTINUATION_RESUME_PROMPT, continuation: true },
    ]);
  });

  it('queues the continuation only after the restart onto the new member has completed', async () => {
    const restart: RestartControl = { begun: deferred(), completed: deferred() };
    const run = await failOver(provider, { queuedBefore: [], uniformSample: 0, restart });
    let recoverySettled = false;
    const recovery = run.recovery.finally(() => { recoverySettled = true; });
    await restart.begun.promise;
    // Let every step that does not wait on the restart run to its end.
    for (let turn = 0; turn < 50; turn += 1) await new Promise<void>((resolve) => { setImmediate(resolve); });
    expect(run.effects).toEqual(['persist', 'outer-restart-begun']);
    expect(recoverySettled).toBe(false);
    expect(run.continuationTargets).toEqual([]);
    expect(transport.enqueuePendingQueueV2MessageViaHttp).not.toHaveBeenCalled();
    expect(run.server.pending).toEqual([]);

    restart.completed.resolve();
    await recovery;
    expect(run.effects).toEqual(['persist', 'outer-restart-begun', 'outer-restart-completed']);
    expect(transport.enqueuePendingQueueV2MessageViaHttp).toHaveBeenCalledTimes(1);
    expect(run.server.continuationRequests).toHaveLength(1);
    expect(run.server.pending).toEqual([
      { localId: run.server.continuationRequests[0], text: USAGE_LIMIT_CONTINUATION_RESUME_PROMPT, continuation: true },
    ]);
  });

  it('leaves a user message queued before the continuation to win: no continuation is queued', async () => {
    const userMessage = { localId: 'user-message-1', text: 'Actually, do this instead.', continuation: false };
    const run = await failOver(provider, { queuedBefore: [userMessage], uniformSample: 0, restart: immediateRestart() });
    expect(await run.recovery).toMatchObject({ status: 'switch_attempted', result: { status: 'switched', activeProfileId: 'd' } });
    // The continuation was offered once, as continuation_if_no_queued_user_input, and refused.
    expect(run.server.continuationRequests).toHaveLength(1);
    expect(run.server.pending).toEqual([userMessage]);
  });

  it('a replay after the restart onto the new member continues under the same identity: one continuation in Pending', async () => {
    const run = await failOver(provider, { queuedBefore: [], uniformSample: 0, restart: immediateRestart() });
    expect(await run.recovery).toMatchObject({ status: 'switch_attempted', result: { status: 'switched', activeProfileId: 'd' } });
    expect(run.server.continuationRequests).toHaveLength(1);
    launchReplacementRunner(run);

    // The same recovery replayed (the durable scheduler retrying it, or a duplicate report).
    const replayed = await run.recover();
    expect(replayed).toMatchObject({
      status: 'switch_attempted', result: { status: 'switched', activeProfileId: 'd', mode: 'restart_resume' },
    });
    // No second restart, no second draw.
    expect(run.effects).toEqual(['persist', 'outer-restart-begun', 'outer-restart-completed']);
    expect(run.ledger.list().map((entry) => entry.proposal.profileId)).toEqual(['d']);
    // Offered again under the identity recorded before the first offer; Pending holds it once.
    expect(run.server.continuationRequests).toHaveLength(2);
    expect(new Set(run.server.continuationRequests).size).toBe(1);
    expect(run.server.pending).toEqual([
      { localId: run.server.continuationRequests[0], text: USAGE_LIMIT_CONTINUATION_RESUME_PROMPT, continuation: true },
    ]);
  });

  it('a continuation lost after the restart is delivered by the replay, exactly once', async () => {
    const run = await failOver(provider, { queuedBefore: [], uniformSample: 0, restart: immediateRestart() });
    // The first offer does not reach Pending (the daemon died, or the write failed): the recovery
    // owner fails and its durable intent is retried.
    transport.enqueuePendingQueueV2MessageViaHttp.mockRejectedValueOnce(new Error('pending write lost'));
    await expect(run.recovery).rejects.toThrow();
    expect(run.server.pending).toEqual([]);
    expect(run.effects).toEqual(['persist', 'outer-restart-begun', 'outer-restart-completed']);
    launchReplacementRunner(run);

    const replayed = await run.recover();
    expect(replayed).toMatchObject({
      status: 'switch_attempted', result: { status: 'switched', activeProfileId: 'd', mode: 'restart_resume' },
    });
    expect(run.effects).toEqual(['persist', 'outer-restart-begun', 'outer-restart-completed']);
    expect(run.server.pending).toEqual([
      { localId: expect.any(String), text: USAGE_LIMIT_CONTINUATION_RESUME_PROMPT, continuation: true },
    ]);
    // The same identity both times: a replay never makes a second continuation.
    expect(new Set([...run.server.continuationRequests, run.server.pending[0]!.localId]).size).toBe(1);
  });
});

/**
 * The recovery owner's restart has launched the replacement runner on the persisted bindings: its
 * spawn site records the launched bindings (the effect owner's readback the per-session replay
 * reads to tell a performed restart from one still to request).
 */
function launchReplacementRunner(run: Awaited<ReturnType<typeof failOver>>): void {
  const persisted = run.persisted.at(-1);
  if (!persisted) throw new Error('expected the switch to have persisted the new member');
  const tracked = run.tracked as unknown as { spawnOptions: Record<string, unknown>; launchedConnectedServices?: unknown };
  tracked.spawnOptions = { ...tracked.spawnOptions, connectedServices: persisted.bindings };
  tracked.launchedConnectedServices = persisted.bindings;
}
