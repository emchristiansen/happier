import { createRequire } from 'node:module';
import { randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest';
import { encodeBase64, encrypt } from '@/api/encryption';
import * as processInstanceBoundary from '@happier-dev/cli-common/processInstance';
import type { Metadata } from '@/api/types';
import { access, mkdir, mkdtemp, readdir, readFile, rm, unlink, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { EventEmitter } from 'node:events';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import psList from 'ps-list';

import { createHttpStatusError } from '@/api/client/httpStatusError';
import { ensureMachineRegistered } from '@/api/machine/ensureMachineRegistered';
import {
  materializeNextPendingQueueV2MessageViaHttp,
  readPendingQueueV2ActivationEligibilityFromServer,
} from '@/api/session/pendingQueueV2Transport';
import { resolveConnectedServiceSwitchContinuity } from '@/backends/catalog';
import { SPAWN_SESSION_ERROR_CODES } from '@/rpc/handlers/registerSessionHandlers';
import { fetchSessionByIdCompat, fetchSessionsPage } from '@/session/transport/http/sessionsHttp';
import { callSessionRpc } from '@/session/transport/rpc/sessionRpc';
import { resolveSessionTransportContext } from '@/session/services/resolveSessionTransportContext';
import { createDeferred } from '@/testkit/async/deferred';
import { createSessionRecordFixture } from '@/testkit/backends/sessionFixtures';
import {
  HAPPIER_SESSION_CONNECTED_SERVICES_BINDINGS_ENV_KEY,
  parseSessionConnectedServicesBindingsJson,
} from '@/agent/runtime/sessionConnectedServicesBindingsEnv';
import { waitForSessionWebhook } from './spawn/waitForSessionWebhook';
import { readPendingFirstInputFromEnv } from './spawn/pendingFirstInput';
import type { ConnectedServicesMaterializationDiagnostic } from './connectedServices/materialize/providerMaterializerTypes';
import { ConnectedServiceSpawnAuthGroupAuthorityError } from './connectedServices/resolveConnectedServiceAuthForSpawn';
import { accountSettingsParse, isConnectedServiceUxDiagnosticSpawnErrorDetail } from '@happier-dev/protocol';
import { UsageLimitRecoveryScheduler } from './connectedServices/usageLimitRecovery/UsageLimitRecoveryScheduler';
import { RuntimeAuthRecoveryScheduler } from './connectedServices/runtimeAuth/RuntimeAuthRecoveryScheduler';
import {
  ConnectedServiceSessionAuthSwitchAcquisitionError,
  ConnectedServiceSessionAuthSwitchLockRegistry,
} from './connectedServices/runtimeAuth/connectedServiceSessionAuthSwitchCore';
import { TemporaryThrottleRecoveryScheduler } from './connectedServices/temporaryThrottle/TemporaryThrottleRecoveryScheduler';
import { handleConnectedServiceRuntimeAuthFailure } from './connectedServices/runtimeAuth/handleConnectedServiceRuntimeAuthFailure';
import { buildRuntimeAuthRecoveryKey } from './connectedServices/runtimeAuth/recoveryKey/runtimeAuthRecoveryKey';
import type { ConnectedServiceRuntimeFailureClassification } from './connectedServices/runtimeAuth/types';
import { withHerdrApi } from '@/integrations/herdr/herdrApi.testkit';
import { withHerdrCoreApi } from '@/integrations/herdrCore/herdrCoreApi.testkit';
import { createProviderCliFixture } from '@/testkit/process/providerCliFixture';
import { createEnvKeyScope } from '@/testkit/env/envScope';
import { parseAndStripTerminalRuntimeFlags } from '@/terminal/runtime/terminalRuntimeFlags';
import type { StopSessionResult } from './sessions/stopSessionContract';
import type { TerminalHostAdapter } from '@/integrations/terminalHost/_types';
import type { TerminalAttachmentInfo } from '@/terminal/attachment/terminalAttachmentInfo';
import {
  HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY,
  type AttachmentBoundClaudeEndpointState,
} from '@/backends/claude/endpointRecovery/claudeEndpointArtifacts';
import {
  resetActiveAccountSettingsSnapshotForTests,
  setActiveAccountSettingsSnapshot,
} from '@/settings/accountSettings/activeAccountSettingsSnapshot';

type ShutdownSource = 'happier-app' | 'happier-cli' | 'os-signal' | 'exception';
type BuildHappyCliSubprocessLaunchSpec = typeof import('@/utils/spawnHappyCLI').buildHappyCliSubprocessLaunchSpec;
type HappyCliSubprocessRuntimeDecision = import('@/utils/spawnHappyCLI').HappyCliSubprocessRuntimeDecision;
type CreateStopSessionInput = Parameters<typeof import('./sessions/stopSession').createStopSession>[0];
type StopSessionOptions = import('./sessions/stopSession').StopSessionOptions;
type CallSessionRpc = typeof callSessionRpc;
type ReadProcessRunState = typeof import('./processRunState').readProcessRunState;
type ReadSessionRunnerLockStatus = typeof import('./sessionRunnerLock').readSessionRunnerLockStatus;
type SendSessionMessage = typeof import('@/session/services/sendSessionMessage').sendSessionMessage;

function completeReportedSession(params: Parameters<typeof waitForSessionWebhook>[0], sessionId = 'sess_plain') {
  const completion = actualSessionWebhookOwner.waitForSessionWebhook(params);
  // Simulate receipt at the report transport boundary, retaining the real
  // waiter's key ownership, timeout, promotion and callback failure behavior.
  queueMicrotask(() => params.pidToAwaiter.get(params.pid)?.({ pid: params.pid, startedBy: 'daemon', happySessionId: sessionId }));
  return completion;
}

function createRegisteredMachine(machineId: string) {
  return {
    id: machineId,
    encryptionKey: new Uint8Array([1, 2, 3, 4]),
    encryptionVariant: 'legacy' as const,
    metadata: null,
    metadataVersion: 0,
    daemonState: null,
    daemonStateVersion: 0,
  };
}

function setConfiguredAcpCatalogForTest(supportsLoadSession: boolean, enabled = true): void {
  setActiveAccountSettingsSnapshot({
    source: 'network',
    settingsVersion: Date.now(),
    loadedAtMs: Date.now(),
    settingsSecretsReadKeys: [],
    settings: accountSettingsParse({
      acpCatalogSettingsV1: {
        v: 2,
        backends: [{
          id: 'custom-kiro',
          name: 'custom-kiro',
          title: 'Custom Kiro',
          command: 'kiro-cli',
          args: [],
          env: {},
          transportProfile: 'generic',
          capabilities: {
            supportsLoadSession,
            supportsModes: 'unknown',
            supportsModels: 'unknown',
            supportsConfigOptions: 'unknown',
            promptImageSupport: 'unknown',
          },
          createdAt: 1,
          updatedAt: 1,
        }],
      },
      backendEnabledByTargetKey: { 'acpBackend:custom-kiro': enabled },
    }),
  });
}

async function findAvailableLocalPort(excludedPort?: number): Promise<number> {
  for (;;) {
    const server = createServer();
    const port = await new Promise<number>((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', () => {
        const address = server.address();
        if (!address || typeof address === 'string') {
          reject(new Error('Failed to allocate a local endpoint port'));
          return;
        }
        resolve(address.port);
      });
    });
    await new Promise<void>((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
    if (port !== excludedPort) return port;
  }
}

async function createValidClaudeEndpointFixture(
  attachmentId: AttachmentBoundClaudeEndpointState['attachmentId'],
): Promise<Readonly<{
  state: AttachmentBoundClaudeEndpointState;
  cleanup: () => Promise<void>;
}>> {
  const root = await mkdtemp(join(tmpdir(), 'happier-daemon-claude-endpoint-'));
  const hookPluginDir = join(root, 'plugin');
  const hooksDir = join(hookPluginDir, 'hooks');
  const hookSettingsPath = join(root, 'settings.json');
  const hookServerPort = await findAvailableLocalPort();
  const mcpPort = await findAvailableLocalPort(hookServerPort);
  await mkdir(hooksDir, { recursive: true });
  await Promise.all([
    writeFile(join(hookPluginDir, 'permission-hook-secret'), 'permission-secret'),
    writeFile(hookSettingsPath, '{}'),
    writeFile(hookSettingsPath.replace(/\.json$/, '.statusline-secret'), 'statusline-secret'),
    writeFile(join(hooksDir, 'hooks.json'), JSON.stringify({
      hooks: {
        SessionStart: [{
          matcher: '',
          hooks: [{
            type: 'command',
            command: `node session_hook_forwarder.cjs ${hookServerPort}`,
          }],
        }],
      },
    })),
  ]);
  return {
    state: {
      v: 2,
      attachmentId,
      hookServerPort,
      hookPluginDir,
      hookSettingsPath,
      mcpUrl: `http://127.0.0.1:${mcpPort}`,
      mcpPort,
    },
    cleanup: async () => await rm(root, { recursive: true, force: true }),
  };
}

const ORIGINAL_PLATFORM_DESCRIPTOR = Object.getOwnPropertyDescriptor(process, 'platform');
const archiveHttp = vi.hoisted(() => ({
  archivedAt: null as number | null,
  read: null as null | ((id: string) => Promise<unknown>),
  // Served account profile; null keeps that request unconfigured.
  accountProfile: null as null | Record<string, unknown>,
}));

vi.mock('axios', () => ({
  default: {
    interceptors: { response: { use: vi.fn(() => 0), eject: vi.fn() } },
    get: vi.fn(async (url: string) => {
      const parsed = new URL(url);
      if (parsed.origin === 'https://relay.example.invalid' && parsed.pathname === '/v1/account/profile' && archiveHttp.accountProfile) {
        return { status: 200, data: archiveHttp.accountProfile };
      }
      if (parsed.origin !== 'https://relay.example.invalid' || !parsed.pathname.startsWith('/v2/sessions/')) {
        throw new Error(`Unconfigured offline daemon HTTP request: ${url}`);
      }
      const id = decodeURIComponent(parsed.pathname.slice('/v2/sessions/'.length));
      if (archiveHttp.read) return await archiveHttp.read(id);
      return { status: 200, data: { session: createSessionRecordFixture({ id, archivedAt: archiveHttp.archivedAt }) } };
    }),
    isAxiosError: () => false,
  },
}));

async function stubRunnerProcessCensus(agent: 'claude' | 'codex') {
  const childProcessBoundary = await import('node:child_process');
  const actualChildProcessBoundary = await vi.importActual<typeof import('node:child_process')>('node:child_process');
  // Synthetic runner PIDs need matching OS rows, not the shared host's census.
  // Keep the real process classifier, fingerprint checks and snapshot cache.
  vi.spyOn(childProcessBoundary, 'execFileSync').mockImplementation(((file, args, options) => {
    if (file === 'ps' && Array.isArray(args) && args.includes('-p')
      && (args.includes('12345') || args.includes('23456'))) {
      const command = `/test/apps/cli/dist/index.mjs ${agent} --started-by daemon`;
      if (args.includes('stat=,ucomm=,command=')) return `S node ${command}\n`;
      if (args.includes('command=')) return `${command}\n`;
    }
    return actualChildProcessBoundary.execFileSync(file, args, options);
  }) as typeof childProcessBoundary.execFileSync);
}

const { spawnChildProcess } = vi.hoisted(() => ({
  spawnChildProcess: vi.fn(() => ({
    pid: 12345,
    stdout: null,
    stderr: null,
    on: vi.fn(),
    unref: vi.fn(),
  })),
}));

const spawnHappyCliCapture = vi.hoisted(() => ({
  children: [] as Array<{
    pid: number;
    stdout: null;
    stderr: null;
    on: ReturnType<typeof vi.fn>;
    unref: ReturnType<typeof vi.fn>;
  }>,
}));
const resolveConnectedServiceAuthForSpawnMock = vi.hoisted(() => vi.fn(async (): Promise<{
  env: Record<string, string>;
  cleanupOnFailure: (() => void) | null;
  cleanupOnExit: (() => void) | null;
  connectedServicesBindings?: {
    v: 1;
    bindingsByServiceId: Record<string, unknown>;
  };
  perSessionLaunchDecisionIds?: readonly string[];
  diagnostics?: readonly ConnectedServicesMaterializationDiagnostic[];
}> => ({
  env: { CLAUDE_CONFIG_DIR: '/tmp/claude-connected' },
  cleanupOnFailure: null,
  cleanupOnExit: null,
})));
const updateSessionMetadataWithRetryMock = vi.hoisted(() => vi.fn(async (params: {
  rawSession: { metadataVersion?: number };
  updater: (metadata: Record<string, unknown>) => Record<string, unknown>;
}) => ({
  version: (params.rawSession.metadataVersion ?? 0) + 1,
  metadata: params.updater({}),
})));
const pendingMaterializationRpcMocks = vi.hoisted(() => {
  const ctx = { encryptionKey: new Uint8Array([1, 2, 3, 4]), encryptionVariant: 'legacy' as const };
  return {
    ctx,
    callSessionRpc: vi.fn<CallSessionRpc>(async () => ({
      ok: true,
      didMaterialize: false,
      result: { type: 'no_pending' },
    })),
    resolveSessionTransportContext: vi.fn(async () => ({
      ok: true,
      sessionId: 'sess_plain',
      rawSession: {
        id: 'sess_plain',
        active: true,
        encryptionMode: 'plain',
      },
      mode: 'plain' as const,
      ctx,
    })),
  };
});
// Pending admission is the network edge of a continuation. Other daemon paths keep the real sender.
const continuationAdmissionMocks = vi.hoisted(() => ({
  actualSendSessionMessage: null as SendSessionMessage | null,
  sendSessionMessage: vi.fn<SendSessionMessage>(),
}));
const stopSessionMocks = vi.hoisted(() => {
  const stopSession = vi.fn<(_: string, __?: StopSessionOptions) => Promise<StopSessionResult>>(async () => ({ status: 'stopped' }));
  return {
    stopSession,
    createStopSession: vi.fn<(_: CreateStopSessionInput) => typeof stopSession>(() => stopSession),
  };
});
const disconnectedTerminalHostSupervisionMock = vi.hoisted(() => vi.fn(async () => ({
  state: 'recoverable_unservable' as const,
  reason: 'control_descriptor_missing',
})));
const claudeEndpointRecoveryBoundaryMocks = vi.hoisted(() => ({
  readTerminalAttachmentInfo: vi.fn<typeof import('@/terminal/attachment/terminalAttachmentInfo').readTerminalAttachmentInfo>(async () => null),
  removeTerminalAttachmentInfo: vi.fn<typeof import('@/terminal/attachment/terminalAttachmentInfo').removeTerminalAttachmentInfo>(async () => false),
  readClaudeEndpointDescriptor: vi.fn<() => Promise<AttachmentBoundClaudeEndpointState | null>>(async () => null),
  evaluateLiveness: vi.fn<TerminalHostAdapter['evaluateLiveness']>(async () => ({ paneAlive: true, observedAt: 1 })),
  dispose: vi.fn<TerminalHostAdapter['dispose']>(async () => {}),
}));
const sessionRunnerActivityBoundaryMocks = vi.hoisted(() => ({
  readProcessRunState: vi.fn<ReadProcessRunState>(async () => 'dead'),
  readSessionRunnerLockStatus: vi.fn<ReadSessionRunnerLockStatus>(async () => ({ ok: false, reason: 'not_found' })),
}));
const ensureSessionMachineAccessKeyBindingMock = vi.hoisted(() => vi.fn(async () => {}));
const processInstanceBoundaryMocks = vi.hoisted(() => ({
  readProcessInstanceFingerprintSync: vi.fn<(pid: number) => string | null>(),
}));
const herdrSpawnCapture = vi.hoisted(() => ({
  createPane: vi.fn(async (_input: unknown) => ({ paneId: 'pane_1', terminalId: 'terminal_1', workspaceId: 'workspace_1', tabId: 'tab_1' })),
  processInfo: vi.fn(async (_paneId: string) => ({ shellPid: 12345, foregroundProcesses: [] })),
  findPane: vi.fn(async (_terminalId: string) => ({ paneId: 'pane_1', terminalId: 'terminal_1', workspaceId: 'workspace_1', tabId: 'tab_1' })),
  closePane: vi.fn(async (_paneId: string) => undefined),
}));
const zellijSpawnCapture = vi.hoisted(() => ({
  createOrAttachHost: vi.fn(async () => ({
    kind: 'zellij' as const,
    sessionName: 'happier-codex',
    paneId: 'terminal_42',
    socketDir: '/tmp/zellij-test',
    attachMetadata: {
      attachStrategy: 'terminal_host' as const,
      topology: 'shared' as const,
      locality: 'same_machine' as const,
      maxClients: null,
      requiresLocalAttachmentInfo: true,
      liveProbe: 'required' as const,
    },
  })),
  evaluateLiveness: vi.fn(async () => ({ paneAlive: true, panePid: 12346, observedAt: 1 })),
  dispose: vi.fn(async () => undefined),
}));
const agentManagerSpawnCapture = vi.hoisted(() => ({
  createOrAttachHost: vi.fn(async (_opts: Readonly<{ spawnArgv: readonly string[]; spawnEnv: Readonly<Record<string, string>> }>) => ({
    kind: 'agent_manager' as const,
    sessionName: 'am_0123abcd',
    paneId: '@7',
    socketPath: '/tmp/tmux-501/agentmgr',
    terminalId: '0123abcd',
    attachMetadata: {
      attachStrategy: 'terminal_host' as const,
      topology: 'exclusive' as const,
      locality: 'same_machine' as const,
      maxClients: null,
      requiresLocalAttachmentInfo: true,
      liveProbe: 'required' as const,
    },
  })),
  evaluateLiveness: vi.fn(async () => ({ paneAlive: true, panePid: 12347, observedAt: 1 })),
  dispose: vi.fn(async () => undefined),
}));
const harness = vi.hoisted(() => {
  let resolveShutdown: ((value: { source: ShutdownSource; errorMessage?: string }) => void) | null = null;
  let requestShutdownRef: ((source: ShutdownSource, errorMessage?: string) => void) | null = null;
  let spawnSessionRef: ((options: any, hooks?: any) => Promise<any>) | null = null;
  const spawnSessionRegistrationWaiters = new Set<(spawn: NonNullable<typeof spawnSessionRef>) => void>();
  let stopSessionRef: ((sessionId: string) => Promise<import('./sessions/stopSessionContract').StopSessionResult>) | null = null;
  let prepareStopSessionRef: ((child: any) => Promise<void> | void) | null = null;
  let beforeShutdownRef: (() => Promise<void>) | null = null;
  let isShuttingDownRef: (() => boolean) | null = null;
  let turnLifecycleHandlerRef: ((input: {
    sessionId: string;
    event: string;
    terminalStatus?: string;
    turnId?: string;
  }) => Promise<unknown>) | null = null;
  let resolveSpawnSessionByNonceRef: ((spawnNonce: string) => Promise<unknown> | unknown) | null = null;
  let runtimeAuthRecoverySchedulerRef: import('./connectedServices/runtimeAuth/RuntimeAuthRecoveryScheduler').RuntimeAuthRecoveryScheduler | null = null;
  let sessionRunnerStatusHandlerRef: ((input: { sessionId: string }) => Promise<any>) | null = null;
  let pendingSessionActivationHintListenerRef: ((hint: {
    sessionId: string;
    requestId: string;
    pendingVersion: number;
    source: 'changes' | 'live';
  }) => Promise<void> | void) | null = null;

  const createDaemonShutdownController = vi.fn(() => {
    const resolvesWhenShutdownRequested = new Promise<{ source: ShutdownSource; errorMessage?: string }>((resolve) => {
      resolveShutdown = resolve;
    });
    const requestShutdown = (source: ShutdownSource, errorMessage?: string) => {
      resolveShutdown?.({ source, errorMessage });
    };
    requestShutdownRef = requestShutdown;
    return {
      requestShutdown,
      resolvesWhenShutdownRequested,
    };
  });

  const apiMachine = {
    recoverDaemonTerminalSessionMutationJournals: vi.fn(async () => {}),
    enqueueDaemonTerminalExactTurnEnd: vi.fn(async () => {}),
    setRPCHandlers: vi.fn(),
    onUpdate: vi.fn(),
    onAccountSettingsVersionHint: vi.fn(() => () => {}),
    onPendingSessionActivationHint: vi.fn((listener) => {
      pendingSessionActivationHintListenerRef = listener;
      return () => {
        if (pendingSessionActivationHintListenerRef === listener) {
          pendingSessionActivationHintListenerRef = null;
        }
      };
    }),
    onProviderAccountUsageRefreshRequested: vi.fn(() => () => {}),
    onConnectedServicesProjectionChange: vi.fn(() => () => {}),
    onConnectionStateChange: vi.fn(() => () => {}),
    onMachineTransferEnvelope: vi.fn(() => () => {}),
    sendMachineTransferEnvelope: vi.fn(async () => {}),
    connect: vi.fn(),
    updateMachineMetadata: vi.fn(async () => {}),
    updateDaemonState: vi.fn(async () => {}),
    awaitPendingRpcRequests: vi.fn(async () => {}),
    getActiveRpcHandlerExecutions: vi.fn(() => []),
    shutdown: vi.fn(),
  };

  return {
    apiMachine,
    createDaemonShutdownController,
    requestShutdown: (source: ShutdownSource) => requestShutdownRef?.(source),
    setSpawnSession: (fn: (options: any, hooks?: any) => Promise<any>) => {
      spawnSessionRef = fn;
      for (const resolve of spawnSessionRegistrationWaiters) resolve(fn);
      spawnSessionRegistrationWaiters.clear();
    },
    getSpawnSession: () => spawnSessionRef,
    waitForSpawnSessionRegistration: () => new Promise<NonNullable<typeof spawnSessionRef>>((resolve) => {
      if (spawnSessionRef) resolve(spawnSessionRef);
      else spawnSessionRegistrationWaiters.add(resolve);
    }),
    setResolveSpawnSessionByNonce: (fn: (spawnNonce: string) => Promise<unknown> | unknown) => {
      resolveSpawnSessionByNonceRef = fn;
    },
    getResolveSpawnSessionByNonce: () => resolveSpawnSessionByNonceRef,
    setRuntimeAuthRecoveryScheduler: (
      scheduler: import('./connectedServices/runtimeAuth/RuntimeAuthRecoveryScheduler').RuntimeAuthRecoveryScheduler,
    ) => {
      runtimeAuthRecoverySchedulerRef = scheduler;
    },
    getRuntimeAuthRecoveryScheduler: () => runtimeAuthRecoverySchedulerRef,
    setSessionRunnerStatusHandler: (fn: (input: { sessionId: string }) => Promise<any>) => {
      sessionRunnerStatusHandlerRef = fn;
    },
    getSessionRunnerStatusHandler: () => sessionRunnerStatusHandlerRef,
    setStopSession: (fn: (sessionId: string) => Promise<import('./sessions/stopSessionContract').StopSessionResult>) => {
      stopSessionRef = fn;
    },
    getStopSession: () => stopSessionRef,
    setPrepareStopSession: (fn: (child: any) => Promise<void> | void) => {
      prepareStopSessionRef = fn;
    },
    getPrepareStopSession: () => prepareStopSessionRef,
    setBeforeShutdown: (fn: () => Promise<void>) => {
      beforeShutdownRef = fn;
    },
    getBeforeShutdown: () => beforeShutdownRef,
    setIsShuttingDown: (fn: () => boolean) => {
      isShuttingDownRef = fn;
    },
    getIsShuttingDown: () => isShuttingDownRef,
    setTurnLifecycleHandler: (fn: (input: {
      sessionId: string;
      event: string;
      terminalStatus?: string;
    }) => Promise<unknown>) => {
      turnLifecycleHandlerRef = fn;
    },
    getTurnLifecycleHandler: () => turnLifecycleHandlerRef,
    emitPendingSessionActivationHint: async (hint: {
      sessionId: string;
      requestId: string;
      pendingVersion: number;
      source: 'changes' | 'live';
    }) => await pendingSessionActivationHintListenerRef?.(hint),
    resetControlRefs: () => {
      spawnSessionRef = null;
      spawnSessionRegistrationWaiters.clear();
      stopSessionRef = null;
      prepareStopSessionRef = null;
      beforeShutdownRef = null;
      isShuttingDownRef = null;
      turnLifecycleHandlerRef = null;
      resolveSpawnSessionByNonceRef = null;
      runtimeAuthRecoverySchedulerRef = null;
      sessionRunnerStatusHandlerRef = null;
      pendingSessionActivationHintListenerRef = null;
    },
  };
});

async function waitForSpawnSessionRegistration() {
  let spawnSession = harness.getSpawnSession();
  for (let attempt = 0; attempt < 500 && !spawnSession; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 5));
    spawnSession = harness.getSpawnSession();
  }
  if (!spawnSession) {
    throw new Error('Expected spawnSession to be registered');
  }
  return spawnSession;
}

vi.mock('@/api/api', () => ({
  ApiClient: {
    create: vi.fn(async () => ({
      machineSyncClient: () => harness.apiMachine,
    })),
  },
  isMachineContentPublicKeyMismatchError: vi.fn(() => false),
}));

vi.mock('node:child_process', async (importOriginal) => {
  const actual = await importOriginal<typeof import('node:child_process')>();
  return {
    ...actual,
    spawn: spawnChildProcess,
  };
});

vi.mock('ps-list', async (importOriginal) => {
  const actual = await importOriginal<typeof import('ps-list')>();
  return { ...actual, default: vi.fn(actual.default) };
});

vi.mock('@/api/machine/ensureMachineRegistered', () => ({
  ensureMachineRegistered: vi.fn(async ({ machineId }: { machineId: string }) => ({
    machineId,
    didRotateMachineId: false,
    machine: createRegisteredMachine(machineId),
  })),
}));

vi.mock('@/api/session/ensureSessionMachineAccessKeyBinding', () => ({
  ensureSessionMachineAccessKeyBinding: ensureSessionMachineAccessKeyBindingMock,
}));

vi.mock('@/ui/logger', () => ({
  logger: {
    debug: vi.fn(),
    debugLargeJson: vi.fn(),
    info: vi.fn(),
    infoFile: vi.fn(),
    warn: vi.fn(),
    warnFile: vi.fn(),
    logFilePath: '/tmp/happier-daemon.log',
  },
}));

vi.mock('@/ui/auth', () => ({
  authAndSetupMachineIfNeeded: vi.fn(async () => ({
    credentials: {
      token: 'token-daemon',
      encryption: { type: 'dataKey', publicKey: new Uint8Array(32).fill(1), machineKey: new Uint8Array(32).fill(2) },
    },
    machineId: 'machine-1',
  })),
}));

vi.mock('@/configuration', () => ({
  configuration: {
    privateKeyFile: join(tmpdir(), 'f1-daemon-key'),
    happyHomeDir: join(tmpdir(), 'f1-daemon-home'),
    activeServerDir: join(tmpdir(), 'f1-daemon-home/servers/active'),
    daemonStateFile: join(tmpdir(), 'f1-daemon-home/servers/active/daemon.state.json'),
    activeServerId: 'test-server',
    apiServerUrl: 'https://relay.example.invalid',
    currentCliVersion: '0.0.0-test',
    installationIdentityFile: join(tmpdir(), 'f1-daemon-home/installation-identity.json'),
    publicReleaseRing: 'stable',
    serverUrl: 'https://relay.example.invalid',
    webappUrl: 'https://relay.example.invalid',
    daemonSpawnExistingSessionWaitForExitMs: 5_000,
    daemonSpawnExistingSessionWaitForExitPollIntervalMs: 50,
    daemonReattachCatchUpConcurrency: 4,
    daemonStopSessionWaitForExitMs: 15_000,
    daemonStopSessionWaitForExitPollIntervalMs: 100,
    claudeUnifiedTerminalHostActionTimeoutMs: 15_000,
  },
}));

vi.mock('@/integrations/herdr/runtimeBinary', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/integrations/herdr/runtimeBinary')>();
  return { ...actual, resolveHerdrRuntimeBinary: vi.fn(actual.resolveHerdrRuntimeBinary) };
});

vi.mock('@/integrations/herdr/client', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/integrations/herdr/client')>();
  return { ...actual, createHerdrClient: vi.fn(actual.createHerdrClient) };
});

vi.mock('@/integrations/caffeinate', () => ({
  startCaffeinate: vi.fn(() => false),
  stopCaffeinate: vi.fn(async () => {}),
}));

vi.mock('@/ui/doctor', () => ({
  getEnvironmentInfo: vi.fn(() => ({})),
}));

function spawnHappyCliBoundary(argv: string[], _opts?: unknown) {
  const child = {
    pid: 12345,
    stdout: null,
    stderr: null,
    on: vi.fn(),
    unref: vi.fn(),
  };
  spawnHappyCliCapture.children.push(child);
  return child;
}
const spawnHappyCLI = vi.hoisted(() => vi.fn((...args: Parameters<typeof spawnHappyCliBoundary>) => spawnHappyCliBoundary(...args)));
const resolveHappyCliSubprocessRuntimeDecision = vi.hoisted(() =>
  vi.fn<() => HappyCliSubprocessRuntimeDecision | null>(() => null),
);

const sessionRespawnManagerCapture = vi.hoisted(() => {
  const capture = {
    instances: [] as Array<{
      markStopRequested: ReturnType<typeof vi.fn>;
      clearStopRequested: ReturnType<typeof vi.fn>;
      handleUnexpectedExit: ReturnType<typeof vi.fn>;
      __params: {
        enabled: boolean;
        spawnSession: (options: import('@/rpc/handlers/registerSessionHandlers').SpawnSessionOptions, admission: import('./processSupervision/sessionRunnerRespawn').SessionRunnerRespawnAdmission) => Promise<unknown>;
        resolveRespawnOptions?: import('./processSupervision/sessionRunnerRespawn').SessionRunnerRespawnOptionsResolver;
        onRespawnSuccess?: (input: { sessionId: string; previousPid: number; result: unknown }) => void;
        onRespawnTerminal?: (input: {
          sessionId: string;
          previousPid: number;
          reason: string;
          detail?: string;
        }) => void;
      };
    }>,
    createSessionRunnerRespawnManager: vi.fn((params: {
      enabled: boolean;
      spawnSession: (options: import('@/rpc/handlers/registerSessionHandlers').SpawnSessionOptions, admission: import('./processSupervision/sessionRunnerRespawn').SessionRunnerRespawnAdmission) => Promise<unknown>;
      resolveRespawnOptions?: import('./processSupervision/sessionRunnerRespawn').SessionRunnerRespawnOptionsResolver;
      onRespawnSuccess?: (input: { sessionId: string; previousPid: number; result: unknown }) => void;
      onRespawnTerminal?: (input: {
        sessionId: string;
        previousPid: number;
        reason: string;
        detail?: string;
      }) => void;
    }) => {
      const clearStopRequested = vi.fn();
      const manager = {
        markStopRequested: vi.fn(),
        clearStopRequested,
        prepareExplicitResumeAdmission: (sessionId: string) => () => clearStopRequested(sessionId),
        transferReplacement: vi.fn(),
        handleUnexpectedExit: vi.fn(),
        __params: params,
      };
      capture.instances.push(manager);
      return manager;
    }),
  };
  return capture;
});
const sessionRegistryCapture = vi.hoisted(() => ({
  clearSessionMarkerConnectedServiceRestartIntent: vi.fn(async (_pid: number) => {}),
  refreshSessionMarkerRespawn: vi.fn(async () => {}),
  removeSessionMarker: vi.fn(async (_pid: number) => {}),
  writeSessionMarker: vi.fn<typeof import('./sessionRegistry').writeSessionMarker>(async () => {}),
}));
const acceptedMarkerBoundary = vi.hoisted(() => ({
  beforeCommit: null as ((target: unknown) => Promise<void>) | null,
  afterCommit: null as ((target: unknown) => Promise<void>) | null,
}));
// Gate only the atomic filesystem commit; marker serialization and webhook owners stay real.
vi.mock('node:fs/promises', async (importOriginal) => {
  const actual = await importOriginal<typeof import('node:fs/promises')>();
  return { ...actual, rename: async (...args: Parameters<typeof actual.rename>) => {
    await acceptedMarkerBoundary.beforeCommit?.(args[1]);
    const result = await actual.rename(...args);
    await acceptedMarkerBoundary.afterCommit?.(args[1]);
    return result;
  } };
});
const orphanedStartupSessionEndsCapture = vi.hoisted(() => ({
  publishOrphanedStartupSessionEnds: vi.fn((_params: {
    orphanedDeadDaemonSessions: ReadonlyArray<{ sessionId: string; pid: number }>;
  }) => {}),
}));
const providerActivityRecorderCapture = vi.hoisted(() => ({
  record: vi.fn(async () => {}),
  createConnectedServiceProviderActivityProofRecorder: vi.fn(() => providerActivityRecorderCapture.record),
}));

const applySpawnedChildOomScoreAdjustmentMock = vi.hoisted(() => vi.fn(async () => false));

vi.mock('@/utils/spawnHappyCLI', () => ({
  buildHappyCliSubprocessLaunchSpec: vi.fn<BuildHappyCliSubprocessLaunchSpec>(),
  pruneHappyCliRunnerSnapshots: vi.fn(),
  resolveHappyCliSubprocessRuntimeDecision,
  spawnHappyCLI,
}));

vi.mock('./platform/linux/applySpawnedChildOomScoreAdjustment', () => ({
  applySpawnedChildOomScoreAdjustment: applySpawnedChildOomScoreAdjustmentMock,
}));

vi.mock('./processSupervision/sessionRunnerRespawn', async (importOriginal) => ({
  ...await importOriginal<typeof import('./processSupervision/sessionRunnerRespawn')>(),
  createSessionRunnerRespawnManager: sessionRespawnManagerCapture.createSessionRunnerRespawnManager,
}));

vi.mock('./sessionRegistry', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./sessionRegistry')>();
  return {
    ...actual,
    clearSessionMarkerConnectedServiceRestartIntent:
      sessionRegistryCapture.clearSessionMarkerConnectedServiceRestartIntent,
    refreshSessionMarkerRespawn: sessionRegistryCapture.refreshSessionMarkerRespawn,
    removeSessionMarker: sessionRegistryCapture.removeSessionMarker,
    writeSessionMarker: sessionRegistryCapture.writeSessionMarker,
  };
});

vi.mock('./sessions/publishOrphanedStartupSessionEnds', () => ({
  publishOrphanedStartupSessionEnds: orphanedStartupSessionEndsCapture.publishOrphanedStartupSessionEnds,
}));

vi.mock('./connectedServices/recovery/providerActivityProofRecorder', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./connectedServices/recovery/providerActivityProofRecorder')>();
  return {
    ...actual,
    createConnectedServiceProviderActivityProofRecorder:
      providerActivityRecorderCapture.createConnectedServiceProviderActivityProofRecorder,
  };
});

vi.mock('./platform/windows/windowsSessionConsoleMode', () => ({
  resolveWindowsRemoteSessionConsoleMode: vi.fn(() => 'hidden'),
}));

vi.mock('./platform/windows/spawnHappyCliVisibleConsole', () => ({
  startHappySessionInVisibleWindowsConsole: vi.fn(async () => ({ ok: true, pid: 7777 })),
}));

vi.mock('./platform/windows/spawnHappyCliWindowsTerminal', () => ({
  startHappySessionInWindowsTerminal: vi.fn(async () => ({ ok: true, pid: 8888 })),
}));

vi.mock('@/backends/catalog', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/backends/catalog')>();
  return {
    ...actual,
    AGENTS: {
      ...actual.AGENTS,
      codex: {
        ...actual.AGENTS.codex,
        id: 'codex',
        cliSubcommand: 'codex',
        vendorResumeSupport: 'supported',
      },
      claude: {
        ...actual.AGENTS.claude,
        id: 'claude',
        cliSubcommand: 'claude',
        vendorResumeSupport: 'supported',
      },
    },
    requireCatalogEntry: vi.fn((agentId: string = 'codex') => ({
      id: agentId === 'claude' ? 'claude' : 'codex',
      cliSubcommand: agentId === 'claude' ? 'claude' : 'codex',
      vendorResumeSupport: 'supported',
    })),
    getVendorResumeSupport: vi.fn(async () => () => true),
    resolveConnectedServiceSwitchContinuity: vi.fn(async (_agentId: string, { serviceId }: { serviceId: string }) => (
      serviceId === 'anthropic' || serviceId === 'claude-subscription'
        ? { mode: 'restart_same_home' }
        : { mode: 'unsupported', reason: 'unsupported_service' }
    )),
    resolveAgentCliSubcommand: vi.fn((agentId: string = 'codex') => (agentId === 'claude' ? 'claude' : 'codex')),
    resolveCatalogAgentId: vi.fn((agentId: string = 'codex') => (agentId === 'claude' ? 'claude' : 'codex')),
    resolveCatalogAgentIdForCliSubcommand: vi.fn((subcommand: string) => {
      const normalized = subcommand.trim();
      return normalized === 'opencode' ? 'opencode' : normalized === 'claude' ? 'claude' : 'codex';
    }),
  };
});

vi.mock('@/persistence', async (importOriginal) => ({
  ...await importOriginal<typeof import('@/persistence')>(),
  readDaemonState: vi.fn(async () => null),
  writeDaemonState: vi.fn(),
  writeDaemonStateIfLockOwned: vi.fn(() => true),
  writeConnectedServiceBrokerState: vi.fn(),
  acquireDaemonLock: vi.fn(async () => ({ release: vi.fn(async () => {}) })),
  releaseDaemonLock: vi.fn(async () => {}),
  readCredentials: vi.fn(async () => null),
  readSettings: vi.fn(async () => ({})),
}));

vi.mock('@/session/metadata/updateSessionMetadataWithRetry', () => ({
  updateSessionMetadataWithRetry: updateSessionMetadataWithRetryMock,
}));

vi.mock('./connectedServices/resolveConnectedServiceAuthForSpawn', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./connectedServices/resolveConnectedServiceAuthForSpawn')>();
  return {
    ...actual,
    resolveConnectedServiceAuthForSpawn: resolveConnectedServiceAuthForSpawnMock,
  };
});

const runnerEnd = vi.hoisted(() => vi.fn<(id: string, pid: number) => void | Promise<void>>());
vi.mock('./controlClient', async (importOriginal) => ({
  ...await importOriginal<typeof import('./controlClient')>(),
  notifyDaemonSessionFinished: async (id: string, pid: number) => { await runnerEnd(id, pid); return true; },
  notifyDaemonConnectedServiceTurnLifecycle: (body: Parameters<NonNullable<ReturnType<typeof harness.getTurnLifecycleHandler>>>[0]) =>
    harness.getTurnLifecycleHandler()!(body),
  resolveDaemonSpawnSessionByNonce: vi.fn(async () => ({ status: 'not_found' as const })),
}));

vi.mock('@/daemon/ownership/evaluateCurrentDaemonOwner', () => ({
  evaluateCurrentDaemonOwner: vi.fn(async () => ({ kind: 'none' })),
}));

vi.mock('@/daemon/ownership/daemonServiceInventory', () => ({
  evaluateDaemonStartupServiceConflict: vi.fn(async () => ({ kind: 'none' })),
}));

vi.mock('./controlServer', async (importOriginal) => ({
  ...await importOriginal<typeof import('./controlServer')>(),
  startDaemonControlServer: vi.fn(async ({
    spawnSession,
    finishSession,
    stopSession,
    prepareStopSession,
    beforeShutdown,
    isShuttingDown,
    handleConnectedServiceTurnLifecycle,
    resolveSpawnSessionByNonce,
    runtimeAuthRecoveryScheduler,
    handleSessionRunnerStatusGet,
  }: {
    spawnSession: (options: any) => Promise<any>;
    finishSession: (id: string, pid: number) => void;
    stopSession: (sessionId: string) => Promise<import('./sessions/stopSessionContract').StopSessionResult>;
    prepareStopSession?: (child: any) => Promise<void> | void;
    beforeShutdown?: () => Promise<void>;
    isShuttingDown?: () => boolean;
    handleConnectedServiceTurnLifecycle?: (input: {
      sessionId: string;
      event: string;
      terminalStatus?: string;
    }) => Promise<unknown>;
    resolveSpawnSessionByNonce?: (spawnNonce: string) => Promise<unknown> | unknown;
    runtimeAuthRecoveryScheduler?: import('./connectedServices/runtimeAuth/RuntimeAuthRecoveryScheduler').RuntimeAuthRecoveryScheduler;
    handleSessionRunnerStatusGet?: (input: { sessionId: string }) => Promise<any>;
    handleSessionPendingQueueWake?: (input: { sessionId: string }) => Promise<import('./sessions/pendingQueueWake').SessionPendingQueueWakeDiagnostic>;
  }) => {
    runnerEnd.mockImplementation(finishSession);
    harness.setSpawnSession(spawnSession);
    if (runtimeAuthRecoveryScheduler) {
      harness.setRuntimeAuthRecoveryScheduler(runtimeAuthRecoveryScheduler);
    }
    harness.setStopSession(stopSession);
    if (prepareStopSession) {
      harness.setPrepareStopSession(prepareStopSession);
    }
    if (beforeShutdown) {
      harness.setBeforeShutdown(beforeShutdown);
    }
    if (isShuttingDown) {
      harness.setIsShuttingDown(isShuttingDown);
    }
    if (handleConnectedServiceTurnLifecycle) {
      harness.setTurnLifecycleHandler(handleConnectedServiceTurnLifecycle);
    }
    if (resolveSpawnSessionByNonce) {
      harness.setResolveSpawnSessionByNonce(resolveSpawnSessionByNonce);
    }
    if (handleSessionRunnerStatusGet) {
      harness.setSessionRunnerStatusHandler(handleSessionRunnerStatusGet);
    }
    return {
      port: 43210,
      stop: vi.fn(async () => {}),
    };
  }),
}));

vi.mock('./sessions/reattachFromMarkers', () => ({
  reattachTrackedSessionsFromMarkers: vi.fn(async () => ({
    orphanedDeadDaemonSessions: [],
    connectedServiceRestartIntents: [],
  })),
}));

vi.mock('./sessions/disconnectedTerminalHostSupervision', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./sessions/disconnectedTerminalHostSupervision')>();
  return {
    ...actual,
    superviseDisconnectedTerminalHostCandidate: disconnectedTerminalHostSupervisionMock,
  };
});

vi.mock('@/terminal/attachment/terminalAttachmentInfo', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/terminal/attachment/terminalAttachmentInfo')>();
  return {
    ...actual,
    readTerminalAttachmentInfo: claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo,
    removeTerminalAttachmentInfo: claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo,
    writeTerminalAttachmentInfo: vi.fn(async () => undefined),
  };
});

vi.mock('@/backends/claude/endpointRecovery/claudeEndpointArtifacts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/backends/claude/endpointRecovery/claudeEndpointArtifacts')>();
  return {
    ...actual,
    readClaudeEndpointDescriptor: claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor,
  };
});

vi.mock('@/integrations/terminalHost/defaultRegistry', async importOriginal => ({
  ...await importOriginal<typeof import('@/integrations/terminalHost/defaultRegistry')>(),
  createDefaultTerminalHostRegistry: vi.fn(async () => ({
    zellij: {
      kind: 'zellij' as const,
      createOrAttachHost: zellijSpawnCapture.createOrAttachHost,
      injectUserPrompt: vi.fn(),
      interruptTurn: vi.fn(),
      evaluateLiveness: zellijSpawnCapture.evaluateLiveness,
      dispose: zellijSpawnCapture.dispose,
    },
    agent_manager: {
      kind: 'agent_manager' as const,
      createOrAttachHost: agentManagerSpawnCapture.createOrAttachHost,
      injectUserPrompt: vi.fn(),
      interruptTurn: vi.fn(),
      evaluateLiveness: agentManagerSpawnCapture.evaluateLiveness,
      dispose: agentManagerSpawnCapture.dispose,
    },
    herdr: {
      kind: 'herdr' as const,
      createOrAttachHost: vi.fn(async (opts: Readonly<{
        sessionName: string;
        workingDirectory: string;
        spawnArgv: readonly string[];
        spawnEnv: Readonly<Record<string, string>>;
      }>) => {
        const pane = await herdrSpawnCapture.createPane({
          label: opts.sessionName,
          cwd: opts.workingDirectory,
          argv: opts.spawnArgv,
          env: opts.spawnEnv,
        });
        return {
          kind: 'herdr' as const,
          sessionName: opts.sessionName,
          socketPath: '/tmp/herdr-test.sock',
          terminalId: pane.terminalId,
          paneId: pane.paneId,
          attachMetadata: {
            attachStrategy: 'terminal_host' as const,
            topology: 'shared' as const,
            locality: 'same_machine' as const,
            maxClients: null,
            requiresLocalAttachmentInfo: true,
            liveProbe: 'required' as const,
          },
        };
      }),
      injectUserPrompt: vi.fn(),
      interruptTurn: vi.fn(),
      evaluateLiveness: vi.fn(async (handle: { paneId?: string }) => ({
        paneAlive: true,
        panePid: (await herdrSpawnCapture.processInfo(handle.paneId ?? '')).shellPid,
        observedAt: 1,
      })),
      dispose: vi.fn(async (handle: { terminalId?: string }) => {
        const pane = await herdrSpawnCapture.findPane(handle.terminalId ?? '');
        if (pane) await herdrSpawnCapture.closePane(pane.paneId);
      }),
    },
  })),
}));

vi.mock('./sessions/onHappySessionWebhook', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./sessions/onHappySessionWebhook')>();
  return { ...actual, createOnHappySessionWebhook: vi.fn(actual.createOnHappySessionWebhook) };
});

vi.mock('@happier-dev/cli-common/processInstance', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@happier-dev/cli-common/processInstance')>();
  processInstanceBoundaryMocks.readProcessInstanceFingerprintSync.mockImplementation((pid) => actual.readProcessInstanceFingerprintSync(pid));
  return {
    ...actual,
    readProcessInstanceFingerprintSync: (pid: number) => processInstanceBoundaryMocks.readProcessInstanceFingerprintSync(pid),
  };
});

vi.mock('./processRunState', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./processRunState')>();
  return {
    ...actual,
    readProcessRunState: sessionRunnerActivityBoundaryMocks.readProcessRunState,
  };
});

vi.mock('./sessionRunnerLock', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./sessionRunnerLock')>();
  return {
    ...actual,
    readSessionRunnerLockStatus: sessionRunnerActivityBoundaryMocks.readSessionRunnerLockStatus,
  };
});

const enqueueContinuation = vi.hoisted(() => vi.fn<typeof import('@/api/session/pendingQueueV2Transport').enqueuePendingQueueV2MessageViaHttp>());
vi.mock('@/api/session/pendingQueueV2Transport', () => ({
  enqueuePendingQueueV2MessageViaHttp: enqueueContinuation,
  readPendingQueueV2ActivationEligibilityFromServer: vi.fn(async () => 'missing'),
  materializeNextPendingQueueV2MessageViaHttp: vi.fn(async () => ({
    didMaterialize: false,
    localId: null,
    didWrite: false,
  })),
}));

vi.mock('@/session/transport/rpc/sessionRpc', () => ({
  callSessionRpc: pendingMaterializationRpcMocks.callSessionRpc,
}));

vi.mock('@/session/services/sendSessionMessage', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/session/services/sendSessionMessage')>();
  continuationAdmissionMocks.actualSendSessionMessage = actual.sendSessionMessage;
  continuationAdmissionMocks.sendSessionMessage.mockImplementation(actual.sendSessionMessage);
  return { ...actual, sendSessionMessage: continuationAdmissionMocks.sendSessionMessage };
});

vi.mock('@/session/services/resolveSessionTransportContext', () => ({
  resolveSessionTransportContext: pendingMaterializationRpcMocks.resolveSessionTransportContext,
}));

// Most cases do not exercise runner exit. A case that does opts into the daemon's real exit lifecycle.
const realExitLifecycle = vi.hoisted(() => ({ enabled: false }));
vi.mock('./sessions/onChildExited', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./sessions/onChildExited')>();
  return {
    ...actual,
    createOnChildExited: vi.fn((params: Parameters<typeof actual.createOnChildExited>[0]) => (
      realExitLifecycle.enabled ? actual.createOnChildExited(params) : vi.fn()
    )),
  };
});

vi.mock('./sessions/visibleConsoleSpawnWaiter', async () => {
  const actual = await vi.importActual<typeof import('./spawn/waitForSessionWebhook')>('./spawn/waitForSessionWebhook');
  return { waitForVisibleConsoleSessionWebhook: vi.fn((params: Parameters<typeof import('./sessions/visibleConsoleSpawnWaiter').waitForVisibleConsoleSessionWebhook>[0]) => {
    const completion = actual.waitForSessionWebhook({ ...params, timeoutErrorMessage: 'Fixture session report timeout' });
    queueMicrotask(() => params.pidToAwaiter.get(params.pid)?.({ pid: params.pid, startedBy: 'daemon', happySessionId: 'sess_visible_console' }));
    return completion;
  }) };
});

vi.mock('./sessions/stopSession', async (importOriginal) => ({
  ...await importOriginal<typeof import('./sessions/stopSession')>(),
  createStopSession: stopSessionMocks.createStopSession,
}));

vi.mock('./sessions/resolveSpawnWebhookResult', () => ({
  resolveSpawnWebhookResult: vi.fn(({ result }: { result: any }) => result),
}));

vi.mock('./lifecycle/heartbeat', () => ({
  startDaemonHeartbeatLoop: vi.fn(() => setInterval(() => {}, 60_000)),
}));

vi.mock('@/projectPath', () => ({
  projectPath: vi.fn(() => '/tmp/project'),
}));

vi.mock('@/runtime/assets/resolveCliRuntimeAssetPath', () => ({
  resolveCliRuntimeAssetPath: vi.fn((...segments: string[]) => join(process.cwd(), ...segments)),
}));

vi.mock('@/integrations/tmux', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/integrations/tmux')>();
  return { ...actual, selectPreferredTmuxSessionName: vi.fn(actual.selectPreferredTmuxSessionName),
    isTmuxAvailable: vi.fn(async () => false) };
});

vi.mock('./lifecycle/shutdown', () => ({
  createDaemonShutdownController: harness.createDaemonShutdownController,
}));

vi.mock('./startup/waitForAuthConfig', () => ({
  resolveWaitForAuthConfig: vi.fn(() => ({
    waitForAuthEnabled: false,
    waitForAuthTimeoutMs: 0,
  })),
}));

vi.mock('./startup/waitForInitialCredentials', () => ({
  waitForInitialCredentials: vi.fn(async () => ({
    action: 'continue',
    daemonLockHandle: { release: vi.fn(async () => {}) },
  })),
}));

vi.mock('./startup/ensureSessionDirectory', () => ({
  ensureSessionDirectory: vi.fn(async () => ({ ok: true, directoryCreated: false })),
}));

vi.mock('./spawn/waitForSessionWebhook', async () => {
  const actual = await vi.importActual<typeof import('./spawn/waitForSessionWebhook')>('./spawn/waitForSessionWebhook');
  return { ...actual, waitForSessionWebhook: vi.fn((params: Parameters<typeof actual.waitForSessionWebhook>[0]) => {
    // A canonical report delivered at the transport boundary, not a seeded-ID
    // success shortcut; timeout, cleanup and promotion use the real waiter owner.
    const completion = actual.waitForSessionWebhook(params);
    queueMicrotask(() => params.pidToAwaiter.get(params.pid)?.({ pid: params.pid, startedBy: 'daemon', happySessionId: 'sess_plain' }));
    return completion;
  }) };
});

vi.mock('./automation/automationWorker', () => ({
  startAutomationWorker: vi.fn(() => ({
    stop: vi.fn(),
    refreshAssignments: vi.fn(async () => {}),
    handleServerUpdate: vi.fn(),
  })),
}));

vi.mock('./memory/memoryWorker', () => ({
  startMemoryWorker: vi.fn(() => ({
    stop: vi.fn(),
  })),
}));

vi.mock('./shutdownPolicy', () => ({
  getDaemonShutdownExitCode: vi.fn(() => 0),
  getDaemonShutdownWatchdogTimeoutMs: vi.fn(() => 10_000),
}));

vi.mock('@/session/transport/http/sessionsHttp', async (importOriginal) => ({
  ...await importOriginal<typeof import('@/session/transport/http/sessionsHttp')>(),
  fetchSessionByIdCompat: vi.fn(async () =>
    createSessionRecordFixture({
      id: 'sess_plain',
      encryptionMode: 'plain',
      metadata: JSON.stringify({ flavor: 'codex', codexSessionId: 'vendor-plain-1', path: '/tmp' }),
      dataEncryptionKey: null,
    }),
  ),
  fetchSessionsPage: vi.fn(async () => ({ sessions: [], nextCursor: null, hasNext: false })),
}));

vi.mock('./sessionAttachFile', () => ({
  createInitialSessionTitleFile: vi.fn(async () => ({
    filePath: '/tmp/initial-title.json',
    cleanup: vi.fn(async () => {}),
  })),
  createSessionAttachFile: vi.fn(async () => ({
    filePath: '/tmp/attach.json',
    cleanup: vi.fn(async () => {}),
  })),
}));

vi.mock('./machine/metadata', () => ({
  getPreferredHostName: vi.fn(async () => 'host.local'),
  initialMachineMetadata: {},
}));

vi.mock('./connectedServices/quotas/resolveConnectedServicesQuotasDaemonEnabled', () => ({
  resolveConnectedServicesQuotasDaemonFeatureState: vi.fn(async () => 'disabled'),
}));

// The local wake corridor must resolve these external imports to the retained mocks.
expect((await import('@/session/transport/rpc/sessionRpc')).callSessionRpc).toBe(pendingMaterializationRpcMocks.callSessionRpc);
expect((await import('@/session/services/resolveSessionTransportContext')).resolveSessionTransportContext).toBe(pendingMaterializationRpcMocks.resolveSessionTransportContext);
expect(vi.isMockFunction((await import('./controlServer')).startDaemonControlServer)).toBe(true);
expect(vi.isMockFunction((await import('axios')).default.get)).toBe(true);
expect(vi.isMockFunction((await import('@/ui/auth')).authAndSetupMachineIfNeeded)).toBe(true);
expect((await import('node:child_process')).spawn).toBe(spawnChildProcess);

// Load the real startup corridor during collection, not inside a timed lifecycle case.
const [actualReattachmentOwner, actualChildExitOwner, actualMetadataUpdateOwner, daemonStartupOwner, actualSessionWebhookOwner] = await Promise.all([
  vi.importActual<typeof import('./sessions/reattachFromMarkers')>('./sessions/reattachFromMarkers'),
  vi.importActual<typeof import('./sessions/onChildExited')>('./sessions/onChildExited'),
  vi.importActual<typeof import('@/session/metadata/updateSessionMetadataWithRetry')>('@/session/metadata/updateSessionMetadataWithRetry'),
  import('./startDaemon'),
  vi.importActual<typeof import('./spawn/waitForSessionWebhook')>('./spawn/waitForSessionWebhook'),
]);

describe('startDaemon spawn resume wiring (integration)', () => {
  let closeHerdrFixture: (() => void) | undefined;
  let herdrFixtureRun: Promise<void> | undefined;
  let previousHerdrFixtureBinary: string | undefined;
  let deliverShutdownWatchdog: (() => unknown) | undefined;
  let firedShutdownTimerWork: Promise<unknown>[] = [];
  let providerCliRoot: string | undefined;
  let providerCliEnvironment: ReturnType<typeof createEnvKeyScope> | undefined;
  let activeServerFixture: { originalDirectory: string; temporaryDirectory: string };

  async function restoreDaemonExitBoundary(exitSpy: MockInstance) {
    // clearTimeout cannot retire an async watchdog callback that already fired.
    // Real process.exit ends it; the in-process OS fixture must await it instead.
    await Promise.all(firedShutdownTimerWork);
    exitSpy.mockRestore();
  }

  let providerCliEnvScope: ReturnType<typeof createEnvKeyScope>;

  beforeEach(async () => {
    const { configuration } = await import('@/configuration');
    activeServerFixture = {
      originalDirectory: configuration.activeServerDir,
      temporaryDirectory: await mkdtemp(join(tmpdir(), 'happier-daemon-server-')),
    };
    Object.defineProperty(configuration, 'activeServerDir', { value: activeServerFixture.temporaryDirectory });
    providerCliEnvScope = createEnvKeyScope(['HAPPIER_CLAUDE_PATH', 'HAPPIER_CODEX_PATH']);
    providerCliEnvScope.patch(await createProviderCliFixture(['claude', 'codex']));
    archiveHttp.archivedAt = null;
    archiveHttp.read = null;
    deliverShutdownWatchdog = undefined;
    firedShutdownTimerWork = [];
    const { getDaemonShutdownWatchdogTimeoutMs } = await import('./shutdownPolicy');
    const scheduleTimeout = globalThis.setTimeout;
    vi.stubGlobal('setTimeout', ((...timerArgs: Parameters<typeof setTimeout>) => {
      const [callback, delay, ...callbackArgs] = timerArgs;
      if (delay !== getDaemonShutdownWatchdogTimeoutMs()) return scheduleTimeout(...timerArgs);
      const watchdogCallback = () => {
        const result: unknown = callback(...callbackArgs);
        if (result instanceof Promise) firedShutdownTimerWork.push(result);
        return result;
      };
      deliverShutdownWatchdog = watchdogCallback;
      return scheduleTimeout(watchdogCallback, delay);
    }) as typeof setTimeout);
    previousHerdrFixtureBinary = process.env.HERDR_BIN_PATH;
    if (ORIGINAL_PLATFORM_DESCRIPTOR) {
      // Most cases exercise platform-independent daemon lifecycle behavior. Keep their
      // launch adapter deterministic; dedicated cases below opt into Linux/macOS behavior.
      Object.defineProperty(process, 'platform', { ...ORIGINAL_PLATFORM_DESCRIPTOR, value: 'darwin' });
    }
    let fixtureReady!: () => void;
    const ready = new Promise<void>(resolve => { fixtureReady = resolve; });
    const closed = new Promise<void>(resolve => { closeHerdrFixture = resolve; });
    herdrFixtureRun = withHerdrApi(async api => {
      process.env.HERDR_BIN_PATH = api.binary;
      const clients = await import('@/integrations/herdr/client');
      const actualClients = await vi.importActual<typeof import('@/integrations/herdr/client')>('@/integrations/herdr/client');
      // Keep endpoint admission and version parsing real, substituting only the native socket.
      vi.mocked(clients.createHerdrClient).mockImplementation(params => actualClients.createHerdrClient({ ...params, socketPath: api.socketPath }));
      fixtureReady();
      await closed;
    });
    await Promise.race([ready, herdrFixtureRun]);
  });

  afterEach(async () => {
    const { configuration } = await import('@/configuration');
    Object.defineProperty(configuration, 'activeServerDir', { value: activeServerFixture.originalDirectory });
    // Report observers can finish a connected-service write during recursive removal.
    await rm(activeServerFixture.temporaryDirectory, { recursive: true, force: true, maxRetries: 3 });
    providerCliEnvScope.restore();
    await Promise.all(firedShutdownTimerWork);
    closeHerdrFixture?.();
    await herdrFixtureRun;
    if (previousHerdrFixtureBinary === undefined) delete process.env.HERDR_BIN_PATH;
    else process.env.HERDR_BIN_PATH = previousHerdrFixtureBinary;
    resetActiveAccountSettingsSnapshotForTests();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    harness.resetControlRefs();
    harness.apiMachine.recoverDaemonTerminalSessionMutationJournals.mockClear();
    spawnHappyCLI.mockReset();
    spawnHappyCLI.mockImplementation(spawnHappyCliBoundary);
    herdrSpawnCapture.createPane.mockClear();
    herdrSpawnCapture.processInfo.mockClear();
    herdrSpawnCapture.findPane.mockClear();
    herdrSpawnCapture.closePane.mockClear();
    zellijSpawnCapture.createOrAttachHost.mockClear();
    zellijSpawnCapture.evaluateLiveness.mockClear();
    zellijSpawnCapture.dispose.mockClear();
    agentManagerSpawnCapture.createOrAttachHost.mockClear();
    agentManagerSpawnCapture.evaluateLiveness.mockClear();
    agentManagerSpawnCapture.dispose.mockClear();
    resolveHappyCliSubprocessRuntimeDecision.mockReset();
    resolveHappyCliSubprocessRuntimeDecision.mockReturnValue(null);
    spawnHappyCliCapture.children.length = 0;
    spawnChildProcess.mockClear();
    applySpawnedChildOomScoreAdjustmentMock.mockClear();
    sessionRespawnManagerCapture.createSessionRunnerRespawnManager.mockClear();
    sessionRespawnManagerCapture.instances.length = 0;
    sessionRegistryCapture.clearSessionMarkerConnectedServiceRestartIntent.mockClear();
    sessionRegistryCapture.refreshSessionMarkerRespawn.mockClear();
    sessionRegistryCapture.removeSessionMarker.mockClear();
    sessionRegistryCapture.writeSessionMarker.mockClear();
    orphanedStartupSessionEndsCapture.publishOrphanedStartupSessionEnds.mockClear();
    providerActivityRecorderCapture.createConnectedServiceProviderActivityProofRecorder.mockClear();
    providerActivityRecorderCapture.record.mockClear();
    updateSessionMetadataWithRetryMock.mockReset();
    updateSessionMetadataWithRetryMock.mockImplementation(async (params) => ({
      version: (params.rawSession.metadataVersion ?? 0) + 1,
      metadata: params.updater({}),
    }));
    vi.mocked(materializeNextPendingQueueV2MessageViaHttp).mockClear();
    vi.mocked(readPendingQueueV2ActivationEligibilityFromServer).mockReset();
    vi.mocked(readPendingQueueV2ActivationEligibilityFromServer).mockResolvedValue('missing');
    vi.mocked(fetchSessionsPage).mockReset();
    vi.mocked(fetchSessionsPage).mockResolvedValue({ sessions: [], nextCursor: null, hasNext: false });
    vi.mocked(callSessionRpc).mockClear();
    vi.mocked(resolveSessionTransportContext).mockClear();
    continuationAdmissionMocks.sendSessionMessage.mockReset();
    if (continuationAdmissionMocks.actualSendSessionMessage) {
      continuationAdmissionMocks.sendSessionMessage.mockImplementation(continuationAdmissionMocks.actualSendSessionMessage);
    }
    stopSessionMocks.createStopSession.mockClear();
    stopSessionMocks.stopSession.mockClear();
    stopSessionMocks.stopSession.mockResolvedValue({ status: 'stopped' });
    sessionRunnerActivityBoundaryMocks.readProcessRunState.mockReset();
    sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('dead');
    sessionRunnerActivityBoundaryMocks.readSessionRunnerLockStatus.mockReset();
    sessionRunnerActivityBoundaryMocks.readSessionRunnerLockStatus.mockResolvedValue({ ok: false, reason: 'not_found' });
    ensureSessionMachineAccessKeyBindingMock.mockReset();
    ensureSessionMachineAccessKeyBindingMock.mockResolvedValue(undefined);
    pendingMaterializationRpcMocks.callSessionRpc.mockImplementation(async (params) =>
      params.method.endsWith('wakeCapability.v1.get')
        ? { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' }
        : { ok: true, result: 'wake_published' });
    pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
      ok: true,
      sessionId: 'sess_plain',
      rawSession: {
        id: 'sess_plain',
        active: true,
        encryptionMode: 'plain',
      },
      mode: 'plain',
      ctx: pendingMaterializationRpcMocks.ctx,
    });
    if (ORIGINAL_PLATFORM_DESCRIPTOR) {
      Object.defineProperty(process, 'platform', ORIGINAL_PLATFORM_DESCRIPTOR);
    }
    delete process.env.HAPPIER_DAEMON_STARTUP_SOURCE;
    delete process.env.HAPPIER_DAEMON_SELF_RESTART_CORRELATION_ID;
    delete process.env.HAPPIER_DAEMON_SELF_RESTART_DEADLINE_MS;
    delete process.env.HAPPIER_DAEMON_DIAGNOSTIC_DISABLE_MACHINE_SYNC;
    delete process.env.HAPPIER_DAEMON_DIAGNOSTIC_DISABLE_AUTOMATION_WORKER;
    delete process.env.HAPPIER_DAEMON_SESSION_RESPAWN_ENABLED;
    delete process.env.HAPPIER_DAEMON_STOP_SESSION_WAIT_FOR_EXIT_MS;
    delete process.env.HAPPIER_DAEMON_STOP_SESSION_WAIT_FOR_EXIT_POLL_INTERVAL_MS;
    providerCliEnvironment?.restore();
    providerCliEnvironment = undefined;
    if (providerCliRoot) await rm(providerCliRoot, { recursive: true, force: true });
    providerCliRoot = undefined;
  });

  it('binds startup-reattached live sessions to the daemon final machine identity', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async ({ pidToTrackedSession }) => {
        pidToTrackedSession.set(7788, {
          pid: 7788,
          startedBy: 'daemon',
          happySessionId: 'session-reattached-control',
          reattachedFromDiskMarker: true,
        });
        return {
          orphanedDeadDaemonSessions: [],
          recoveredLiveSessionIds: ['session-reattached-control'],
          connectedServiceRestartIntents: [],
        };
      });

      let resolveBound!: () => void;
      const bound = new Promise<void>((resolve) => { resolveBound = resolve; });
      ensureSessionMachineAccessKeyBindingMock.mockImplementationOnce(async () => { resolveBound(); });
      // Recovered sessions are reconciled from the machine socket's onConnect, as in production.
      harness.apiMachine.connect.mockImplementationOnce((params?: { onConnect?: () => void | Promise<void> }) => {
        void params?.onConnect?.();
      });
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      await bound;
      expect(ensureSessionMachineAccessKeyBindingMock).toHaveBeenCalledWith({
        serverUrl: expect.any(String),
        token: 'token-daemon',
        sessionId: 'session-reattached-control',
        machineId: 'machine-1',
      });

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run.catch(() => {});
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      }));
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('activates one exact Pending row after the UI disappears and delegates stale active state to runner serviceability', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const rawSession = createSessionRecordFixture({
      id: 'sess_plain',
      seq: 12,
      active: false,
      encryptionMode: 'plain',
      metadata: JSON.stringify({
        machineId: 'machine-1',
        flavor: 'codex',
        codexSessionId: 'vendor-plain-1',
        path: '/tmp',
      }),
      dataEncryptionKey: null,
      pendingCount: 1,
      pendingVersion: 9,
      pendingActivationAuthorization: {
        requestId: 'pending-after-ui-death',
        requestedAt: 10,
        status: 'waiting',
      },
    });
    vi.mocked(fetchSessionByIdCompat).mockResolvedValue(rawSession);
    vi.mocked(readPendingQueueV2ActivationEligibilityFromServer).mockResolvedValue('eligible');
    let run: Promise<void> | null = null;

    try {
      const activationModule = await import('./sessions/activatePendingInactiveSession');
      const activationSpy = vi.spyOn(activationModule, 'activatePendingSessionRuntime');
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      await waitForSpawnSessionRegistration();
      await vi.waitFor(
        () => expect(harness.apiMachine.onPendingSessionActivationHint).toHaveBeenCalledTimes(1),
        { timeout: 10_000 },
      );
      expect(ensureMachineRegistered).toHaveBeenCalledWith(expect.objectContaining({
        daemonState: expect.objectContaining({ daemonPendingSessionActivationSupported: true }),
      }));

      await harness.emitPendingSessionActivationHint({
        sessionId: 'sess_plain',
        requestId: 'pending-after-ui-death',
        pendingVersion: 9,
        source: 'changes',
      });

      expect(fetchSessionByIdCompat).toHaveBeenCalledWith(expect.objectContaining({
        sessionId: 'sess_plain',
        reason: 'manual-recovery',
      }));
      expect(readPendingQueueV2ActivationEligibilityFromServer).toHaveBeenCalled();
      expect(activationSpy).toHaveBeenCalledTimes(1);
      await expect(activationSpy.mock.results[0]?.value).resolves.toMatchObject({ status: 'activated' });
      expect(readPendingQueueV2ActivationEligibilityFromServer).toHaveBeenCalledWith({
        token: 'token-daemon',
        sessionId: 'sess_plain',
        requestId: 'pending-after-ui-death',
      });

      await harness.emitPendingSessionActivationHint({
        sessionId: 'sess_plain',
        requestId: 'pending-after-ui-death',
        pendingVersion: 9,
        source: 'live',
      });
      expect(activationSpy).toHaveBeenCalledTimes(2);
      await expect(activationSpy.mock.results[1]?.value).resolves.toMatchObject({ status: 'activated' });

      vi.mocked(fetchSessionByIdCompat).mockResolvedValue({ ...rawSession, active: true });
      await harness.emitPendingSessionActivationHint({
        sessionId: 'sess_plain',
        requestId: 'pending-after-ui-death',
        pendingVersion: 9,
        source: 'live',
      });
      expect(activationSpy).toHaveBeenCalledTimes(3);
      await expect(activationSpy.mock.results[2]?.value).resolves.toMatchObject({ status: 'activated' });

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      if (run) {
        harness.requestShutdown('happier-cli');
        await run.catch(() => {});
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it.each(['same daemon', 'restarted daemon'])('keeps create --env when a pending message resumes a stopped session on the %s', async (mode) => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnv = createEnvKeyScope(['HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED', 'HAPPIER_TEST_CREATE_ENV_SOURCE']);
    refreshEnv.patch({ HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED: 'false', HAPPIER_TEST_CREATE_ENV_SOURCE: 'original' });
    const { configuration } = await import('@/configuration');
    const directory = configuration.activeServerDir;
    const sessionId = 'sess_plain';
    const requestId = 'pending-after-explicit-stop';
    const spawnNonce = 'create-session-with-environment';
    const rawSession = createSessionRecordFixture({
      id: sessionId, seq: 12, active: false, encryptionMode: 'plain',
      metadata: JSON.stringify({ machineId: 'machine-1', flavor: 'codex', codexSessionId: 'vendor-plain-1', path: directory }),
      dataEncryptionKey: null, pendingCount: 1, pendingVersion: 9,
      pendingActivationAuthorization: { requestId, requestedAt: 10, status: 'waiting' },
    });
    vi.mocked(fetchSessionByIdCompat).mockResolvedValue(rawSession);
    vi.mocked(readPendingQueueV2ActivationEligibilityFromServer).mockResolvedValue('eligible');
    const { parseSessionCreateSpawnOptions } = await import('@/cli/commands/session/create/parseSessionCreateSpawnOptions');
    const { actionInput } = parseSessionCreateSpawnOptions([
      '--path', directory, '--backend', 'codex', '--env', 'PAGER=cat',
      '--env', 'HAPPIER_TEST_CREATE_ENV=${HAPPIER_TEST_CREATE_ENV_SOURCE}',
    ]);
    stopSessionMocks.createStopSession.mockImplementation(({ pidToTrackedSession }) => {
      stopSessionMocks.stopSession.mockImplementation(async () => {
        pidToTrackedSession.clear();
        return { status: 'stopped' };
      });
      return stopSessionMocks.stopSession;
    });
    let run: Promise<void> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      await expect(spawnSession({
        directory,
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        environmentVariables: actionInput.environmentVariables,
        spawnNonce,
      })).resolves.toMatchObject({ type: 'success' });
      await vi.waitFor(async () => {
        expect(await harness.getResolveSpawnSessionByNonce()?.(spawnNonce)).toMatchObject({ status: 'success', sessionId });
      });
      expect(spawnHappyCLI.mock.calls[0]?.[1]).toMatchObject({
        env: { PAGER: 'cat', HAPPIER_TEST_CREATE_ENV: 'original' },
      });
      await expect(harness.getStopSession()?.(sessionId)).resolves.toEqual({ status: 'stopped' });
      refreshEnv.patch({ HAPPIER_TEST_CREATE_ENV_SOURCE: 'replacement' });
      if (mode === 'restarted daemon') {
        harness.requestShutdown('happier-cli');
        await run;
        harness.resetControlRefs();
        run = startDaemon();
        await waitForSpawnSessionRegistration();
      }
      await vi.waitFor(() => expect(harness.apiMachine.onPendingSessionActivationHint).toHaveBeenCalled());
      await harness.emitPendingSessionActivationHint({ sessionId, requestId, pendingVersion: 9, source: 'live' });
      expect(spawnHappyCLI).toHaveBeenCalledTimes(2);
      const restarted = spawnHappyCLI.mock.calls[1]?.[1] as { env?: NodeJS.ProcessEnv } | undefined;
      expect(restarted?.env?.PAGER).toBe('cat');
      expect(restarted?.env?.HAPPIER_TEST_CREATE_ENV).toBe('original');
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run.catch(() => {});
      }
      stopSessionMocks.createStopSession.mockImplementation(() => stopSessionMocks.stopSession);
      refreshEnv.restore();
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  describe.runIf(process.platform === 'linux')('durable runner startup', () => {
    it.each(['runner killed', 'daemon SIGKILL', 'explicit Stop', 'PID Stop', 'archived', 'older build', 'interrupted', 'completed', 'write failure',
      'legacy kill', 'legacy kill stale', 'legacy kill then Resume', 'late webhook', 'late webhook via wrapper', 'early terminal',
      'runner Kill', 'finish', 'terminal interruption', 'missing projection', 'unregistered process', 'failed competing webhook', 'competing resume', 'provider exit', 'unresponsive daemon'] as const)(
      'recovers through daemon startup after %s', async mode => {
        if (ORIGINAL_PLATFORM_DESCRIPTOR) Object.defineProperty(process, 'platform', ORIGINAL_PLATFORM_DESCRIPTOR);
        const env = createEnvKeyScope(['DBUS_SESSION_BUS_ADDRESS', 'HAPPIER_DAEMON_SPAWN_SELF_MIGRATE_CGROUP',
          'HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED']);
        env.patch({ DBUS_SESSION_BUS_ADDRESS: '', HAPPIER_DAEMON_SPAWN_SELF_MIGRATE_CGROUP: '1',
          HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED: 'false' });
        const { configuration } = await import('@/configuration');
        const originalFile = configuration.daemonStateFile;
        const originalHome = configuration.happyHomeDir;
        const childDir = mode === 'daemon SIGKILL' ? process.env.HAPPIER_TEST_CRASH_DAEMON_DIR : undefined;
        const directory = childDir ?? activeServerFixture.temporaryDirectory;
        const intents = async () => (await readdir(directory)).filter(name => name.startsWith('runner-v1-'));
        const sessionId = 'sess_plain';
        const lateWebhook = mode.startsWith('late webhook');
        const legacyKill = mode.startsWith('legacy kill');
        const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
        let run: Promise<void> | undefined;
        const shutdown = async () => {
          harness.requestShutdown('happier-cli');
          await run;
          run = undefined;
          harness.resetControlRefs();
        };
        const { spawn } = await vi.importActual<typeof import('node:child_process')>('node:child_process');
        let runner: ReturnType<typeof spawn> | undefined;
        try {
          Object.defineProperty(configuration, 'daemonStateFile', { value: join(directory, 'daemon.state.json') });
          Object.defineProperty(configuration, 'happyHomeDir', { value: directory });
          const admitted = new Set<string>();
          let publishTurn: (() => void) | undefined;
          enqueueContinuation.mockReset().mockImplementation(async ({ body }) => {
            const didWrite = !admitted.has(body.localId);
            admitted.add(body.localId);
            return { didWrite, terminal: false, suppressed: false };
          });
          const raw = createSessionRecordFixture({
            id: sessionId, seq: 12, active: false, encryptionMode: 'plain', dataEncryptionKey: null,
            metadata: JSON.stringify({ machineId: 'machine-1', flavor: 'codex', codexSessionId: 'vendor-plain-1', path: '/tmp' }),
            machineId: 'machine-1', path: '/tmp', pendingCount: 0,
          });
          vi.mocked(fetchSessionByIdCompat).mockResolvedValue(raw);
          sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('servable');
          const { startDaemon } = daemonStartupOwner;
          expect(await intents()).toHaveLength(0);
          if (mode === 'daemon SIGKILL' && !childDir) {
            // Run the same startup harness in a private fork. Only the nested
            // Vitest worker running startDaemon is killed, without cleanup.
            const worker = spawn(process.execPath, [
              join(dirname(createRequire(import.meta.url).resolve('vitest/package.json')), 'vitest.mjs'),
              'run', '--config', 'vitest.integration.config.ts', 'src/daemon/startDaemon.spawnResume.integration.test.ts',
              '-t', 'durable runner startup.*daemon SIGKILL',
            ], { env: { ...process.env, HAPPIER_TEST_CRASH_DAEMON_DIR: directory }, stdio: ['ignore', 'pipe', 'pipe'] });
            let output = '';
            worker.stdout.on('data', chunk => { output += chunk; });
            worker.stderr.on('data', chunk => { output += chunk; });
            const status = await new Promise<number | null>((resolve, reject) => {
              worker.once('error', reject);
              worker.once('close', resolve);
            });
            expect(status, output).not.toBe(0);
            expect(await readFile(join(directory, 'killing-daemon'), 'utf8'), output).toBe('SIGKILL');
            expect(await intents()).toHaveLength(1);
          } else {
            const adopted = mode === 'older build' || legacyKill;
            if (adopted) {
              const reattach = await import('./sessions/reattachFromMarkers');
              vi.mocked(reattach.reattachTrackedSessionsFromMarkers).mockImplementationOnce(async ({ pidToTrackedSession }) => {
                pidToTrackedSession.set(6480, {
                  pid: 6480, startedBy: 'daemon', happySessionId: sessionId, reattachedFromDiskMarker: true,
                  processCommand: 'happier-v0.2.4-linux-x64 codex --started-by daemon',
                });
                return { orphanedDeadDaemonSessions: [], connectedServiceRestartIntents: [] };
              });
            }
            if (mode === 'runner killed') {
              realExitLifecycle.enabled = true;
              runner = spawn(process.execPath, ['-e', 'process.stdin.resume()'], { stdio: ['pipe', 'ignore', 'ignore'] });
              const child = runner;
              spawnHappyCLI.mockImplementationOnce(() => ({
                pid: child.pid!, stdout: null, stderr: null, unref: vi.fn(), on: vi.fn(child.on.bind(child)),
              }));
            }
            run = startDaemon();
            const launch = await waitForSpawnSessionRegistration();
            const releaseMarker = createDeferred<void>();
            if (mode === 'terminal interruption' || mode === 'early terminal') {
              if (mode === 'early terminal') {
                const markers = await vi.importActual<typeof import('./sessionRegistry')>('./sessionRegistry');
                sessionRegistryCapture.writeSessionMarker.mockImplementationOnce(async marker => {
                  await releaseMarker.promise;
                  await markers.writeSessionMarker(marker);
                });
              }
              const { createOnHappySessionWebhook } = await import('./sessions/onHappySessionWebhook');
              const report = vi.mocked(createOnHappySessionWebhook).mock.results.at(-1)!.value;
              await report(sessionId, { hostPid: 12345, path: '/tmp', startedBy: 'terminal' });
            } else if (mode === 'write failure') {
              const { createOnHappySessionWebhook } = await import('./sessions/onHappySessionWebhook');
              const report = vi.mocked(createOnHappySessionWebhook).mock.results.at(-1)!.value;
              const fs = await import('node:fs/promises');
              const moved = directory + '-moved';
              await fs.rename(directory, moved);
              try {
                await expect(report(sessionId, { hostPid: 12345, path: '/tmp', startedBy: 'terminal' }))
                  .rejects.toMatchObject({ code: 'session_intent_persistence_failed', operation: 'write' });
              } finally {
                await fs.rename(moved, directory);
              }
              await report(sessionId, { hostPid: 12345, path: '/tmp', startedBy: 'terminal' });
            } else if (!adopted) {
              await expect(launch({ directory: '/tmp', existingSessionId: sessionId, spawnNonce: 'before-boot',
                backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
              })).resolves.toMatchObject({ type: 'success' });
              await vi.waitFor(async () => {
                expect(await harness.getResolveSpawnSessionByNonce()?.('before-boot')).toMatchObject({ status: 'success', sessionId });
              });
            }
            expect(await intents()).toHaveLength(1);
            if (legacyKill) {
              // ac99957d logs the request locally, then closes its publisher without a daemon finish RPC.
              const { writeSessionExitReportSync } = await import('@/session/diagnostics/sessionExitReport');
              const observedAt = mode === 'legacy kill stale' ? 1 : Date.now();
              writeSessionExitReportSync({ sessionId, pid: 6480, report: {
                observedAt, observedBy: 'session', reason: 'runner-termination',
                terminationKind: 'killSession', terminationRequestedAt: observedAt, terminationReason: 'Killed by user',
              } });
            }
            if (mode === 'legacy kill then Resume') {
              const { createOnHappySessionWebhook } = await import('./sessions/onHappySessionWebhook');
              const tracking = vi.mocked(createOnHappySessionWebhook).mock.calls.at(-1)![0];
              tracking.pidToTrackedSession.delete(6480);
              await expect(launch({ directory: '/tmp', existingSessionId: sessionId, spawnNonce: 'manual',
                backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
              })).resolves.toMatchObject({ type: 'success' });
              await vi.waitFor(async () => expect(await harness.getResolveSpawnSessionByNonce()?.('manual'))
                .toMatchObject({ status: 'success' }));
            }
            if (mode === 'runner Kill' || mode === 'finish' || mode === 'provider exit' || mode === 'unresponsive daemon') {
              if (mode === 'unresponsive daemon') runnerEnd.mockImplementationOnce(() => new Promise<void>(() => {}));
              const cleanup = vi.fn();
              const { registerRunnerTerminationHandlers } = await import('@/agent/runtime/runnerTerminationHandlers');
              const { EventEmitter } = await import('node:events');
              const termination = registerRunnerTerminationHandlers({
                process: new EventEmitter(), exit: vi.fn(), onTerminate: cleanup,
                sessionExitReport: { sessionId, pid: 12345, baseDir: directory },
              });
              if (mode === 'runner Kill') {
                const { registerKillSessionHandler } = await import('@/rpc/handlers/killSession');
                const { RPC_METHODS } = await import('@happier-dev/protocol/rpc');
                const handlers = new Map<string, (input: unknown) => unknown>();
                registerKillSessionHandler({
                  registerHandler(method, handler) { handlers.set(method, handler as (input: unknown) => unknown); },
                }, async () => {
                  termination.requestTermination({ kind: 'killSession' });
                  await termination.whenTerminated;
                });
                await expect(handlers.get(RPC_METHODS.KILL_SESSION)?.({})).resolves.toEqual({ status: 'requested' });
              } else {
                termination.requestTermination({ kind: 'exit', code: 0, providerExited: mode === 'provider exit' });
              }
              await termination.whenTerminated;
              termination.dispose();
              expect(cleanup).toHaveBeenCalledTimes(1);
              expect(await intents()).toHaveLength(mode === 'provider exit' ? 1 : 0);
            }
            if (mode === 'early terminal' || lateWebhook || mode === 'interrupted' || mode === 'completed' || mode === 'competing resume' || mode === 'terminal interruption' || mode === 'missing projection') {
              const markers = await vi.importActual<typeof import('./sessionRegistry')>('./sessionRegistry');
              if (mode !== 'early terminal') await markers.writeSessionMarker({ pid: 12345, happySessionId: sessionId, startedBy: mode === 'terminal interruption' ? 'terminal' : 'daemon' });
              const lifecycle = harness.getTurnLifecycleHandler()!;
              const turnId = 'turn-before-boot';
              if (mode === 'terminal interruption') {
                const { ApiSessionClient } = await import('@/api/session/sessionClient');
                // Keep sockets and the outbox outside the daemon fixture.
                const client = Object.assign(Object.create(ApiSessionClient.prototype), {
                  sessionId, startedByDaemonProcess: false, daemonTurnLifecycleNotifyTail: Promise.resolve(),
                  getMetadataSnapshot: () => ({ startedBy: 'terminal' }),
                });
                await client.notifyDaemonConnectedServiceTurnLifecycle('task_started', undefined, turnId);
                const [file] = await intents();
                expect(JSON.parse(await readFile(join(directory, file!), 'utf8')).turnId).toBe(turnId);
              } else {
                const started = lifecycle({ sessionId, event: 'task_started', turnId });
                releaseMarker.resolve();
                await expect(started)
                  .resolves.toMatchObject({ turnCustody: { status: 'recorded', activeTurnId: turnId } });
              }
              if (mode === 'completed') {
                await expect(lifecycle({ sessionId, event: 'acp_turn_settled', turnId }))
                  .resolves.toMatchObject({ turnCustody: { status: 'recorded', activeTurnId: null } });
              }
              const latest = { ...raw, latestTurnId: turnId, latestTurnStatus: mode === 'completed' ? 'completed' as const : 'failed' as const };
              vi.mocked(fetchSessionByIdCompat).mockResolvedValue(latest);
              publishTurn = () => pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
                ok: true, sessionId, rawSession: { ...latest, active: true, encryptionMode: 'plain' },
                mode: 'plain', ctx: pendingMaterializationRpcMocks.ctx,
              });
              publishTurn();
              if (mode === 'missing projection') {
                pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
                  ok: true, sessionId, rawSession: { ...raw, active: true, encryptionMode: 'plain' },
                  mode: 'plain', ctx: pendingMaterializationRpcMocks.ctx,
                });
              }
              if (mode === 'interrupted') {
                const { createConnectedServiceContinuationMessageDispatcher } = await import('./connectedServices/continuation/createConnectedServiceContinuationMessageDispatcher');
                const credential = createConnectedServiceContinuationMessageDispatcher({
                  credentials: { token: 'token-daemon', encryption: { type: 'legacy', secret: new Uint8Array(32) } },
                });
                await credential.enqueueInterruptedOriginContinuation({
                  sessionId, attemptId: 'credential', interruptedOriginId: 'credential-origin',
                  interruption: 'forced_turn_cancelled', resumePromptMode: 'standard', claudeCredentialRestart: true,
                });
              }
            }
            if (mode === 'daemon SIGKILL' && childDir) {
              await writeFile(join(directory, 'killing-daemon'), 'SIGKILL');
              process.kill(process.pid, 'SIGKILL');
              throw new Error('SIGKILL failed');
            }
            if (runner) {
              const exited = new Promise(resolve => runner!.once('exit', (_code, signal) => resolve(signal)));
              runner.kill('SIGKILL');
              expect(await exited).toBe('SIGKILL');
              await vi.waitFor(() => expect(sessionRegistryCapture.removeSessionMarker).toHaveBeenCalledWith(runner!.pid));
            }
            if (mode === 'explicit Stop' || mode === 'PID Stop') {
              await expect(harness.getStopSession()?.(mode === 'PID Stop' ? 'PID-12345' : sessionId)).resolves.toMatchObject({ status: 'stopped' });
              expect(await intents()).toHaveLength(0);
            }
            if (mode === 'archived') vi.mocked(fetchSessionByIdCompat).mockResolvedValue({ ...raw, archivedAt: 123 });
            await shutdown();
          }
          spawnHappyCLI.mockClear();
          if (mode === 'unregistered process') {
            sessionRunnerActivityBoundaryMocks.readSessionRunnerLockStatus.mockResolvedValue({
              ok: true, lock: { sessionId, pid: 54321, acquiredAtMs: 1 },
            });
          }
          let failedLaunch: Parameters<typeof waitForSessionWebhook>[0] | undefined;
          const connected = createDeferred<void>();
          let reconnect: (() => void | Promise<void>) | undefined;
          harness.apiMachine.connect.mockImplementationOnce((params?: { onConnect?: () => void | Promise<void> }) => {
            reconnect = params?.onConnect;
            if (mode === 'failed competing webhook' || mode === 'competing resume' || lateWebhook) connected.resolve();
            else void Promise.resolve(reconnect?.()).then(() => connected.resolve());
          });
          if (mode === 'late webhook via wrapper') {
            const webhook = await import('./sessions/onHappySessionWebhook');
            const actual = await vi.importActual<typeof webhook>('./sessions/onHappySessionWebhook');
            vi.mocked(webhook.createOnHappySessionWebhook).mockImplementationOnce(params =>
              actual.createOnHappySessionWebhook({ ...params, getParentPidFn: () => 12345 }));
          }
          run = startDaemon();
          await connected.promise;
          if (lateWebhook) {
            vi.mocked(waitForSessionWebhook).mockImplementationOnce(params =>
              actualSessionWebhookOwner.waitForSessionWebhook({ ...params, timeoutMs: 1 }));
            const launch = await waitForSpawnSessionRegistration();
            await expect(launch({ directory: '/tmp', existingSessionId: sessionId, spawnNonce: 'late', resume: 'vendor-plain-1',
              backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
            })).resolves.toMatchObject({ type: 'success' });
            await vi.waitFor(async () => expect(await harness.getResolveSpawnSessionByNonce()?.('late'))
              .toMatchObject({ status: 'error', errorCode: 'SESSION_WEBHOOK_TIMEOUT' }));
            const { createOnHappySessionWebhook } = await import('./sessions/onHappySessionWebhook');
            const report = vi.mocked(createOnHappySessionWebhook).mock.results.at(-1)!.value;
            const hostPid = mode === 'late webhook via wrapper' ? 12346 : 12345;
            await report(sessionId, { hostPid, path: '/tmp', startedBy: 'daemon' });
            await reconnect!();
          }
          if (mode === 'competing resume') {
            const launch = await waitForSpawnSessionRegistration();
            await expect(launch({ directory: '/tmp', existingSessionId: sessionId, spawnNonce: 'winner', resume: 'vendor-plain-1',
              backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
            })).resolves.toMatchObject({ type: 'success' });
            await vi.waitFor(async () => expect(await harness.getResolveSpawnSessionByNonce()?.('winner')).toMatchObject({ status: 'success' }));
            await reconnect!();
          }
          if (mode === 'failed competing webhook') {
            vi.mocked(waitForSessionWebhook).mockImplementationOnce(params => {
              failedLaunch = params;
              return actualSessionWebhookOwner.waitForSessionWebhook(params);
            });
            const launch = await waitForSpawnSessionRegistration();
            await expect(launch({ directory: '/tmp', existingSessionId: sessionId, spawnNonce: 'competing',
              backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
            })).resolves.toMatchObject({ type: 'success' });
            sessionRunnerActivityBoundaryMocks.readProcessRunState.mockClear();
            await reconnect!();
            await vi.waitFor(() => expect(sessionRunnerActivityBoundaryMocks.readProcessRunState).toHaveBeenCalledWith(12345));
            const pending = failedLaunch!;
            clearTimeout(pending.pidToSpawnWebhookTimeout.get(pending.pid));
            pending.pidToSpawnResultResolver.get(pending.pid)!({
              type: 'error', errorCode: 'CHILD_EXITED_BEFORE_WEBHOOK', errorMessage: 'competing child exited',
            });
            await vi.waitFor(async () => expect(await harness.getResolveSpawnSessionByNonce()?.('competing')).toMatchObject({ status: 'error' }));
            const { createOnHappySessionWebhook } = await import('./sessions/onHappySessionWebhook');
            const tracking = vi.mocked(createOnHappySessionWebhook).mock.calls.at(-1)![0];
            tracking.pidToTrackedSession.delete(pending.pid);
            expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
            spawnHappyCLI.mockClear();
            await reconnect!();
          }
          if (mode === 'unregistered process') {
            await vi.waitFor(() => expect(sessionRunnerActivityBoundaryMocks.readSessionRunnerLockStatus).toHaveBeenCalled());
            expect(spawnHappyCLI).not.toHaveBeenCalled();
            sessionRunnerActivityBoundaryMocks.readSessionRunnerLockStatus.mockResolvedValue({ ok: false, reason: 'not_found' });
            await reconnect!();
          }
          if (mode === 'legacy kill' || mode === 'archived' || mode === 'explicit Stop' || mode === 'PID Stop' || mode === 'runner Kill' || mode === 'finish' || mode === 'unresponsive daemon') {
            await vi.waitFor(async () => expect(await intents()).toHaveLength(0));
            expect(spawnHappyCLI).not.toHaveBeenCalled();
          } else {
            await vi.waitFor(() => expect(spawnHappyCLI).toHaveBeenCalledTimes(1), { timeout: 60_000 });
            expect(spawnHappyCLI.mock.calls[0]?.[0]).toEqual(expect.arrayContaining(['--existing-session', sessionId, '--resume', 'vendor-plain-1']));
            expect(await intents()).toHaveLength(1);
            if (mode === 'interrupted') {
              await vi.waitFor(() => expect(enqueueContinuation).toHaveBeenCalledTimes(2));
              expect(admitted.size).toBe(1);
            }
            if (mode === 'early terminal' || lateWebhook || mode === 'missing projection' || mode === 'terminal interruption' || mode === 'competing resume') {
              const [file] = await intents();
              const intent = async () => JSON.parse(await readFile(join(directory, file!), 'utf8'));
              if (mode === 'missing projection') {
                await vi.waitFor(() => expect(continuationAdmissionMocks.sendSessionMessage).toHaveBeenCalled());
                await expect(continuationAdmissionMocks.sendSessionMessage.mock.results.at(-1)?.value).resolves.toMatchObject({ suppressed: true });
                expect(await intent()).toMatchObject({ turnId: 'turn-before-boot', interrupted: true });
                expect(enqueueContinuation).not.toHaveBeenCalled();
                publishTurn!();
                await reconnect!();
              }
              await vi.waitFor(async () => expect(await intent()).toMatchObject({ turnId: null, interrupted: false }));
              expect(enqueueContinuation).toHaveBeenCalledTimes(1);
              expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
            }
            if (mode === 'completed') {
              const [file] = await intents();
              expect(JSON.parse(await readFile(join(directory, file!), 'utf8'))).toMatchObject({ turnId: null });
              expect(enqueueContinuation).not.toHaveBeenCalled();
            }
          }
        } finally {
          if (runner && !runner.killed) runner.kill('SIGKILL');
          if (run) await shutdown();
          realExitLifecycle.enabled = false;
          Object.defineProperty(configuration, 'happyHomeDir', { value: originalHome });
          env.restore();
          Object.defineProperty(configuration, 'daemonStateFile', { value: originalFile });
          await restoreDaemonExitBoundary(exitSpy);
        }
      }, 300_000);
  });

  it('recovers a waiting exact-machine activation from one reconnect scan without a live hint', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const rawSession = createSessionRecordFixture({
      id: 'sess_reconnect_activation',
      seq: 12,
      active: false,
      encryptionMode: 'plain',
      metadata: JSON.stringify({
        machineId: 'machine-1',
        flavor: 'codex',
        codexSessionId: 'vendor-reconnect-1',
        path: '/tmp',
      }),
      dataEncryptionKey: null,
      machineId: 'machine-1',
      path: '/tmp',
      pendingCount: 1,
      pendingVersion: 9,
      pendingActivationAuthorization: {
        requestId: 'pending-reconnect',
        requestedAt: 10,
        status: 'waiting',
      },
    });
    vi.mocked(fetchSessionsPage).mockResolvedValue({
      sessions: [rawSession],
      nextCursor: null,
      hasNext: false,
    });
    vi.mocked(fetchSessionByIdCompat).mockResolvedValue(rawSession);
    vi.mocked(readPendingQueueV2ActivationEligibilityFromServer).mockResolvedValue('eligible');
    harness.apiMachine.connect.mockImplementationOnce((params?: { onConnect?: () => void | Promise<void> }) => {
      void params?.onConnect?.();
    });
    let run: Promise<void> | null = null;

    try {
      const activationModule = await import('./sessions/activatePendingInactiveSession');
      const activationSpy = vi.spyOn(activationModule, 'activatePendingSessionRuntime');
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      await vi.waitFor(() => expect(fetchSessionsPage).toHaveBeenCalled(), { timeout: 10_000 });
      await vi.waitFor(() => expect(readPendingQueueV2ActivationEligibilityFromServer).toHaveBeenCalled(), { timeout: 10_000 });
      await vi.waitFor(() => expect(activationSpy).toHaveBeenCalledTimes(1), { timeout: 10_000 });
      await expect(activationSpy.mock.results[0]?.value).resolves.toMatchObject({ status: 'activated' });

      expect(fetchSessionsPage).toHaveBeenCalledWith({ token: 'token-daemon', limit: 200 });
      expect(readPendingQueueV2ActivationEligibilityFromServer).toHaveBeenCalledWith({
        token: 'token-daemon',
        sessionId: 'sess_reconnect_activation',
        requestId: 'pending-reconnect',
      });

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      if (run) {
        harness.requestShutdown('happier-cli');
        await run.catch(() => {});
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('leaves daemon session runner respawn disabled unless explicitly enabled', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    delete process.env.HAPPIER_DAEMON_SESSION_RESPAWN_ENABLED;

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      for (let attempt = 0; attempt < 100; attempt += 1) {
        if (sessionRespawnManagerCapture.createSessionRunnerRespawnManager.mock.calls.length > 0) break;
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      expect(sessionRespawnManagerCapture.createSessionRunnerRespawnManager).toHaveBeenCalledWith(
        expect.objectContaining({ enabled: false }),
      );
      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('enables daemon session runner respawn when explicitly requested', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    process.env.HAPPIER_DAEMON_SESSION_RESPAWN_ENABLED = 'true';

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      for (let attempt = 0; attempt < 100; attempt += 1) {
        if (sessionRespawnManagerCapture.createSessionRunnerRespawnManager.mock.calls.length > 0) break;
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      expect(sessionRespawnManagerCapture.createSessionRunnerRespawnManager).toHaveBeenCalledWith(
        expect.objectContaining({ enabled: true }),
      );

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      delete process.env.HAPPIER_DAEMON_SESSION_RESPAWN_ENABLED;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('waits for an admitted automatic terminal launch before stopping its runner', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const environment = createEnvKeyScope(['HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED']);
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
    vi.mocked(buildHappyCliSubprocessLaunchSpec).mockReturnValueOnce({
      runtime: 'node', filePath: 'node', args: [],
    });
    const { logger } = await import('@/ui/logger');
    const { resolveWindowsRemoteSessionConsoleMode } = await import('./platform/windows/windowsSessionConsoleMode');
    const { startHappySessionInVisibleWindowsConsole } = await import('./platform/windows/spawnHappyCliVisibleConsole');
    vi.mocked(resolveWindowsRemoteSessionConsoleMode).mockReturnValue('console');
    vi.mocked(startHappySessionInVisibleWindowsConsole).mockClear();
    vi.mocked(logger.infoFile).mockClear();
    let observeLaunch!: () => void;
    const launchObserved = new Promise<void>((resolve) => { observeLaunch = resolve; });
    let releaseLaunch!: () => void;
    const launchPending = new Promise<void>((resolve) => { releaseLaunch = resolve; });
    vi.mocked(startHappySessionInVisibleWindowsConsole).mockImplementationOnce(async () => {
      observeLaunch();
      await launchPending;
      return { ok: true, pid: 7777 };
    });
    let run: Promise<void> | null = null;
    let spawn: Promise<unknown> | undefined;
    let stop: Promise<StopSessionResult> | undefined;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      await waitForSpawnSessionRegistration();
      const manager = sessionRespawnManagerCapture.instances[0];
      let current = true;
      manager.markStopRequested.mockImplementation(() => { current = false; });
      spawn = manager.__params.spawnSession({
        directory: '/tmp', existingSessionId: 'sess_plain',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        codexBackendMode: 'acp', windowsRemoteSessionConsole: 'visible',
      }, { isCurrent: () => current, trackReplacement: () => {} });
      await Promise.race([
        launchObserved,
        spawn.then((result) => { throw new Error(`Session spawn settled before adapter launch: ${JSON.stringify(result)}`); }),
      ]);
      stop = harness.getStopSession()!('sess_plain');
      await vi.waitFor(() => expect(logger.infoFile).toHaveBeenCalledWith(
        '[DAEMON STOP] Recovery cancellation completed', expect.objectContaining({ sessionId: 'sess_plain' }),
      ));
      expect(stopSessionMocks.stopSession).not.toHaveBeenCalled();
      releaseLaunch();
      await expect(spawn).resolves.toMatchObject({ type: 'success', sessionId: 'sess_plain' });
      await expect(stop).resolves.toEqual({ status: 'stopped' });
      expect(stopSessionMocks.stopSession).toHaveBeenCalledWith('sess_plain', expect.anything());
      expect(manager.clearStopRequested).not.toHaveBeenCalled();
    } finally {
      releaseLaunch();
      await Promise.allSettled([spawn, stop]);
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      vi.mocked(resolveWindowsRemoteSessionConsoleMode).mockReturnValue('hidden');
      environment.restore();
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it.each(['child_exit', 'titled_report', 'legacy_report', 'title_file_failed'] as const)('settles a titled launch nonce for %s', async (outcome) => {
    const resolver = await import('./sessions/resolveSpawnWebhookResult');
    const actualResolver = await vi.importActual<typeof resolver>('./sessions/resolveSpawnWebhookResult');
    vi.mocked(resolver.resolveSpawnWebhookResult).mockImplementationOnce(actualResolver.resolveSpawnWebhookResult);
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const waitForSessionWebhookMock = vi.mocked(waitForSessionWebhook);
    const webhookControl: {
      resolve: ((value:
        | { type: 'success'; sessionId: string }
        | { type: 'error'; errorCode: 'CHILD_EXITED_BEFORE_WEBHOOK'; errorMessage: string }
      ) => void) | null;
    } = { resolve: null };
    waitForSessionWebhookMock.mockImplementationOnce((params) => {
      const completion = actualSessionWebhookOwner.waitForSessionWebhook(params);
      webhookControl.resolve = params.pidToSpawnResultResolver.get(params.pid) ?? null;
      return completion;
    });
    let run: Promise<void> | null = null;
    const { createInitialSessionTitleFile } = await import('./sessionAttachFile');
    const createTitleFile = vi.mocked(createInitialSessionTitleFile).mockClear();
    if (outcome === 'title_file_failed') {
      createTitleFile.mockRejectedValueOnce(Object.assign(new Error('Filesystem is full'), { code: 'ENOSPC' }));
    }
    const featureDecisionModule = await import('@/features/featureDecisionService');
    const featureDecisionSpy = vi.spyOn(featureDecisionModule, 'resolveCliFeatureDecisionForServer')
      .mockImplementation(async ({ featureId, env }) => {
        const serverSnapshot = { status: 'unsupported' as const, reason: 'endpoint_missing' as const };
        return { decision: featureDecisionModule.resolveCliFeatureDecision({ featureId, env, serverSnapshot }), serverSnapshot };
      });

    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 200 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      const spawnOptions = {
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        token: 'token-daemon',
        codexBackendMode: 'acp',
        spawnNonce: `spawn-nonce-fast-ack-${outcome}`,
        initialTitle: 'A title before the first turn',
        pendingFirstInput: {
          text: 'Promote this first prompt once.',
          localId: 'spawn-first:fast-ack',
        },
      };
      const claimRunner = vi.fn(async () => {
        expect(spawnHappyCLI).not.toHaveBeenCalled();
      });
      const resultPromise = spawnSession(spawnOptions, { onBeforeRunnerLaunchAccepted: claimRunner });
      const result = await Promise.race([
        resultPromise,
        new Promise<'timed-out'>((resolve) => setTimeout(() => resolve('timed-out'), 25)),
      ]);

      expect(result).not.toBe('timed-out');
      if (result === 'timed-out') {
        throw new Error('spawnSession waited for the session webhook');
      }
      expect(result).toEqual({
        type: 'success',
        runnerAcceptance: 'newly_accepted',
        spawnNonce: spawnOptions.spawnNonce,
        sessionIdStatus: 'pending',
      });
      expect(claimRunner).toHaveBeenCalledTimes(1);
      const readAcceptanceMarkers = () => sessionRegistryCapture.writeSessionMarker.mock.calls
        .map(([marker]) => marker)
        .filter((marker) => marker.happySessionId === 'PID-12345' && marker.respawn?.spawnNonce === spawnOptions.spawnNonce);
      expect(readAcceptanceMarkers()).toEqual([expect.objectContaining({
        pid: 12345,
        happySessionId: 'PID-12345',
        startedBy: 'daemon',
        cwd: '/tmp',
        respawn: expect.objectContaining({
          version: 1,
          directory: '/tmp',
          spawnNonce: spawnOptions.spawnNonce,
        }),
      })]);
      expect(readAcceptanceMarkers()[0]?.respawn).not.toHaveProperty('pendingFirstInput');
      expect(readAcceptanceMarkers()[0]?.respawn).not.toHaveProperty('initialTitle');

      const duplicateResult = await spawnSession(spawnOptions);
      expect(duplicateResult).toEqual({
        ...result,
        runnerAcceptance: 'same_request_runner',
      });
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      expect(waitForSessionWebhookMock).toHaveBeenCalledTimes(1);
      expect(readAcceptanceMarkers()).toHaveLength(1);
      const launchedChildEnv = (spawnHappyCLI.mock.calls[0]?.[1] as { env?: NodeJS.ProcessEnv } | undefined)?.env;
      expect(readPendingFirstInputFromEnv(launchedChildEnv)).toEqual(spawnOptions.pendingFirstInput);
      expect(launchedChildEnv?.HAPPIER_DAEMON_INITIAL_TITLE_FILE).toBe(outcome === 'title_file_failed' ? undefined : '/tmp/initial-title.json');
      expect(Object.values(launchedChildEnv ?? {})).not.toContain(JSON.stringify(spawnOptions.initialTitle));
      expect(createTitleFile).toHaveBeenCalledExactlyOnceWith(spawnOptions.initialTitle);

      const childExitError = {
        type: 'error' as const,
        errorCode: 'CHILD_EXITED_BEFORE_WEBHOOK' as const,
        errorMessage: 'Child process exited before session webhook (pid=12345, code=1, signal=null)',
      };
      const resolveSpawnSessionByNonce = harness.getResolveSpawnSessionByNonce();
      if (outcome === 'child_exit') {
        webhookControl.resolve?.(childExitError);
        await vi.waitFor(async () => expect(await resolveSpawnSessionByNonce?.(spawnOptions.spawnNonce)).toEqual({
          status: 'error', errorCode: childExitError.errorCode, errorMessage: childExitError.errorMessage,
        }));
        await expect(spawnSession(spawnOptions)).resolves.toEqual(childExitError);
      } else {
        const { createOnHappySessionWebhook } = await import('./sessions/onHappySessionWebhook');
        const report = vi.mocked(createOnHappySessionWebhook).mock.results.at(-1)?.value;
        if (!report) throw new Error('Expected the daemon session report handler');
        const sessionId = 'sess_titled_launch';
        await report(sessionId, {
          flavor: 'codex',
          hostPid: 12345,
          path: '/tmp', host: 'fixture-host', homeDir: '/tmp',
          happyHomeDir: '/tmp/happy-home', happyLibDir: '/tmp/lib', happyToolsDir: '/tmp/tools',
          startedBy: 'daemon',
          ...(outcome === 'titled_report' ? { summary: { text: spawnOptions.initialTitle, updatedAt: 8 } } : {}),
        });
        await vi.waitFor(async () => expect(await resolveSpawnSessionByNonce?.(spawnOptions.spawnNonce)).toEqual({
          status: 'success', sessionId, ...(outcome === 'titled_report' ? { initialTitleAccepted: true } : {}),
        }));
      }
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      webhookControl.resolve?.({ type: 'success', sessionId: 'sess_late_webhook' });
      waitForSessionWebhookMock.mockReset();
      waitForSessionWebhookMock.mockImplementation(completeReportedSession);
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
      featureDecisionSpy.mockRestore();
    }
  }, 120_000);

  it.each(['existing', 'fresh', 'encrypted', 'stale_pid', 'legacy', 'other_machine', 'unknown_process', 'lookup_failed', 'webhook_during_lookup', 'exit_during_lookup', 'locked_runner', 'wrapper', 'windows_dispatcher'] as const)('handles an accepted %s launch before its session webhook', async (startup) => {
    await stubRunnerProcessCensus('codex');
    const { configuration } = await import('@/configuration');
    const processBoundary = await import('node:child_process');
    const runnerBoundary = await import('@/utils/spawnHappyCLI');
    const httpBoundary = await import('axios');
    const controlBoundary = await import('./controlServer');
    expect(runnerBoundary.spawnHappyCLI).toBe(spawnHappyCLI);
    expect(processBoundary.spawn).toBe(spawnChildProcess);
    expect(vi.isMockFunction(processBoundary.execFileSync)).toBe(true);
    expect(vi.isMockFunction(psList)).toBe(true);
    expect(vi.isMockFunction(httpBoundary.default.get)).toBe(true);
    expect(vi.isMockFunction(controlBoundary.startDaemonControlServer)).toBe(true);
    const isFresh = startup !== 'existing';
    const actualPsList = await vi.importActual<typeof import('ps-list')>('ps-list');
    const { clearProcessSnapshotCacheForTests } = await import('./processSnapshotCache');
    // These runners have fixture PIDs; their OS inventory must describe the same
    // processes as the run-state and fingerprint boundaries below.
    vi.mocked(psList).mockResolvedValue([12345, 23456].map(pid => ({
      pid, ppid: process.pid, name: 'node',
      cmd: 'node /tmp/lib/dist/index.mjs codex --started-by daemon',
    })));
    clearProcessSnapshotCacheForTests();
    const spawnBoundary = spawnHappyCliBoundary;
    spawnHappyCLI.mockImplementationOnce(spawnBoundary).mockImplementationOnce((argv, options) => {
      const child = spawnBoundary(argv, options);
      child.pid = 12346;
      return child;
    });
    const readFingerprint = processInstanceBoundary.readProcessInstanceFingerprintSync;
    const fingerprintSpy = vi.spyOn(processInstanceBoundary, 'readProcessInstanceFingerprintSync')
      .mockImplementation(pid => pid === 23456 ? 'fixture-current-generation'
        : pid === 12345 ? (startup === 'wrapper' || startup === 'windows_dispatcher' ? 'fixture-wrapper-generation' : 'fixture-current-generation')
          : readFingerprint(pid));
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('servable');
    pendingMaterializationRpcMocks.callSessionRpc.mockResolvedValue({
      ok: false,
      errorCode: 'rpc_method_unavailable',
    });
    const explicitRecoveryCheckSpy = vi.spyOn(UsageLimitRecoveryScheduler.prototype, 'checkNow');
    const featureDecisionModule = await import('@/features/featureDecisionService');
    const featureDecisionSpy = vi.spyOn(featureDecisionModule, 'resolveCliFeatureDecisionForServer')
      .mockImplementation(async ({ featureId, env }) => {
        const serverSnapshot = { status: 'unsupported' as const, reason: 'endpoint_missing' as const };
        return {
          decision: featureDecisionModule.resolveCliFeatureDecision({ featureId, env, serverSnapshot }),
          serverSnapshot,
        };
      });
    const waitForSessionWebhookMock = vi.mocked(waitForSessionWebhook);
    const actualWebhookModule = await vi.importActual<typeof import('./spawn/waitForSessionWebhook')>(
      './spawn/waitForSessionWebhook',
    );
    const webhookControl: {
      resolve: ((session: import('./types').TrackedSession) => void) | null;
    } = { resolve: null };
    waitForSessionWebhookMock.mockImplementationOnce((params) => {
      const completion = actualWebhookModule.waitForSessionWebhook(params);
      webhookControl.resolve = params.pidToAwaiter.get(params.pid) ?? null;
      return completion;
    });
    const sessionId = 'sess_existing_startup_pending';
    const metadata: Metadata = {
      flavor: 'codex', codexSessionId: 'vendor-existing-startup-pending', path: '/tmp',
      machineId: startup === 'other_machine' ? 'machine-other' : 'machine-1',
      hostPid: startup === 'wrapper' || startup === 'windows_dispatcher' ? 23456 : 12345, startedBy: 'daemon', happyHomeDir: configuration.happyHomeDir,
      host: 'fixture-host', homeDir: '/tmp', happyLibDir: '/tmp/lib', happyToolsDir: '/tmp/tools',
      ...(startup === 'legacy' ? {} : { hostProcessInstanceFingerprint:
        startup === 'stale_pid' ? 'fixture-previous-generation' : 'fixture-current-generation' }),
    };
    if (startup === 'windows_dispatcher') {
      const { buildWindowsHostedTerminalAttachment } = await import('./platform/windows/windowsHostedSessionRuntime');
      metadata.terminal = buildWindowsHostedTerminalAttachment({
        actualMode: 'windows_terminal', requestedMode: 'windows_terminal', pid: 23456,
        windowId: 'fresh-window', title: 'fresh-title',
      });
    }
    const rawSession = createSessionRecordFixture({
      id: sessionId,
      encryptionMode: startup === 'encrypted' ? 'e2ee' : 'plain',
      metadata: startup === 'encrypted'
        ? encodeBase64(encrypt(new Uint8Array(32).fill(2), 'dataKey', metadata), 'base64')
        : JSON.stringify(metadata),
      dataEncryptionKey: null,
    });
    vi.mocked(fetchSessionByIdCompat).mockResolvedValue(rawSession);
    pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
      ok: true,
      sessionId,
      rawSession: {
        id: sessionId,
        active: true,
        encryptionMode: 'plain',
      },
      mode: 'plain',
      ctx: pendingMaterializationRpcMocks.ctx,
    });
    let run: Promise<void> | null = null;

    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      const baseOptions = {
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent' as const, agentId: 'codex' as const },
        existingSessionId: sessionId,
        token: 'token-daemon',
        initialTranscriptAfterSeq: 17,
      };

      await expect(spawnSession({
        ...baseOptions,
        ...(isFresh ? { existingSessionId: undefined, spawnNonce: 'fresh-startup-nonce' } : {}),
        executionAuthorization: { provenance: 'user_request', requestId: 'pending-local-first' },
      })).resolves.toEqual(isFresh ? {
        type: 'success',
        sessionIdStatus: 'pending',
        spawnNonce: 'fresh-startup-nonce',
        runnerAcceptance: 'newly_accepted',
      } : {
        type: 'success',
        sessionId,
        runnerAcceptance: 'newly_accepted',
      });
      expect(webhookControl.resolve).not.toBeNull();

      const webhookModule = await import('./sessions/onHappySessionWebhook');
      const reportFactory = vi.mocked(webhookModule.createOnHappySessionWebhook);
      const reportParams = reportFactory.mock.calls.at(-1)?.[0];
      const report = reportFactory.mock.results.at(-1)?.value;
      if (!reportParams || typeof report !== 'function') throw new Error('Expected real report owner');
      const trackedChild = reportParams.pidToTrackedSession.get(12345);
      if (!trackedChild) throw new Error('Expected accepted child');
      if (startup === 'wrapper') {
        trackedChild.sessionRunnerPid = 23456;
      }
      if (startup === 'windows_dispatcher') {
        const { buildWindowsHostedTerminalAttachment } = await import('./platform/windows/windowsHostedSessionRuntime');
        trackedChild.hostedTerminal = buildWindowsHostedTerminalAttachment({
          actualMode: 'windows_terminal', requestedMode: 'windows_terminal', pid: 12345,
          windowId: 'fresh-window', title: 'fresh-title',
        });
        sessionRunnerActivityBoundaryMocks.readProcessRunState.mockImplementation(async pid => pid === 12345 ? 'dead' : 'servable');
      }
      if (startup === 'locked_runner') {
        sessionRunnerActivityBoundaryMocks.readSessionRunnerLockStatus.mockResolvedValue({
          ok: true, lock: { sessionId, pid: 54321, acquiredAtMs: 1 },
        });
        pendingMaterializationRpcMocks.callSessionRpc.mockImplementation(async params =>
          params.method.endsWith('wakeCapability.v1.get')
            ? { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' }
            : { ok: true, result: 'wake_published' });
      }
      if (startup === 'unknown_process') {
        sessionRunnerActivityBoundaryMocks.readProcessRunState.mockRejectedValue(new Error('OS state unavailable'));
      }
      if (startup === 'lookup_failed') {
        vi.mocked(fetchSessionByIdCompat).mockRejectedValueOnce(new Error('Server unavailable'));
      }
      if (startup === 'webhook_during_lookup') {
        pendingMaterializationRpcMocks.callSessionRpc.mockImplementation(async params =>
          params.method.endsWith('wakeCapability.v1.get')
            ? { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' }
            : { ok: true, result: 'wake_published' });
        vi.mocked(fetchSessionByIdCompat).mockImplementationOnce(async () => {
          await report(sessionId, metadata);
          return rawSession;
        });
      }
      if (startup === 'exit_during_lookup') {
        vi.mocked(fetchSessionByIdCompat).mockImplementationOnce(async () => {
          reportParams.pidToTrackedSession.delete(12345);
          reportParams.pidToAwaiter.delete(12345);
          return rawSession;
        });
      }
      const resumeResult = await spawnSession({
        ...baseOptions,
        executionAuthorization: { provenance: 'user_request', requestId: 'pending-local-retry' },
      });
      const shouldFence = startup === 'legacy' || startup === 'unknown_process' || startup === 'lookup_failed';
      const shouldSpawn = startup === 'stale_pid' || startup === 'other_machine' || startup === 'exit_during_lookup';
      if (shouldFence) {
        expect(resumeResult).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED });
      } else {
        expect(resumeResult).toEqual({
          type: 'success', sessionId,
          runnerAcceptance: shouldSpawn ? 'newly_accepted' : 'preexisting_or_adopted',
        });
      }
      expect(spawnHappyCLI).toHaveBeenCalledTimes(shouldSpawn ? 2 : 1);
      expect(waitForSessionWebhookMock).toHaveBeenCalledTimes(shouldSpawn ? 2 : 1);
      if (startup !== 'webhook_during_lookup' && startup !== 'locked_runner') {
        expect(pendingMaterializationRpcMocks.callSessionRpc).not.toHaveBeenCalled();
        expect(explicitRecoveryCheckSpy).not.toHaveBeenCalled();
        expect(materializeNextPendingQueueV2MessageViaHttp).not.toHaveBeenCalled();
      }
      if (startup === 'stale_pid' || startup === 'legacy' || startup === 'lookup_failed' || startup === 'other_machine' || startup === 'locked_runner') {
        expect(trackedChild.happySessionId).toBeUndefined();
        // A later genuine webhook must still be able to bind the actual new Session.
        if (startup === 'stale_pid') {
          await report('sess_actual_fresh_child', { ...metadata, hostProcessInstanceFingerprint: 'fixture-current-generation' });
          expect(trackedChild.happySessionId).toBe('sess_actual_fresh_child');
        }
      }
      if (startup === 'fresh' || startup === 'encrypted' || startup === 'unknown_process' || startup === 'wrapper' || startup === 'windows_dispatcher') {
        expect(trackedChild.happySessionId).toBe(sessionId);
        expect(reportParams.pidToAwaiter.has(12345)).toBe(true);
      }

      webhookControl.resolve?.({
        pid: 12345,
        startedBy: 'daemon',
        happySessionId: sessionId,
      });
      await new Promise((resolve) => setTimeout(resolve, 0));
      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      webhookControl.resolve?.({
        pid: 12345,
        startedBy: 'daemon',
        happySessionId: sessionId,
      });
      waitForSessionWebhookMock.mockReset();
      waitForSessionWebhookMock.mockImplementation(completeReportedSession);
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
      featureDecisionSpy.mockRestore();
      fingerprintSpy.mockRestore();
      vi.mocked(psList).mockImplementation(actualPsList.default);
      clearProcessSnapshotCacheForTests();
      spawnHappyCLI.mockReset();
      spawnHappyCLI.mockImplementation(spawnBoundary);
    }
  });

  it('does not launch a runner when the handoff acceptance claim fails', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;
    const featureDecisionModule = await import('@/features/featureDecisionService');
    const featureDecisionSpy = vi.spyOn(featureDecisionModule, 'resolveCliFeatureDecisionForServer')
      .mockImplementation(async ({ featureId, env }) => {
        const serverSnapshot = { status: 'unsupported' as const, reason: 'endpoint_missing' as const };
        return { decision: featureDecisionModule.resolveCliFeatureDecision({ featureId, env, serverSnapshot }), serverSnapshot };
      });

    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 200 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) throw new Error('Expected spawnSession to be registered');

      const claimError = new Error('durable handoff claim failed');
      const claimAttemptIdentity = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const spawnOptions = {
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        token: 'token-daemon',
        codexBackendMode: 'acp',
        spawnNonce: `handoff-claim-failure-${claimAttemptIdentity}`,
        pendingFirstInput: {
          text: 'Keep this Pending input with the caller when acceptance fails.',
          localId: `spawn-first:${claimAttemptIdentity}`,
        },
        executionAuthorization: {
          provenance: 'user_request' as const,
          requestId: `handoff-claim-failure-local-id-${claimAttemptIdentity}`,
        },
      };
      await expect(spawnSession(spawnOptions, {
        onBeforeRunnerLaunchAccepted: async () => { throw claimError; },
      })).resolves.toMatchObject({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
        errorMessage: expect.stringContaining(claimError.message),
      });
      expect(spawnHappyCLI).not.toHaveBeenCalled();
      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      featureDecisionSpy.mockRestore();
      if (run) {
        harness.requestShutdown('happier-cli');
        await run.catch(() => undefined);
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('does not treat webhook metadata bindings and task start as provider activity recovery proof', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const shutdownExitCalls = exitSpy.mock.calls;
    let watchdogCompletion: unknown;
    let firingWatchdog = false;
    let releaseWatchdogGrace!: () => void;
    let observeWatchdogGrace!: () => void;
    const watchdogGraceElapsed = new Promise<void>(resolve => { observeWatchdogGrace = resolve; });
    const scheduleTimeout = globalThis.setTimeout;
    vi.spyOn(globalThis, 'setTimeout').mockImplementation(((...timerArgs: Parameters<typeof setTimeout>) => {
      if (firingWatchdog && timerArgs[1] === 100) {
        const [callback, delay, ...callbackArgs] = timerArgs;
        // The watchdog's existing grace timer elapses normally; its OS delivery
        // is held until ordinary cleanup has returned, reproducing the CI overlap.
        releaseWatchdogGrace = () => callback(...callbackArgs);
        return scheduleTimeout(observeWatchdogGrace, delay);
      }
      return scheduleTimeout(...timerArgs);
    }) as typeof setTimeout);
    let enterCleanup!: () => void;
    let releaseCleanup!: () => void;
    const cleanupEntered = new Promise<void>(resolve => { enterCleanup = resolve; });
    const cleanupReleased = new Promise<void>(resolve => { releaseCleanup = resolve; });
    const { stopCaffeinate } = await import('@/integrations/caffeinate');
    vi.mocked(stopCaffeinate).mockImplementationOnce(async () => {
      enterCleanup();
      await cleanupReleased;
    });
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
    const trackedSessionCapture: {
      current: Map<number, {
        pid: number;
        startedBy: string;
        happySessionId?: string;
        happySessionMetadataFromLocalWebhook?: Record<string, unknown>;
        spawnOptions?: Record<string, unknown>;
      }> | null;
    } = { current: null };
    vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
      trackedSessionCapture.current = pidToTrackedSession as typeof trackedSessionCapture.current;
      return vi.fn();
    });

    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      for (let attempt = 0; attempt < 100; attempt += 1) {
        if (harness.getTurnLifecycleHandler() && trackedSessionCapture.current) break;
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      const turnLifecycleHandler = harness.getTurnLifecycleHandler();
      if (!turnLifecycleHandler) {
        throw new Error('Expected connected-service turn lifecycle handler to be registered');
      }
      const trackedSessions = trackedSessionCapture.current;
      if (!trackedSessions) {
        throw new Error('Expected tracked session map from webhook wiring');
      }

      trackedSessions.set(7301, {
        pid: 7301,
        startedBy: 'daemon',
        happySessionId: 'sess_metadata_bindings',
        spawnOptions: {
          directory: '/tmp/workspace',
          backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        },
        happySessionMetadataFromLocalWebhook: {
          id: 'sess_metadata_bindings',
          flavor: 'claude',
          connectedServices: {
            v: 1,
            bindingsByServiceId: {
              'claude-subscription': {
                source: 'connected',
                selection: 'group',
                groupId: 'claude',
                profileId: 'leeroy_bat',
              },
            },
          },
        },
      });

      await expect(turnLifecycleHandler({
        sessionId: 'sess_metadata_bindings',
        event: 'task_started',
      })).resolves.toEqual({
        status: 'continue',
        turnCustody: {
          status: 'ignored_missing_exact_turn',
          activeTurnId: null,
        },
      });

      expect(providerActivityRecorderCapture.record).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      // Capture the timer armed at shutdown admission before later drain budgets
      // install their own timers with the same duration.
      await Promise.resolve();
      const fireWatchdog = deliverShutdownWatchdog;
      await cleanupEntered;
      // Deliver the existing watchdog at the OS timer boundary while cleanup is
      // pending. Its real 100ms grace period then overlaps normal completion.
      if (!fireWatchdog) throw new Error('Expected the shutdown watchdog to be armed');
      firingWatchdog = true;
      watchdogCompletion = fireWatchdog();
      firingWatchdog = false;
      expect(releaseWatchdogGrace).toBeTypeOf('function');
      await watchdogGraceElapsed;
      releaseCleanup();
      await run;
      run = null;
    } finally {
      releaseCleanup();
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(() => vi.fn());
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      if (watchdogCompletion) {
        releaseWatchdogGrace();
      }
      await restoreDaemonExitBoundary(exitSpy);
      if (watchdogCompletion) {
        await expect(watchdogCompletion).resolves.toBeUndefined();
        expect([...new Set(shutdownExitCalls.map(([code]) => code))]).toEqual([0]);
      }
    }
  });

  it('ignores dead connected-service restart intents during startup without respawning', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [
          {
            kind: 'dead',
            sessionId: 'sess-durable-restart',
            pid: 7301,
            requestedAtMs: 1_000,
            spawnOptions: {
              directory: '/tmp/workspace-durable',
              backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
              resume: 'claude-durable-thread',
              approvedNewDirectoryCreation: true,
            },
            vendorResumeId: 'claude-durable-thread',
          },
        ] as any,
      }));

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      await new Promise((resolve) => setTimeout(resolve, 0));

      const manager = sessionRespawnManagerCapture.instances[0];
      expect(manager?.handleUnexpectedExit).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      }));
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('ignores dead connected-service restart intents during startup when only the happy session id is resumable', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [
          {
            kind: 'dead',
            sessionId: 'sess-existing-session-restart',
            pid: 7303,
            requestedAtMs: 1_250,
            spawnOptions: {
              directory: '/tmp/workspace-existing-session',
              backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
              existingSessionId: 'sess-existing-session-restart',
              approvedNewDirectoryCreation: true,
            },
            vendorResumeId: null,
          },
        ] as any,
      }));

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      await new Promise((resolve) => setTimeout(resolve, 0));

      const manager = sessionRespawnManagerCapture.instances[0];
      expect(manager?.handleUnexpectedExit).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      }));
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('does not force-respawn orphaned dead OpenCode startup markers', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [
          {
            sessionId: 'sess-opencode-startup-restart',
            pid: 7302,
          },
        ],
        connectedServiceRestartIntents: [],
      }));

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      await new Promise((resolve) => setTimeout(resolve, 0));

      const manager = sessionRespawnManagerCapture.instances[0];
      expect(manager?.handleUnexpectedExit).not.toHaveBeenCalled();
      expect(sessionRegistryCapture.removeSessionMarker).not.toHaveBeenCalledWith(7302);

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      }));
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('does not route dead startup terminal markers through the respawn manager', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [{ sessionId: 'sess-terminal-startup-restart', pid: 7304 }],
        connectedServiceRestartIntents: [],
      }));

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      for (let attempt = 0; attempt < 80; attempt += 1) {
        if (sessionRespawnManagerCapture.createSessionRunnerRespawnManager.mock.calls.length > 0) break;
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      const manager = sessionRespawnManagerCapture.instances[0];
      expect(manager?.handleUnexpectedExit).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      }));
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('publishes passive orphan state without attempting terminal recovery', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      harness.apiMachine.connect.mockClear();
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [{ sessionId: 'sess-terminal-already-running', pid: 7305 }],
        connectedServiceRestartIntents: [],
      }));

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      for (let attempt = 0; attempt < 500; attempt += 1) {
        if (orphanedStartupSessionEndsCapture.publishOrphanedStartupSessionEnds.mock.calls.length > 0) break;
        await new Promise((resolve) => setTimeout(resolve, 5));
      }
      const manager = sessionRespawnManagerCapture.instances[0];
      expect(manager).toBeDefined();
      expect(manager?.handleUnexpectedExit).not.toHaveBeenCalled();
      expect(orphanedStartupSessionEndsCapture.publishOrphanedStartupSessionEnds).toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      }));
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('tracks respawn environment variables from the effective launched Claude child env', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    const claudeConfigDirOriginal = process.env.CLAUDE_CONFIG_DIR;
    const startupSourceOriginal = process.env.HAPPIER_DAEMON_STARTUP_SOURCE;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    process.env.CLAUDE_CONFIG_DIR = '/tmp/claude-config';
    delete process.env.HAPPIER_DAEMON_STARTUP_SOURCE;

    try {
      const backendsCatalog = await import('@/backends/catalog');
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      const { claudeDaemonSpawnHooks } = await import('@/backends/claude/daemon/spawnHooks');

      const trackedSessionCapture: {
        current: Map<number, {
          pid: number;
          spawnOptions?: {
            environmentVariables?: Record<string, string>;
          };
        }> | null;
      } = { current: null };

      vi.mocked(backendsCatalog.requireCatalogEntry).mockImplementation(() => ({
        id: 'claude',
        cliSubcommand: 'claude',
        vendorResumeSupport: 'supported',
        getDaemonSpawnHooks: async () => ({
          ...claudeDaemonSpawnHooks,
          validateSpawn: async () => ({ ok: true as const }),
        }),
      }));
      vi.mocked(backendsCatalog.resolveCatalogAgentId).mockReturnValue('claude');
      vi.mocked(backendsCatalog.resolveAgentCliSubcommand).mockReturnValue('claude');
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
        trackedSessionCapture.current = pidToTrackedSession as typeof trackedSessionCapture.current;
        return vi.fn();
      });

      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; !spawnSession && attempt < 100; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 10));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      const spawnResult = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        token: 't',
      });

      expect(spawnResult.type).toBe('success');

      const directLaunchCall = spawnHappyCLI.mock.calls[0];
      const wrappedLaunchCall = spawnChildProcess.mock.calls[0] as unknown;
      const wrappedLaunchOptions =
        Array.isArray(wrappedLaunchCall) && wrappedLaunchCall.length >= 3
          ? (wrappedLaunchCall[2] as { env?: Record<string, string> } | undefined)
          : undefined;
      const launchedEnv = directLaunchCall
        ? (directLaunchCall[1] as { env?: Record<string, string> } | undefined)?.env
        : wrappedLaunchOptions?.env;

      if (!launchedEnv) {
        throw new Error('Expected daemon session spawn to capture the launched child environment');
      }

      expect(launchedEnv?.CLAUDE_CONFIG_DIR).toBe('/tmp/claude-config');

      const trackedSessions = trackedSessionCapture.current;
      if (!trackedSessions) {
        throw new Error('Expected tracked session map from webhook wiring');
      }

      expect(trackedSessions.get(12345)?.spawnOptions?.environmentVariables?.CLAUDE_CONFIG_DIR).toBe('/tmp/claude-config');

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      const backendsCatalog = await import('@/backends/catalog');
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      vi.mocked(backendsCatalog.requireCatalogEntry).mockImplementation(() => ({
        id: 'codex',
        cliSubcommand: 'codex',
        vendorResumeSupport: 'supported',
      }));
      vi.mocked(backendsCatalog.resolveCatalogAgentId).mockReturnValue('codex');
      vi.mocked(backendsCatalog.resolveAgentCliSubcommand).mockReturnValue('codex');
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(() => vi.fn());
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      if (claudeConfigDirOriginal === undefined) {
        delete process.env.CLAUDE_CONFIG_DIR;
      } else {
        process.env.CLAUDE_CONFIG_DIR = claudeConfigDirOriginal;
      }
      if (startupSourceOriginal === undefined) {
        delete process.env.HAPPIER_DAEMON_STARTUP_SOURCE;
      } else {
        process.env.HAPPIER_DAEMON_STARTUP_SOURCE = startupSourceOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it.each([
    'wake', 'wake_rpc_failed', 'resume_after_stop', 'respawn_with_nonce', 'early_webhook', 'marker_write_failed', 'early_webhook_marker_failed',
    'tmux_creation_unconfirmed', 'tmux_creation_not_started',
    'herdr_creation_unconfirmed', 'herdr_creation_stopped',
    'binding_write_failed', 'windows_binding_write_failed', 'binding_exit_overlap', 'committed_binding_exit_overlap', 'heartbeat_binding_exit_overlap', 'tmux_binding_exit_overlap',
    'early_regular_exit', 'early_regular_report_exit', 'exit_before_first_report', 'wrapper_promotion',
    'runner_record_exit', 'runner_record_report_exit', 'runner_record_report_survives', 'runner_record_report_survives_new',
    'ready_nonce_replay', 'unready_nonce_replay', 'unbound_nonce_replay', 'restored_plain_nonce_replay',
    'wrong_binding_nonce_replay', 'sameid_wrong_mode_nonce_replay', 'late_binding_nonce_replay', 'late_geometry_nonce_replay',
    'wrong_marker_session_nonce_replay', 'wrong_marker_pid_nonce_replay', 'wrong_marker_identity_nonce_replay',
    'late_retiring_nonce_replay', 'late_owner_nonce_replay', 'missing_id_nonce_replay', 'legacy_windows_nonce_replay', 'wrong_windows_nonce_replay',
    'console_nonce_replay', 'tmux_nonce_replay', 'zellij_nonce_replay', 'pty_console_missing_id_nonce_replay',
  ] as const)('completes an accepted runner through real owners (%s)', async (contract) => {
    const runContract = async (api?: Parameters<Parameters<typeof withHerdrApi>[0]>[0]) => {
    const { configuration } = await import('@/configuration');
    const originalHome = configuration.happyHomeDir;
    const fixtureHome = await mkdtemp(join(tmpdir(), 'happier-hosted-completion-'));
    const originalActiveServerDir = configuration.activeServerDir;
    let enteredRunnerLedger!: () => void;
    let releaseRunnerLedger!: () => void;
    const runnerLedgerEntered = new Promise<void>((resolve) => { enteredRunnerLedger = resolve; });
    const runnerLedgerReleased = new Promise<void>((resolve) => { releaseRunnerLedger = resolve; });
    // The daemon's per-session ledger lives under the active server directory it reads at startup.
    if (contract.startsWith('runner_record_')) {
      Object.defineProperty(configuration, 'activeServerDir', { value: join(fixtureHome, 'servers', 'active') });
      // A connected-service session report reconciles runtime targets against the account profile.
      archiveHttp.accountProfile = { id: 'fixture-account', connectedServicesV2: [{
        serviceId: 'openai-codex',
        profiles: [{ profileId: 'fixture-profile', status: 'connected' }],
        groups: [{ groupId: 'fixture-group', activeProfileId: 'fixture-profile', memberProfileIds: ['fixture-profile'] }],
      }] };
    }
    const previousRefresh = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    const previousNonceTtl = process.env.HAPPIER_DAEMON_SPAWN_ACCEPTED_NONCE_TTL_MS;
    const previousExitPoll = process.env.HAPPIER_DAEMON_VISIBLE_CONSOLE_EXIT_POLL_MS;
    const previousHeartbeatInterval = process.env.HAPPIER_DAEMON_HEARTBEAT_INTERVAL;
    const previousTmuxInlineLimit = process.env.HAPPIER_CLI_TMUX_INLINE_SPAWN_MAX_CHARS;
    const previousHerdrBinary = process.env.HERDR_BIN_PATH;
    const isTmuxCreation = contract === 'tmux_creation_unconfirmed' || contract === 'tmux_creation_not_started';
    const isHerdrCreation = contract === 'herdr_creation_unconfirmed' || contract === 'herdr_creation_stopped';
    const isTmux = contract === 'tmux_binding_exit_overlap' || isTmuxCreation;
    const isWindows = contract === 'windows_binding_write_failed';
    const isHeartbeatExit = contract === 'heartbeat_binding_exit_overlap' || contract === 'tmux_binding_exit_overlap';
    const isCommittedBindingExit = contract === 'committed_binding_exit_overlap';
    const isBindingExit = contract === 'binding_exit_overlap' || isCommittedBindingExit || isHeartbeatExit;
    const isRestoredPlain = contract === 'restored_plain_nonce_replay';
    const isWrapperPromotion = contract === 'wrapper_promotion';
    const isExitBeforeFirstReport = contract === 'exit_before_first_report';
    // The child exits (optionally after reporting) while the accepted runner's
    // per-session ledger record is still being written, before the accepted marker.
    // Or the child reports while that record is held and keeps running: its report marker
    // must survive acceptance, for an existing session and for a new launch.
    const isRunnerRecordSurvivingReport = contract === 'runner_record_report_survives' || contract === 'runner_record_report_survives_new';
    const isRunnerRecordExit = contract === 'runner_record_exit' || contract === 'runner_record_report_exit' || isRunnerRecordSurvivingReport;
    const isEarlyRegularExit = contract === 'early_regular_exit' || contract === 'early_regular_report_exit' || isWrapperPromotion || isExitBeforeFirstReport
      || isRunnerRecordExit;
    const fixtureAgent = isEarlyRegularExit || isRestoredPlain || isWindows ? 'codex' : 'claude';
    await stubRunnerProcessCensus(fixtureAgent);
    const isNonceReplay = contract.endsWith('_nonce_replay');
    const recoveredReady = contract === 'ready_nonce_replay' || isRestoredPlain || contract === 'missing_id_nonce_replay' || contract === 'legacy_windows_nonce_replay'
      || contract === 'console_nonce_replay' || contract === 'tmux_nonce_replay' || contract === 'zellij_nonce_replay';
    let replayClockOffset = 0;
    const realNow = Date.now.bind(Date);
    const replayClock = isNonceReplay ? vi.spyOn(Date, 'now').mockImplementation(() => realNow() + replayClockOffset) : undefined;
    if (isNonceReplay) {
      process.env.HAPPIER_DAEMON_SPAWN_ACCEPTED_NONCE_TTL_MS = '3000';
    }
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    process.env.HAPPIER_DAEMON_SESSION_RESPAWN_ENABLED = isEarlyRegularExit || isBindingExit ? 'false' : 'true';
    if (contract === 'binding_exit_overlap' || isCommittedBindingExit) process.env.HAPPIER_DAEMON_VISIBLE_CONSOLE_EXIT_POLL_MS = '10';
    if (isHeartbeatExit) {
      process.env.HAPPIER_DAEMON_HEARTBEAT_INTERVAL = '10';
      process.env.HAPPIER_DAEMON_VISIBLE_CONSOLE_EXIT_POLL_MS = '60000';
    }
    process.env.HAPPIER_DAEMON_SESSION_RESPAWN_BASE_DELAY_MS = '50';
    process.env.HAPPIER_DAEMON_SESSION_RESPAWN_JITTER_MS = '0';
    Object.defineProperty(configuration, 'happyHomeDir', { value: fixtureHome });
    vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    // OS presence is the boundary; the webhook wait, binding, presentation and restart policy stay real.
    const originalKill = process.kill.bind(process);
    let fixtureRunnerAlive = true;
    let fixtureExitObserved = false;
    vi.spyOn(process, 'kill').mockImplementation(((pid, signal) => {
      if (isWrapperPromotion && pid === 23456 && signal === 0) return true;
      if (pid === 12345 && signal === 0) {
        if (!fixtureRunnerAlive) {
          fixtureExitObserved = true;
          throw Object.assign(new Error('Fixture runner exited'), { code: 'ESRCH' });
        }
        return true;
      }
      return originalKill(pid, signal);
    }) as typeof process.kill);
    const [catalog, actualCatalog, waiter, actualWaiter, visible, actualVisible, resolver, actualResolver,
      webhook, actualWebhook, respawn, actualRespawn, attachments, actualAttachments, runtime] = await Promise.all([
      import('@/backends/catalog'), vi.importActual<typeof import('@/backends/catalog')>('@/backends/catalog'),
      import('./spawn/waitForSessionWebhook'), vi.importActual<typeof import('./spawn/waitForSessionWebhook')>('./spawn/waitForSessionWebhook'),
      import('./sessions/visibleConsoleSpawnWaiter'), vi.importActual<typeof import('./sessions/visibleConsoleSpawnWaiter')>('./sessions/visibleConsoleSpawnWaiter'),
      import('./sessions/resolveSpawnWebhookResult'), vi.importActual<typeof import('./sessions/resolveSpawnWebhookResult')>('./sessions/resolveSpawnWebhookResult'),
      import('./sessions/onHappySessionWebhook'), vi.importActual<typeof import('./sessions/onHappySessionWebhook')>('./sessions/onHappySessionWebhook'),
      import('./processSupervision/sessionRunnerRespawn'), vi.importActual<typeof import('./processSupervision/sessionRunnerRespawn')>('./processSupervision/sessionRunnerRespawn'),
      import('@/terminal/attachment/terminalAttachmentInfo'), vi.importActual<typeof import('@/terminal/attachment/terminalAttachmentInfo')>('@/terminal/attachment/terminalAttachmentInfo'),
      import('@/utils/spawnHappyCLI'),
    ]);
    const restoreDelegates: Array<() => void> = [];
    const delegateToActual = <T extends (...args: never[]) => unknown>(
      target: MockInstance<T>,
      actual: Parameters<MockInstance<T>['mockImplementation']>[0],
    ) => {
      const previous = target.getMockImplementation();
      target.mockImplementation(actual);
      restoreDelegates.push(() => {
        target.mockReset();
        if (previous) target.mockImplementation(previous);
      });
    };
    if (fixtureAgent === 'claude') {
      setActiveAccountSettingsSnapshot({
        source: 'network', settingsVersion: 1, loadedAtMs: Date.now(), settingsSecretsReadKeys: [],
        settings: accountSettingsParse({ claudeUnifiedTerminalEnabled: false }),
      });
      delegateToActual(vi.mocked(fetchSessionByIdCompat), async () => createSessionRecordFixture({
        id: 'sess_plain', encryptionMode: 'plain', dataEncryptionKey: null,
        metadata: JSON.stringify({ flavor: 'claude', claudeSessionId: 'vendor-claude-1', path: '/tmp' }),
      }));
    }
    if (isHerdrCreation && api) {
      // The shim substitutes only the external native executable; registry, version
      // admission, socket protocol, and creation/cleanup decisions remain real.
      process.env.HERDR_BIN_PATH = api.binary;
      const binaries = await import('@/integrations/herdr/runtimeBinary');
      const actualBinaries = await vi.importActual<typeof import('@/integrations/herdr/runtimeBinary')>('@/integrations/herdr/runtimeBinary');
      delegateToActual(vi.mocked(binaries.resolveHerdrRuntimeBinary), actualBinaries.resolveHerdrRuntimeBinary);
      api.faults.set('pane.get', 'error');
      if (contract === 'herdr_creation_unconfirmed') api.faults.set('pane.close', 'error');
      const clients = await import('@/integrations/herdr/client');
      const actualClients = await vi.importActual<typeof import('@/integrations/herdr/client')>('@/integrations/herdr/client');
      // Only the external socket address changes; inventory parsing and creation/cleanup stay real.
      delegateToActual(vi.mocked(clients.createHerdrClient), (params) => actualClients.createHerdrClient({ ...params, socketPath: api.socketPath }));
      const hosts = await import('@/integrations/terminalHost/defaultRegistry');
      const actualHosts = await vi.importActual<typeof import('@/integrations/terminalHost/defaultRegistry')>('@/integrations/terminalHost/defaultRegistry');
      delegateToActual(vi.mocked(hosts.createDefaultTerminalHostRegistry), () => actualHosts.createDefaultTerminalHostRegistry({ zellijBinary: null }));
    }
    delegateToActual(vi.mocked(catalog.requireCatalogEntry), actualCatalog.requireCatalogEntry);
    delegateToActual(vi.mocked(catalog.resolveCatalogAgentId), actualCatalog.resolveCatalogAgentId);
    delegateToActual(vi.mocked(catalog.resolveAgentCliSubcommand), actualCatalog.resolveAgentCliSubcommand);
    if (isWindows) {
      Object.defineProperty(process, 'platform', { ...ORIGINAL_PLATFORM_DESCRIPTOR, value: 'win32' });
      const modes = await import('./platform/windows/windowsSessionConsoleMode');
      const actualModes = await vi.importActual<typeof import('./platform/windows/windowsSessionConsoleMode')>('./platform/windows/windowsSessionConsoleMode');
      delegateToActual(vi.mocked(modes.resolveWindowsRemoteSessionConsoleMode), actualModes.resolveWindowsRemoteSessionConsoleMode);
      const consoleTransport = await import('./platform/windows/spawnHappyCliVisibleConsole');
      delegateToActual(vi.mocked(consoleTransport.startHappySessionInVisibleWindowsConsole), async () => ({ ok: true as const, pid: 12345 }));
    }
    if (isHeartbeatExit) {
      const heartbeat = await import('./lifecycle/heartbeat');
      const actualHeartbeat = await vi.importActual<typeof import('./lifecycle/heartbeat')>('./lifecycle/heartbeat');
      delegateToActual(vi.mocked(heartbeat.startDaemonHeartbeatLoop), actualHeartbeat.startDaemonHeartbeatLoop);
    }
    delegateToActual(vi.mocked(catalog.getVendorResumeSupport), actualCatalog.getVendorResumeSupport);
    if (isNonceReplay || isCommittedBindingExit || isHeartbeatExit) {
      const actualProcessState = await vi.importActual<typeof import('./processRunState')>('./processRunState');
      delegateToActual(sessionRunnerActivityBoundaryMocks.readProcessRunState, actualProcessState.readProcessRunState);
    }
    let webhookTimeouts: Parameters<typeof actualWaiter.waitForSessionWebhook>[0]['pidToSpawnWebhookTimeout'] | undefined;
    let webhookResolvers: Parameters<typeof actualWaiter.waitForSessionWebhook>[0]['pidToSpawnResultResolver'] | undefined;
    delegateToActual(vi.mocked(waiter.waitForSessionWebhook), (params) => {
      webhookTimeouts = params.pidToSpawnWebhookTimeout;
      webhookResolvers = params.pidToSpawnResultResolver;
      return actualWaiter.waitForSessionWebhook(params);
    });
    const exitPolls: ReturnType<typeof setInterval>[] = [];
    const originalSetInterval = globalThis.setInterval;
    vi.spyOn(globalThis, 'setInterval').mockImplementation(((...args: Parameters<typeof setInterval>) => {
      const timer = originalSetInterval(...args);
      exitPolls.push(timer);
      return timer;
    }) as typeof setInterval);
    const availabilityTimers: ReturnType<typeof setTimeout>[] = [];
    let tmuxLaunchHandoffPath: string | undefined;
    if (isTmux) {
      if (isTmuxCreation) process.env.HAPPIER_CLI_TMUX_INLINE_SPAWN_MAX_CHARS = '1';
      const originalSetTimeout = globalThis.setTimeout;
      vi.spyOn(globalThis, 'setTimeout').mockImplementation(((...args: Parameters<typeof setTimeout>) => {
        const timer = originalSetTimeout(...args);
        if (args[1] === 60_000) availabilityTimers.push(timer);
        return timer;
      }) as typeof setTimeout);
      const tmux = await import('@/integrations/tmux');
      const actualTmux = await vi.importActual<typeof import('@/integrations/tmux')>('@/integrations/tmux');
      delegateToActual(vi.mocked(tmux.isTmuxAvailable), actualTmux.isTmuxAvailable);
      const childProcess = await import('node:child_process');
      // Only the OS tmux client transport is replaced; parsing, argv construction,
      // launch ownership and attachment binding remain the actual implementation.
      delegateToActual(vi.mocked(childProcess.spawn), ((command: string, args: readonly string[]) => {
        if (command !== 'tmux') throw new Error('Unexpected fixture process');
        const child = new EventEmitter();
        const stdout = new EventEmitter();
        const stderr = new EventEmitter();
        Object.assign(child, { stdout, stderr });
        queueMicrotask(() => {
          if (args.includes('new-window') && isTmuxCreation) {
            tmuxLaunchHandoffPath = /'([^']*happier-tmux-spawn-[^']*\/spawn\.sh)'/.exec(args[args.length - 1] ?? '')?.[1];
            if (contract === 'tmux_creation_not_started') {
              stderr.emit('data', 'create window failed: index 1 in use.');
              child.emit('close', 1);
            } else {
              // The tmux server has accepted creation; the client reply cannot
              // prove the immutable window identity. It is not a failed spawn.
              stdout.emit('data', '12345\tmalformed-window-id\n');
              child.emit('close', 0);
            }
          } else {
            stdout.emit('data', args.includes('new-window') ? '12345\t@1\n' : 'happier-fixture\n');
            child.emit('close', 0);
          }
        });
        return child;
      }) as unknown as typeof childProcess.spawn);
    }
    delegateToActual(vi.mocked(visible.waitForVisibleConsoleSessionWebhook), actualVisible.waitForVisibleConsoleSessionWebhook);
    delegateToActual(vi.mocked(resolver.resolveSpawnWebhookResult), actualResolver.resolveSpawnWebhookResult);
    delegateToActual(vi.mocked(attachments.writeTerminalAttachmentInfo), actualAttachments.writeTerminalAttachmentInfo);
    delegateToActual(vi.mocked(runtime.buildHappyCliSubprocessLaunchSpec), (args) => ({
      runtime: 'node' as const, filePath: '/test/admitted-happier', args: [...args],
    }));
    let manager: import('./processSupervision/sessionRunnerRespawn').SessionRunnerRespawnManager | undefined;
    delegateToActual(vi.mocked(respawn.createSessionRunnerRespawnManager), (params) => {
      manager = actualRespawn.createSessionRunnerRespawnManager(params);
      return manager;
    });
    let report: ReturnType<typeof actualWebhook.createOnHappySessionWebhook> | undefined;
    let reportedPublication: Promise<void> | undefined;
    let releaseReportCensus!: () => void;
    const reportCensusReleased = new Promise<void>((resolve) => { releaseReportCensus = resolve; });
    let firstReportOwner: import('./types').TrackedSession | undefined;
    let tracked: Map<number, import('./types').TrackedSession> | undefined;
    let awaiters: Map<number, (session: import('./types').TrackedSession) => void> | undefined;
    delegateToActual(vi.mocked(webhook.createOnHappySessionWebhook), (params) => {
      tracked = params.pidToTrackedSession;
      awaiters = params.pidToAwaiter;
      report = actualWebhook.createOnHappySessionWebhook({
        ...params,
        ...(contract === 'pty_console_missing_id_nonce_replay' ? {
          onTrackedSessionReported: (session: import('./types').TrackedSession) => {
            reportedPublication = Promise.resolve(params.onTrackedSessionReported?.(session));
            return reportedPublication;
          },
        } : {}),
        ...(isWrapperPromotion ? { getParentPidFn: () => 12345 } : {}),
        ...(isExitBeforeFirstReport ? { findHappyProcessByPidFn: async () => { await reportCensusReleased; return null; } } : {}),
      });
      return report;
    });
    let enteredMarker!: () => void;
    let releaseMarker!: () => void;
    const markerEntered = new Promise<void>((resolve) => { enteredMarker = resolve; });
    const markerReleased = new Promise<void>((resolve) => { releaseMarker = resolve; });
    let enteredBinding!: () => void;
    let releaseBinding!: () => void;
    const bindingEntered = new Promise<void>((resolve) => { enteredBinding = resolve; });
    const bindingReleased = new Promise<void>((resolve) => { releaseBinding = resolve; });
    const regularChildEvents = new EventEmitter();
    let regularAttachFilePath: string | undefined;
    if (isEarlyRegularExit || isHerdrCreation) {
      const exits = await import('./sessions/onChildExited');
      delegateToActual(vi.mocked(exits.createOnChildExited), actualChildExitOwner.createOnChildExited);
      const attachFiles = await import('./sessionAttachFile');
      const actualAttachFiles = await vi.importActual<typeof import('./sessionAttachFile')>('./sessionAttachFile');
      delegateToActual(vi.mocked(attachFiles.createSessionAttachFile), async (params) => {
        const attachment = await actualAttachFiles.createSessionAttachFile(params);
        regularAttachFilePath = attachment.filePath;
        return attachment;
      });
      if (isEarlyRegularExit) spawnHappyCLI.mockImplementationOnce(() => ({
        pid: 12345, stdout: null, stderr: null, unref: vi.fn(),
        on: vi.fn((event: string, listener: (...args: unknown[]) => void) => regularChildEvents.on(event, listener)),
      }));
    }
    if (isBindingExit) {
      const exits = await import('./sessions/onChildExited');
      delegateToActual(vi.mocked(exits.createOnChildExited), actualChildExitOwner.createOnChildExited);
    }
    if (isNonceReplay || isCommittedBindingExit || contract === 'early_webhook' || contract === 'marker_write_failed' || contract === 'early_webhook_marker_failed' || isEarlyRegularExit) {
      const actualMarkers = await vi.importActual<typeof import('./sessionRegistry')>('./sessionRegistry');
      delegateToActual(sessionRegistryCapture.writeSessionMarker, actualMarkers.writeSessionMarker);
      if (isEarlyRegularExit) {
        delegateToActual(sessionRegistryCapture.removeSessionMarker, actualMarkers.removeSessionMarker);
      }
      if (!isNonceReplay && !isCommittedBindingExit) acceptedMarkerBoundary.beforeCommit = async (target) => {
        if (String(target).startsWith(fixtureHome) && String(target).endsWith('pid-12345.json')) {
          acceptedMarkerBoundary.beforeCommit = null;
          if (contract === 'marker_write_failed') throw Object.assign(new Error('Fixture OS commit denied'), { code: 'EACCES' });
          enteredMarker();
          await markerReleased;
          if (contract === 'early_webhook_marker_failed') throw Object.assign(new Error('Fixture OS commit denied'), { code: 'EACCES' });
        }
      };
    }
    if (contract === 'binding_write_failed' || isWindows) {
      acceptedMarkerBoundary.beforeCommit = async (target) => {
        if (String(target) === join(fixtureHome, 'terminal', 'sessions', 'sess_plain.json')) {
          throw Object.assign(new Error('Fixture attachment commit denied'), { code: 'EACCES' });
        }
      };
    }
    if (isBindingExit) {
      const holdBinding = async (target: unknown) => {
        if (String(target) === join(fixtureHome, 'terminal', 'sessions', 'sess_plain.json')) {
          enteredBinding();
          await bindingReleased;
        }
      };
      if (isCommittedBindingExit) acceptedMarkerBoundary.afterCommit = holdBinding;
      else acceptedMarkerBoundary.beforeCommit = holdBinding;
    }
    const guardedRpc = vi.mocked(callSessionRpc);
    let replayingNonce = false;
    let replayTransitionApplied = false;
    let replayOriginalTerminal: import('./types').TrackedSession['hostedTerminal'];
    const { logger } = await import('@/ui/logger');
    vi.mocked(logger.warn).mockClear();
    guardedRpc.mockImplementation(async ({ method }) => {
      if (replayingNonce && !replayTransitionApplied) {
        replayTransitionApplied = true;
        const acceptedRunner = tracked!.get(12345)!;
        if (contract === 'late_binding_nonce_replay') {
          const bound = await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' });
          if (!bound || bound.version === 1) throw new Error('Missing fixture exact host');
          await actualAttachments.writeTerminalAttachmentInfo({
            happyHomeDir: fixtureHome, sessionId: 'sess_plain', attachmentId: 'replacement-attachment',
            handle: { ...bound.handle, attachmentId: 'replacement-attachment' as typeof bound.attachmentId }, terminal: bound.terminal,
          });
        }
        if (contract === 'late_geometry_nonce_replay') {
          const bound = await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' });
          if (!bound || bound.version === 1) throw new Error('Missing fixture exact host');
          replayOriginalTerminal = acceptedRunner.hostedTerminal;
          acceptedRunner.hostedTerminal = { ...bound.terminal, herdr: { ...bound.terminal.herdr!, terminalId: 'different-terminal' } };
          await actualAttachments.writeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain', attachmentId: bound.attachmentId,
            handle: { ...bound.handle, terminalId: 'different-terminal' }, terminal: acceptedRunner.hostedTerminal });
        }
        if (contract === 'late_retiring_nonce_replay') {
          acceptedRunner.reportMarkerCustody ??= { pending: Promise.resolve(), retiring: false };
          acceptedRunner.reportMarkerCustody.retiring = true;
        }
        if (contract === 'late_owner_nonce_replay') {
          tracked!.set(12345, { ...acceptedRunner, happySessionId: 'sess_changed' });
        }
      }
      if (replayingNonce && contract === 'unready_nonce_replay') {
        return { ok: false, errorCode: 'rpc_method_unavailable' };
      }
      if (method.endsWith('wakeCapability.v1.get')) {
        return { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' };
      }
      if (contract === 'wake_rpc_failed') throw new Error('fixture_rpc_transport_failure');
      return { ok: true, result: 'wake_published' };
    });
    let run: Promise<void> | null = null;
    try {
      run = daemonStartupOwner.startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      if (contract === 'resume_after_stop') {
        await harness.getStopSession()!('sess_plain');
      }
      guardedRpc.mockClear();
      if (isRunnerRecordExit) {
        // One carried per-session decision makes the accepted runner record a real
        // ledger lock and filesystem commit; only that commit is held.
        const decisionId = 'runner-record-launch';
        const ledgerPath = join(configuration.activeServerDir, 'connected-services', 'per-session-assignments.json');
        await mkdir(dirname(ledgerPath), { recursive: true });
        await writeFile(ledgerPath, JSON.stringify({ v: 1, entriesByDecisionId: { [decisionId]: {
          decisionId, sessionId: 'sess_plain', serviceId: 'openai-codex', groupId: 'fixture-group', origin: 'spawn', state: 'applied', updatedAtMs: Date.now(),
          proposal: { decisionId, proposalRevision: 1, profileId: 'fixture-profile', reason: 'initial', fromProfileId: null, temperature: 1.5, offsetPercent: 10,
            probability: 1, decidedAtMs: Date.now(), custody: 'local_degraded', observedReservationRevision: null },
        } } }));
        resolveConnectedServiceAuthForSpawnMock.mockResolvedValueOnce({
          env: {}, cleanupOnFailure: null, cleanupOnExit: null, perSessionLaunchDecisionIds: [decisionId],
        });
        const holdMarker = acceptedMarkerBoundary.beforeCommit;
        // The accepted marker and the runner record are written concurrently; the marker hook
        // clears the boundary when it fires, so keep this ledger hold installed until it is used.
        const holdRunnerLedger = async (target: unknown) => {
          if (String(target) === ledgerPath && spawnHappyCLI.mock.calls.length > 0) {
            acceptedMarkerBoundary.beforeCommit = holdMarker;
            enteredRunnerLedger();
            await runnerLedgerReleased;
            return;
          }
          const markerHold = holdMarker?.(target);
          if (acceptedMarkerBoundary.beforeCommit === null) acceptedMarkerBoundary.beforeCommit = holdRunnerLedger;
          await markerHold;
        };
        acceptedMarkerBoundary.beforeCommit = holdRunnerLedger;
      }
      const accepting = spawnSession({
        directory: '/tmp', backendTarget: { kind: 'builtInAgent', agentId: fixtureAgent },
        ...(contract === 'runner_record_report_survives_new' ? {} : { existingSessionId: 'sess_plain' }),
        ...(fixtureAgent === 'codex' ? { codexBackendMode: 'appServer' as const } : {}),
        terminal: isTmux ? { mode: 'tmux', tmux: { sessionName: 'happier-fixture' } } : isEarlyRegularExit || isRestoredPlain || isWindows ? { mode: 'plain' } : { mode: 'herdr', herdr: { sessionName: 'default' } },
        ...(isWindows ? { windowsRemoteSessionLaunchMode: 'console' as const } : {}),
        ...(isRunnerRecordExit ? {
          connectedServices: { v: 1 as const, bindingsByServiceId: { 'openai-codex': {
            source: 'connected' as const, selection: 'group' as const, groupId: 'fixture-group', profileId: 'fixture-profile',
          } } },
          connectedServiceMaterializationIdentityV1: (await import('./connectedServices/materialize/createConnectedServiceMaterializationIdentity'))
            .createConnectedServiceMaterializationIdentity(),
        } : {}),
        token: 'token-daemon', ...(contract !== 'resume_after_stop' ? { spawnNonce: `hosted-completion-${contract}` } : {}),
      });
      const metadata = {
        path: '/tmp', host: 'test-host', homeDir: '/tmp/home', happyHomeDir: fixtureHome,
        happyLibDir: '/tmp/lib', happyToolsDir: '/tmp/tools', hostPid: 12345,
        startedBy: 'daemon' as const, flavor: fixtureAgent,
        ...(fixtureAgent === 'claude' ? { claudeSessionId: 'vendor-claude-1' } : { codexSessionId: 'vendor-plain-1' }),
      };
      if (contract === 'early_webhook' || contract === 'early_webhook_marker_failed') {
        await markerEntered;
        await report!('sess_plain', metadata);
        expect(guardedRpc).not.toHaveBeenCalled();
        expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
          .not.toMatchObject({ status: 'success' });
        if (contract === 'early_webhook') {
          acceptedMarkerBoundary.beforeCommit = async (target) => {
            if (String(target) === join(fixtureHome, 'terminal', 'sessions', 'sess_plain.json')) {
              enteredBinding();
              await bindingReleased;
            }
          };
        }
        releaseMarker();
      }
      if (isRunnerRecordSurvivingReport) {
        await runnerLedgerEntered;
        expect(regularChildEvents.listenerCount('exit')).toBeGreaterThan(0);
        expect(tracked?.has(12345)).toBe(true);
        releaseMarker();
        // Same fixture boundary as runner_record_report_exit: readiness is refused offline.
        await expect(report!('sess_plain', metadata)).rejects.toThrow('connected_service_generation_reconciliation_not_acknowledgeable');
        const owner = tracked!.get(12345)!;
        await owner.reportMarkerCustody?.pending;
        const actualMarkers = await vi.importActual<typeof import('./sessionRegistry')>('./sessionRegistry');
        const reported = await actualMarkers.readSessionMarkerForPid(12345);
        expect(reported).toMatchObject({
          happySessionId: 'sess_plain',
          metadata: { codexSessionId: 'vendor-plain-1', hostPid: 12345 },
          respawn: { vendorResumeId: 'vendor-plain-1' },
        });
        expect(reported?.processCommandHash).toEqual(expect.any(String));
        releaseRunnerLedger();
        expect(await accepting).toMatchObject({ type: 'success' });
        await owner.startupCustody?.finalization;
        await owner.reportMarkerCustody?.pending;
        // Acceptance must not replace the completed report marker with its launch placeholder.
        const afterAcceptance = await actualMarkers.readSessionMarkerForPid(12345);
        expect(afterAcceptance).toMatchObject({
          happySessionId: 'sess_plain',
          metadata: { codexSessionId: 'vendor-plain-1', hostPid: 12345 },
          processCommand: reported?.processCommand,
          processCommandHash: reported?.processCommandHash,
          respawn: { vendorResumeId: 'vendor-plain-1', spawnNonce: `hosted-completion-${contract}` },
        });
        expect(tracked?.get(12345)).toMatchObject({ happySessionId: 'sess_plain' });
        return;
      }
      if (isRunnerRecordExit) {
        await runnerLedgerEntered;
        // The runner is already tracked, awaited and subscribed while its record is written.
        expect(regularChildEvents.listenerCount('exit')).toBeGreaterThan(0);
        expect(tracked?.has(12345)).toBe(true);
        expect(awaiters?.has(12345)).toBe(true);
        if (contract === 'runner_record_report_exit') {
          // The fixture has no live runner to apply the group generation, so the report's
          // readiness answer is refused; the report itself must still reach the waiter.
          await expect(report!('sess_plain', metadata)).rejects.toThrow('connected_service_generation_reconciliation_not_acknowledgeable');
          expect(awaiters?.has(12345)).toBe(false);
          expect(tracked?.get(12345)).toMatchObject({ happySessionId: 'sess_plain' });
          expect(tracked?.get(12345)?.happySessionMetadataFromLocalWebhook).toBeDefined();
        }
        regularChildEvents.emit('exit', 1, null);
        releaseMarker();
        releaseRunnerLedger();
      } else if (isEarlyRegularExit) {
        await markerEntered;
        if (isWrapperPromotion) await report!('PID-23456', { ...metadata, hostPid: 23456 });
        else if (contract === 'early_regular_report_exit') await report!('sess_plain', metadata);
        // ChildProcess exit delivery is the OS boundary; the real waiter and
        // accepted-marker owner remain in the daemon startup corridor.
        if (isExitBeforeFirstReport) firstReportOwner = tracked?.get(12345);
        regularChildEvents.emit('exit', 1, null);
        expect(awaiters?.has(12345)).toBe(false);
        if (isExitBeforeFirstReport) await report!('sess_plain', metadata);
        if (isWrapperPromotion) {
          expect(tracked?.has(23456)).toBe(true);
          expect(awaiters?.has(23456)).toBe(true);
        }
        releaseMarker();
      }
      const accepted = await accepting;
      if (isHerdrCreation) {
        expect(api?.requests.map((request) => request.method)).toContain('layout.apply');
        expect(accepted).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED });
        expect(spawnHappyCLI).not.toHaveBeenCalled();
        expect(regularAttachFilePath).toBeDefined();
        if (contract === 'herdr_creation_unconfirmed') {
          await expect(access(regularAttachFilePath!)).resolves.toBeUndefined();
          expect(api?.panes.has('managed')).toBe(true);
          // Inspect the real private handoff to the actual runner parser. This
          // proves daemon admission preserves the chosen endpoint across child setup.
          const layout = api?.requests.find(request => request.method === 'layout.apply');
          const root = layout?.params.root;
          if (!root || typeof root !== 'object' || !('command' in root)
            || !Array.isArray(root.command) || typeof root.command[2] !== 'string') {
            throw new Error('Missing real hosted runner handoff');
          }
          const spec: unknown = JSON.parse(await readFile(root.command[2], 'utf8'));
          if (!spec || typeof spec !== 'object' || !('args' in spec)
            || !Array.isArray(spec.args) || !spec.args.every(arg => typeof arg === 'string')) {
            throw new Error('Invalid real hosted runner handoff');
          }
          expect(parseAndStripTerminalRuntimeFlags(spec.args).terminal).toMatchObject({
            mode: 'herdr', requested: 'herdr', herdrSessionName: 'default', herdrSocketPath: api?.socketPath,
          });
        } else {
          await expect(access(regularAttachFilePath!)).rejects.toMatchObject({ code: 'ENOENT' });
          expect(api?.panes.has('managed')).toBe(false);
        }
        return;
      }
      if (isTmuxCreation) {
        if (contract === 'tmux_creation_unconfirmed') {
          expect(accepted).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED });
          expect(spawnHappyCLI).not.toHaveBeenCalled();
          expect(tracked?.has(12345)).toBe(false);
          expect(awaiters?.size).toBe(0);
          expect(tmuxLaunchHandoffPath).toBeDefined();
          await expect(access(tmuxLaunchHandoffPath!)).resolves.toBeUndefined();
        } else {
          expect(accepted).toMatchObject({ type: 'success', sessionId: 'sess_plain' });
          expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
          await report!('sess_plain', metadata);
          expect(tmuxLaunchHandoffPath).toBeDefined();
          await expect(access(tmuxLaunchHandoffPath!)).rejects.toMatchObject({ code: 'ENOENT' });
        }
        expect(await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' })).toBeNull();
        return;
      }
      if (isWrapperPromotion) {
        expect(accepted).toMatchObject({ type: 'success', sessionId: 'sess_plain' });
        await report!('sess_plain', { ...metadata, hostPid: 23456 });
        await vi.waitFor(async () => {
          expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
            .toMatchObject({ status: 'success', sessionId: 'sess_plain' });
        });
        const actualMarkers = await vi.importActual<typeof import('./sessionRegistry')>('./sessionRegistry');
        await vi.waitFor(async () => expect(await actualMarkers.readSessionMarkerForPid(12345)).toBeNull());
        await vi.waitFor(async () => expect(await actualMarkers.readSessionMarkerForPid(23456)).toMatchObject({ happySessionId: 'sess_plain' }));
        expect(tracked?.has(23456)).toBe(true);
        expect(webhookTimeouts?.size).toBe(0);
        expect(webhookResolvers?.size).toBe(0);
        return;
      }
      if (isEarlyRegularExit) {
        await vi.waitFor(async () => {
          expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
            .toMatchObject({ status: 'error', errorCode: 'CHILD_EXITED_BEFORE_WEBHOOK' });
        });
        expect(awaiters?.has(12345)).toBe(false);
        expect(webhookTimeouts?.has(12345)).toBe(false);
        await vi.waitFor(() => expect(tracked?.has(12345)).toBe(false));
        expect(regularAttachFilePath).toBeTruthy();
        await expect(access(regularAttachFilePath!)).rejects.toMatchObject({ code: 'ENOENT' });
        const actualMarkers = await vi.importActual<typeof import('./sessionRegistry')>('./sessionRegistry');
        if (isExitBeforeFirstReport) {
          releaseReportCensus();
          await firstReportOwner?.reportMarkerCustody?.pending;
        }
        expect(await actualMarkers.readSessionMarkerForPid(12345)).toBeNull();
        expect(guardedRpc).not.toHaveBeenCalled();
        return;
      }
      if (contract === 'marker_write_failed' || contract === 'early_webhook_marker_failed') {
        expect(accepted).toMatchObject({ type: 'error', errorCode: 'SPAWN_FAILED' });
        expect(awaiters?.has(12345)).toBe(false);
        expect(webhookTimeouts?.has(12345)).toBe(false);
        expect(webhookResolvers?.has(12345)).toBe(false);
        expect(guardedRpc).not.toHaveBeenCalled();
        expect(await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' })).toBeNull();
        return;
      }
      expect(accepted).toMatchObject({ type: 'success', sessionId: 'sess_plain' });
      if (isWindows) {
        await report!('sess_plain', metadata);
        await vi.waitFor(async () => {
          expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
            .toMatchObject({ status: 'error', errorCode: 'SPAWN_FAILED' });
        });
        expect(await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' })).toBeNull();
        expect(tracked?.has(12345)).toBe(true);
        expect(guardedRpc).not.toHaveBeenCalled();
        return;
      }
      if (contract === 'early_webhook') {
        await bindingEntered;
        expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
          .toEqual({ status: 'pending' });
        releaseBinding();
      }
      if (contract !== 'early_webhook') expect(guardedRpc).not.toHaveBeenCalled();
      expect(herdrSpawnCapture.createPane).toHaveBeenCalledTimes(isRestoredPlain || isTmux ? 0 : 1);
      expect(tracked?.get(12345)?.spawnOptions?.terminal?.mode).toBe(isTmux ? 'tmux' : isRestoredPlain ? 'plain' : 'herdr');
      if (contract !== 'early_webhook') await report!('sess_plain', metadata);
      if (isBindingExit) {
        await bindingEntered;
        if (isCommittedBindingExit) {
          expect(tracked?.get(12345)?.startupCustody).toBeTruthy();
          await tracked?.get(12345)?.reportMarkerCustody?.pending;
          expect(await actualAttachments.readTerminalAttachmentState({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' }))
            .toMatchObject({ status: 'present' });
          expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
            .toEqual({ status: 'pending' });
        }
        fixtureRunnerAlive = false;
        await vi.waitFor(() => expect(fixtureExitObserved).toBe(true));
        expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
          .toMatchObject({ status: 'pending' });
        expect(tracked?.has(12345)).toBe(true);
        releaseBinding();
        await vi.waitFor(async () => {
          expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
            .toMatchObject({ status: 'error', errorCode: 'CHILD_EXITED_BEFORE_WEBHOOK' });
          expect(tracked?.has(12345)).toBe(false);
        });
        expect(guardedRpc).not.toHaveBeenCalled();
        return;
      }
      if (contract === 'binding_write_failed') {
        await vi.waitFor(() => expect(herdrSpawnCapture.closePane).toHaveBeenCalledTimes(1));
        await vi.waitFor(async () => {
          expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
            .toMatchObject({ status: 'error', errorCode: 'SPAWN_FAILED' });
        });
        expect(await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' })).toBeNull();
        expect(herdrSpawnCapture.closePane).toHaveBeenCalledTimes(1);
        expect(guardedRpc).not.toHaveBeenCalled();
        expect(logger.warn).toHaveBeenCalled();
        return;
      }
      if (isNonceReplay) {
        // Replay mutates an already-published runner, not an in-flight report.
        const acceptedRunner = tracked!.get(12345)!;
        await acceptedRunner.startupCustody?.finalization;
        await acceptedRunner.reportMarkerCustody?.pending;
      }
      if (contract !== 'resume_after_stop') await vi.waitFor(async () => {
        expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
          .toMatchObject({ status: 'success', sessionId: 'sess_plain' });
      });
      if (!isRestoredPlain) await vi.waitFor(async () => {
        expect(await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' }))
          .toMatchObject({ version: 2, handle: { kind: 'herdr', terminalId: 'terminal_1' } });
      });
      if (isNonceReplay) {
        if (isRestoredPlain) {
          const acceptedRunner = tracked!.get(12345)!;
          const { buildTrackedSpawnOptions } = await import('./spawnHooks');
          const { buildSessionRunnerRespawnDescriptorV1FromSpawnOptions, buildSpawnSessionOptionsFromRespawnDescriptorV1 } =
            await import('./processSupervision/sessionRunnerRespawnDescriptor');
          // The canonical accepted topology overrides the requested host; the
          // descriptor round trip is the actual restart persistence boundary.
          const descriptor = buildSessionRunnerRespawnDescriptorV1FromSpawnOptions(buildTrackedSpawnOptions({
            options: { ...acceptedRunner.spawnOptions!, terminal: { mode: 'herdr' } },
            terminalPresentation: { kind: 'none' },
          }));
          if (!descriptor) throw new Error('Fixture accepted descriptor missing');
          const restored = buildSpawnSessionOptionsFromRespawnDescriptorV1(descriptor);
          expect(restored.terminal).toEqual({ mode: 'plain' });
          acceptedRunner.spawnOptions = restored;
          delete acceptedRunner.childProcess;
          delete acceptedRunner.hostedTerminal;
          delete acceptedRunner.happySessionMetadataFromLocalWebhook;
          expect(await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' })).toBeNull();
        }
        if (contract === 'unbound_nonce_replay') {
          await unlink(join(fixtureHome, 'terminal', 'sessions', 'sess_plain.json'));
        }
        const acceptedRunner = tracked!.get(12345)!;
        if (contract === 'wrong_binding_nonce_replay' || contract === 'sameid_wrong_mode_nonce_replay' || contract === 'missing_id_nonce_replay') {
          const bound = await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' });
          if (!bound || bound.version === 1) throw new Error('Missing fixture exact host');
          if (contract === 'wrong_binding_nonce_replay') {
            await actualAttachments.writeTerminalAttachmentInfo({
              happyHomeDir: fixtureHome, sessionId: 'sess_plain', attachmentId: bound.attachmentId,
              handle: { ...bound.handle, terminalId: 'different-terminal' },
              terminal: { ...bound.terminal, herdr: { ...bound.terminal.herdr!, terminalId: 'different-terminal' } },
            });
          } else if (contract === 'sameid_wrong_mode_nonce_replay') {
            await actualAttachments.writeTerminalAttachmentInfo({
              happyHomeDir: fixtureHome, sessionId: 'sess_plain', attachmentId: bound.attachmentId,
              handle: { ...bound.handle, kind: 'zellij', sessionName: 'different-host', paneId: 'different-pane', socketDir: '/fixture/zellij' },
              terminal: { mode: 'zellij', zellij: { sessionName: 'different-host', paneId: 'different-pane', socketDirV1: '/fixture/zellij' } },
            });
          } else {
            // Same exact host metadata remains sufficient when no attachment ID was published.
            if (acceptedRunner.hostedTerminal?.controlServiceabilityV1) delete acceptedRunner.hostedTerminal.controlServiceabilityV1.attachmentId;
            delete acceptedRunner.publishedTerminalControlServiceabilityAttachmentId;
          }
        }
        if (contract === 'wrong_marker_session_nonce_replay') {
          const markers = await vi.importActual<typeof import('./sessionRegistry')>('./sessionRegistry');
          const marker = await markers.readSessionMarkerForPid(12345);
          if (!marker) throw new Error('Missing fixture accepted marker');
          await markers.writeSessionMarker({ ...marker, happySessionId: 'different-session' });
        }
        if (contract === 'wrong_marker_pid_nonce_replay') {
          const markerPath = join(fixtureHome, 'tmp', 'daemon-sessions', 'pid-12345.json');
          const rawMarker = JSON.parse(await readFile(markerPath, 'utf8'));
          await writeFile(markerPath, JSON.stringify({ ...rawMarker, pid: 23456 }));
          const markers = await vi.importActual<typeof import('./sessionRegistry')>('./sessionRegistry');
          expect(await markers.readSessionMarkerForPid(12345)).toMatchObject({ pid: 23456 });
        }
        if (contract === 'wrong_marker_identity_nonce_replay') {
          const markers = await vi.importActual<typeof import('./sessionRegistry')>('./sessionRegistry');
          const marker = await markers.readSessionMarkerForPid(12345);
          if (!marker) throw new Error('Missing fixture accepted marker');
          acceptedRunner.processInstanceFingerprint = 'accepted-runner-instance';
          await markers.writeSessionMarker({ ...marker, processInstanceFingerprint: 'different-runner-instance' });
        }
        if (contract === 'pty_console_missing_id_nonce_replay') {
          const bound = await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' });
          if (!bound || bound.version === 1) throw new Error('Missing fixture exact host');
          acceptedRunner.hostedTerminal = { mode: 'windows_console', windows: { host: 'console', pid: 12345 } };
          await actualAttachments.writeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain', attachmentId: bound.attachmentId,
            handle: { ...bound.handle, kind: 'windows_console', sessionName: 'pty-console', paneId: 'pty-console' },
            terminal: { mode: 'windows_console', windows: { host: 'console' } } });
          delete acceptedRunner.publishedTerminalControlServiceabilityAttachmentId;
        }
        if (contract === 'tmux_nonce_replay' || contract === 'zellij_nonce_replay') {
          const bound = await actualAttachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain' });
          if (!bound || bound.version === 1) throw new Error('Missing fixture exact host');
          const mode = contract === 'tmux_nonce_replay' ? 'tmux' : 'zellij';
          acceptedRunner.hostedTerminal = mode === 'tmux'
            ? { mode, tmux: { target: 'exact-session:exact-pane', tmpDir: '/fixture/socket' } }
            : { mode, zellij: { sessionName: 'exact-session', paneId: 'exact-pane', socketDirV1: '/fixture/socket' } };
          await actualAttachments.writeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain',
            attachmentId: bound.attachmentId, handle: { ...bound.handle, kind: mode, sessionName: 'exact-session', paneId: 'exact-pane', socketDir: '/fixture/socket' },
            terminal: acceptedRunner.hostedTerminal });
        }
        if (contract === 'legacy_windows_nonce_replay' || contract === 'wrong_windows_nonce_replay' || contract === 'console_nonce_replay') {
          const windows = await vi.importActual<typeof import('./platform/windows/windowsHostedSessionRuntime')>('./platform/windows/windowsHostedSessionRuntime');
          acceptedRunner.hostedTerminal = windows.buildWindowsHostedTerminalAttachment({ pid: 12345,
            actualMode: contract === 'console_nonce_replay' ? 'windows_console' : 'windows_terminal', requestedMode: 'windows_terminal',
            windowId: 'exact-window', title: 'exact-tab' });
          await unlink(join(fixtureHome, 'terminal', 'sessions', 'sess_plain.json'));
          await actualAttachments.writeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: 'sess_plain', terminal: contract === 'wrong_windows_nonce_replay'
            ? { ...acceptedRunner.hostedTerminal, windows: { ...acceptedRunner.hostedTerminal.windows!, windowId: 'different-window' } }
            : acceptedRunner.hostedTerminal });
          delete acceptedRunner.publishedTerminalControlServiceabilityAttachmentId;
        }
        replayingNonce = true;
        guardedRpc.mockClear();
        replayClockOffset = 3001;
        expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
          .toEqual(recoveredReady ? { status: 'success', sessionId: 'sess_plain' } : { status: 'pending' });
        if (contract === 'late_geometry_nonce_replay') acceptedRunner.hostedTerminal = replayOriginalTerminal;
        expect(await spawnSession({
          directory: '/tmp', backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
          existingSessionId: 'sess_plain', codexBackendMode: 'appServer',
          terminal: { mode: 'herdr', herdr: { sessionName: 'default' } },
          token: 'token-daemon', spawnNonce: `hosted-completion-${contract}`,
        })).toMatchObject({ type: 'success', sessionId: 'sess_plain', runnerAcceptance: 'same_request_runner' });
        // The held observation must not settle. A subsequent lookup can prove
        // the now-stable same physical host when no attachment ID was advertised.
        expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
          .toEqual(recoveredReady || contract === 'late_binding_nonce_replay'
            ? { status: 'success', sessionId: 'sess_plain' } : { status: 'pending' });
        expect(herdrSpawnCapture.createPane).toHaveBeenCalledTimes(isRestoredPlain ? 0 : 1);
        if (contract === 'pty_console_missing_id_nonce_replay') {
          delegateToActual(vi.mocked(attachments.readTerminalAttachmentInfo), actualAttachments.readTerminalAttachmentInfo);
          const updates = await import('@/session/metadata/updateSessionMetadataWithRetry');
          delegateToActual(vi.mocked(updates.updateSessionMetadataWithRetry), actualMetadataUpdateOwner.updateSessionMetadataWithRetry);
          let serverMetadata: Record<string, unknown> = { ...metadata, terminal: { mode: 'windows_console', windows: { host: 'console' } } };
          let serverVersion = 1;
          vi.mocked(fetchSessionByIdCompat).mockImplementation(async () => createSessionRecordFixture({ id: 'sess_plain',
            encryptionMode: 'plain', metadata: JSON.stringify(serverMetadata), metadataVersion: serverVersion, dataEncryptionKey: null }));
          const sockets = await import('@/api/session/sockets');
          // Socket.io is the external server boundary; the publication CAS and
          // serviceability projection remain the actual canonical implementation.
          vi.spyOn(sockets, 'createSessionScopedSocket').mockImplementation(() => {
            const events = new EventEmitter();
            return { connected: true, on: events.on.bind(events), off: events.off.bind(events),
              connect: () => events.emit('connect'), disconnect: () => {}, close: () => {},
              emit: (_event: string, payload: { expectedVersion: number; metadata: string }, ack: (answer: unknown) => void) => {
                expect(payload.expectedVersion).toBe(serverVersion);
                serverMetadata = JSON.parse(payload.metadata) as Record<string, unknown>;
                serverVersion += 1;
                ack({ result: 'success', version: serverVersion, metadata: payload.metadata });
              },
            } as unknown as ReturnType<typeof sockets.createSessionScopedSocket>;
          });
          await report!('sess_plain', { ...metadata, terminal: { mode: 'windows_console', windows: { host: 'console' } } });
          await reportedPublication;
          await acceptedRunner.reportMarkerCustody?.pending;
          expect(acceptedRunner.publishedTerminalControlServiceabilityAttachmentId).toBeTruthy();
          expect(serverMetadata.terminal).toMatchObject({ controlServiceabilityV1: {
            attachmentId: acceptedRunner.publishedTerminalControlServiceabilityAttachmentId, state: 'servable' } });
          expect(await harness.getResolveSpawnSessionByNonce()!(`hosted-completion-${contract}`))
            .toEqual({ status: 'success', sessionId: 'sess_plain' });
        }
        return;
      }
      if (contract === 'wake' || contract === 'wake_rpc_failed' || contract === 'early_webhook') {
        await vi.waitFor(() => expect(guardedRpc.mock.calls.map(([params]) => params.method))
          .toContain('sess_plain:session.pendingQueue.wake.v1'));
        expect(guardedRpc.mock.calls.filter(([params]) => params.method.endsWith('session.pendingQueue.wake.v1')))
          .toHaveLength(1);
        if (contract === 'wake_rpc_failed') {
          await vi.waitFor(() => expect(logger.warn).toHaveBeenCalledWith(expect.any(String), {
            event: 'pending_queue_wake', sessionId: 'sess_plain', trigger: 'attach',
            outcome: 'unavailable', reason: 'rpc_failed',
          }));
          expect(await harness.getResolveSpawnSessionByNonce()!('hosted-completion-wake_rpc_failed'))
            .toMatchObject({ status: 'success', sessionId: 'sess_plain' });
        }
      } else {
        const crashed = tracked!.get(12345)!;
        tracked!.delete(12345);
        manager!.handleUnexpectedExit(crashed, { reason: 'process-exited', code: 1, signal: null });
        await vi.waitFor(() => expect(herdrSpawnCapture.createPane).toHaveBeenCalledTimes(2));
        await vi.waitFor(() => expect(awaiters!.has(12345)).toBe(true));
        // Finish the replacement's real waiter rather than leaving a five-minute test timer behind.
        await report!('sess_plain', {
          path: '/tmp', host: 'test-host', homeDir: '/tmp/home', happyHomeDir: fixtureHome,
          happyLibDir: '/tmp/lib', happyToolsDir: '/tmp/tools', hostPid: 12345,
          startedBy: 'daemon', flavor: fixtureAgent,
          ...(fixtureAgent === 'claude' ? { claudeSessionId: 'vendor-claude-1' } : { codexSessionId: 'vendor-plain-1' }),
        });
        if (contract === 'respawn_with_nonce') {
          // The original caller keeps its idempotent receipt; recovery is a different launch attempt.
          expect(await harness.getResolveSpawnSessionByNonce()!('hosted-completion-respawn_with_nonce'))
            .toMatchObject({ status: 'success', sessionId: 'sess_plain' });
        }
      }
    } finally {
      releaseRunnerLedger();
      archiveHttp.accountProfile = null;
      Object.defineProperty(configuration, 'activeServerDir', { value: originalActiveServerDir });
      if (previousHerdrBinary === undefined) delete process.env.HERDR_BIN_PATH;
      else process.env.HERDR_BIN_PATH = previousHerdrBinary;
      replayClock?.mockRestore();
      releaseMarker();
      releaseBinding();
      releaseReportCensus();
      acceptedMarkerBoundary.beforeCommit = null;
      acceptedMarkerBoundary.afterCommit = null;
      if (isEarlyRegularExit) {
        for (const timeout of webhookTimeouts?.values() ?? []) clearTimeout(timeout);
        webhookTimeouts?.clear();
        awaiters?.clear();
        for (const resolve of webhookResolvers?.values() ?? []) resolve({ type: 'error', errorCode: 'CHILD_EXITED_BEFORE_WEBHOOK', errorMessage: 'Fixture cleanup' });
        webhookResolvers?.clear();
      }
      const unfinished = tracked?.get(12345);
      if (contract === 'early_webhook' && unfinished) await awaiters?.get(12345)?.(unfinished);
      // The replacement report can ACK before the existing common binding
      // finalizer. Drain actual owned work before removing its filesystem fixture.
      for (const timeout of webhookTimeouts?.values() ?? []) clearTimeout(timeout);
      for (const resolve of webhookResolvers?.values() ?? []) resolve({ type: 'error', errorCode: 'CHILD_EXITED_BEFORE_WEBHOOK', errorMessage: 'Fixture cleanup' });
      await Promise.all(Array.from(tracked?.values() ?? [], (session) => session.startupCustody?.finalization));
      await Promise.all(Array.from(tracked?.values() ?? [], (session) => session.reportMarkerCustody?.pending));
      await firstReportOwner?.reportMarkerCustody?.pending;
      if (run) { harness.requestShutdown('happier-cli'); await run; }
      for (const timer of exitPolls) clearInterval(timer);
      for (const timer of availabilityTimers) clearTimeout(timer);
      if (tmuxLaunchHandoffPath) await rm(dirname(tmuxLaunchHandoffPath), { recursive: true, force: true });
      if (previousTmuxInlineLimit === undefined) delete process.env.HAPPIER_CLI_TMUX_INLINE_SPAWN_MAX_CHARS;
      else process.env.HAPPIER_CLI_TMUX_INLINE_SPAWN_MAX_CHARS = previousTmuxInlineLimit;
      for (const restore of restoreDelegates) restore();
      Object.defineProperty(configuration, 'happyHomeDir', { value: originalHome });
      if (previousRefresh === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = previousRefresh;
      if (previousNonceTtl === undefined) delete process.env.HAPPIER_DAEMON_SPAWN_ACCEPTED_NONCE_TTL_MS;
      else process.env.HAPPIER_DAEMON_SPAWN_ACCEPTED_NONCE_TTL_MS = previousNonceTtl;
      if (previousExitPoll === undefined) delete process.env.HAPPIER_DAEMON_VISIBLE_CONSOLE_EXIT_POLL_MS;
      else process.env.HAPPIER_DAEMON_VISIBLE_CONSOLE_EXIT_POLL_MS = previousExitPoll;
      if (previousHeartbeatInterval === undefined) delete process.env.HAPPIER_DAEMON_HEARTBEAT_INTERVAL;
      else process.env.HAPPIER_DAEMON_HEARTBEAT_INTERVAL = previousHeartbeatInterval;
      delete process.env.HAPPIER_DAEMON_SESSION_RESPAWN_BASE_DELAY_MS;
      delete process.env.HAPPIER_DAEMON_SESSION_RESPAWN_JITTER_MS;
      await rm(fixtureHome, { recursive: true, force: true });
    }
    };
    // Native executable shebang substitution is POSIX-only; socket-owner coverage
    // remains platform-independent in the existing Herdr client tests.
    if ((contract === 'herdr_creation_unconfirmed' || contract === 'herdr_creation_stopped') && process.platform === 'win32') return;
    if (contract === 'herdr_creation_unconfirmed' || contract === 'herdr_creation_stopped') await withHerdrApi(runContract);
    else await runContract();
  });

  it('returns typed host setup recovery when the actual Herdr executable is absent', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const previousRefresh = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    const previousHerdr = process.env.HERDR_BIN_PATH;
    const fixtureHome = await mkdtemp(join(tmpdir(), 'happier-host-unavailable-'));
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    process.env.HERDR_BIN_PATH = join(fixtureHome, 'absent-herdr');
    let run: Promise<void> | null = null;
    const hosts = await import('@/integrations/terminalHost/defaultRegistry');
    const previousInventory = vi.mocked(hosts.createDefaultTerminalHostRegistry).getMockImplementation();
    const runtime = await import('@/integrations/herdr/runtimeBinary');
    const previousRuntime = vi.mocked(runtime.resolveHerdrRuntimeBinary).getMockImplementation();
    try {
      // Keep registry/version admission real; the missing executable is the OS boundary.
      const actualRuntime = await vi.importActual<typeof import('@/integrations/herdr/runtimeBinary')>('@/integrations/herdr/runtimeBinary');
      vi.mocked(runtime.resolveHerdrRuntimeBinary).mockImplementation(actualRuntime.resolveHerdrRuntimeBinary);
      const actual = await vi.importActual<typeof import('@/integrations/terminalHost/defaultRegistry')>('@/integrations/terminalHost/defaultRegistry');
      vi.mocked(hosts.createDefaultTerminalHostRegistry).mockImplementation(() => actual.createDefaultTerminalHostRegistry({ zellijBinary: null }));
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      const result = await spawnSession({
        directory: fixtureHome, backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        terminal: { mode: 'herdr', herdr: { sessionName: 'default' } }, token: 't',
      });
      expect(result).toMatchObject({ errorMessage: expect.stringContaining('hosting requires a supported') });
      expect(result).toMatchObject({
        type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
        errorDetail: { kind: 'terminal_host_unavailable', host: 'herdr', reason: 'installation_unavailable' },
      });
      expect(herdrSpawnCapture.createPane).not.toHaveBeenCalled();
    } finally {
      if (run) { harness.requestShutdown('happier-cli'); await run; }
      if (previousInventory) vi.mocked(hosts.createDefaultTerminalHostRegistry).mockImplementation(previousInventory);
      if (previousRuntime) vi.mocked(runtime.resolveHerdrRuntimeBinary).mockImplementation(previousRuntime);
      if (previousRefresh === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = previousRefresh;
      if (previousHerdr === undefined) delete process.env.HERDR_BIN_PATH;
      else process.env.HERDR_BIN_PATH = previousHerdr;
      await restoreDaemonExitBoundary(exitSpy);
      await rm(fixtureHome, { recursive: true, force: true });
    }
  });

  it('launches an app-created Codex App Server controller with an optional local Herdr client', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const previousRefresh = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;
    try {
      const catalog = await import('@/backends/catalog');
      const { codexDaemonSpawnHooks } = await import('@/backends/codex/daemon/spawnHooks');
      const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
      vi.mocked(catalog.requireCatalogEntry).mockImplementation(() => ({
        id: 'codex',
        cliSubcommand: 'codex',
        vendorResumeSupport: 'supported',
        getDaemonSpawnHooks: async () => ({
          ...codexDaemonSpawnHooks,
          validateSpawn: async () => ({ ok: true as const }),
        }),
      }));
      vi.mocked(buildHappyCliSubprocessLaunchSpec).mockImplementation((args) => ({
        runtime: 'node',
        filePath: '/test/admitted-happier',
        args: [...args],
      }));
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        codexBackendMode: 'appServer',
        terminal: { mode: 'herdr', herdr: { sessionName: 'default' } },
        token: 't',
      });

      if (result.type !== 'success') throw new Error(JSON.stringify(result));
      expect(result).toMatchObject({ type: 'success' });
      const [argv, options] = spawnHappyCLI.mock.calls[0];
      expect(argv).toEqual(expect.arrayContaining([
          'codex',
          '--happy-starting-mode', 'local',
          '--happy-terminal-mode', 'plain',
          '--happy-terminal-requested', 'herdr',
          '--happy-herdr-session-name', 'default',
          '--happy-herdr-socket-path', expect.any(String),
        ]));
      expect(options).toMatchObject({ env: { HAPPIER_CODEX_BACKEND_MODE: 'appServer' } });
      expect(herdrSpawnCapture.createPane).not.toHaveBeenCalled();
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const catalog = await import('@/backends/catalog');
      vi.mocked(catalog.requireCatalogEntry).mockImplementation(() => ({
        id: 'codex', cliSubcommand: 'codex', vendorResumeSupport: 'supported',
      }));
      const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
      vi.mocked(buildHappyCliSubprocessLaunchSpec).mockReset();
      if (previousRefresh === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = previousRefresh;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('launches an app-created Codex App Server controller with an optional local Zellij client', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const previousRefresh = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;
    try {
      const catalog = await import('@/backends/catalog');
      const { codexDaemonSpawnHooks } = await import('@/backends/codex/daemon/spawnHooks');
      const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
      vi.mocked(catalog.requireCatalogEntry).mockImplementation(() => ({
        id: 'codex',
        cliSubcommand: 'codex',
        vendorResumeSupport: 'supported',
        getDaemonSpawnHooks: async () => ({
          ...codexDaemonSpawnHooks,
          validateSpawn: async () => ({ ok: true as const }),
        }),
      }));
      vi.mocked(buildHappyCliSubprocessLaunchSpec).mockImplementation((args) => ({
        runtime: 'node',
        filePath: '/test/admitted-happier',
        args: [...args],
      }));
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        codexBackendMode: 'appServer',
        terminal: { mode: 'zellij' },
        token: 't',
      });

      if (result.type !== 'success') throw new Error(JSON.stringify(result));
      const [argv, options] = spawnHappyCLI.mock.calls[0];
      expect(argv).toEqual(expect.arrayContaining([
        'codex', '--happy-starting-mode', 'local',
        '--happy-terminal-mode', 'plain', '--happy-terminal-requested', 'zellij',
      ]));
      expect(options).toMatchObject({ env: { HAPPIER_CODEX_BACKEND_MODE: 'appServer' } });
      expect(zellijSpawnCapture.createOrAttachHost).not.toHaveBeenCalled();
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const catalog = await import('@/backends/catalog');
      vi.mocked(catalog.requireCatalogEntry).mockImplementation(() => ({
        id: 'codex', cliSubcommand: 'codex', vendorResumeSupport: 'supported',
      }));
      const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
      vi.mocked(buildHappyCliSubprocessLaunchSpec).mockReset();
      if (previousRefresh === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = previousRefresh;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  describe('agent-manager terminal host', () => {
    type HostedAgent = 'claude' | 'codex';
    type AgentManagerSpawnStep = Readonly<{ spawn: Readonly<Record<string, unknown>>; before?: () => void }>;
    /** Runs the spawns in order against one daemon run. */
    const runAgentManagerSpawns = async (params: Readonly<{
      agent: HostedAgent;
      claudeUnified?: boolean;
      steps: readonly AgentManagerSpawnStep[];
    }>) => {
      const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
      const previousRefresh = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
      let run: Promise<void> | null = null;
      const catalog = await import('@/backends/catalog');
      const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
      try {
        const hooks = params.agent === 'claude'
          ? (await import('@/backends/claude/daemon/spawnHooks')).claudeDaemonSpawnHooks
          : (await import('@/backends/codex/daemon/spawnHooks')).codexDaemonSpawnHooks;
        vi.mocked(buildHappyCliSubprocessLaunchSpec).mockImplementation((args) => ({
          runtime: 'node', filePath: '/test/admitted-happier', args: [...args],
        }));
        vi.mocked(catalog.requireCatalogEntry).mockImplementation(() => ({
          id: params.agent, cliSubcommand: params.agent, vendorResumeSupport: 'supported',
          getDaemonSpawnHooks: async () => ({ ...hooks, validateSpawn: async () => ({ ok: true as const }) }),
        }));
        vi.mocked(catalog.resolveCatalogAgentId).mockReturnValue(params.agent);
        vi.mocked(catalog.resolveAgentCliSubcommand).mockReturnValue(params.agent);
        const { startDaemon } = await import('./startDaemon');
        run = startDaemon();
        const spawnSession = await waitForSpawnSessionRegistration();
        setActiveAccountSettingsSnapshot({
          source: 'network', settingsVersion: 1, loadedAtMs: Date.now(), settingsSecretsReadKeys: [],
          settings: accountSettingsParse({ claudeUnifiedTerminalEnabled: params.claudeUnified === true }),
        });
        const results: Awaited<ReturnType<typeof spawnSession>>[] = [];
        for (const step of params.steps) {
          step.before?.();
          results.push(await spawnSession({
            directory: '/tmp',
            backendTarget: { kind: 'builtInAgent', agentId: params.agent },
            terminal: { mode: 'agent_manager' },
            token: 't',
            ...step.spawn,
          } as Parameters<typeof spawnSession>[0]));
        }
        return results;
      } finally {
        if (run) {
          harness.requestShutdown('happier-cli');
          await run;
        }
        vi.mocked(catalog.requireCatalogEntry).mockImplementation(() => ({
          id: 'codex', cliSubcommand: 'codex', vendorResumeSupport: 'supported',
        }));
        vi.mocked(catalog.resolveCatalogAgentId).mockReturnValue('codex');
        vi.mocked(catalog.resolveAgentCliSubcommand).mockReturnValue('codex');
        vi.mocked(buildHappyCliSubprocessLaunchSpec).mockReset();
        if (previousRefresh === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
        else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = previousRefresh;
        await restoreDaemonExitBoundary(exitSpy);
      }
    };
    const runAgentManagerSpawn = async (params: Readonly<{
      agent: HostedAgent;
      claudeUnified?: boolean;
      spawn: Readonly<Record<string, unknown>>;
    }>) => (await runAgentManagerSpawns({ ...params, steps: [{ spawn: params.spawn }] }))[0]!;

    it.each([
      { agent: 'codex' as const, spawn: { codexBackendMode: 'appServer' }, startingMode: 'local' },
      { agent: 'claude' as const, claudeUnified: true, spawn: {}, startingMode: 'remote' },
    ])('starts a headless $agent controller that opens its own agent-manager row', async ({ agent, claudeUnified, spawn, startingMode }) => {
      const result = await runAgentManagerSpawn({ agent, claudeUnified, spawn });

      if (result.type !== 'success') throw new Error(JSON.stringify(result));
      const [argv] = spawnHappyCLI.mock.calls[0];
      expect(argv).toEqual(expect.arrayContaining([
        agent, '--happy-starting-mode', startingMode,
        '--happy-terminal-mode', 'plain', '--happy-terminal-requested', 'agent_manager',
      ]));
      expect(agentManagerSpawnCapture.createOrAttachHost).not.toHaveBeenCalled();
    });

    it('launches a remote Claude runner in its own agent-manager row, the Zellij way', async () => {
      const result = await runAgentManagerSpawn({ agent: 'claude', spawn: {} });

      if (result.type !== 'success') throw new Error(JSON.stringify(result));
      expect(spawnHappyCLI).not.toHaveBeenCalled();
      expect(agentManagerSpawnCapture.createOrAttachHost).toHaveBeenCalledTimes(1);
      const [{ spawnArgv, spawnEnv }] = agentManagerSpawnCapture.createOrAttachHost.mock.calls[0];
      expect(spawnArgv).toEqual(expect.arrayContaining([
        'claude', '--happy-starting-mode', 'remote',
        '--happy-terminal-mode', 'agent_manager', '--happy-terminal-requested', 'agent_manager',
        '--happy-terminal-attachment-id',
      ]));
      expect(spawnEnv).toMatchObject({ HAPPIER_CLAUDE_UNIFIED_TERMINAL_PIN: '0' });
    });

    it('returns typed host setup recovery when agent-manager is absent, then admits it once installed without a daemon restart', async () => {
      const previousBinary = process.env.AGENT_MANAGER_BIN_PATH;
      const fixtureHome = await mkdtemp(join(tmpdir(), 'happier-agent-manager-unavailable-'));
      process.env.AGENT_MANAGER_BIN_PATH = join(fixtureHome, 'absent-agent-manager');
      const hosts = await import('@/integrations/terminalHost/defaultRegistry');
      const registry = vi.mocked(hosts.createDefaultTerminalHostRegistry);
      try {
        // Keep registry/version admission real; the missing executable is the OS boundary.
        const actual = await vi.importActual<typeof import('@/integrations/terminalHost/defaultRegistry')>('@/integrations/terminalHost/defaultRegistry');
        registry.mockImplementation(() => actual.createDefaultTerminalHostRegistry({ zellijBinary: null }));

        const [missing, installed] = await runAgentManagerSpawns({ agent: 'claude', steps: [
          { spawn: {} },
          // The user installs agent-manager and retries in the same daemon run; mockReset
          // returns to the module fixture, whose registry includes agent-manager.
          { spawn: {}, before: () => { registry.mockReset(); } },
        ] });

        expect(missing).toMatchObject({
          type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
          errorDetail: { kind: 'terminal_host_unavailable', host: 'agent_manager', reason: 'installation_unavailable' },
        });
        if (installed?.type !== 'success') throw new Error(JSON.stringify(installed));
        expect(agentManagerSpawnCapture.createOrAttachHost).toHaveBeenCalledTimes(1);
        expect(spawnHappyCLI).not.toHaveBeenCalled();
      } finally {
        registry.mockReset();
        if (previousBinary === undefined) delete process.env.AGENT_MANAGER_BIN_PATH;
        else process.env.AGENT_MANAGER_BIN_PATH = previousBinary;
        await rm(fixtureHome, { recursive: true, force: true });
      }
    });
  });

  it('launches app-created unified Claude in one daemon-owned Herdr pane', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const previousRefresh = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;
    try {
      const catalog = await import('@/backends/catalog');
      const { claudeDaemonSpawnHooks } = await import('@/backends/claude/daemon/spawnHooks');
      const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
      vi.mocked(buildHappyCliSubprocessLaunchSpec).mockImplementation((args) => ({
        runtime: 'node',
        filePath: '/test/admitted-happier',
        args: [...args],
      }));
      vi.mocked(catalog.requireCatalogEntry).mockImplementation(() => ({
        id: 'claude',
        cliSubcommand: 'claude',
        vendorResumeSupport: 'supported',
        getDaemonSpawnHooks: async () => ({
          ...claudeDaemonSpawnHooks,
          validateSpawn: async () => ({ ok: true as const }),
        }),
      }));
      vi.mocked(catalog.resolveCatalogAgentId).mockReturnValue('claude');
      vi.mocked(catalog.resolveAgentCliSubcommand).mockReturnValue('claude');
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      setActiveAccountSettingsSnapshot({
        source: 'network',
        settingsVersion: 1,
        loadedAtMs: Date.now(),
        settingsSecretsReadKeys: [],
        settings: accountSettingsParse({ claudeUnifiedTerminalEnabled: true }),
      });
      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        terminal: { mode: 'herdr', herdr: { sessionName: 'default' } },
        token: 't',
      });

      if (result.type !== 'success') throw new Error(JSON.stringify(result));
      expect(result).toMatchObject({ type: 'success' });
      expect(herdrSpawnCapture.createPane).toHaveBeenCalledWith(expect.objectContaining({
        argv: expect.arrayContaining([
          'claude',
          '--happy-starting-mode', 'local',
          '--happy-terminal-mode', 'herdr',
          '--happy-terminal-requested', 'herdr',
          '--happy-herdr-session-name', 'default',
          '--happy-terminal-attachment-id',
        ]),
        env: expect.objectContaining({ HAPPIER_CLAUDE_UNIFIED_TERMINAL_PIN: '1' }),
      }));
      expect(spawnHappyCLI).not.toHaveBeenCalled();
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const catalog = await import('@/backends/catalog');
      vi.mocked(catalog.requireCatalogEntry).mockImplementation(() => ({
        id: 'codex', cliSubcommand: 'codex', vendorResumeSupport: 'supported',
      }));
      vi.mocked(catalog.resolveCatalogAgentId).mockReturnValue('codex');
      vi.mocked(catalog.resolveAgentCliSubcommand).mockReturnValue('codex');
      const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
      vi.mocked(buildHappyCliSubprocessLaunchSpec).mockReset();
      if (previousRefresh === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = previousRefresh;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('admits the herdr-core the session runner will reach, not only the daemon\'s own', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const envScope = createEnvKeyScope(['HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED', 'HC_SOCKET']);
    let run: Promise<void> | null = null;
    try {
      await withHerdrCoreApi(async (core) => {
        envScope.patch({ HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED: 'false', HC_SOCKET: core.socketPath });
        const catalog = await import('@/backends/catalog');
        const { claudeDaemonSpawnHooks } = await import('@/backends/claude/daemon/spawnHooks');
        vi.mocked(catalog.requireCatalogEntry).mockImplementation(() => ({
          id: 'claude',
          cliSubcommand: 'claude',
          vendorResumeSupport: 'supported',
          getDaemonSpawnHooks: async () => ({ ...claudeDaemonSpawnHooks, validateSpawn: async () => ({ ok: true as const }) }),
        }));
        vi.mocked(catalog.resolveCatalogAgentId).mockReturnValue('claude');
        vi.mocked(catalog.resolveAgentCliSubcommand).mockReturnValue('claude');
        const { startDaemon } = await import('./startDaemon');
        run = startDaemon();
        const spawnSession = await waitForSpawnSessionRegistration();
        setActiveAccountSettingsSnapshot({
          source: 'network', settingsVersion: 1, loadedAtMs: Date.now(), settingsSecretsReadKeys: [],
          settings: accountSettingsParse({ claudeUnifiedTerminalEnabled: true }),
        });

        // The session's own environment points its runner at a core that is not running.
        const result = await spawnSession({
          directory: '/tmp',
          backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
          terminal: { mode: 'herdr_core' },
          environmentVariables: { HC_SOCKET: join(dirname(core.socketPath), 'absent.sock') },
          token: 't',
        });

        expect(result).toMatchObject({
          type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
          errorDetail: { kind: 'terminal_host_unavailable', host: 'herdr_core', reason: 'installation_unavailable' },
        });
        expect(spawnHappyCLI).not.toHaveBeenCalled();
      });
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const catalog = await import('@/backends/catalog');
      vi.mocked(catalog.requireCatalogEntry).mockImplementation(() => ({
        id: 'codex', cliSubcommand: 'codex', vendorResumeSupport: 'supported',
      }));
      vi.mocked(catalog.resolveCatalogAgentId).mockReturnValue('codex');
      vi.mocked(catalog.resolveAgentCliSubcommand).mockReturnValue('codex');
      envScope.restore();
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('propagates canonicalized connected-service group bindings into the launched child env and tracked spawn options', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';

    try {
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      const trackedSessionCapture: {
        current: Map<number, {
          pid: number;
          spawnOptions?: {
            connectedServices?: unknown;
          };
        }> | null;
      } = { current: null };

      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
        trackedSessionCapture.current = pidToTrackedSession as typeof trackedSessionCapture.current;
        return vi.fn();
      });

      resolveConnectedServiceAuthForSpawnMock.mockResolvedValueOnce({
        env: { CODEX_HOME: '/tmp/codex-connected' },
        cleanupOnFailure: null,
        cleanupOnExit: null,
        connectedServicesBindings: {
          v: 1,
          bindingsByServiceId: {
            'openai-codex': {
              source: 'connected',
              selection: 'group',
              groupId: 'happier',
              profileId: 'codex4',
            },
          },
        },
      });

      const { startDaemon } = await import('./startDaemon');
      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; !spawnSession && attempt < 100; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 10));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      const spawnResult = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        connectedServices: {
          v: 1,
          bindingsByServiceId: {
            'openai-codex': {
              source: 'connected',
              selection: 'group',
              groupId: 'happier',
              profileId: 'we-are',
            },
          },
        },
        token: 't',
      });

      expect(spawnResult.type).toBe('success');

      const directLaunchCall = spawnHappyCLI.mock.calls.at(-1);
      const wrappedLaunchCall = spawnChildProcess.mock.calls.at(-1) as unknown;
      const wrappedLaunchOptions =
        Array.isArray(wrappedLaunchCall) && wrappedLaunchCall.length >= 3
          ? (wrappedLaunchCall[2] as { env?: Record<string, string> } | undefined)
          : undefined;
      const launchedEnv = directLaunchCall
        ? (directLaunchCall[1] as { env?: Record<string, string> } | undefined)?.env
        : wrappedLaunchOptions?.env;

      if (!launchedEnv) {
        throw new Error('Expected daemon session spawn to capture the launched child environment');
      }

      expect(parseSessionConnectedServicesBindingsJson(
        launchedEnv[HAPPIER_SESSION_CONNECTED_SERVICES_BINDINGS_ENV_KEY] ?? null,
      )).toEqual({
        v: 1,
        bindingsByServiceId: {
          'openai-codex': {
            source: 'connected',
            selection: 'group',
            groupId: 'happier',
            profileId: 'codex4',
          },
        },
      });

      const trackedSessions = trackedSessionCapture.current;
      if (!trackedSessions) {
        throw new Error('Expected tracked session map from webhook wiring');
      }
      expect(trackedSessions.get(12345)?.spawnOptions?.connectedServices).toEqual({
        v: 1,
        bindingsByServiceId: {
          'openai-codex': {
            source: 'connected',
            selection: 'group',
            groupId: 'happier',
            profileId: 'codex4',
          },
        },
      });

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(() => vi.fn());
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('fails closed with a stable validation result when hard-limit quota evidence is incomplete', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<unknown> | null = null;
    let shutdownRequested = false;
    try {
      resolveConnectedServiceAuthForSpawnMock.mockRejectedValueOnce(
        new ConnectedServiceSpawnAuthGroupAuthorityError({
          kind: 'quota_proof_unavailable', serviceId: 'openai-codex', groupId: 'happier',
        }),
      );
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));
      const spawnSession = await waitForSpawnSessionRegistration();

      await expect(spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        connectedServices: {
          v: 1,
          bindingsByServiceId: {
            'openai-codex': {
              source: 'connected',
              selection: 'group',
              groupId: 'happier',
              profileId: 'primary',
            },
          },
        },
        token: 't',
      })).resolves.toEqual({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED,
        errorMessage: 'Connected service account availability could not be verified before launch. Please retry.',
      });
      expect(spawnHappyCLI).not.toHaveBeenCalled();

      shutdownRequested = true;
      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (!shutdownRequested) {
        harness.requestShutdown('happier-cli');
        await run?.catch(() => {});
      }
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('tracks connected-service materialization diagnostics on spawn options for downstream switch surfaces', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';

    const diagnostics = [{
      code: 'state_sharing_degraded',
      providerId: 'claude',
      serviceId: 'anthropic',
      requestedStateMode: 'shared',
      effectiveStateMode: 'isolated',
      reason: 'provider_state_unavailable',
    }] as const;

    let run: Promise<void> | null = null;
    try {
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      const trackedSessionCapture: {
        current: Map<number, {
          pid: number;
          spawnOptions?: {
            materializationDiagnostics?: readonly ConnectedServicesMaterializationDiagnostic[];
          };
        }> | null;
      } = { current: null };

      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
        trackedSessionCapture.current = pidToTrackedSession as typeof trackedSessionCapture.current;
        return vi.fn();
      });

      resolveConnectedServiceAuthForSpawnMock.mockResolvedValueOnce({
        env: { CLAUDE_CONFIG_DIR: '/tmp/claude-connected' },
        cleanupOnFailure: null,
        cleanupOnExit: null,
        diagnostics,
      });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; !spawnSession && attempt < 20; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      const spawnResult = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        connectedServices: {
          v: 1,
          bindingsByServiceId: {
            anthropic: {
              source: 'connected',
              selection: 'profile',
              profileId: 'profile-1',
            },
          },
        },
        token: 't',
      });

      expect(spawnResult.type).toBe('success');
      const trackedSessions = trackedSessionCapture.current;
      if (!trackedSessions) {
        throw new Error('Expected tracked session map from webhook wiring');
      }
      expect(trackedSessions.get(12345)?.spawnOptions?.materializationDiagnostics).toEqual(diagnostics);

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(() => vi.fn());
      if (run) {
        harness.requestShutdown('happier-cli');
        await run.catch(() => {});
      }
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('launches daemon-managed session runners as detached ignored-stdio children and unreferences them', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const runtimeDecision: HappyCliSubprocessRuntimeDecision = {
      runtime: 'node',
      argvPrefix: [
        '--no-warnings',
        '--no-deprecation',
        '/runtime/.runner-snapshots/0123456789abcdef/index.mjs',
      ],
      env: { HAPPIER_TEST_ADMITTED_CLOSURE: '0123456789abcdef' },
    };
    resolveHappyCliSubprocessRuntimeDecision.mockReturnValue(runtimeDecision);

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; !spawnSession && attempt < 20; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        token: 't',
      });

      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      const firstCall = spawnHappyCLI.mock.calls[0];
      if (!firstCall) {
        throw new Error('Expected spawnHappyCLI to be called');
      }

      expect(firstCall[1]).toEqual(expect.objectContaining({
        detached: true,
        stdio: 'ignore',
      }));
      const launchOptions = firstCall as unknown as [unknown, unknown, unknown?];
      expect(launchOptions[2]).toEqual(expect.objectContaining({
        preferWindowsPackagedBinary: true,
        runtimeDecision,
      }));
      expect((launchOptions[2] as { runtimeDecision?: unknown }).runtimeDecision).toBe(runtimeDecision);
      expect(resolveHappyCliSubprocessRuntimeDecision).toHaveBeenCalledTimes(1);

      const launchedChild = spawnHappyCliCapture.children[0];
      if (!launchedChild) {
        throw new Error('Expected spawned child to be captured');
      }
      expect(launchedChild.unref).toHaveBeenCalledTimes(1);

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('derives vendor resume id from existing session metadata and passes --resume to the spawned runner', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; !spawnSession && attempt < 20; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_plain',
        token: 't',
        codexBackendMode: 'acp',
      });

      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      const firstCall = spawnHappyCLI.mock.calls[0];
      if (!firstCall) {
        throw new Error('Expected spawnHappyCLI to be called');
      }
      const argv = firstCall[0];
      expect(argv).toEqual(expect.arrayContaining(['--existing-session', 'sess_plain']));
      expect(argv).toEqual(expect.arrayContaining(['--resume', 'vendor-plain-1']));

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('restores a persisted profile before launching an app resume without caller environment', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    vi.mocked(fetchSessionByIdCompat).mockResolvedValue(createSessionRecordFixture({
      id: 'sess_plain', encryptionMode: 'plain', dataEncryptionKey: null,
      metadata: JSON.stringify({ flavor: 'claude', claudeSessionId: 'vendor-profile', profileId: 'custom-profile', path: '/tmp' }),
    }));
    let run: Promise<void> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      setActiveAccountSettingsSnapshot({
        source: 'network', settingsVersion: 1, loadedAtMs: Date.now(), settingsSecretsReadKeys: [],
        settings: accountSettingsParse({ profiles: [{
          id: 'custom-profile', name: 'Custom provider', createdAt: 0, updatedAt: 0,
          environmentVariables: [
            { name: 'ANTHROPIC_BASE_URL', value: 'https://provider.example/anthropic' },
            { name: 'ANTHROPIC_MODEL', value: 'provider-model' },
            { name: 'ANTHROPIC_AUTH_TOKEN', value: 'test-profile-token' },
          ],
        }] }),
      });
      const result = await spawnSession({
        directory: '/tmp', backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: 'sess_plain',
      });
      expect(result.type).toBe('success');
      expect(spawnHappyCLI.mock.calls[0]?.[1]).toMatchObject({ env: {
        HAPPIER_SESSION_PROFILE_ID: 'custom-profile',
        ANTHROPIC_BASE_URL: 'https://provider.example/anthropic',
        ANTHROPIC_MODEL: 'provider-model', ANTHROPIC_AUTH_TOKEN: 'test-profile-token',
      } });
      expect(spawnHappyCLI.mock.calls[0]?.[0]).toEqual(expect.arrayContaining(['--resume', 'vendor-profile']));
    } finally {
      if (run) { harness.requestShutdown('happier-cli'); await run; }
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it.each([
    { start: 'new', profile: 'pair', result: 'profile' },
    { start: 'continued', profile: 'pair', result: 'profile' },
    { start: 'new', profile: 'saved-key', result: 'profile' },
    { start: 'new', profile: 'address', result: 'account' },
    { start: 'new', profile: 'deepseek', result: 'missing key' },
  ] as const)('a $start Claude session with profile $profile and a connected account uses: $result', async ({ start, profile, result }) => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const env = createEnvKeyScope(['HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED', 'DEEPSEEK_AUTH_TOKEN']);
    env.patch({ HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED: 'false', DEEPSEEK_AUTH_TOKEN: undefined });
    const connectedServices = { v: 1 as const, bindingsByServiceId: {
      'claude-subscription': { source: 'connected' as const, selection: 'profile' as const, profileId: 'work' },
    } };
    resolveConnectedServiceAuthForSpawnMock.mockClear();
    vi.mocked(fetchSessionByIdCompat).mockResolvedValue(createSessionRecordFixture({
      id: 'sess_plain', encryptionMode: 'plain', dataEncryptionKey: null,
      metadata: JSON.stringify({ flavor: 'claude', claudeSessionId: 'vendor-profile', profileId: profile, path: '/tmp',
        connectedServices, connectedServicesUpdatedAt: 300, connectedServiceMaterializationIdentityV1: { v: 1, id: 'csm_profile_test', createdAtMs: 1 } }),
    }));
    let run: Promise<void> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      const address = { name: 'ANTHROPIC_BASE_URL', value: 'https://provider.example/anthropic' };
      const key = { name: 'ANTHROPIC_AUTH_TOKEN', value: 'test-profile-key' };
      const base = { createdAt: 0, updatedAt: 0 };
      setActiveAccountSettingsSnapshot({
        source: 'network', settingsVersion: 1, loadedAtMs: Date.now(), settingsSecretsReadKeys: [],
        settings: accountSettingsParse({ profiles: [
          { ...base, id: 'pair', name: 'Pair', environmentVariables: [address, key] },
          { ...base, id: 'address', name: 'Address', environmentVariables: [address] },
          { ...base, id: 'saved-key', name: 'Saved key', environmentVariables: [address],
            envVarRequirements: [{ name: 'ANTHROPIC_AUTH_TOKEN', kind: 'secret', required: true }] },
        ] }),
      });
      const spawned = await spawnSession({
        directory: '/tmp', backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        ...(start === 'continued' ? { existingSessionId: 'sess_plain' } : { profileId: profile, connectedServices, connectedServicesUpdatedAt: 300 }),
        ...(profile === 'saved-key' ? { environmentVariables: { ANTHROPIC_AUTH_TOKEN: 'test-profile-key' } } : {}),
      });
      expect(resolveConnectedServiceAuthForSpawnMock).toHaveBeenCalledTimes(result === 'account' ? 1 : 0);
      if (result === 'missing key') {
        expect(spawned).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED,
          errorMessage: expect.stringContaining('DEEPSEEK_AUTH_TOKEN') });
        expect(spawnHappyCLI).not.toHaveBeenCalled();
      } else {
        expect(spawned.type).toBe('success');
        const childEnv = (spawnHappyCLI.mock.calls[0]?.[1] as { env: Record<string, string | undefined> }).env;
        expect(childEnv.ANTHROPIC_BASE_URL).toBe(address.value);
        expect(childEnv.ANTHROPIC_AUTH_TOKEN).toBe(result === 'profile' ? key.value : undefined);
        // The App shows the account that the runner reports from this value.
        expect(JSON.parse(childEnv.HAPPIER_SESSION_CONNECTED_SERVICES_BINDINGS_JSON ?? 'null')).toEqual(
          result === 'account' ? connectedServices : { v: 1, bindingsByServiceId: {} });
        if (result === 'profile') expect(Number(childEnv.HAPPIER_SESSION_CONNECTED_SERVICES_UPDATED_AT)).toBeGreaterThan(300);
      }
    } finally {
      if (run) { harness.requestShutdown('happier-cli'); await run; }
      env.restore();
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('resolves persisted runtime state before spawning an existing session with stale incoming controls', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';

    vi.mocked(fetchSessionByIdCompat).mockResolvedValueOnce(
      createSessionRecordFixture({
        id: 'sess_yolo_restore',
        encryptionMode: 'plain',
        metadata: JSON.stringify({
          flavor: 'claude',
          claudeSessionId: 'vendor-claude-restore',
          path: '/tmp',
          permissionMode: 'yolo',
          permissionModeUpdatedAt: 200,
        }),
        dataEncryptionKey: null,
      }),
    );
    vi.mocked(waitForSessionWebhook).mockImplementationOnce((params) => completeReportedSession(params, 'sess_claude_repair'));

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; !spawnSession && attempt < 20; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: 'sess_yolo_restore',
        permissionMode: 'default',
        permissionModeUpdatedAt: 100,
        token: 't',
      });

      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      const firstCall = spawnHappyCLI.mock.calls[0];
      if (!firstCall) {
        throw new Error('Expected spawnHappyCLI to be called');
      }
      const argv = firstCall[0];
      expect(argv).toEqual(expect.arrayContaining(['--existing-session', 'sess_yolo_restore']));
      expect(argv).toEqual(expect.arrayContaining(['--resume', 'vendor-claude-restore']));
      expect(argv).toEqual(expect.arrayContaining(['--permission-mode', 'bypassPermissions']));
      expect(argv).toEqual(expect.arrayContaining(['--permission-mode-updated-at', '200']));

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('tags daemon-spawned session runners as stack process kind=session (does not inherit infra)', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    const stackEnvFileOriginal = process.env.HAPPIER_STACK_ENV_FILE;
    const stackProcessKindOriginal = process.env.HAPPIER_STACK_PROCESS_KIND;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    process.env.HAPPIER_STACK_ENV_FILE = '/tmp/stack.env';
    process.env.HAPPIER_STACK_PROCESS_KIND = 'infra';

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        token: 't',
        codexBackendMode: 'acp',
      });

      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      const firstCall = spawnHappyCLI.mock.calls[0];
      if (!firstCall) {
        throw new Error('Expected spawnHappyCLI to be called');
      }
      const opts = firstCall[1] as { env?: NodeJS.ProcessEnv } | undefined;
      expect(opts?.env?.HAPPIER_STACK_PROCESS_KIND).toBe('session');

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      if (stackEnvFileOriginal === undefined) {
        delete process.env.HAPPIER_STACK_ENV_FILE;
      } else {
        process.env.HAPPIER_STACK_ENV_FILE = stackEnvFileOriginal;
      }
      if (stackProcessKindOriginal === undefined) {
        delete process.env.HAPPIER_STACK_PROCESS_KIND;
      } else {
        process.env.HAPPIER_STACK_PROCESS_KIND = stackProcessKindOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it.each(['background-service', 'self-restart'] as const)('launches Linux %s runners directly when the systemd user bus is unavailable', async (startupSource) => {
    if (!ORIGINAL_PLATFORM_DESCRIPTOR) {
      throw new Error('Expected process.platform to be configurable for this test');
    }
    Object.defineProperty(process, 'platform', { ...ORIGINAL_PLATFORM_DESCRIPTOR, value: 'linux' });
    const busEnv = createEnvKeyScope(['DBUS_SESSION_BUS_ADDRESS', 'HAPPIER_DAEMON_SPAWN_SELF_MIGRATE_CGROUP']);
    busEnv.patch({ DBUS_SESSION_BUS_ADDRESS: '', HAPPIER_DAEMON_SPAWN_SELF_MIGRATE_CGROUP: '1' });
    process.env.HAPPIER_DAEMON_STARTUP_SOURCE = startupSource;
    if (startupSource === 'self-restart') {
      process.env.HAPPIER_DAEMON_SELF_RESTART_CORRELATION_ID = 'spawn-resume-direct-linux';
      process.env.HAPPIER_DAEMON_SELF_RESTART_DEADLINE_MS = String(Date.now() + 60_000);
    }

    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';

    let run: Promise<void> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');

      run = startDaemon();

      const spawnSession = await waitForSpawnSessionRegistration();

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        token: 't',
        codexBackendMode: 'acp',
      });

      expect(result.type).toBe('success');
      expect(spawnChildProcess).not.toHaveBeenCalled();
      expect(spawnHappyCLI).toHaveBeenCalledWith(
        expect.arrayContaining(['codex', '--started-by', 'daemon']),
        expect.objectContaining({ cwd: '/tmp', detached: true }),
        expect.anything(),
      );
      const spawnOptions = spawnHappyCLI.mock.calls[0]?.[1] as { env?: NodeJS.ProcessEnv } | undefined;
      expect(spawnOptions?.env?.HAPPIER_DAEMON_SPAWN_SELF_MIGRATE_CGROUP).toBeUndefined();
      expect(applySpawnedChildOomScoreAdjustmentMock).toHaveBeenCalledWith(expect.objectContaining({
        pid: 12345,
        startupSource,
      }));

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      busEnv.restore();
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('keeps live reattached daemon sessions running under their original CLI runtime during startup', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async ({ pidToTrackedSession }) => {
        pidToTrackedSession.set(6480, {
          pid: 6480,
          startedBy: 'daemon',
          happySessionId: 'sess-stale-6480',
          reattachedFromDiskMarker: true,
          processCommand:
            'bun C:/hq/windetachedfix-007/happier-v0.2.4-windows-x64/package-dist/index.mjs codex --happy-starting-mode remote --started-by daemon --existing-session sess-stale-6480',
          spawnOptions: {
            directory: '/tmp/workspace-stale',
            backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
          },
        } as any);
        return { orphanedDeadDaemonSessions: [], connectedServiceRestartIntents: [] };
      });

      const stopSessionModule = await import('./sessions/stopSession');
      const stopSessionSpy = vi.fn(async () => ({ status: 'stopped' as const }));
      vi.mocked(stopSessionModule.createStopSession).mockReturnValue(stopSessionSpy as any);

      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();

      for (let attempt = 0; attempt < 20; attempt += 1) {
        if (harness.getSpawnSession()) break;
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      expect(stopSessionSpy).not.toHaveBeenCalled();
      expect(spawnHappyCLI).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  type StaleRunnerOnUpdateScenario = Readonly<{
    restartSession: (sessionId: string, pid: number) => Promise<unknown>;
    run: Promise<void>;
    isSignalled: (pid: number) => boolean;
    waitUntil: (condition: () => boolean, attempts?: number) => Promise<void>;
    exitObservers: Array<(pid: number, exit: { reason: string; code: number | null; signal: string | null }) => void>;
  }>;

  async function runStaleRunnerOnUpdateScenario(
    body: (scenario: StaleRunnerOnUpdateScenario) => Promise<void>,
    options: Readonly<{
      isPidSafe?: () => Promise<boolean>;
      env?: Record<string, string>;
      onStarted?: (sessions: Map<number, import('./types').TrackedSession>) => void;
    }> = {},
  ): Promise<void> {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    // OS boundaries only: process signalling, the pid identity probe, and the exit poller.
    const killSpy = vi.spyOn(process, 'kill').mockImplementation((() => true) as never);
    const pidSafetyModule = await import('@/daemon/pidSafety');
    const pidSafetySpy = vi.spyOn(pidSafetyModule, 'isPidSafeHappySessionProcess')
      .mockImplementation(options.isPidSafe ?? (async () => true));
    const exitObservers: StaleRunnerOnUpdateScenario['exitObservers'] = [];
    const waitForExitModule = await import('./sessions/waitForExistingSessionExitIfStopRequested');
    const waitForExitSpy = vi.spyOn(waitForExitModule, 'waitForExistingSessionExitIfStopRequested')
      .mockImplementation(async (params: any) => {
        exitObservers.push((pid, exit) => {
          params.onExitObserved?.(pid, exit);
          params.pidToTrackedSession.delete(pid);
        });
        return true;
      });
    const persistence = await import('@/persistence');
    const legacySettings = {
      schemaVersion: 6,
      onboardingCompleted: true,
      restartSessionRunnersOnUpdate: true,
    };
    vi.mocked(persistence.readSettings).mockResolvedValue(legacySettings);
    const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
    vi.mocked(buildHappyCliSubprocessLaunchSpec).mockImplementation((args) => ({
      runtime: 'node',
      filePath: process.execPath,
      args: ['/home/alice/.happier/cli/versions/0.2.11/package-dist/index.mjs', ...args],
    }));
    const envKeys = ['HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED', ...Object.keys(options.env ?? {})];
    const envBackup = new Map(envKeys.map((key) => [key, process.env[key]]));
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    for (const [key, value] of Object.entries(options.env ?? {})) process.env[key] = value;
    let run: Promise<void> | null = null;
    let finished = false;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async ({ pidToTrackedSession }) => {
        pidToTrackedSession.set(6480, {
          pid: 6480,
          startedBy: 'daemon',
          happySessionId: 'sess-stale-on-update',
          reattachedFromDiskMarker: true,
          processCommand:
            'node /home/alice/.happier/cli/versions/0.2.10/package-dist/index.mjs claude --happy-starting-mode remote --started-by daemon',
          vendorResumeId: 'claude-stale-thread',
          spawnOptions: {
            directory: '/tmp/workspace-stale-on-update',
            backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
            resume: 'claude-stale-thread',
          },
        });
        pidToTrackedSession.set(6481, {
          pid: 6481,
          startedBy: 'daemon',
          happySessionId: 'sess-current-on-update',
          reattachedFromDiskMarker: true,
          processCommand:
            'node /home/alice/.happier/cli/versions/0.2.11/package-dist/index.mjs claude --happy-starting-mode remote --started-by daemon',
          vendorResumeId: 'claude-current-thread',
          spawnOptions: {
            directory: '/tmp/workspace-current-on-update',
            backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
            resume: 'claude-current-thread',
          },
        });
        options.onStarted?.(pidToTrackedSession);
        return { orphanedDeadDaemonSessions: [], connectedServiceRestartIntents: [] };
      });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon().finally(() => {
        finished = true;
      });

      const isSignalled = (pid: number) => killSpy.mock.calls.some(
        ([target, signal]) => (target === pid || target === -pid) && signal === 'SIGTERM',
      );
      const waitUntil = async (condition: () => boolean, attempts = 200) => {
        for (let attempt = 0; attempt < attempts && !condition(); attempt += 1) {
          await new Promise((resolve) => setTimeout(resolve, 5));
        }
      };
      const control = vi.mocked((await import('./controlServer')).startDaemonControlServer);
      await waitUntil(() => harness.getSessionRunnerStatusHandler() !== null);
      const restart = control.mock.calls.at(-1)![0].handleSessionRunnerRestart!;
      const restartSession = (sessionId: string, pid: number) => restart({
        sessionId, expectedRunnerPid: pid, mode: 'if_stale', reason: 'daemon_restart_session_runners_command',
      });
      await body({ run, isSignalled, waitUntil, exitObservers, restartSession });
    } finally {
      if (run && !finished) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      }));
      vi.mocked(persistence.readSettings).mockResolvedValue({ schemaVersion: 6, onboardingCompleted: true });
      vi.mocked(buildHappyCliSubprocessLaunchSpec).mockReset();
      for (const [key, value] of envBackup) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
      waitForExitSpy.mockRestore();
      pidSafetySpy.mockRestore();
      killSpy.mockRestore();
      await restoreDaemonExitBoundary(exitSpy);
    }
  }

  it('leaves stale runners idle on startup and restarts only explicitly selected sessions', async () => {
    await runStaleRunnerOnUpdateScenario(async ({ isSignalled, waitUntil, restartSession }) => {
      await restartSession('sess-current-on-update', 6481);
      expect([6480, 6481, 6482].filter(isSignalled)).toEqual([]);
      for (const [sessionId, pid] of [['sess-other', 6482], ['sess-stale-on-update', 6480]] as const) {
        const result = restartSession(sessionId, pid);
        await waitUntil(() => isSignalled(pid));
        expect(isSignalled(pid)).toBe(true);
        expect(isSignalled(6481)).toBe(false);
        if (pid === 6482) expect(isSignalled(6480)).toBe(false);
        sessionRespawnManagerCapture.instances.at(-1)?.__params.onRespawnSuccess?.({ sessionId, previousPid: pid, result: {} });
        await expect(result).resolves.toMatchObject({ status: 'restarted' });
      }
    }, {
      onStarted: (sessions) => {
        sessions.set(6482, { ...sessions.get(6480)!, pid: 6482, happySessionId: 'sess-other' });
      },
    });
  });

  it('does not signal a stale runner once shutdown begins during the final safety probe', async () => {
    let probeStarted = false;
    let probeFinished = false;
    await runStaleRunnerOnUpdateScenario(async ({ run, isSignalled, waitUntil, restartSession }) => {
      void restartSession('sess-stale-on-update', 6480);
      await waitUntil(() => probeStarted);
      harness.requestShutdown('happier-cli');
      await run;
      await waitUntil(() => probeFinished);
      await new Promise((resolve) => setTimeout(resolve, 20));

      expect(probeFinished).toBe(true);
      expect(isSignalled(6480)).toBe(false);
    }, {
      isPidSafe: async () => {
        probeStarted = true;
        // Hold the awaited identity probe open until shutdown has begun.
        await new Promise((resolve) => setTimeout(resolve, 50));
        probeFinished = true;
        return true;
      },
    });
  });

  it('keeps shutdown open until an already-signalled restart has respawned', async () => {
    await runStaleRunnerOnUpdateScenario(async ({ run, isSignalled, waitUntil, restartSession }) => {
      void restartSession('sess-stale-on-update', 6480);
      await waitUntil(() => isSignalled(6480));
      expect(isSignalled(6480)).toBe(true);

      let shutdownFinished = false;
      void run.then(() => {
        shutdownFinished = true;
      });
      harness.requestShutdown('happier-cli');
      await new Promise((resolve) => setTimeout(resolve, 200));
      expect(shutdownFinished).toBe(false);

      // The respawn manager is the mocked process-supervision boundary; report the replacement.
      const manager = sessionRespawnManagerCapture.instances.at(-1);
      manager?.__params.onRespawnSuccess?.({ sessionId: 'sess-stale-on-update', previousPid: 6480, result: {} });
      await run;
      expect(shutdownFinished).toBe(true);
    }, { env: { HAPPIER_DAEMON_SHUTDOWN_SPAWN_DRAIN_GRACE_MS: '5000' } });
  });

  it('records a turn start as in flight before its marker write finishes', async () => {
    const sessionRegistryModule = await import('./sessionRegistry');
    let releaseMarkerWrite: (() => void) | null = null;
    const markerSpy = vi.spyOn(sessionRegistryModule, 'updateSessionMarkerActiveTurn')
      .mockImplementation(async () => {
        // Persistent marker storage is the boundary; hold the write open.
        await new Promise<void>((resolve) => {
          releaseMarkerWrite = resolve;
        });
        return true;
      });
    try {
      await runStaleRunnerOnUpdateScenario(async ({ run, waitUntil }) => {
        await waitUntil(() => harness.getTurnLifecycleHandler() !== null && harness.getSessionRunnerStatusHandler() !== null);
        const turnLifecycleHandler = harness.getTurnLifecycleHandler()!;
        const statusHandler = harness.getSessionRunnerStatusHandler()!;

        const lifecycle = turnLifecycleHandler({
          sessionId: 'sess-current-on-update',
          event: 'prompt_or_steer',
          turnId: 'turn-1',
        });
        await waitUntil(() => releaseMarkerWrite !== null);

        const status = await statusHandler({ sessionId: 'sess-current-on-update' });
        expect(status.plannedRestart.disabledReason).toBe('turn_in_progress');

        releaseMarkerWrite!();
        await lifecycle;
        harness.requestShutdown('happier-cli');
        await run;
      });
    } finally {
      markerSpy.mockRestore();
    }
  });

  it('records a turn end before throttle recovery cleanup settles', async () => {
    const sessionRegistryModule = await import('./sessionRegistry');
    const { withJsonOwnerFileLock } = await import('@/utils/fs/jsonOwnerFileLock');
    const markerSpy = vi.spyOn(sessionRegistryModule, 'updateSessionMarkerActiveTurn').mockResolvedValue(true);
    const throttleStorePath = '/tmp/happy-home/servers/active/connected-services/temporary-throttle-recovery.json';
    let releaseStoreLock: (() => void) | null = null;
    let storeLock: Promise<void> | null = null;
    try {
      await runStaleRunnerOnUpdateScenario(async ({ run, waitUntil }) => {
        await waitUntil(() => harness.getTurnLifecycleHandler() !== null && harness.getSessionRunnerStatusHandler() !== null);
        const turnLifecycleHandler = harness.getTurnLifecycleHandler()!;
        const statusHandler = harness.getSessionRunnerStatusHandler()!;
        await turnLifecycleHandler({ sessionId: 'sess-current-on-update', event: 'prompt_or_steer', turnId: 'turn-1' });

        // An armed capacity recovery makes a completed turn clear it from the durable store.
        await mkdir(dirname(throttleStorePath), { recursive: true });
        await writeFile(throttleStorePath, JSON.stringify({
          v: 1,
          intentsBySessionId: {
            'sess-current-on-update': {
              v: 1, status: 'waiting', issueFingerprint: 'temporary-throttle:test', armedAtMs: 0,
              nextRetryAtMs: Date.now() + 3_600_000, retryAfterMs: null, resetAtMs: null,
              attemptCount: 0, capacityFailureCount: 1, maxAttempts: 0, lastError: null, continuation: null,
            },
          },
        }));
        // Hold the store's real file lock so that cleanup stays pending.
        let storeLockHeld = false;
        storeLock = withJsonOwnerFileLock({
          lockPath: `${throttleStorePath}.lock`,
          timeoutMs: 10_000,
          staleAfterMs: 30_000,
          errorCode: 'test_lock_timeout',
        }, async () => {
          storeLockHeld = true;
          await new Promise<void>((resolve) => { releaseStoreLock = resolve; });
        });
        await waitUntil(() => storeLockHeld);

        const lifecycle = turnLifecycleHandler({
          sessionId: 'sess-current-on-update',
          event: 'assistant_message_end',
          terminalStatus: 'completed',
          turnId: 'turn-1',
        });
        let disabledReason: unknown = 'turn_in_progress';
        for (let attempt = 0; attempt < 100 && disabledReason === 'turn_in_progress'; attempt += 1) {
          disabledReason = (await statusHandler({ sessionId: 'sess-current-on-update' })).plannedRestart.disabledReason;
          if (disabledReason === 'turn_in_progress') await new Promise((resolve) => setTimeout(resolve, 5));
        }
        expect(disabledReason).not.toBe('turn_in_progress');

        releaseStoreLock!();
        await storeLock;
        await lifecycle;
        harness.requestShutdown('happier-cli');
        await run;
      });
    } finally {
      (releaseStoreLock as (() => void) | null)?.();
      await storeLock;
      await rm(throttleStorePath, { force: true });
      markerSpy.mockRestore();
    }
  });

  it('resumes a live connected-service restart intent through the deferral path without signalling an unverified runner at startup', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const killSpy = vi.spyOn(process, 'kill').mockImplementation(((pid: number, signal?: NodeJS.Signals | number) => {
      if (signal === 0) {
        throw Object.assign(new Error(`process ${pid} is not alive`), { code: 'ESRCH' });
      }
      return true;
    }) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async ({ pidToTrackedSession }) => {
        pidToTrackedSession.set(6480, {
          pid: 6480,
          startedBy: 'daemon',
          happySessionId: 'sess-live-restart-intent',
          childProcess: { pid: process.pid } as any,
          reattachedFromDiskMarker: true,
          spawnOptions: {
            directory: '/tmp/workspace-live-restart',
            backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
            resume: 'claude-live-thread',
            approvedNewDirectoryCreation: true,
          },
          vendorResumeId: 'claude-live-thread',
        } as any);
        return {
          orphanedDeadDaemonSessions: [],
          connectedServiceRestartIntents: [
            {
              kind: 'live',
              sessionId: 'sess-live-restart-intent',
              pid: 6480,
              requestedAtMs: 1_000,
            },
          ] as any,
        };
      });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(killSpy.mock.calls).not.toContainEqual([-6480, 'SIGTERM']);
      const manager = sessionRespawnManagerCapture.instances[0];
      expect(manager?.handleUnexpectedExit).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      }));
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      killSpy.mockRestore();
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('passively reattaches a live runner without signalling it', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const killSpy = vi.spyOn(process, 'kill').mockImplementation(((pid: number, signal?: NodeJS.Signals | number) => {
      if (signal === 0) {
        return true;
      }
      return true;
    }) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async ({ pidToTrackedSession }) => {
        pidToTrackedSession.set(6481, {
          pid: 6481,
          startedBy: 'daemon',
          happySessionId: 'sess-live-terminal-restart',
          childProcess: { pid: process.pid } as any,
          reattachedFromDiskMarker: true,
          spawnOptions: {
            directory: '/tmp/workspace-live-terminal',
            backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
            resume: 'claude-live-terminal-thread',
            approvedNewDirectoryCreation: true,
          },
          vendorResumeId: 'claude-live-terminal-thread',
        } as any);
        return {
          orphanedDeadDaemonSessions: [],
          connectedServiceRestartIntents: [],
        };
      });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(killSpy.mock.calls).not.toContainEqual([-6481, 'SIGTERM']);
      const manager = sessionRespawnManagerCapture.instances[0];
      expect(manager?.handleUnexpectedExit).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async () => ({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      }));
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      killSpy.mockRestore();
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('observes an already-missing tracked runner before stop attempts signaling', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;
    let loadTerminalHostAdapters: (() => Promise<unknown>) | undefined;

    try {
      harness.resetControlRefs();
      const terminalHostRegistryModule = await import('@/integrations/terminalHost/defaultRegistry');
      vi.mocked(terminalHostRegistryModule.createDefaultTerminalHostRegistry).mockClear();
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async ({ pidToTrackedSession }) => {
        pidToTrackedSession.set(6480, {
          pid: 6480,
          startedBy: 'daemon',
          happySessionId: 'sess-stop-6480',
          reattachedFromDiskMarker: true,
          stopRequestedAtMs: 123,
        } as any);
        return { orphanedDeadDaemonSessions: [], connectedServiceRestartIntents: [] };
      });

      const onChildExitedModule = await import('./sessions/onChildExited');
      const onChildExitedSpy = vi.fn();
      vi.mocked(onChildExitedModule.createOnChildExited).mockReturnValue(onChildExitedSpy);

      const waitForExitModule = await import('./sessions/waitForExistingSessionExitIfStopRequested');
      const waitForExitSpy = vi.spyOn(waitForExitModule, 'waitForExistingSessionExitIfStopRequested')
        .mockImplementation(async (params: any) => {
          params.onExitObserved?.(6480, { reason: 'process-missing', code: null, signal: null });
          params.pidToTrackedSession.delete(6480);
          return true;
        });

      const stopSessionModule = await import('./sessions/stopSession');
      const actualStopSessionModule = await vi.importActual<typeof import('./sessions/stopSession')>('./sessions/stopSession');
      vi.mocked(stopSessionModule.createStopSession).mockImplementation((params) => {
        loadTerminalHostAdapters = params.loadTerminalHostAdapters;
        return actualStopSessionModule.createStopSession({
          ...params,
          readAttachmentState: async () => ({ status: 'absent' }),
        });
      });
      const killSpy = vi.spyOn(process, 'kill');

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      for (let attempt = 0; attempt < 20; attempt += 1) {
        if (harness.getStopSession()) break;
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      const stopSession = harness.getStopSession();
      if (!stopSession) {
        throw new Error('Expected stopSession to be registered');
      }

      await expect(stopSession('sess-stop-6480')).resolves.toEqual({ status: 'stopped' });

      expect(waitForExitSpy).not.toHaveBeenCalled();
      expect(onChildExitedSpy).toHaveBeenCalledWith(6480, {
        reason: 'process-missing',
        code: null,
        signal: null,
      });
      expect(killSpy).not.toHaveBeenCalledWith(6480, 'SIGTERM');
      expect(killSpy).not.toHaveBeenCalledWith(-6480, 'SIGTERM');
      expect(loadTerminalHostAdapters).toEqual(expect.any(Function));
      const firstRegistry = await loadTerminalHostAdapters!();
      const secondRegistry = await loadTerminalHostAdapters!();
      expect(secondRegistry).toBe(firstRegistry);
      expect(terminalHostRegistryModule.createDefaultTerminalHostRegistry).toHaveBeenCalledTimes(1);
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it.each(['released', 'replaced', 'owned_dead', 'owned_alive', 'owned_replaced', 'owned_concurrent'] as const)('projects exact startup-reattached terminal custody after its descriptor is %s', async (descriptorCase) => {
    const owned = descriptorCase.startsWith('owned_');
    const { configuration } = await import('@/configuration');
    const originalHome = configuration.happyHomeDir;
    const fixtureHome = await mkdtemp(join(tmpdir(), 'happier-reattached-borrowed-'));
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    Object.defineProperty(configuration, 'happyHomeDir', { value: fixtureHome });
    const pid = 2_147_482_911;
    const sessionId = 'sess-reattached-borrowed';
    const attachmentId = 'attachment-reattached-borrowed';
    const terminal = {
      mode: 'herdr' as const,
      herdr: { sessionName: 'default', socketPath: '/tmp/herdr.sock', terminalId: 'user-terminal' },
      controlServiceabilityV1: { v: 1 as const, attachmentId, state: 'servable' as const, observedAt: 1 },
    };
    const metadata = {
      path: '/tmp/project', host: 'test-host', homeDir: '/tmp/home', happyHomeDir: fixtureHome,
      happyLibDir: '/tmp/lib', happyToolsDir: '/tmp/tools', terminal,
    };
    let serverMetadata: Record<string, unknown> = metadata;
    let metadataVersion = 1;
    const secondSessionId = `${sessionId}-second`;
    const secondAttachmentId = `${attachmentId}-second`;
    const secondTerminal = { ...terminal,
      herdr: { ...terminal.herdr, terminalId: 'second-terminal' },
      controlServiceabilityV1: { ...terminal.controlServiceabilityV1, attachmentId: secondAttachmentId } };
    const secondServer = { metadata: { ...metadata, terminal: secondTerminal } as Record<string, unknown>, version: 1 };
    const markers = await vi.importActual<typeof import('./sessionRegistry')>('./sessionRegistry');
    const attachments = await vi.importActual<typeof import('@/terminal/attachment/terminalAttachmentInfo')>('@/terminal/attachment/terminalAttachmentInfo');
    const { buildTerminalHostHandleFromAttachmentMetadata } = await import('@/agent/runtime/terminal/attachmentMetadata');
    const reattach = await import('./sessions/reattachFromMarkers');
    const exits = await import('./sessions/onChildExited');
    const updates = await import('@/session/metadata/updateSessionMetadataWithRetry');
    const doctor = await import('./doctor');
    const sockets = await import('@/api/session/sockets');
    const supervision = await import('./sessions/disconnectedTerminalHostSupervision');
    const actualSupervision = await vi.importActual<typeof supervision>('./sessions/disconnectedTerminalHostSupervision');
    const hosts = await import('@/integrations/terminalHost/defaultRegistry');
    const terminalHostRegistry = await hosts.createDefaultTerminalHostRegistry();
    const hostAdapter = terminalHostRegistry.herdr!;
    vi.spyOn(hosts, 'createDefaultTerminalHostRegistry').mockResolvedValue(terminalHostRegistry);
    // This adapter is the terminal-host OS boundary; liveness/retirement policy stays real.
    let resolveProbeStarted!: () => void;
    let releaseProbe!: () => void;
    const probeStarted = new Promise<void>((resolve) => { resolveProbeStarted = resolve; });
    const probeReleased = new Promise<void>((resolve) => { releaseProbe = resolve; });
    let secondExitStarted = false;
    let resolveSecondExitRead!: () => void;
    const secondExitRead = new Promise<void>((resolve) => { resolveSecondExitRead = resolve; });
    vi.spyOn(hostAdapter, 'evaluateLiveness').mockImplementation(async (handle) => {
      if (descriptorCase === 'owned_concurrent' && handle.terminalId === terminal.herdr.terminalId) {
        resolveProbeStarted();
        await probeReleased;
      }
      return { paneAlive: descriptorCase === 'owned_alive', observedAt: 2 };
    });
    vi.mocked(supervision.superviseDisconnectedTerminalHostCandidate).mockImplementation(actualSupervision.superviseDisconnectedTerminalHostCandidate);
    let exitHandler: ReturnType<typeof exits.createOnChildExited> | undefined;
    let resolveExitReady!: () => void;
    const exitReady = new Promise<void>((resolve) => { resolveExitReady = resolve; });
    let trackedSessions: Map<number, import('./types').TrackedSession> | undefined;
    let run: Promise<void> | null = null;
    vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const originalKill = process.kill.bind(process);
    vi.spyOn(process, 'kill').mockImplementation(((targetPid, signal) => {
      if ((targetPid === pid || targetPid === pid + 1) && signal === 0) return true;
      return originalKill(targetPid, signal);
    }) as typeof process.kill);
    vi.spyOn(doctor, 'findAllHappyProcesses').mockResolvedValue([
      { pid, command: 'happier claude', type: 'user-session' },
      ...(descriptorCase === 'owned_concurrent' ? [{ pid: pid + 1, command: 'happier claude', type: 'user-session' }] : []),
    ]);
    vi.mocked(reattach.reattachTrackedSessionsFromMarkers).mockImplementation(actualReattachmentOwner.reattachTrackedSessionsFromMarkers);
    vi.mocked(exits.createOnChildExited).mockImplementation((params) => {
      trackedSessions = params.pidToTrackedSession;
      exitHandler = actualChildExitOwner.createOnChildExited(params);
      resolveExitReady();
      return exitHandler;
    });
    sessionRegistryCapture.removeSessionMarker.mockImplementation(markers.removeSessionMarker);
    claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockImplementation(async (params) => {
      const attachment = await attachments.readTerminalAttachmentInfo({ ...params, happyHomeDir: fixtureHome });
      if (secondExitStarted && params.sessionId === secondSessionId) resolveSecondExitRead();
      return attachment;
    });
    claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockImplementation(async (params) =>
      await attachments.removeTerminalAttachmentInfo({ ...params, happyHomeDir: fixtureHome }));
    vi.mocked(updates.updateSessionMetadataWithRetry).mockImplementation(actualMetadataUpdateOwner.updateSessionMetadataWithRetry);
    vi.mocked(fetchSessionByIdCompat).mockImplementation(async (params) => createSessionRecordFixture({
      id: params.sessionId, encryptionMode: 'plain',
      metadata: JSON.stringify(params.sessionId === secondSessionId ? secondServer.metadata : serverMetadata),
      metadataVersion: params.sessionId === secondSessionId ? secondServer.version : metadataVersion, dataEncryptionKey: null,
    }));
    // Socket.io is the server boundary; metadata decoding, update CAS, and retirement stay real.
    vi.spyOn(sockets, 'createSessionScopedSocket').mockImplementation((params) => {
      const events = new EventEmitter();
      return {
        connected: true,
        on: events.on.bind(events), off: events.off.bind(events),
        connect: () => events.emit('connect'), disconnect: () => {}, close: () => {},
        emit: (_event: string, payload: { expectedVersion: number; metadata: string }, ack: (answer: unknown) => void) => {
          if (params.sessionId === secondSessionId) {
            expect(payload.expectedVersion).toBe(secondServer.version);
            secondServer.metadata = JSON.parse(payload.metadata) as Record<string, unknown>;
            secondServer.version += 1;
          } else {
            expect(payload.expectedVersion).toBe(metadataVersion);
            serverMetadata = JSON.parse(payload.metadata) as Record<string, unknown>;
            metadataVersion += 1;
          }
          ack({ result: 'success', version: params.sessionId === secondSessionId ? secondServer.version : metadataVersion, metadata: payload.metadata });
        },
      } as unknown as ReturnType<typeof sockets.createSessionScopedSocket>;
    });
    try {
      await markers.writeSessionMarker({ pid, happySessionId: sessionId, startedBy: 'terminal',
        processCommandHash: markers.hashProcessCommand('happier claude'), metadata });
      await attachments.writeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId, attachmentId,
        lifecycle: owned ? 'owned' : 'borrowed', terminal, handle: buildTerminalHostHandleFromAttachmentMetadata(terminal)! });
      if (descriptorCase === 'owned_concurrent') {
        await markers.writeSessionMarker({ pid: pid + 1, happySessionId: secondSessionId, startedBy: 'terminal',
          processCommandHash: markers.hashProcessCommand('happier claude'), metadata: secondServer.metadata });
        await attachments.writeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId: secondSessionId,
          attachmentId: secondAttachmentId, lifecycle: 'owned', terminal: secondTerminal,
          handle: buildTerminalHostHandleFromAttachmentMetadata(secondTerminal)! });
      }
      run = daemonStartupOwner.startDaemon();
      await exitReady;
      expect(trackedSessions?.get(pid)?.reattachedFromDiskMarker).toBe(true);
      if (!owned) await attachments.removeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId, expectedAttachmentId: attachmentId });
      const replacementTerminal = { ...terminal,
        controlServiceabilityV1: { ...terminal.controlServiceabilityV1, attachmentId: 'attachment-replacement', observedAt: 2 } };
      if (descriptorCase === 'replaced' || descriptorCase === 'owned_replaced') {
        await attachments.writeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId, attachmentId: 'attachment-replacement',
          lifecycle: descriptorCase === 'owned_replaced' ? 'owned' : 'borrowed', terminal: replacementTerminal,
          handle: buildTerminalHostHandleFromAttachmentMetadata(replacementTerminal)! });
        serverMetadata = { ...metadata, terminal: replacementTerminal };
      }
      const replacement = await attachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId });
      const firstExit = exitHandler!(pid, { reason: 'process-exited', code: 0, signal: null });
      if (descriptorCase === 'owned_concurrent') {
        await probeStarted;
        secondExitStarted = true;
        const secondExit = exitHandler!(pid + 1, { reason: 'process-exited', code: 0, signal: null });
        await secondExitRead;
        // Let the descriptor-read continuation register its candidate while the first OS probe is held.
        await new Promise<void>((resolve) => setImmediate(resolve));
        releaseProbe();
        await Promise.all([firstExit, secondExit]);
        expect(secondServer.metadata).toMatchObject({ terminal: { controlServiceabilityV1: {
          attachmentId: secondAttachmentId, retired: true, state: 'unknown', reason: 'attachment_retired',
        } } });
      }
      await firstExit;
      if (descriptorCase === 'released' || descriptorCase === 'owned_dead' || descriptorCase === 'owned_concurrent') {
        expect(serverMetadata).toMatchObject({ terminal: { controlServiceabilityV1: {
          attachmentId, retired: true, state: 'unknown', reason: 'attachment_retired',
        } } });
      } else if (descriptorCase === 'owned_alive') {
        expect(serverMetadata).toMatchObject({ terminal: { controlServiceabilityV1: {
          attachmentId, state: 'recoverable_unservable',
        } } });
      } else {
        expect(serverMetadata).toEqual({ ...metadata, terminal: replacementTerminal });
      }
      if (!owned || descriptorCase === 'owned_dead' || descriptorCase === 'owned_concurrent') expect(await markers.listSessionMarkers()).toEqual([]);
      expect(await attachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId }))
        .toEqual(descriptorCase === 'owned_dead' || descriptorCase === 'owned_concurrent' ? null : replacement);
      expect(trackedSessions?.has(pid)).toBe(false);
      expect(herdrSpawnCapture.closePane).not.toHaveBeenCalled();
      expect(claudeEndpointRecoveryBoundaryMocks.dispose).not.toHaveBeenCalled();
    } finally {
      releaseProbe();
      if (run) { harness.requestShutdown('happier-cli'); await run; }
      Object.defineProperty(configuration, 'happyHomeDir', { value: originalHome });
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      vi.mocked(reattach.reattachTrackedSessionsFromMarkers).mockReset();
      vi.mocked(reattach.reattachTrackedSessionsFromMarkers).mockResolvedValue({ orphanedDeadDaemonSessions: [], connectedServiceRestartIntents: [] });
      vi.mocked(exits.createOnChildExited).mockReset();
      vi.mocked(exits.createOnChildExited).mockImplementation(() => vi.fn());
      sessionRegistryCapture.removeSessionMarker.mockReset();
      sessionRegistryCapture.removeSessionMarker.mockResolvedValue(undefined);
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValue(null);
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockResolvedValue(false);
      vi.mocked(supervision.superviseDisconnectedTerminalHostCandidate).mockReset();
      vi.mocked(supervision.superviseDisconnectedTerminalHostCandidate).mockResolvedValue({ state: 'recoverable_unservable', reason: 'control_descriptor_missing' });
      await rm(fixtureHome, { recursive: true, force: true });
    }
  });

  it('preserves an exact terminal-host exit marker and routes later Stop through disconnected-host retirement', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;
    const catalog = await import('@/backends/catalog');
    const actualCatalog = await vi.importActual<typeof import('@/backends/catalog')>('@/backends/catalog');
    const previousCatalog = vi.mocked(catalog.requireCatalogEntry).getMockImplementation();
    vi.mocked(catalog.requireCatalogEntry).mockImplementation(actualCatalog.requireCatalogEntry);

    try {
      harness.resetControlRefs();

      const onChildExitedModule = await import('./sessions/onChildExited');
      const captured = {
        shouldPreserveSessionMarkerOnExit: null as null | ((input: Readonly<{
          pid: number;
          trackedSession: unknown;
          exit: { reason: string; code: number | null; signal: string | null };
        }>) => boolean | Promise<boolean>),
        onFinalTrackedSessionExitStaged: null as null | ((input: Readonly<{
          pid: number;
          trackedSession: any;
          exit: { reason: string; code: number | null; signal: string | null };
          observedAt: number;
        }>) => Promise<void>),
      };
      vi.mocked(onChildExitedModule.createOnChildExited).mockImplementation((params: any) => {
        captured.shouldPreserveSessionMarkerOnExit = params.shouldPreserveSessionMarkerOnExit ?? null;
        captured.onFinalTrackedSessionExitStaged = params.onFinalTrackedSessionExitStaged ?? null;
        return vi.fn();
      });

      const attachmentId = 'attachment-terminal-owned' as NonNullable<
        import('@/integrations/terminalHost/_types').TerminalHostHandle['attachmentId']
      >;
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValue({
        version: 2,
        attachmentId,
        sessionId: 'sess-terminal-owned',
        handle: {
          attachmentId,
          kind: 'zellij',
          sessionName: 'terminal-owned',
          paneId: 'terminal_1',
          socketDir: '/tmp/terminal-owned',
          attachMetadata: {
            attachStrategy: 'terminal_host',
            topology: 'shared',
            locality: 'same_machine',
            liveProbe: 'required',
          },
        },
        terminal: {
          mode: 'zellij',
          zellij: {
            sessionName: 'terminal-owned',
            paneId: 'terminal_1',
            socketDirV1: '/tmp/terminal-owned',
          },
        },
        updatedAt: 1,
      });
      stopSessionMocks.stopSession
        .mockResolvedValueOnce({ status: 'incomplete', reason: 'tracked_runner_absent' })
        .mockResolvedValueOnce({ status: 'stopped' });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();

      for (let attempt = 0; attempt < 20; attempt += 1) {
        if (
          harness.getPrepareStopSession()
          && captured.shouldPreserveSessionMarkerOnExit
          && captured.onFinalTrackedSessionExitStaged
        ) break;
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      const prepareStopSession = harness.getPrepareStopSession();
      const stopSession = harness.getStopSession();
      const shouldPreserveSessionMarkerOnExit = captured.shouldPreserveSessionMarkerOnExit;
      const onFinalTrackedSessionExitStaged = captured.onFinalTrackedSessionExitStaged;
      if (!prepareStopSession || !stopSession || !shouldPreserveSessionMarkerOnExit || !onFinalTrackedSessionExitStaged) {
        throw new Error('Expected daemon stop preparation and child-exit handler to be registered');
      }

      const eligible = {
        startedBy: 'daemon',
        pid: 7511,
        happySessionId: 'sess-claude-resume',
        vendorResumeId: 'claude-resume-7511',
        spawnOptions: {
          directory: '/tmp/workspace-claude',
          backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
          resume: 'claude-resume-7511',
        },
      } as const;
      const terminalOwned = {
        ...eligible,
        startedBy: 'terminal',
        pid: 7512,
        happySessionId: 'sess-terminal-owned',
        happySessionMetadataFromLocalWebhook: {
          path: '/tmp/workspace-claude',
          terminal: {
            mode: 'zellij',
            zellij: {
              sessionName: 'terminal-owned',
              paneId: 'terminal_1',
              socketDirV1: '/tmp/terminal-owned',
            },
          },
        },
        publishedTerminalControlServiceabilityAttachmentId: attachmentId,
      } as const;
      const missingResume = {
        ...eligible,
        pid: 7513,
        happySessionId: 'sess-no-resume',
        vendorResumeId: null,
        spawnOptions: {
          directory: '/tmp/workspace-claude',
          backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        },
      } as const;

      await prepareStopSession(eligible);
      await prepareStopSession(terminalOwned);
      await prepareStopSession(missingResume);

      const exit = { reason: 'signal', code: null, signal: 'SIGTERM' };
      expect(await shouldPreserveSessionMarkerOnExit({
        pid: eligible.pid,
        trackedSession: eligible as any,
        exit,
      })).toBe(false);
      expect(await shouldPreserveSessionMarkerOnExit({
        pid: terminalOwned.pid,
        trackedSession: terminalOwned as any,
        exit,
      })).toBe(true);
      expect(await shouldPreserveSessionMarkerOnExit({
        pid: missingResume.pid,
        trackedSession: missingResume as any,
        exit,
      })).toBe(false);

      // The native client was detached earlier; its historical webhook is not
      // current custody and must not preserve a normally exited controller.
      const optionalPresentation = {
        ...terminalOwned,
        pid: 7515,
        happySessionId: 'sess-detached-opencode',
        spawnOptions: {
          directory: '/tmp/workspace-opencode',
          backendTarget: { kind: 'builtInAgent' as const, agentId: 'opencode' as const },
          terminal: { mode: 'zellij' as const },
        },
      };
      expect(await shouldPreserveSessionMarkerOnExit({
        pid: optionalPresentation.pid,
        trackedSession: optionalPresentation,
        exit: { reason: 'process-exited', code: 0, signal: null },
      })).toBe(false);

      await onFinalTrackedSessionExitStaged({
        pid: terminalOwned.pid,
        trackedSession: terminalOwned,
        exit,
        observedAt: 2,
      });
      await expect(stopSession(terminalOwned.happySessionId)).resolves.toEqual({ status: 'stopped' });

      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValueOnce(null);
      await expect(onFinalTrackedSessionExitStaged({
        pid: terminalOwned.pid + 1,
        trackedSession: {
          ...terminalOwned,
          pid: terminalOwned.pid + 1,
          happySessionId: 'sess-terminal-descriptor-missing',
        },
        exit,
        observedAt: 3,
      })).rejects.toThrow('terminal_attachment_unavailable_after_runner_exit');

      const borrowedAttachmentId = 'attachment-terminal-borrowed' as NonNullable<
        import('@/integrations/terminalHost/_types').TerminalHostHandle['attachmentId']
      >;
      const terminalBorrowed = {
        ...terminalOwned,
        pid: 7514,
        happySessionId: 'sess-terminal-borrowed',
        happySessionMetadataFromLocalWebhook: {
          path: '/tmp/workspace-claude',
          terminal: {
            mode: 'herdr' as const,
            herdr: {
              sessionName: 'default',
              socketPath: '/tmp/herdr.sock',
              terminalId: 'terminal_borrowed',
            },
          },
        },
        publishedTerminalControlServiceabilityAttachmentId: borrowedAttachmentId,
        publishedTerminalControlServiceabilityAttachmentLifecycle: 'borrowed' as const,
      };
      expect(await shouldPreserveSessionMarkerOnExit({
        pid: terminalBorrowed.pid,
        trackedSession: terminalBorrowed,
        exit,
      })).toBe(false);
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValueOnce(null);
      updateSessionMetadataWithRetryMock.mockClear();
      await expect(onFinalTrackedSessionExitStaged({
        pid: terminalBorrowed.pid,
        trackedSession: terminalBorrowed,
        exit,
        observedAt: 4,
      })).resolves.toBeUndefined();
      expect(updateSessionMetadataWithRetryMock).toHaveBeenCalledOnce();

      const nativePid = 2_147_483_647;
      const readRunState = sessionRunnerActivityBoundaryMocks.readProcessRunState.getMockImplementation();
      sessionRunnerActivityBoundaryMocks.readProcessRunState.mockImplementation(async (pid) =>
        pid === nativePid ? 'servable' : (await readRunState?.(pid) ?? 'dead'));
      try {
        const borrowedTerminal = terminalBorrowed.happySessionMetadataFromLocalWebhook.terminal;
        const { buildTerminalHostHandleFromAttachmentMetadata } = await import('@/agent/runtime/terminal/attachmentMetadata');
        const borrowedHandle = buildTerminalHostHandleFromAttachmentMetadata(borrowedTerminal)!;
        claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValueOnce({
          version: 3,
          lifecycle: 'borrowed',
          attachmentId: borrowedAttachmentId,
          sessionId: terminalBorrowed.happySessionId,
          handle: { ...borrowedHandle, attachmentId: borrowedAttachmentId },
          terminal: borrowedTerminal,
          nativeClientProcess: { pid: nativePid, processInstanceFingerprint: 'unknown-instance' },
          updatedAt: 1,
        });
        updateSessionMetadataWithRetryMock.mockClear();
        await expect(onFinalTrackedSessionExitStaged({
          pid: terminalBorrowed.pid,
          trackedSession: terminalBorrowed,
          exit,
          observedAt: 5,
        })).rejects.toThrow('borrowed_terminal_attachment_retirement_failed');
        expect(updateSessionMetadataWithRetryMock).not.toHaveBeenCalled();
      } finally {
        sessionRunnerActivityBoundaryMocks.readProcessRunState.mockReset();
        if (readRunState) sessionRunnerActivityBoundaryMocks.readProcessRunState.mockImplementation(readRunState);
      }

      const replacementHome = await mkdtemp(join(tmpdir(), 'happier-borrowed-replacement-'));
      const attachments = await vi.importActual<typeof import('@/terminal/attachment/terminalAttachmentInfo')>(
        '@/terminal/attachment/terminalAttachmentInfo',
      );
      const { buildTerminalHostHandleFromAttachmentMetadata } = await import('@/agent/runtime/terminal/attachmentMetadata');
      try {
        const replacementTerminal = {
          mode: 'herdr' as const,
          herdr: {
            sessionName: 'default',
            socketPath: '/tmp/herdr.sock',
            terminalId: 'terminal_replacement',
            paneId: 'replacement-pane',
          },
        };
        await attachments.writeTerminalAttachmentInfo({
          happyHomeDir: replacementHome,
          sessionId: terminalBorrowed.happySessionId,
          attachmentId: 'attachment-terminal-borrowed-replacement',
          lifecycle: 'borrowed',
          handle: buildTerminalHostHandleFromAttachmentMetadata(replacementTerminal)!,
          terminal: replacementTerminal,
        });
        const replacement = await attachments.readTerminalAttachmentInfo({
          happyHomeDir: replacementHome,
          sessionId: terminalBorrowed.happySessionId,
        });
        expect(replacement?.version).toBe(3);
        // Redirect only the filesystem boundary to this isolated fixture; retain
        // the real attachment parser, identity checks, and retirement operation.
        claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockImplementation(async () =>
          await attachments.readTerminalAttachmentInfo({
            happyHomeDir: replacementHome,
            sessionId: terminalBorrowed.happySessionId,
          }));
        claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockImplementation(async (params) =>
          await attachments.removeTerminalAttachmentInfo({ ...params, happyHomeDir: replacementHome }));
        await onFinalTrackedSessionExitStaged({
          pid: terminalBorrowed.pid,
          trackedSession: terminalBorrowed,
          exit,
          observedAt: 6,
        });
        expect(await attachments.readTerminalAttachmentInfo({
          happyHomeDir: replacementHome,
          sessionId: terminalBorrowed.happySessionId,
        })).toEqual(replacement);
      } finally {
        await rm(replacementHome, { recursive: true, force: true });
        claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockReset();
        claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockResolvedValue(false);
      }

      expect(stopSessionMocks.stopSession).toHaveBeenCalledTimes(2);
      expect(stopSessionMocks.createStopSession).toHaveBeenCalledTimes(2);
      const reconstructedStopInput = stopSessionMocks.createStopSession.mock.calls[1]?.[0];
      expect(Array.from(reconstructedStopInput?.pidToTrackedSession.keys() ?? [])).toEqual([terminalOwned.pid]);
      expect(reconstructedStopInput?.expectedTerminalAttachmentId).toBe(attachmentId);
      expect(reconstructedStopInput?.requireTerminalTopologyProof).toBe(true);
      expect(sessionRegistryCapture.removeSessionMarker).toHaveBeenCalledWith(terminalOwned.pid);
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValue(null);
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
      vi.mocked(catalog.requireCatalogEntry).mockReset();
      if (previousCatalog) vi.mocked(catalog.requireCatalogEntry).mockImplementation(previousCatalog);
    }
  });

  it('waits for exact terminal-host retirement before a concurrent resume can spawn', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;
    let releaseHostRetirement!: () => void;
    const hostRetirementPending = new Promise<void>((resolve) => {
      releaseHostRetirement = resolve;
    });
    let reportRunnerRemoved!: () => void;
    const runnerRemoved = new Promise<void>((resolve) => {
      reportRunnerRemoved = resolve;
    });

    try {
      harness.resetControlRefs();
      sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('servable');
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockImplementation(async ({ pidToTrackedSession }) => {
        pidToTrackedSession.set(7001, {
          pid: 7001,
          startedBy: 'daemon',
          happySessionId: 'sess-stop-resume-serialized',
          reattachedFromDiskMarker: true,
        } as any);
        return { orphanedDeadDaemonSessions: [], connectedServiceRestartIntents: [] };
      });

      const stopSessionModule = await import('./sessions/stopSession');
      vi.mocked(stopSessionModule.createStopSession).mockImplementation(({ pidToTrackedSession }) => {
        return vi.fn(async () => {
          pidToTrackedSession.delete(7001);
          reportRunnerRemoved();
          await hostRetirementPending;
          return { status: 'stopped' as const };
        }) as any;
      });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      for (let attempt = 0; attempt < 20; attempt += 1) {
        if (harness.getStopSession() && harness.getSpawnSession()) break;
        await new Promise((resolve) => setTimeout(resolve, 0));
      }

      const stopSession = harness.getStopSession();
      const spawnSession = harness.getSpawnSession();
      if (!stopSession || !spawnSession) {
        throw new Error('Expected daemon session lifecycle handlers to be registered');
      }

      const stopPromise = stopSession('sess-stop-resume-serialized');
      await runnerRemoved;
      let resumeSettled = false;
      const resumePromise = spawnSession({
        directory: '/tmp/workspace-stop-resume-serialized',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: 'sess-stop-resume-serialized',
        existingSessionAttachPayload: { v: 2, encryptionMode: 'plain' } as any,
      }).finally(() => {
        resumeSettled = true;
      });

      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(resumeSettled).toBe(false);
      expect(spawnHappyCLI).not.toHaveBeenCalled();

      releaseHostRetirement();
      await expect(stopPromise).resolves.toEqual({ status: 'stopped' });
      await expect(resumePromise).resolves.toEqual({
        type: 'success',
        sessionId: 'sess-stop-resume-serialized',
        runnerAcceptance: 'newly_accepted',
      });
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
    } finally {
      releaseHostRetirement();
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      stopSessionMocks.createStopSession.mockImplementation(() => stopSessionMocks.stopSession);
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('retains an unreadable resume without occupying another session’s physical-spawn slot', async () => {
    vi.stubEnv('HAPPIER_DAEMON_MAX_CONCURRENT_SPAWNS', '1');
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const firstRead = createDeferred<void>();
    let unreadable = true;
    archiveHttp.read = async (id) => {
      if (id === 'f1-unknown-slot' && unreadable) {
        firstRead.resolve();
        return { status: 503, data: {} };
      }
      return { status: 200, data: { session: createSessionRecordFixture({ id, archivedAt: 42 }) } };
    };
    let run: Promise<void> | null = null;
    let first: Promise<unknown> | null = null;
    let second: Promise<unknown> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      const options = {
        directory: join(tmpdir(), 'f1-unknown-workspace'),
        backendTarget: { kind: 'builtInAgent' as const, agentId: 'codex' as const },
        existingSessionAttachPayload: { v: 2 as const, encryptionMode: 'plain' as const },
      };
      let firstFinished = false;
      first = spawnSession({ ...options, existingSessionId: 'f1-unknown-slot' }).then((value) => { firstFinished = true; return value; });
      await firstRead.promise;
      let secondFinished = false;
      second = spawnSession({ ...options, existingSessionId: 'f1-archived-neighbor' }).then((value) => { secondFinished = true; return value; });
      await vi.waitFor(() => expect(secondFinished).toBe(true));
      expect(firstFinished).toBe(false);
      await expect(second).resolves.toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED });
      expect(spawnHappyCLI).not.toHaveBeenCalled();
    } finally {
      unreadable = false;
      await first;
      await second;
      if (run) { harness.requestShutdown('happier-cli'); await run; }
      vi.unstubAllEnvs();
      exitSpy.mockRestore();
    }
  });

  it.each(['spawn', 'adoption', 'wake'] as const)('honors the archive HTTP retry floor before %s', async (boundary) => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const id = 'f1-http-floor';
    const floorRead = createDeferred<void>();
    const resumedRead = createDeferred<void>();
    let reads = 0;
    archiveHttp.read = async (requestedId) => {
      expect(requestedId).toBe(id);
      reads += 1;
      if (boundary === 'wake' && reads === 1) {
        return { status: 200, data: { session: createSessionRecordFixture({ id, archivedAt: null }) } };
      }
      if (reads === (boundary === 'wake' ? 2 : 1)) {
        floorRead.resolve();
        return { status: 429, headers: { 'retry-after': '60' }, data: {} };
      }
      resumedRead.resolve();
      return { status: 200, data: { session: createSessionRecordFixture({ id, archivedAt: 42 }) } };
    };
    sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue(boundary === 'spawn' ? 'dead' : 'servable');
    pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
      ok: true, sessionId: id, rawSession: { id, active: true, encryptionMode: 'plain' },
      mode: 'plain', ctx: pendingMaterializationRpcMocks.ctx,
    });
    pendingMaterializationRpcMocks.callSessionRpc.mockImplementation(async (params) =>
      params.method.endsWith('wakeCapability.v1.get')
        ? { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' }
        : { ok: true, result: 'wake_published' });
    vi.mocked(fetchSessionByIdCompat).mockResolvedValue(createSessionRecordFixture({
      id, encryptionMode: 'plain', metadata: JSON.stringify({ flavor: 'codex', path: tmpdir(), codexSessionId: 'f1-vendor-id' }),
    }));
    let run: Promise<void> | null = null;
    let result: Promise<unknown> | null = null;
    const tracked: { current: Parameters<typeof import('./sessions/onHappySessionWebhook').createOnHappySessionWebhook>[0]['pidToTrackedSession'] | null } = { current: null };
    try {
      const webhook = await import('./sessions/onHappySessionWebhook');
      vi.mocked(webhook.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
        tracked.current = pidToTrackedSession;
        return vi.fn();
      });
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      if (boundary !== 'spawn') tracked.current!.set(12345, {
        pid: 12345, startedBy: 'terminal', happySessionId: id,
        spawnOptions: { directory: tmpdir(), existingSessionId: id, backendTarget: { kind: 'builtInAgent', agentId: 'codex' } },
      });
      vi.useFakeTimers({ toFake: ['Date', 'setTimeout', 'clearTimeout'] });
      result = spawnSession({ directory: tmpdir(), existingSessionId: id,
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionAttachPayload: { v: 2, encryptionMode: 'plain' } as any });
      await floorRead.promise;
      await vi.advanceTimersByTimeAsync(0);
      const readsBeforeFloor = boundary === 'wake' ? 2 : 1;
      await vi.advanceTimersByTimeAsync(59_999);
      expect(reads).toBe(readsBeforeFloor);
      expect(spawnHappyCLI).not.toHaveBeenCalled();
      expect(pendingMaterializationRpcMocks.callSessionRpc.mock.calls.some(([request]) => request.method.endsWith(':session.pendingQueue.wake.v1'))).toBe(false);
      await vi.advanceTimersByTimeAsync(1);
      await resumedRead.promise;
      await expect(result).resolves.toMatchObject(boundary === 'wake'
        ? { type: 'success', runnerAcceptance: 'preexisting_or_adopted' }
        : { type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED });
      expect(reads).toBe(readsBeforeFloor + 1);
      expect(spawnHappyCLI).not.toHaveBeenCalled();
    } finally {
      await vi.advanceTimersByTimeAsync(60_000);
      await result;
      vi.useRealTimers();
      if (run) { harness.requestShutdown('happier-cli'); await run; }
      exitSpy.mockRestore();
    }
  });

  it('rereads archive state after a queued start obtains its physical-spawn slot', async () => {
    vi.stubEnv('HAPPIER_DAEMON_MAX_CONCURRENT_SPAWNS', '1');
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const firstAccepted = createDeferred<void>();
    const releaseFirst = createDeferred<void>();
    let run: Promise<void> | null = null;
    let first: Promise<unknown> | null = null;
    let second: Promise<unknown> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      const options = {
        directory: join(tmpdir(), 'f1-queued-workspace'),
        backendTarget: { kind: 'builtInAgent' as const, agentId: 'codex' as const },
        existingSessionAttachPayload: { v: 2 as const, encryptionMode: 'plain' as const },
      };
      first = spawnSession({ ...options, existingSessionId: 'f1-before-archive' }, {
        onBeforeRunnerLaunchAccepted: async () => { firstAccepted.resolve(); await releaseFirst.promise; },
      });
      await firstAccepted.promise;
      second = spawnSession({ ...options, existingSessionId: 'f1-queued-then-archived' });
      await new Promise<void>((resolve) => setImmediate(resolve));
      archiveHttp.archivedAt = 42;
      releaseFirst.resolve();
      await first;
      await expect(second).resolves.toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED });
      // The already-admitted first start may exist briefly; archive is not a global lock.
      // The later queued start must never launch after its fresh check sees archive.
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
    } finally {
      releaseFirst.resolve();
      await first;
      await second;
      if (run) { harness.requestShutdown('happier-cli'); await run; }
      vi.unstubAllEnvs();
      exitSpy.mockRestore();
    }
  });

  it.each(['before adoption', 'before wake'] as const)('refuses archive %s without waking the existing runner', async (boundary) => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('servable');
    const id = 'f1-adopt-archive';
    pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
      ok: true, sessionId: id, rawSession: { id, active: true, encryptionMode: 'plain' },
      mode: 'plain', ctx: pendingMaterializationRpcMocks.ctx,
    });
    pendingMaterializationRpcMocks.callSessionRpc.mockImplementation(async (params) =>
      params.method.endsWith('wakeCapability.v1.get')
        ? { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' }
        : { ok: true, result: 'wake_published' });
    if (boundary === 'before adoption') archiveHttp.archivedAt = 42;
    vi.mocked(fetchSessionByIdCompat).mockImplementation(async () => {
      if (boundary === 'before wake') archiveHttp.archivedAt = 42;
      return createSessionRecordFixture({ id, encryptionMode: 'plain', metadata: JSON.stringify({ flavor: 'codex', path: tmpdir(), codexSessionId: 'f1-vendor-id' }) });
    });
    let run: Promise<void> | null = null;
    const tracked: { current: Parameters<typeof import('./sessions/onHappySessionWebhook').createOnHappySessionWebhook>[0]['pidToTrackedSession'] | null } = { current: null };
    try {
      const webhook = await import('./sessions/onHappySessionWebhook');
      vi.mocked(webhook.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
        tracked.current = pidToTrackedSession;
        return vi.fn();
      });
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      expect(tracked.current).not.toBeNull();
      tracked.current!.set(12345, { pid: 12345, startedBy: 'terminal', happySessionId: id, spawnOptions: { directory: tmpdir(), existingSessionId: id, backendTarget: { kind: 'builtInAgent', agentId: 'codex' } } });
      const result = await spawnSession({ directory: tmpdir(), existingSessionId: id, backendTarget: { kind: 'builtInAgent', agentId: 'codex' } });
      expect(result).toMatchObject(boundary === 'before adoption'
        ? { type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED }
        : { type: 'success', runnerAcceptance: 'preexisting_or_adopted' });
      expect(spawnHappyCLI).not.toHaveBeenCalled();
      expect(pendingMaterializationRpcMocks.callSessionRpc.mock.calls.some(([request]) => request.method.endsWith(':session.pendingQueue.wake.v1'))).toBe(false);
    } finally {
      if (run) { harness.requestShutdown('happier-cli'); await run; }
      exitSpy.mockRestore();
    }
  });

  it('refuses an archived existing session even when its attach payload was pre-resolved', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    archiveHttp.archivedAt = 42;
    let run: Promise<void> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      const result = await spawnSession({
        directory: join(tmpdir(), 'f1-archived-workspace'),
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'f1-archived-target',
        existingSessionAttachPayload: { v: 2, encryptionMode: 'plain' },
      });
      expect(result).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED });
      expect(spawnHappyCLI).not.toHaveBeenCalled();
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      exitSpy.mockRestore();
    }
  });

  it('uses a pre-resolved attach payload as the attach file, still reading the session itself', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    vi.mocked(waitForSessionWebhook).mockImplementationOnce((params) => completeReportedSession(params, 'sess-pre-resolved-1'));
    vi.mocked(fetchSessionByIdCompat).mockClear();
    const { createSessionAttachFile } = await import('./sessionAttachFile');
    vi.mocked(createSessionAttachFile).mockClear();
    const suppliedPayload = { v: 2, encryptionMode: 'plain', lastObservedMessageSeq: 7 } as const;

    let run: Promise<void> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      const spawnSession = await waitForSpawnSessionRegistration();

      await expect(
        spawnSession({
          directory: '/tmp/workspace-pre-resolved',
          backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
          existingSessionId: 'sess-pre-resolved-1',
          existingSessionAttachPayload: suppliedPayload as any,
        }),
      ).resolves.toEqual({
        type: 'success',
        sessionId: 'sess-pre-resolved-1',
        runnerAcceptance: 'newly_accepted',
      });

      // The daemon's own authenticated read still happens; the supplied payload is the attach file.
      expect(vi.mocked(fetchSessionByIdCompat).mock.calls.map(([params]) => params.sessionId)).toContain('sess-pre-resolved-1');
      expect(vi.mocked(createSessionAttachFile).mock.calls.at(-1)?.[0]).toMatchObject({ payload: suppliedPayload });
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      expect(spawnHappyCLI.mock.calls[0]?.[0]).toEqual(
        expect.arrayContaining([
          'codex',
          '--happy-starting-mode',
          'remote',
          '--started-by',
          'daemon',
          '--existing-session',
          'sess-pre-resolved-1',
        ]),
      );

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('refuses a pre-resolved attach payload when the daemon cannot read the session itself', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    vi.mocked(fetchSessionByIdCompat).mockResolvedValueOnce(null as any);

    let run: Promise<void> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      const spawnSession = await waitForSpawnSessionRegistration();

      await expect(
        spawnSession({
          directory: '/tmp/workspace-pre-resolved-unreadable',
          backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
          existingSessionId: 'sess-pre-resolved-unreadable',
          existingSessionAttachPayload: { v: 2, encryptionMode: 'plain' } as any,
        }),
      ).resolves.toMatchObject({ type: 'error' });
      expect(spawnHappyCLI).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('refreshes persisted runtime state before status reads and already-running resume requests', async () => {
    const childExitModule = await import('./sessions/onChildExited');
    const createChildExit = vi.mocked(childExitModule.createOnChildExited);
    const originalCreateChildExit = createChildExit.getMockImplementation();
    let observeChildExit: ReturnType<typeof actualChildExitOwner.createOnChildExited> | undefined;
    createChildExit.mockImplementation((params) => {
      observeChildExit = actualChildExitOwner.createOnChildExited(params);
      return observeChildExit;
    });
    const explicitRecoveryCheckSpy = vi.spyOn(UsageLimitRecoveryScheduler.prototype, 'checkNow')
      .mockRejectedValueOnce(new Error('recovery check temporarily unavailable'));
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('servable');
    pendingMaterializationRpcMocks.callSessionRpc.mockImplementation(async (params) =>
      params.method.endsWith('wakeCapability.v1.get')
        ? { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' }
        : { ok: true, result: 'wake_published' });
    pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
      ok: true,
      sessionId: 'sess_already_running',
      rawSession: {
        id: 'sess_already_running',
        active: true,
        encryptionMode: 'plain',
      },
      mode: 'plain',
      ctx: pendingMaterializationRpcMocks.ctx,
    });
    vi.mocked(fetchSessionByIdCompat).mockResolvedValue(
      createSessionRecordFixture({
        id: 'sess_already_running',
        encryptionMode: 'plain',
        metadata: JSON.stringify({
          flavor: 'codex',
          codexSessionId: 'vendor-codex-fresh',
          path: '/tmp',
          permissionMode: 'yolo',
          permissionModeUpdatedAt: 200,
          agentModeId: 'plan',
          agentModeUpdatedAt: 201,
          modelId: 'gpt-5.1',
          modelUpdatedAt: 202,
          connectedServices: {
            v: 1,
            bindingsByServiceId: {
              'openai-codex': {
                source: 'connected',
                profileId: 'fresh-profile',
                groupId: 'main',
                activeProfileId: 'fresh-profile',
              },
            },
          },
          connectedServicesUpdatedAt: 203,
        }),
        dataEncryptionKey: null,
      }),
    );

    let run: Promise<void> | null = null;
    try {
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      const trackedSessionCapture: {
        current: Map<number, import('./types').TrackedSession> | null;
      } = { current: null };
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
        trackedSessionCapture.current = pidToTrackedSession as typeof trackedSessionCapture.current;
        return vi.fn();
      });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }
      if (!trackedSessionCapture.current) {
        throw new Error('Expected tracked session map from webhook wiring');
      }
      trackedSessionCapture.current.set(12345, {
        pid: 12345,
        startedBy: 'daemon',
        happySessionId: 'sess_already_running',
        processCommandHash: 'hash-stale-runner',
        processCommand:
          'node /tmp/happier/versions/0.2.10/package-dist/index.mjs codex --happy-starting-mode remote --started-by daemon',
        spawnOptions: {
          directory: '/tmp',
          backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
          permissionMode: 'default',
          permissionModeUpdatedAt: 100,
          agentModeId: 'chat',
          agentModeUpdatedAt: 101,
          modelId: 'gpt-4.1',
          modelUpdatedAt: 102,
          connectedServices: { v: 1, bindingsByServiceId: {} },
          connectedServicesUpdatedAt: 103,
        },
      });

      const sessionRunnerStatusHandler = harness.getSessionRunnerStatusHandler();
      if (!sessionRunnerStatusHandler) {
        throw new Error('Expected session runner status handler to be registered');
      }
      const runtimeStatus = await sessionRunnerStatusHandler({
        sessionId: 'sess_already_running',
      });
      expect(runtimeStatus.plannedRestart.disabledReason).not.toBe('missing_resume_identity');
      expect(trackedSessionCapture.current.get(12345)?.vendorResumeId).toBe('vendor-codex-fresh');
      // Disabling a backend only refuses new runners; a live runner is still adopted.
      setActiveAccountSettingsSnapshot({
        source: 'network', settingsVersion: Date.now(), loadedAtMs: Date.now(), settingsSecretsReadKeys: [],
        settings: accountSettingsParse({ backendEnabledByTargetKey: { 'agent:codex': false } }),
      });

      stopSessionMocks.stopSession.mockResolvedValueOnce({ status: 'incomplete', reason: 'tracked_runner_absent' });
      await expect(harness.getStopSession()!('sess_already_running')).resolves.toMatchObject({ status: 'incomplete' });
      const respawnManager = sessionRespawnManagerCapture.instances[0];
      expect(respawnManager.markStopRequested).toHaveBeenCalledWith('sess_already_running', expect.anything());

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_already_running',
        token: 'token-from-spawn-options',
        codexBackendMode: 'appServer',
        permissionMode: 'default',
        permissionModeUpdatedAt: 100,
        agentModeId: 'chat',
        agentModeUpdatedAt: 101,
        modelId: 'gpt-4.1',
        modelUpdatedAt: 102,
        connectedServices: { v: 1, bindingsByServiceId: {} },
        connectedServicesUpdatedAt: 103,
        initialTranscriptAfterSeq: 41,
        spawnNonce: 'adopt-ready-existing-runner',
        executionAuthorization: { provenance: 'user_request', requestId: 'message-42' },
      }, { onBeforeRunnerLaunchAccepted: vi.fn(async () => { throw new Error('must not claim adopted runner'); }) });

      expect(result).toEqual({
        type: 'success',
        sessionId: 'sess_already_running',
        runnerAcceptance: 'preexisting_or_adopted',
      });
      expect(respawnManager.clearStopRequested).toHaveBeenCalledWith('sess_already_running');
      expect(await harness.getResolveSpawnSessionByNonce()!('adopt-ready-existing-runner'))
        .toEqual({ status: 'success', sessionId: 'sess_already_running' });
      expect(fetchSessionByIdCompat).toHaveBeenCalledWith(expect.objectContaining({
        token: 'token-daemon',
        sessionId: 'sess_already_running',
        reason: 'manual-recovery',
      }));
      expect(trackedSessionCapture.current.get(12345)?.spawnOptions).toMatchObject({
        existingSessionId: 'sess_already_running',
        permissionMode: 'yolo',
        permissionModeUpdatedAt: 200,
        agentModeId: 'plan',
        agentModeUpdatedAt: 201,
        modelId: 'gpt-5.1',
        modelUpdatedAt: 202,
        connectedServices: {
          v: 1,
          bindingsByServiceId: {
            'openai-codex': {
              source: 'connected',
              profileId: 'fresh-profile',
              groupId: 'main',
              activeProfileId: 'fresh-profile',
            },
          },
        },
        connectedServicesUpdatedAt: 203,
      });
      expect(spawnHappyCLI).not.toHaveBeenCalled();
      expect(explicitRecoveryCheckSpy).toHaveBeenCalledExactlyOnceWith({ sessionId: 'sess_already_running' });
      expect(callSessionRpc).toHaveBeenNthCalledWith(1, {
        token: 'token-daemon',
        sessionId: 'sess_already_running',
        mode: 'plain',
        ctx: pendingMaterializationRpcMocks.ctx,
        method: 'sess_already_running:session.pendingQueue.wakeCapability.v1.get',
        request: {},
      });
      expect(callSessionRpc).toHaveBeenNthCalledWith(2, {
        token: 'token-daemon',
        sessionId: 'sess_already_running',
        mode: 'plain',
        ctx: pendingMaterializationRpcMocks.ctx,
        method: 'sess_already_running:session.pendingQueue.wakeCapability.v1.get',
        request: {},
      });
      // Wake now awaits its own fresh archive read after adoption.
      await vi.waitFor(() => expect(callSessionRpc).toHaveBeenCalledTimes(4));
      expect(callSessionRpc).toHaveBeenNthCalledWith(4, expect.objectContaining({
        method: 'sess_already_running:session.pendingQueue.wake.v1',
        request: { protocolVersion: 1 },
      }));
      expect(materializeNextPendingQueueV2MessageViaHttp).not.toHaveBeenCalled();

      const reportedDirectory = `${tmpdir()}/.`;
      trackedSessionCapture.current.set(12345, {
        pid: 12345,
        startedBy: 'happy directly - likely by user from terminal',
        happySessionId: 'sess_already_running',
        happySessionMetadataFromLocalWebhook: {
          path: reportedDirectory,
          host: 'terminal-host',
          homeDir: tmpdir(),
          happyHomeDir: tmpdir(),
          happyLibDir: tmpdir(),
          happyToolsDir: tmpdir(),
          flavor: 'codex',
        },
      });
      const acceptExistingRunner = vi.fn(async () => {});
      const beforeLaunch = vi.fn(async () => { throw new Error('an existing runner is already tracked'); });
      const resumeOptions = (directory: string) => ({
        directory,
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_already_running',
        approvedNewDirectoryCreation: false,
        attachMetadataIdentityPolicy: 'replace_with_runtime_identity',
      } as const);
      const resumeIn = (directory: string) => spawnSession(resumeOptions(directory), {
        onBeforeRunnerLaunchAccepted: beforeLaunch,
        onBeforeExistingRunnerAccepted: acceptExistingRunner,
      });
      await expect(resumeIn(process.cwd())).resolves.toMatchObject({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.INVALID_REQUEST,
      });
      expect(acceptExistingRunner).not.toHaveBeenCalled();
      // Older takeover callers send no nonce. Its history import must still run
      // when an equivalent resume without an acceptance hook is already in flight.
      const overlappingResumes = await Promise.all([spawnSession(resumeOptions(tmpdir())), resumeIn(tmpdir())]);
      const adopted = {
        type: 'success',
        sessionId: 'sess_already_running',
        runnerAcceptance: 'preexisting_or_adopted',
      };
      expect(overlappingResumes).toMatchObject([adopted, adopted]);
      expect(acceptExistingRunner).toHaveBeenCalledOnce();
      expect(beforeLaunch).not.toHaveBeenCalled();
      expect(trackedSessionCapture.current.get(12345)?.spawnOptions?.directory).toBe(reportedDirectory);
      const wrapper = trackedSessionCapture.current.get(12345);
      if (!wrapper || !observeChildExit) throw new Error('Expected the tracked wrapper and daemon exit handler');
      const runnerPid = 23456;
      const kill = process.kill;
      vi.spyOn(process, 'kill').mockImplementation((pid, signal) =>
        pid === runnerPid && signal === 0 ? true : kill(pid, signal));
      wrapper.sessionRunnerPid = runnerPid;
      wrapper.spawnOptions = undefined;
      wrapper.reportMarkerCustody = { pending: Promise.resolve(), retiring: false };
      const exitWrapper = observeChildExit;
      acceptExistingRunner.mockImplementationOnce(async () => {
        await exitWrapper(wrapper.pid, { reason: 'process-exited', code: 0, signal: null });
        expect(trackedSessionCapture.current?.has(wrapper.pid)).toBe(false);
        expect(trackedSessionCapture.current?.get(runnerPid)?.happySessionId).toBe('sess_already_running');
      });
      await expect(resumeIn(tmpdir())).resolves.toMatchObject({
        type: 'success',
        sessionId: 'sess_already_running',
        runnerAcceptance: 'preexisting_or_adopted',
      });
      expect(trackedSessionCapture.current.get(runnerPid)?.spawnOptions?.directory).toBe(reportedDirectory);
      acceptExistingRunner.mockImplementationOnce(async () => {
        sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('dead');
      });
      await expect(resumeIn(tmpdir())).resolves.toMatchObject({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_FAILED,
      });
      expect(acceptExistingRunner).toHaveBeenCalledTimes(3);
      expect(spawnHappyCLI).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run.catch(() => undefined);
      }
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(() => vi.fn());
      if (originalCreateChildExit) createChildExit.mockImplementation(originalCreateChildExit);
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
      explicitRecoveryCheckSpy.mockRestore();
    }
  });

  describe('lost publisher replacement', () => {
    const id = 'sess_publisher_lost';
    const runnerPid = 12345;
    const runnerFingerprint = 'linux-proc:runner-12345';
    const localRunner = { machineId: 'machine-1', pid: runnerPid, processInstanceFingerprint: runnerFingerprint };
    const publisherLost = (respondent?: unknown) => ({
      ok: false,
      error: 'pending_materialization_wake_unavailable',
      errorCode: 'publisher_lost',
      ...(respondent === undefined ? {} : { respondent }),
    });
    const servable = { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' };

    async function resumeAgainstLiveRunner(params: Readonly<{
      capability: () => Promise<unknown>;
      stopEffect?: 'runner_exits' | 'runner_stays';
      stopResult?: StopSessionResult;
      /** Runs once the daemon tracks the live runner, in place of an explicit Resume. */
      drive?: () => Promise<unknown>;
      /** Runs inside the exact runner Stop, before the runner exits. */
      duringStop?: () => Promise<void>;
      /**
       * How the daemon holds the live runner: its own detached spawn (the normal launch), or only a
       * pid it reattached from the runner's marker after a daemon restart.
       */
      runnerCustody?: 'daemon_spawned' | 'reattached_from_marker' | 'none';
      /** Overrides the Resume request, e.g. with the launch a durable runtime-auth recovery replays. */
      resumeOptions?: Record<string, unknown>;
      /** Inspects the daemon's tracked runners after an explicit Resume returns. */
      afterResume?: (trackedSessions: ReadonlyMap<number, unknown>) => void;
    }>) {
      const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
      sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('servable');
      processInstanceBoundaryMocks.readProcessInstanceFingerprintSync.mockImplementation((pid) => (
        pid === runnerPid ? runnerFingerprint : null
      ));
      pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
        ok: true, sessionId: id, rawSession: { id, active: true, encryptionMode: 'plain' },
        mode: 'plain', ctx: pendingMaterializationRpcMocks.ctx,
      });
      pendingMaterializationRpcMocks.callSessionRpc.mockImplementation(async (rpc) => {
        if (rpc.method.endsWith('wakeCapability.v1.get')) return await params.capability();
        if (rpc.method.endsWith('pendingQueue.wake.v1')) return { ok: true, result: 'wake_published' };
        throw new Error(`unexpected session RPC ${rpc.method}`);
      });
      // The existing Stop path is the one owner of runner termination; model its effect on presence.
      stopSessionMocks.stopSession.mockImplementation(async () => {
        await params.duringStop?.();
        if ((params.stopEffect ?? 'runner_exits') === 'runner_exits') {
          sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('dead');
        }
        return params.stopResult ?? { status: 'stopped' };
      });
      vi.mocked(fetchSessionByIdCompat).mockResolvedValue(createSessionRecordFixture({
        id, encryptionMode: 'plain', metadata: JSON.stringify({ flavor: 'codex', path: tmpdir(), codexSessionId: 'vendor-publisher-lost' }),
      }));
      let run: Promise<void> | null = null;
      const tracked: { current: Parameters<typeof import('./sessions/onHappySessionWebhook').createOnHappySessionWebhook>[0]['pidToTrackedSession'] | null } = { current: null };
      try {
        const webhook = await import('./sessions/onHappySessionWebhook');
        vi.mocked(webhook.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
          tracked.current = pidToTrackedSession;
          return vi.fn();
        });
        const { startDaemon } = await import('./startDaemon');
        run = startDaemon();
        const spawnSession = await waitForSpawnSessionRegistration();
        const runnerCustody = params.runnerCustody ?? 'daemon_spawned';
        if (runnerCustody !== 'none') {
          tracked.current!.set(runnerPid, {
            pid: runnerPid, startedBy: 'daemon', happySessionId: id,
            spawnOptions: { directory: tmpdir(), existingSessionId: id, backendTarget: { kind: 'builtInAgent', agentId: 'codex' } },
            ...(runnerCustody === 'daemon_spawned'
              // The daemon's own live detached spawn, which leads the runner's process group.
              ? { childProcess: { pid: runnerPid, exitCode: null, signalCode: null, kill: vi.fn(() => true) } as any }
              : { reattachedFromDiskMarker: true }),
          });
        }

        if (params.drive) return await params.drive();
        const result = await spawnSession(params.resumeOptions ?? {
          directory: tmpdir(),
          existingSessionId: id,
          backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
          token: 't',
          codexBackendMode: 'acp',
        });
        params.afterResume?.(tracked.current!);
        return result;
      } finally {
        if (run) { harness.requestShutdown('happier-cli'); await run; }
        const webhook = await import('./sessions/onHappySessionWebhook');
        vi.mocked(webhook.createOnHappySessionWebhook).mockImplementation(() => vi.fn());
        const actualProcessInstance = await vi.importActual<typeof import('@happier-dev/cli-common/processInstance')>(
          '@happier-dev/cli-common/processInstance',
        );
        processInstanceBoundaryMocks.readProcessInstanceFingerprintSync.mockImplementation(
          (pid) => actualProcessInstance.readProcessInstanceFingerprintSync(pid),
        );
        exitSpy.mockRestore();
      }
    }

    function expectFencedWithoutStop(result: unknown): void {
      expect(result).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED });
      expect(stopSessionMocks.stopSession).not.toHaveBeenCalled();
      expect(spawnHappyCLI).not.toHaveBeenCalled();
    }

    it('replaces exactly the local runner that reported the loss, then spawns', async () => {
      await resumeAgainstLiveRunner({ capability: async () => publisherLost(localRunner) });

      expect(stopSessionMocks.stopSession).toHaveBeenCalledExactlyOnceWith(id, {
        exactRunner: expect.objectContaining({
          pid: runnerPid,
          processInstanceFingerprint: runnerFingerprint,
          ownedProcessGroupLeader: expect.objectContaining({ pid: runnerPid, exitCode: null, signalCode: null }),
        }),
      });
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      expect(spawnHappyCLI.mock.calls[0]?.[0]).toEqual(expect.arrayContaining(['--existing-session', id]));
    });

    it.each([
      ['another pid', { ...localRunner, pid: runnerPid + 1 }],
      ['another process instance', { ...localRunner, processInstanceFingerprint: 'linux-proc:someone-else' }],
      ['another machine', { ...localRunner, machineId: 'machine-other-home' }],
      ['no identity', undefined],
      ['a partial identity', { machineId: 'machine-1', pid: runnerPid }],
    ])('fences a loss reported with %s and never stops the local runner', async (_label, respondent) => {
      expectFencedWithoutStop(await resumeAgainstLiveRunner({ capability: async () => publisherLost(respondent) }));
    });

    const UNOWNED_REPLACEMENT_REFUSAL = 'The existing session runtime can no longer receive queued messages, and this daemon '
      + 'cannot stop all of its processes to replace it safely. Stop the session, then Resume again.';
    const UNVERIFIED_RUNTIME_FENCE = 'The existing session runtime could not be verified. Retry resume after connectivity recovers.';
    /** The launch a durable runtime-auth recovery replays when no live runner is tracked for the session. */
    const durableRecoveryLaunch = {
      existingSessionId: id,
      directory: tmpdir(),
      backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
      approvedNewDirectoryCreation: true,
    };

    it('spawns a durable-recovery launch when no runner is tracked for the session, without any Stop', async () => {
      await resumeAgainstLiveRunner({
        capability: async () => publisherLost(localRunner),
        runnerCustody: 'none',
        resumeOptions: durableRecoveryLaunch,
      });

      // With no tracked runner the decision is a plain spawn: no lost-publisher report is even requested.
      expect(pendingMaterializationRpcMocks.callSessionRpc.mock.calls
        .filter(([rpc]) => String(rpc.method).endsWith('wakeCapability.v1.get'))).toEqual([]);
      expect(stopSessionMocks.stopSession).not.toHaveBeenCalled();
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      expect(spawnHappyCLI.mock.calls[0]?.[0]).toEqual(expect.arrayContaining(['--existing-session', id]));
    });

    it('refuses a durable-recovery launch when an unowned lost-publisher runner arrived first, and keeps it', async () => {
      let trackedAfter: unknown;
      const result = await resumeAgainstLiveRunner({
        capability: async () => publisherLost(localRunner),
        runnerCustody: 'reattached_from_marker',
        resumeOptions: durableRecoveryLaunch,
        afterResume: (trackedSessions) => { trackedAfter = trackedSessions.get(runnerPid); },
      });

      expectFencedWithoutStop(result);
      expect(result).toMatchObject({ errorMessage: UNOWNED_REPLACEMENT_REFUSAL });
      expect(trackedAfter).toMatchObject({ pid: runnerPid, happySessionId: id, reattachedFromDiskMarker: true });
    });

    it('names the unowned runner at the after-wait decision too', async () => {
      let capabilityProbes = 0;
      const unowned = await resumeAgainstLiveRunner({
        capability: async () => {
          capabilityProbes += 1;
          return capabilityProbes === 1 ? servable : publisherLost(localRunner);
        },
        runnerCustody: 'reattached_from_marker',
      });
      expect(capabilityProbes).toBeGreaterThanOrEqual(2);
      expectFencedWithoutStop(unowned);
      expect(unowned).toMatchObject({ errorMessage: UNOWNED_REPLACEMENT_REFUSAL });
    });

    it('keeps the unverified-runtime message for every other fence', async () => {
      const unbound = await resumeAgainstLiveRunner({ capability: async () => publisherLost({ ...localRunner, pid: runnerPid + 1 }) });
      expectFencedWithoutStop(unbound);
      expect(unbound).toMatchObject({ errorMessage: UNVERIFIED_RUNTIME_FENCE });
    });

    it('refuses to replace a runner it holds only by a reattached pid, before any effect, and keeps that runner', async () => {
      let trackedAfter: unknown;
      const result = await resumeAgainstLiveRunner({
        capability: async () => publisherLost(localRunner),
        runnerCustody: 'reattached_from_marker',
        afterResume: (trackedSessions) => { trackedAfter = trackedSessions.get(runnerPid); },
      });

      // No owned process group can reach this runner's whole tree, so no guarded Stop can retire it.
      expectFencedWithoutStop(result);
      expect(result).toMatchObject({ errorMessage: UNOWNED_REPLACEMENT_REFUSAL });
      expect(trackedAfter).toMatchObject({ pid: runnerPid, happySessionId: id, reattachedFromDiskMarker: true });
      expect(updateSessionMetadataWithRetryMock).not.toHaveBeenCalled();
      expect(sessionRegistryCapture.writeSessionMarker).not.toHaveBeenCalled();
    });

    it('keeps a replaced runner\'s surviving group member from a later Resume until it exits, then resumes', async () => {
      if (ORIGINAL_PLATFORM_DESCRIPTOR?.value !== 'linux') return;
      Object.defineProperty(process, 'platform', { ...ORIGINAL_PLATFORM_DESCRIPTOR, value: 'linux' });
      const actualChildProcess = await vi.importActual<typeof import('node:child_process')>('node:child_process');
      const { createStopSession: actualCreateStopSession } = await vi.importActual<typeof import('./sessions/stopSession')>('./sessions/stopSession');
      const actualRunState = await vi.importActual<typeof import('./processRunState')>('./processRunState');
      const directory = await mkdtemp(join(tmpdir(), 'owned-tail-custody-'));
      // A disposable runner the daemon spawned detached (leading its own group), shaped as a
      // daemon-spawned Happier session so the real PID-safety check identifies it. Its child joins the
      // group, ignores SIGTERM and acknowledges SIGUSR2; the root exits on SIGTERM.
      const script = join(directory, 'dist', 'index.mjs');
      const readyPath = join(directory, 'tail-ready');
      const ackPath = join(directory, 'tail-alive');
      await mkdir(dirname(script), { recursive: true });
      await writeFile(script, `
        import { spawn } from 'node:child_process';
        spawn(process.execPath, ['-e', ${JSON.stringify(`
          process.on('SIGTERM', () => {});
          process.on('SIGUSR2', () => require('node:fs').writeFileSync(${JSON.stringify(ackPath)}, String(process.pid)));
          require('node:fs').writeFileSync(${JSON.stringify(readyPath)}, String(process.pid));
          setInterval(() => {}, 1000);
        `)}], { stdio: 'ignore' });
        process.on('SIGTERM', () => process.exit(0));
        setInterval(() => {}, 1000);
      `);
      const root = actualChildProcess.spawn(process.execPath, [script, '--started-by', 'daemon'], { detached: true, stdio: 'ignore' });
      let tailPid = 0;
      let run: Promise<void> | null = null;
      const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
      try {
        await vi.waitFor(async () => { tailPid = Number(await readFile(readyPath, 'utf8')); expect(tailPid).toBeGreaterThan(0); }, { timeout: 10_000 });
        const rootPid = root.pid!;
        const fingerprint = `linux-proc:fixture-${rootPid}`;
        realExitLifecycle.enabled = true;
        // The real Stop audits each signal under the logs directory, which this configuration double lacks.
        const { configuration } = await import('@/configuration');
        (configuration as { logsDir?: string }).logsDir = join(directory, 'logs');
        // The real exact Stop, real physical run state and real exit lifecycle; only the session RPC,
        // server and launch boundaries stay doubled.
        stopSessionMocks.createStopSession.mockImplementation((input) => {
          stopSessionMocks.stopSession.mockImplementation(actualCreateStopSession(input));
          return stopSessionMocks.stopSession;
        });
        sessionRunnerActivityBoundaryMocks.readProcessRunState.mockImplementation(actualRunState.readProcessRunState);
        processInstanceBoundaryMocks.readProcessInstanceFingerprintSync.mockImplementation((pid) => (pid === rootPid ? fingerprint : null));
        pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
          ok: true, sessionId: id, rawSession: { id, active: true, encryptionMode: 'plain' },
          mode: 'plain', ctx: pendingMaterializationRpcMocks.ctx,
        });
        pendingMaterializationRpcMocks.callSessionRpc.mockImplementation(async (rpc) => {
          if (rpc.method.endsWith('wakeCapability.v1.get')) {
            return publisherLost({ machineId: 'machine-1', pid: rootPid, processInstanceFingerprint: fingerprint });
          }
          throw new Error(`unexpected session RPC ${rpc.method}`);
        });
        vi.mocked(fetchSessionByIdCompat).mockResolvedValue(createSessionRecordFixture({
          id, encryptionMode: 'plain', metadata: JSON.stringify({ flavor: 'codex', path: tmpdir(), codexSessionId: 'vendor-owned-tail' }),
        }));
        const tracked: { current: Map<number, any> | null } = { current: null };
        const webhook = await import('./sessions/onHappySessionWebhook');
        vi.mocked(webhook.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
          tracked.current = pidToTrackedSession as Map<number, any>;
          return vi.fn();
        });
        const { startDaemon } = await import('./startDaemon');
        run = startDaemon();
        const spawnSession = await waitForSpawnSessionRegistration();
        tracked.current!.set(rootPid, {
          pid: rootPid, startedBy: 'daemon', happySessionId: id, childProcess: root,
          spawnOptions: { directory: tmpdir(), existingSessionId: id, backendTarget: { kind: 'builtInAgent', agentId: 'codex' } },
        });
        const resume = { directory: tmpdir(), existingSessionId: id, backendTarget: { kind: 'builtInAgent', agentId: 'codex' }, token: 't', codexBackendMode: 'acp' };
        // A Linux launch goes through the cgroup launch spec and the process boundary, others through spawnHappyCLI.
        const runnerLaunches = () => spawnHappyCLI.mock.calls.length + spawnChildProcess.mock.calls.length;

        // 1. The lost-publisher runner is replaced through the real exact Stop: the root exits, its
        // group member does not, so the Stop is incomplete and nothing is spawned.
        const replaced = await spawnSession(resume);
        expect(replaced).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED });
        await vi.waitFor(() => expect(root.exitCode).toBe(0));
        expect(runnerLaunches()).toBe(0);
        // The real exit lifecycle retired the root's tracking: no runner is tracked for the session now.
        expect(tracked.current!.has(rootPid)).toBe(false);

        // 2. A later Resume (here, the launch durable runtime-auth recovery replays) sees no tracked
        // runner, yet must not start a second runtime beside the surviving member.
        const durable = await spawnSession(durableRecoveryLaunch);
        expect(durable).toMatchObject({
          type: 'error',
          errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
          errorMessage: 'Processes from this session\'s previous runtime are still running, and this daemon can no longer stop them safely. Resume again after they exit.',
        });
        expect(runnerLaunches()).toBe(0);
        process.kill(tailPid, 'SIGUSR2');
        await vi.waitFor(async () => expect(await readFile(ackPath, 'utf8')).toBe(String(tailPid)));

        // 3. Once the member is gone (the fixture's own cleanup of its exact process), the same Resume proceeds.
        process.kill(tailPid, 'SIGKILL');
        await vi.waitFor(() => expect(() => process.kill(tailPid, 0)).toThrow(), { timeout: 5_000 });
        await expect(spawnSession(durableRecoveryLaunch)).resolves.toMatchObject({ type: 'success' });
        expect(runnerLaunches()).toBe(1);
      } finally {
        if (run) { harness.requestShutdown('happier-cli'); await run.catch(() => undefined); }
        realExitLifecycle.enabled = false;
        delete ((await import('@/configuration')).configuration as { logsDir?: string }).logsDir;
        stopSessionMocks.createStopSession.mockImplementation(() => stopSessionMocks.stopSession);
        stopSessionMocks.stopSession.mockImplementation(async () => ({ status: 'stopped' }));
        const webhook = await import('./sessions/onHappySessionWebhook');
        vi.mocked(webhook.createOnHappySessionWebhook).mockImplementation(() => vi.fn());
        const actualProcessInstance = await vi.importActual<typeof import('@happier-dev/cli-common/processInstance')>(
          '@happier-dev/cli-common/processInstance',
        );
        processInstanceBoundaryMocks.readProcessInstanceFingerprintSync.mockImplementation(
          (pid) => actualProcessInstance.readProcessInstanceFingerprintSync(pid),
        );
        sessionRunnerActivityBoundaryMocks.readProcessRunState.mockImplementation(async () => 'dead');
        root.kill('SIGKILL');
        if (tailPid) { try { process.kill(tailPid, 'SIGKILL'); } catch { /* already gone */ } }
        exitSpy.mockRestore();
        await rm(directory, { recursive: true, force: true });
      }
    }, 60_000);

    it.each([
      { exitStaging: 'held', withTail: true },
      { exitStaging: 'rejected', withTail: true },
      { exitStaging: 'held', withTail: false },
    ] as const)('keeps a spawned runner\'s owned group from Resume across its own exit lifecycle (staging $exitStaging, tail $withTail)', async ({ exitStaging, withTail }) => {
      if (ORIGINAL_PLATFORM_DESCRIPTOR?.value !== 'linux') return;
      Object.defineProperty(process, 'platform', { ...ORIGINAL_PLATFORM_DESCRIPTOR, value: 'linux' });
      const actualChildProcess = await vi.importActual<typeof import('node:child_process')>('node:child_process');
      const actualRunState = await vi.importActual<typeof import('./processRunState')>('./processRunState');
      const directory = await mkdtemp(join(tmpdir(), 'owned-group-exit-order-'));
      // A disposable runner the daemon itself launches detached (leading its own group). Its child
      // joins the group, ignores SIGTERM and acknowledges SIGUSR2; the root exits 0 on SIGUSR1.
      const script = join(directory, 'dist', 'index.mjs');
      const readyPath = join(directory, 'tail-ready');
      const ackPath = join(directory, 'tail-alive');
      await mkdir(dirname(script), { recursive: true });
      await writeFile(script, `
        import { spawn } from 'node:child_process';
        ${withTail ? `spawn(process.execPath, ['-e', ${JSON.stringify(`
          process.on('SIGTERM', () => {});
          process.on('SIGUSR2', () => require('node:fs').writeFileSync(${JSON.stringify(ackPath)}, String(process.pid)));
          require('node:fs').writeFileSync(${JSON.stringify(readyPath)}, String(process.pid));
          setInterval(() => {}, 1000);
        `)}], { stdio: 'ignore' });` : `import { writeFileSync } from 'node:fs'; writeFileSync(${JSON.stringify(readyPath)}, '0');`}
        process.on('SIGUSR1', () => process.exit(0));
        setInterval(() => {}, 1000);
      `);
      const spawned: { root: import('node:child_process').ChildProcess | null } = { root: null };
      let tailPid = 0;
      let run: Promise<void> | null = null;
      const exitStage = createDeferred<void>();
      let markerRemovalReached = false;
      const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
      try {
        realExitLifecycle.enabled = true;
        sessionRunnerActivityBoundaryMocks.readProcessRunState.mockImplementation(actualRunState.readProcessRunState);
        vi.mocked(fetchSessionByIdCompat).mockResolvedValue(createSessionRecordFixture({
          id, encryptionMode: 'plain', metadata: JSON.stringify({ flavor: 'codex', path: tmpdir(), codexSessionId: 'vendor-exit-order' }),
        }));
        const tracked: { current: Map<number, any> | null } = { current: null };
        const webhook = await import('./sessions/onHappySessionWebhook');
        vi.mocked(webhook.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
          tracked.current = pidToTrackedSession as Map<number, any>;
          return vi.fn();
        });
        // The daemon's own launch boundary starts the real fixture, so the daemon registers its real
        // `exit` listener on that ChildProcess and tracks it as its own group-leader spawn.
        spawnChildProcess.mockImplementationOnce((() => {
          spawned.root = actualChildProcess.spawn(process.execPath, [script, '--started-by', 'daemon'], { detached: true, stdio: 'ignore' });
          return spawned.root;
        }) as never);
        const { startDaemon } = await import('./startDaemon');
        run = startDaemon();
        const spawnSession = await waitForSpawnSessionRegistration();
        const runnerLaunches = () => spawnHappyCLI.mock.calls.length + spawnChildProcess.mock.calls.length;

        await expect(spawnSession(durableRecoveryLaunch)).resolves.toMatchObject({ type: 'success' });
        expect(runnerLaunches()).toBe(1);
        const rootPid = spawned.root!.pid!;
        expect(tracked.current!.get(rootPid)).toMatchObject({ startedBy: 'daemon', childProcess: spawned.root });
        await vi.waitFor(async () => { tailPid = Number(await readFile(readyPath, 'utf8')); expect(tailPid >= 0).toBe(true); }, { timeout: 10_000 });
        // The exit lifecycle's durable staging releases the root's marker; hold (or fail) exactly that await.
        sessionRegistryCapture.removeSessionMarker.mockImplementation(async (pid: number) => {
          if (pid !== rootPid) return;
          markerRemovalReached = true;
          if (exitStaging === 'rejected') throw new Error('marker store unavailable');
          await exitStage.promise;
        });

        process.kill(rootPid, 'SIGUSR1');
        await vi.waitFor(() => expect(spawned.root!.exitCode).toBe(0), { timeout: 10_000 });
        await vi.waitFor(() => expect(markerRemovalReached).toBe(true), { timeout: 10_000 });
        // The root is dead and its record still tracked: presence already reads it as absent.
        expect(tracked.current!.has(rootPid)).toBe(true);

        if (!withTail) {
          exitStage.resolve();
          await vi.waitFor(() => expect(tracked.current!.has(rootPid)).toBe(false), { timeout: 10_000 });
          await expect(spawnSession(durableRecoveryLaunch)).resolves.toMatchObject({ type: 'success' });
          expect(runnerLaunches()).toBe(2);
          return;
        }

        const tailFence = {
          type: 'error',
          errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
          errorMessage: 'Processes from this session\'s previous runtime are still running, and this daemon can no longer stop them safely. Resume again after they exit.',
        };
        // 1. While the exit lifecycle is held (or after it failed), Resume is fenced and launches nothing.
        await expect(spawnSession(durableRecoveryLaunch)).resolves.toMatchObject(tailFence);
        expect(runnerLaunches()).toBe(1);
        if (exitStaging === 'held') {
          // 2. Once the lifecycle completes and retires the record, Resume stays fenced while the member lives.
          exitStage.resolve();
          await vi.waitFor(() => expect(tracked.current!.has(rootPid)).toBe(false), { timeout: 10_000 });
        } else {
          // 2. The failed staging keeps its record (and its exit obligations) instead of retiring it.
          await new Promise((resolve) => setTimeout(resolve, 50));
          expect(tracked.current!.has(rootPid)).toBe(true);
        }
        await expect(spawnSession(durableRecoveryLaunch)).resolves.toMatchObject(tailFence);
        expect(runnerLaunches()).toBe(1);
        process.kill(tailPid, 'SIGUSR2');
        await vi.waitFor(async () => expect(await readFile(ackPath, 'utf8')).toBe(String(tailPid)));

        // 3. Once the member is gone (the fixture's own cleanup of its exact process), the same Resume proceeds once.
        process.kill(tailPid, 'SIGKILL');
        await vi.waitFor(() => expect(() => process.kill(tailPid, 0)).toThrow(), { timeout: 5_000 });
        await expect(spawnSession(durableRecoveryLaunch)).resolves.toMatchObject({ type: 'success' });
        expect(runnerLaunches()).toBe(2);
      } finally {
        exitStage.resolve();
        if (run) { harness.requestShutdown('happier-cli'); await run.catch(() => undefined); }
        realExitLifecycle.enabled = false;
        sessionRegistryCapture.removeSessionMarker.mockImplementation(async () => {});
        const webhook = await import('./sessions/onHappySessionWebhook');
        vi.mocked(webhook.createOnHappySessionWebhook).mockImplementation(() => vi.fn());
        sessionRunnerActivityBoundaryMocks.readProcessRunState.mockImplementation(async () => 'dead');
        spawned.root?.kill('SIGKILL');
        if (tailPid > 0) { try { process.kill(tailPid, 'SIGKILL'); } catch { /* already gone */ } }
        exitSpy.mockRestore();
        await rm(directory, { recursive: true, force: true });
      }
    }, 60_000);

    it('fences a transient session RPC failure without stopping the runner', async () => {
      expectFencedWithoutStop(await resumeAgainstLiveRunner({
        capability: async () => { throw new Error('transient session RPC failure'); },
      }));
    });

    it('fences a runner still recovering its publisher before its deadline', async () => {
      expectFencedWithoutStop(await resumeAgainstLiveRunner({
        capability: async () => ({ ok: false, error: 'pending_materialization_wake_unavailable', errorCode: 'publisher_recovering' }),
      }));
    });

    it('refuses Resume without spawning when the exact Stop is incomplete', async () => {
      const result = await resumeAgainstLiveRunner({
        capability: async () => publisherLost(localRunner),
        stopEffect: 'runner_stays',
        stopResult: { status: 'incomplete', reason: 'runner_signal_incomplete' },
      });

      expect(result).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED });
      expect(stopSessionMocks.stopSession).toHaveBeenCalledTimes(1);
      expect(spawnHappyCLI).not.toHaveBeenCalled();
    });

    it('refuses Resume without spawning when the runner is still present after a reported Stop', async () => {
      const result = await resumeAgainstLiveRunner({
        capability: async () => publisherLost(localRunner),
        stopEffect: 'runner_stays',
      });

      expect(result).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED });
      expect(stopSessionMocks.stopSession).toHaveBeenCalledTimes(1);
      expect(spawnHappyCLI).not.toHaveBeenCalled();
    });

    it('replaces the exact runner when the loss is first reported at the after-wait decision', async () => {
      let capabilityProbes = 0;
      await resumeAgainstLiveRunner({
        capability: async () => {
          capabilityProbes += 1;
          return capabilityProbes === 1 ? servable : publisherLost(localRunner);
        },
      });

      expect(capabilityProbes).toBeGreaterThanOrEqual(2);
      expect(stopSessionMocks.stopSession).toHaveBeenCalledExactlyOnceWith(id, {
        exactRunner: expect.objectContaining({ pid: runnerPid, processInstanceFingerprint: runnerFingerprint }),
      });
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
    });

    // A due limit-reset retry owns the session's auth lane while its runner Resume replaces a
    // lost publisher. The daemon's runtime-auth scheduler with its file-backed store, the switch
    // core, the limit-reset retry, Resume and the daemon Stop wrapper are composed for real. The
    // surrounding edges are this file's harness mocks: the control server, session metadata
    // writes, process-state and process-identity readers, session RPC and transport, the
    // child-exit base, Stop's runner-signalling core and process spawn. The fixture supplies the
    // tracked runner and the lost-publisher capability response, and the sender below stands in
    // for Pending: it runs the admission currentness guard and reports success, so it proves
    // admission was reached, not Pending durability or provider execution.
    async function armDueLimitResetRetry() {
      // Durable setup can outlast a short wall-clock reset. The scheduler and its
      // classification share one logical clock; file I/O and timers stay real.
      let logicalNowMs = Date.now();
      const dateNowSpy = vi.spyOn(Date, 'now').mockImplementation(() => logicalNowMs);
      const resetAtMs = logicalNowMs + 100;
      try {
        const scheduler = harness.getRuntimeAuthRecoveryScheduler();
        if (!scheduler) throw new Error('Expected the daemon runtime-auth recovery scheduler');
        const classification: ConnectedServiceRuntimeFailureClassification = {
          kind: 'usage_limit', serviceId: 'openai-codex', groupId: null,
          // A fresh profile keeps this run's durable key apart from earlier runs sharing the store.
          profileId: `primary-${randomUUID()}`,
          resetsAtMs: resetAtMs, retryAfterMs: null, planType: null, rateLimits: null,
          source: 'structured_provider_error', sourceKey: 'provider-source-0',
        };
        const recoveryKey = buildRuntimeAuthRecoveryKey({ sessionId: id, ...classification });
        const intake = await scheduler.beginClassifiedFailure({ reportId: 'limit-report', sessionId: id,
          switchesThisTurn: 0, classification, resumePromptMode: 'standard' });
        await scheduler.markDurableWaitForResultByKey({
          recoveryKey,
          result: await handleConnectedServiceRuntimeAuthFailure({
            sessionId: id,
            selection: { kind: 'profile', serviceId: classification.serviceId, profileId: classification.profileId! },
            classification, switchesThisTurn: 0,
            switchCoordinator: { switchAfterClassifiedFailure: async () => { throw new Error('no group switch for a profile'); } },
          }),
          classificationFailureKind: classification.kind, classificationResetsAtMs: classification.resetsAtMs,
          expectedAttemptId: intake.attemptId,
        });
        expect(scheduler.readByKey(recoveryKey)).toMatchObject({ status: 'waiting' });
        expect(scheduler.readByKey(recoveryKey)?.nextRetryAtMs).toBe(resetAtMs);
        return {
          scheduler,
          recoveryKey,
          wakeAfterReset: async () => {
            try {
              // Join any early timer wake before moving the clock, so a due wake
              // cannot accidentally join a wake that sampled the pre-reset time.
              await expect(scheduler.wakeByKey({ recoveryKey, reason: 'timer' })).resolves.toEqual({ status: 'waiting' });
              logicalNowMs = resetAtMs;
              return await scheduler.wakeByKey({ recoveryKey, reason: 'timer' });
            } finally {
              dateNowSpy.mockRestore();
            }
          },
        };
      } catch (error) {
        dateNowSpy.mockRestore();
        throw error;
      }
    }

    async function admitContinuations() {
      // Initialize the boundary factory before replacing its default real sender.
      await import('@/session/services/sendSessionMessage');
      continuationAdmissionMocks.sendSessionMessage.mockImplementation(async (request) => {
        request.assertCanAdmit?.();
        return { ok: true, sessionId: id, localId: request.localId ?? 'accepted', waited: false };
      });
    }

    it('admits the limit-reset continuation whose Resume replaced the lost-publisher runner', async () => {
      await admitContinuations();
      const usageLimitCancelSpy = vi.spyOn(UsageLimitRecoveryScheduler.prototype, 'cancel');
      const temporaryThrottleCancelSpy = vi.spyOn(TemporaryThrottleRecoveryScheduler.prototype, 'stopRetrying');
      let recovery: Awaited<ReturnType<typeof armDueLimitResetRetry>> | null = null;
      await resumeAgainstLiveRunner({
        capability: async () => publisherLost(localRunner),
        drive: async () => {
          recovery = await armDueLimitResetRetry();
          await expect(recovery.wakeAfterReset()).resolves.toEqual({ status: 'waiting' });
        },
      });

      expect(stopSessionMocks.stopSession).toHaveBeenCalledExactlyOnceWith(id, {
        exactRunner: expect.objectContaining({ pid: runnerPid, processInstanceFingerprint: runnerFingerprint }),
      });
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      await expect(continuationAdmissionMocks.sendSessionMessage.mock.results[0]?.value).resolves.toMatchObject({ ok: true });
      expect(recovery!.scheduler.readByKey(recovery!.recoveryKey)).toMatchObject({ status: 'resumed_awaiting_proof' });
      expect(continuationAdmissionMocks.sendSessionMessage).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
        idOrPrefix: id,
        requestedAction: { v: 1, kind: 'send_now' },
        pendingAdmissionMode: 'continuation_if_no_queued_user_input',
      }));
      // Replacing one runner incarnation is not the user's Stop of the session.
      expect(usageLimitCancelSpy).not.toHaveBeenCalled();
      expect(temporaryThrottleCancelSpy).not.toHaveBeenCalled();
    });

    it('still lets an explicit Stop that races the replacement cancel the limit-reset recovery and queued auth work', async () => {
      await admitContinuations();
      // Hold the joining Stop's asynchronous cleanup at its recovery cancellation, so queued auth
      // work is observed while that cleanup has not finished and the recovery still owns the lane.
      const cancelRecovery = RuntimeAuthRecoveryScheduler.prototype.cancel;
      const cleanupGate = createDeferred();
      const runtimeAuthCancelSpy = vi.spyOn(RuntimeAuthRecoveryScheduler.prototype, 'cancel')
        .mockImplementation(async function (this: RuntimeAuthRecoveryScheduler, input) {
          await cleanupGate.promise;
          return await cancelRecovery.call(this, input);
        });
      const clearSessionSpy = vi.spyOn(ConnectedServiceSessionAuthSwitchLockRegistry.prototype, 'clearSession');
      const recovery: { current: Awaited<ReturnType<typeof armDueLimitResetRetry>> | null } = { current: null };
      const replacementStopping = createDeferred();
      const releaseReplacementStop = createDeferred();
      const events: string[] = [];
      const state: {
        explicitStop: Promise<StopSessionResult> | null;
        laterWork: Promise<void> | null;
        cancelledWorkRan: boolean;
        cancelledWorkOutcome: Readonly<{ status: 'pending' } | { status: 'fulfilled' } | { status: 'rejected'; error: unknown }>;
        atObservation: Readonly<{
          cancelledWorkOutcome: unknown;
          recoveryOwnerHeld: boolean;
          recoveryStatus: unknown;
        }> | null;
        registry: ConnectedServiceSessionAuthSwitchLockRegistry | null;
      } = {
        explicitStop: null,
        laterWork: null,
        cancelledWorkRan: false,
        cancelledWorkOutcome: { status: 'pending' },
        atObservation: null,
        registry: null,
      };
      // The user's Stop and a refreshed-credential application arrive from callers outside the
      // recovery's auth lane, so the application queues behind that owner instead of re-entering it.
      const independentCaller = (async () => {
        await replacementStopping.promise;
        try {
          // The replacement's own Stop has already cleared the daemon's lock registry once.
          const replacementClear = clearSessionSpy.mock.calls.findIndex(([sessionId]) => sessionId === id);
          const registry = clearSessionSpy.mock.contexts[replacementClear] as ConnectedServiceSessionAuthSwitchLockRegistry | undefined;
          if (!registry) throw new Error('Expected the replacement Stop to clear the daemon lock registry');
          state.registry = registry;
          void registry.runExclusiveDeferredBackground(id, async () => {
            state.cancelledWorkRan = true;
          }).then(
            () => { state.cancelledWorkOutcome = { status: 'fulfilled' }; },
            (error: unknown) => { state.cancelledWorkOutcome = { status: 'rejected', error }; },
          );
          const stopSession = harness.getStopSession();
          if (!stopSession) throw new Error('Expected stopSession to be registered');
          state.explicitStop = stopSession(id);
          await new Promise((resolve) => setImmediate(resolve));
          state.atObservation = {
            cancelledWorkOutcome: state.cancelledWorkOutcome,
            recoveryOwnerHeld: registry.isHeldByAnotherOwner(id),
            recoveryStatus: recovery.current?.scheduler.readByKey(recovery.current.recoveryKey)?.status,
          };
          state.laterWork = registry.runExclusive(id, async () => {
            events.push('later_work_started');
          });
        } finally {
          cleanupGate.resolve();
          // The user's Stop lands its recovery cancellation while the replacement's exact Stop runs.
          await runtimeAuthCancelSpy.mock.results[0]?.value;
          releaseReplacementStop.resolve();
        }
      })();
      await resumeAgainstLiveRunner({
        capability: async () => publisherLost(localRunner),
        duringStop: async () => {
          replacementStopping.resolve();
          await releaseReplacementStop.promise;
          events.push('replacement_stop_released');
        },
        drive: async () => {
          recovery.current = await armDueLimitResetRetry();
          await expect(recovery.current.wakeAfterReset()).resolves.toEqual({ status: 'inactive' });
        },
      });
      // The replacement reached its exact Stop, so the independent caller ran.
      expect(events).toContain('replacement_stop_released');
      await independentCaller;
      await state.laterWork;

      // The joining Stop cancels work queued after the replacement's own clear, before its
      // asynchronous cleanup finishes and while the recovery still holds the lane.
      expect(state.atObservation?.cancelledWorkOutcome).toEqual({
        status: 'rejected',
        error: expect.any(ConnectedServiceSessionAuthSwitchAcquisitionError),
      });
      expect(state.atObservation?.recoveryOwnerHeld).toBe(true);
      expect(state.atObservation?.recoveryStatus).toBeDefined();
      expect(state.atObservation?.recoveryStatus).not.toBe('cancelled');
      expect(state.cancelledWorkOutcome).toMatchObject({
        status: 'rejected',
        error: { sessionId: id, reason: 'session_stopped' },
      });
      // The cancelled work never runs, and the owner kept exclusion until it finished.
      expect(state.cancelledWorkRan).toBe(false);
      expect(events).toEqual(['replacement_stop_released', 'later_work_started']);
      expect(state.registry!.isHeldByAnotherOwner(id)).toBe(false);

      await expect(state.explicitStop).resolves.toEqual({ status: 'stopped' });
      expect(runtimeAuthCancelSpy).toHaveBeenCalledExactlyOnceWith({ sessionId: id });
      expect(stopSessionMocks.stopSession).toHaveBeenCalledTimes(1);
      expect(continuationAdmissionMocks.sendSessionMessage).not.toHaveBeenCalled();
      expect(recovery.current!.scheduler.readByKey(recovery.current!.recoveryKey)).toMatchObject({ status: 'cancelled' });
    });
  });

  it('launches markerless explicit Claude Resume with the exact live attachment descriptor in the child environment', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const sessionId = 'sess_markerless_exact_recovery';
    const attachmentId = 'attachment-markerless-exact' as NonNullable<
      import('@/integrations/terminalHost/_types').TerminalHostHandle['attachmentId']
    >;
    const endpointFixture = await createValidClaudeEndpointFixture(attachmentId);
    const endpointState = endpointFixture.state;
    let run: Promise<void> | null = null;

    try {
      vi.mocked(fetchSessionByIdCompat).mockResolvedValueOnce(createSessionRecordFixture({
        id: sessionId,
        encryptionMode: 'plain',
        metadata: JSON.stringify({ flavor: 'claude', claudeSessionId: 'vendor-markerless-exact', path: '/tmp' }),
        dataEncryptionKey: null,
      }));
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValue({
        version: 2,
        attachmentId,
        sessionId,
        handle: {
          attachmentId,
          kind: 'zellij',
          sessionName: 'markerless-exact-zellij',
          paneId: 'terminal_1',
          socketDir: '/tmp/markerless-exact-zellij',
          attachMetadata: {
            attachStrategy: 'terminal_host',
            topology: 'shared',
            locality: 'same_machine',
            liveProbe: 'required',
          },
        },
        terminal: {
          mode: 'zellij',
          zellij: {
            sessionName: 'markerless-exact-zellij',
            paneId: 'terminal_1',
            socketDirV1: '/tmp/markerless-exact-zellij',
          },
        },
        updatedAt: 1,
      });
      claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockResolvedValue(endpointState);
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockResolvedValue({ paneAlive: true, observedAt: 1 });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) throw new Error('Expected spawnSession to be registered');

      await expect(spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: sessionId,
        token: 'token-from-spawn-options',
      })).resolves.toMatchObject({ type: 'success' });

      const launch = spawnHappyCLI.mock.calls.at(-1);
      expect((launch?.[1] as { env?: Record<string, string> } | undefined)?.env?.[
        HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY
      ]).toBe(JSON.stringify(endpointState));
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await endpointFixture.cleanup();
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('destroys an exact unusable preserved Claude host and launches fresh in the same Resume attempt', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const { configuration } = await import('@/configuration');
    const originalHome = configuration.happyHomeDir;
    const fixtureHome = await mkdtemp(join(tmpdir(), 'happier-endpoint-retirement-'));
    Object.defineProperty(configuration, 'happyHomeDir', { value: fixtureHome });
    const attachments = await vi.importActual<typeof import('@/terminal/attachment/terminalAttachmentInfo')>('@/terminal/attachment/terminalAttachmentInfo');
    const sessionId = 'sess_exact_unusable_recovery';
    const attachmentId = 'attachment-exact-unusable' as NonNullable<
      import('@/integrations/terminalHost/_types').TerminalHostHandle['attachmentId']
    >;
    const handle = {
      attachmentId,
      kind: 'zellij' as const,
      sessionName: 'exact-unusable-zellij',
      paneId: 'terminal_1',
      socketDir: '/tmp/exact-unusable-zellij',
      attachMetadata: {
        attachStrategy: 'terminal_host' as const,
        topology: 'shared' as const,
        locality: 'same_machine' as const,
        liveProbe: 'required' as const,
      },
    };
    const attachmentInfo: TerminalAttachmentInfo = {
      version: 2,
      attachmentId,
      sessionId,
      handle,
      terminal: {
        mode: 'zellij',
        zellij: {
          sessionName: handle.sessionName,
          paneId: handle.paneId,
          socketDirV1: handle.socketDir,
        },
      },
      updatedAt: 1,
    };
    const endpointState: AttachmentBoundClaudeEndpointState = {
      v: 2,
      attachmentId,
      hookServerPort: 45123,
      hookPluginDir: `/tmp/happier-missing-endpoint-artifacts-${attachmentId}`,
      hookSettingsPath: `/tmp/happier-missing-endpoint-artifacts-${attachmentId}.json`,
      mcpUrl: 'http://127.0.0.1:45124',
      mcpPort: 45124,
    };
    let run: Promise<void> | null = null;

    try {
      vi.mocked(fetchSessionByIdCompat).mockResolvedValueOnce(createSessionRecordFixture({
        id: sessionId,
        encryptionMode: 'plain',
        metadata: JSON.stringify({ flavor: 'claude', claudeSessionId: 'vendor-exact-unusable', path: '/tmp' }),
        dataEncryptionKey: null,
      }));
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockImplementation(attachments.readTerminalAttachmentInfo);
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockImplementation(attachments.removeTerminalAttachmentInfo);
      await attachments.writeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId, attachmentId,
        handle, terminal: attachmentInfo.terminal });
      claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockResolvedValue(endpointState);
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockReset();
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockResolvedValue({ paneAlive: true, observedAt: 1 });
      claudeEndpointRecoveryBoundaryMocks.dispose.mockClear();

      const hosts = await import('@/integrations/terminalHost/defaultRegistry');
      const adapters = await hosts.createDefaultTerminalHostRegistry();
      // Configure the consumed OS adapter, not an unconsumed fixture-side liveness projection.
      vi.spyOn(adapters.zellij!, 'evaluateLiveness').mockImplementation(claudeEndpointRecoveryBoundaryMocks.evaluateLiveness);
      vi.spyOn(adapters.zellij!, 'dispose').mockImplementation(claudeEndpointRecoveryBoundaryMocks.dispose);
      vi.spyOn(hosts, 'createDefaultTerminalHostRegistry').mockResolvedValue(adapters);

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) throw new Error('Expected spawnSession to be registered');

      await expect(spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: sessionId,
        token: 'token-from-spawn-options',
        environmentVariables: {
          [HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY]: JSON.stringify({ stale: true }),
        },
      })).resolves.toMatchObject({ type: 'success' });

      expect(claudeEndpointRecoveryBoundaryMocks.dispose).toHaveBeenCalledWith(handle);
      expect(claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo).toHaveBeenCalledWith({
        happyHomeDir: expect.any(String),
        sessionId,
        expectedAttachmentId: attachmentId,
        expectedTerminal: attachmentInfo.terminal,
      });
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      const launch = spawnHappyCLI.mock.calls[0];
      expect((launch?.[1] as { env?: Record<string, string> } | undefined)?.env).not.toHaveProperty(
        HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY,
      );
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValue(null);
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockResolvedValue(false);
      claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockResolvedValue(null);
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockReset();
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockResolvedValue({ paneAlive: true, observedAt: 1 });
      claudeEndpointRecoveryBoundaryMocks.dispose.mockClear();
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      Object.defineProperty(configuration, 'happyHomeDir', { value: originalHome });
      await rm(fixtureHome, { recursive: true, force: true });
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('clears inherited Claude endpoint recovery proof before a fresh launch after exact positive death', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    const endpointStateEnvOriginal = process.env[HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY];
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const { configuration } = await import('@/configuration');
    const originalHome = configuration.happyHomeDir;
    const fixtureHome = await mkdtemp(join(tmpdir(), 'happier-dead-endpoint-retirement-'));
    Object.defineProperty(configuration, 'happyHomeDir', { value: fixtureHome });
    const attachments = await vi.importActual<typeof import('@/terminal/attachment/terminalAttachmentInfo')>('@/terminal/attachment/terminalAttachmentInfo');
    process.env[HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY] = JSON.stringify({ daemonStale: true });
    const sessionId = 'sess_positive_dead_stale_recovery';
    const attachmentId = 'attachment-positive-dead' as NonNullable<
      import('@/integrations/terminalHost/_types').TerminalHostHandle['attachmentId']
    >;
    let run: Promise<void> | null = null;

    try {
      vi.mocked(fetchSessionByIdCompat).mockResolvedValueOnce(createSessionRecordFixture({
        id: sessionId,
        encryptionMode: 'plain',
        metadata: JSON.stringify({ flavor: 'claude', claudeSessionId: 'vendor-positive-dead', path: '/tmp' }),
        dataEncryptionKey: null,
      }));
      const attachmentInfo: TerminalAttachmentInfo = {
        version: 2,
        attachmentId,
        sessionId,
        handle: {
          attachmentId,
          kind: 'zellij',
          sessionName: 'positive-dead-zellij',
          paneId: 'terminal_2',
          socketDir: '/tmp/positive-dead-zellij',
          attachMetadata: {
            attachStrategy: 'terminal_host',
            topology: 'shared',
            locality: 'same_machine',
            liveProbe: 'required',
          },
        },
        terminal: {
          mode: 'zellij',
          zellij: {
            sessionName: 'positive-dead-zellij',
            paneId: 'terminal_2',
            socketDirV1: '/tmp/positive-dead-zellij',
          },
        },
        updatedAt: 1,
      };
      await attachments.writeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId, attachmentId,
        handle: attachmentInfo.handle, terminal: attachmentInfo.terminal });
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockImplementation(attachments.readTerminalAttachmentInfo);
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockResolvedValue({
        paneAlive: false,
        paneDead: true,
        observedAt: 1,
      });
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockImplementation(attachments.removeTerminalAttachmentInfo);

      const hosts = await import('@/integrations/terminalHost/defaultRegistry');
      const adapters = await hosts.createDefaultTerminalHostRegistry();
      // Exact death/disposal is observed through the host OS boundary used by recovery.
      vi.spyOn(adapters.zellij!, 'evaluateLiveness').mockImplementation(claudeEndpointRecoveryBoundaryMocks.evaluateLiveness);
      vi.spyOn(adapters.zellij!, 'dispose').mockImplementation(claudeEndpointRecoveryBoundaryMocks.dispose);
      vi.spyOn(hosts, 'createDefaultTerminalHostRegistry').mockResolvedValue(adapters);

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) throw new Error('Expected spawnSession to be registered');

      await expect(spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: sessionId,
        token: 'token-from-spawn-options',
        environmentVariables: {
          [HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY]: JSON.stringify({ stale: true }),
        },
      })).resolves.toMatchObject({ type: 'success' });

      expect(claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo).toHaveBeenCalledWith(
        expect.objectContaining({
          sessionId,
          expectedAttachmentId: attachmentId,
        }),
      );
      expect(spawnHappyCLI).toHaveBeenCalled();
      const launch = spawnHappyCLI.mock.calls.at(-1);
      expect((launch?.[1] as { env?: Record<string, string> } | undefined)?.env).not.toHaveProperty(
        HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY,
      );
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      if (endpointStateEnvOriginal === undefined) delete process.env[HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY];
      else process.env[HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY] = endpointStateEnvOriginal;
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValue(null);
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockResolvedValue(false);
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockReset();
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockResolvedValue({ paneAlive: true, observedAt: 1 });
      Object.defineProperty(configuration, 'happyHomeDir', { value: originalHome });
      await rm(fixtureHome, { recursive: true, force: true });
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('delegates marker-derived Claude runner absence to exact endpoint recovery', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const sessionId = 'sess_marker_exact_recovery';
    const attachmentId = 'attachment-marker-exact' as NonNullable<
      import('@/integrations/terminalHost/_types').TerminalHostHandle['attachmentId']
    >;
    const handle = {
      attachmentId,
      kind: 'zellij' as const,
      sessionName: 'marker-exact-zellij',
      paneId: 'terminal_1',
      socketDir: '/tmp/marker-exact-zellij',
      attachMetadata: {
        attachStrategy: 'terminal_host' as const,
        topology: 'shared' as const,
        locality: 'same_machine' as const,
        liveProbe: 'required' as const,
      },
    };
    const attachmentInfo: TerminalAttachmentInfo = {
      version: 2,
      attachmentId,
      sessionId,
      handle,
      terminal: {
        mode: 'zellij',
        zellij: {
          sessionName: handle.sessionName,
          paneId: handle.paneId,
          socketDirV1: handle.socketDir,
        },
      },
      updatedAt: 1,
    };
    const endpointFixture = await createValidClaudeEndpointFixture(attachmentId);
    const endpointState = endpointFixture.state;
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        disconnectedTerminalHostCandidates: [{
          sessionId,
          pid: 7722,
          happyHomeDir: '/tmp/happy-home',
          attachmentId,
          handle,
          controlDescriptorStatus: 'available',
        }],
        connectedServiceRestartIntents: [],
      });
      disconnectedTerminalHostSupervisionMock.mockResolvedValue({
        state: 'recoverable_unservable',
        reason: 'runner_absent',
      });
      vi.mocked(fetchSessionByIdCompat).mockResolvedValueOnce(createSessionRecordFixture({
        id: sessionId,
        encryptionMode: 'plain',
        metadata: JSON.stringify({ flavor: 'claude', claudeSessionId: 'vendor-marker-exact', path: '/tmp' }),
        dataEncryptionKey: null,
      }));
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValue(attachmentInfo);
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockResolvedValue(false);
      claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockResolvedValue(endpointState);
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockReset();
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockResolvedValue({ paneAlive: true, observedAt: 1 });
      claudeEndpointRecoveryBoundaryMocks.dispose.mockClear();

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) throw new Error('Expected spawnSession to be registered');

      await expect(spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: sessionId,
        token: 'token-from-spawn-options',
      })).resolves.toMatchObject({ type: 'success' });

      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      const launch = spawnHappyCLI.mock.calls[0];
      expect((launch?.[1] as { env?: Record<string, string> } | undefined)?.env?.[
        HAPPIER_CLAUDE_ENDPOINT_STATE_ENV_KEY
      ]).toBe(JSON.stringify(endpointState));
      expect(claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo).not.toHaveBeenCalled();
      expect(claudeEndpointRecoveryBoundaryMocks.dispose).not.toHaveBeenCalled();
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      });
      disconnectedTerminalHostSupervisionMock.mockResolvedValue({
        state: 'recoverable_unservable',
        reason: 'control_descriptor_missing',
      });
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValue(null);
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockResolvedValue(false);
      claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockResolvedValue(null);
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockReset();
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockResolvedValue({ paneAlive: true, observedAt: 1 });
      claudeEndpointRecoveryBoundaryMocks.dispose.mockClear();
      await endpointFixture.cleanup();
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('fences explicit Resume before spawn when an exact preserved host lacks its control descriptor', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      const attachmentId = 'attachment-preserved-without-control' as NonNullable<
        import('@/integrations/terminalHost/_types').TerminalHostHandle['attachmentId']
      >;
      const handle = {
        attachmentId,
        kind: 'zellij' as const,
        sessionName: 'preserved-without-control',
        paneId: 'terminal_1',
        socketDir: '/tmp/preserved-without-control',
        attachMetadata: {
          attachStrategy: 'terminal_host' as const,
          topology: 'shared' as const,
          locality: 'same_machine' as const,
          liveProbe: 'required' as const,
        },
      };
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        disconnectedTerminalHostCandidates: [{
          sessionId: 'sess_preserved_without_control',
          pid: 7711,
          happyHomeDir: '/tmp/happy',
          attachmentId,
          handle,
          controlDescriptorStatus: 'missing',
        }],
        connectedServiceRestartIntents: [],
      });
    disconnectedTerminalHostSupervisionMock.mockResolvedValue({
      state: 'recoverable_unservable',
      reason: 'control_descriptor_missing',
    });
    claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockReset();
    claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValue(null);
    claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockReset();
    claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockResolvedValue(false);
    claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockReset();
    claudeEndpointRecoveryBoundaryMocks.readClaudeEndpointDescriptor.mockResolvedValue(null);
    claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockReset();
    claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockResolvedValue({ paneAlive: true, observedAt: 1 });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) throw new Error('Expected spawnSession to be registered');

      await expect(spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: 'sess_preserved_without_control',
        token: 'token-from-spawn-options',
      })).resolves.toEqual({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
        errorMessage: expect.any(String),
      });
      expect(spawnHappyCLI).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      });
      disconnectedTerminalHostSupervisionMock.mockResolvedValue({
        state: 'recoverable_unservable',
        reason: 'control_descriptor_missing',
      });
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('routes explicit Stop to the exact preserved host only after proving all runners absent', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      const attachmentId = 'attachment-preserved-stop' as NonNullable<
        import('@/integrations/terminalHost/_types').TerminalHostHandle['attachmentId']
      >;
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        disconnectedTerminalHostCandidates: [{
          sessionId: 'sess_preserved_stop',
          pid: 7712,
          happyHomeDir: '/tmp/happy',
          attachmentId,
          handle: {
            attachmentId,
            kind: 'zellij',
            sessionName: 'preserved-stop',
            paneId: 'terminal_2',
            socketDir: '/tmp/preserved-stop',
            attachMetadata: {
              attachStrategy: 'terminal_host',
              topology: 'shared',
              locality: 'same_machine',
              liveProbe: 'required',
            },
          },
          controlDescriptorStatus: 'missing',
        }],
        connectedServiceRestartIntents: [],
      });
      stopSessionMocks.stopSession
        .mockResolvedValueOnce({ status: 'incomplete', reason: 'tracked_runner_absent' })
        .mockResolvedValueOnce({ status: 'incomplete', reason: 'tracked_runner_absent' })
        .mockResolvedValueOnce({ status: 'stopped' });
      sessionRunnerActivityBoundaryMocks.readSessionRunnerLockStatus
        .mockImplementationOnce(async ({ sessionId }) => ({
          ok: true,
          lock: { sessionId, pid: 7712, acquiredAtMs: 1 },
        }))
        .mockResolvedValue({ ok: false, reason: 'not_found' });
      sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('servable');
      vi.mocked(callSessionRpc).mockResolvedValue({ ok: false, errorCode: 'rpc_method_unavailable' });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let stopSession = harness.getStopSession();
      for (let attempt = 0; attempt < 20 && !stopSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        stopSession = harness.getStopSession();
      }
      if (!stopSession) throw new Error('Expected stopSession to be registered');

      await expect(stopSession('sess_preserved_stop')).resolves.toEqual({
        status: 'incomplete',
        reason: 'tracked_runner_absent',
      });
      expect(stopSessionMocks.stopSession).toHaveBeenCalledTimes(1);
      expect(stopSessionMocks.createStopSession).toHaveBeenCalledTimes(1);

      await expect(stopSession('sess_preserved_stop')).resolves.toEqual({ status: 'stopped' });
      expect(stopSessionMocks.stopSession).toHaveBeenCalledTimes(3);
      expect(stopSessionMocks.createStopSession).toHaveBeenCalledTimes(2);
      const reconstructedStopInput = stopSessionMocks.createStopSession.mock.calls[1]?.[0];
      expect(Array.from(reconstructedStopInput?.pidToTrackedSession.keys() ?? [])).toEqual([7712]);
      expect(reconstructedStopInput?.provenTerminalHostKindsByPid?.get(7712)).toBe('zellij');
      expect(reconstructedStopInput?.requireTerminalTopologyProof).toBe(true);

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      });
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it.each(['preflight', 'adapter_success', 'adapter_failure'] as const)('keeps explicit Stop authoritative while real automatic daemon boundary is held (%s)', async (boundary) => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshBefore = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const actualManager = await vi.importActual<typeof import('./processSupervision/sessionRunnerRespawn')>('./processSupervision/sessionRunnerRespawn');
    let manager: import('./processSupervision/sessionRunnerRespawn').SessionRunnerRespawnManager | undefined;
    let cycleOutcome: unknown;
    let spawnOutcome: unknown;
    let completeCycle!: () => void;
    const cycleCompleted = new Promise<void>((resolve) => { completeCycle = resolve; });
    const respawnModule = await import('./processSupervision/sessionRunnerRespawn');
    const createManager = vi.mocked(respawnModule.createSessionRunnerRespawnManager);
    const previousCreateManager = createManager.getMockImplementation();
    createManager.mockImplementation((params) => {
      manager = actualManager.createSessionRunnerRespawnManager({
        ...params,
        spawnSession: async (...args) => {
          try { const result = await params.spawnSession(...args); spawnOutcome = result; return result; }
          catch (error) { spawnOutcome = String(error); throw error; }
        },
        onRespawnSuccess: (event) => { cycleOutcome = event; params.onRespawnSuccess?.(event); completeCycle(); },
        onRespawnTerminal: (event) => { cycleOutcome = event; params.onRespawnTerminal?.(event); completeCycle(); },
      });
      return manager;
    });
    const sessionId = 'sess_stop_during_automatic_preflight';
    let enterArchive!: () => void;
    const archiveEntered = new Promise<void>((resolve) => { enterArchive = resolve; });
    let releaseArchive!: () => void;
    const archiveReleased = new Promise<void>((resolve) => { releaseArchive = resolve; });
    archiveHttp.read = async (id) => {
      if (id === sessionId) { enterArchive(); await archiveReleased; }
      return { status: 200, data: { session: createSessionRecordFixture({ id, archivedAt: null }) } };
    };
    const tmux = await import('@/integrations/tmux');
    const launch = await import('@/utils/spawnHappyCLI');
    vi.mocked(launch.buildHappyCliSubprocessLaunchSpec).mockImplementation((args) => ({
      runtime: 'node', filePath: '/test/inert-happier', args: [...args],
    }));
    let enterAdapter!: () => void;
    const adapterEntered = new Promise<void>((resolve) => { enterAdapter = resolve; });
    let releaseAdapter!: () => void;
    const adapterReleased = new Promise<void>((resolve) => { releaseAdapter = resolve; });
    let owned = false;
    if (boundary !== 'preflight') {
      vi.mocked(tmux.isTmuxAvailable).mockResolvedValue(true);
      vi.spyOn(tmux.TmuxUtilities.prototype, 'spawnInTmux').mockImplementation(async () => {
        enterAdapter();
        await adapterReleased;
        if (boundary === 'adapter_failure') return { success: false, error: 'fixture launch rejected', launchDisposition: 'not_started', cleanupIncomplete: false };
        return { success: true, pid: 12345, sessionId: 'fixture:window', sessionName: 'fixture' };
      });
      vi.mocked(waitForSessionWebhook).mockImplementationOnce((params) => completeReportedSession(params, sessionId));
      sessionRegistryCapture.writeSessionMarker.mockImplementationOnce(async () => { owned = true; });
      stopSessionMocks.stopSession.mockImplementationOnce(async () => {
        expect(owned).toBe(boundary === 'adapter_success');
        return { status: 'stopped' };
      });
    }
    let run: Promise<void> | null = null;
    try {
      const registration = harness.waitForSpawnSessionRegistration();
      run = daemonStartupOwner.startDaemon();
      await registration;
      if (!manager || !harness.getStopSession()) throw new Error('Expected real lifecycle registration');
      const stop = harness.getStopSession()!;
      const clearStop = vi.spyOn(manager, 'prepareExplicitResumeAdmission');
      manager.handleUnexpectedExit({ startedBy: 'daemon', happySessionId: sessionId, pid: 90001,
        vendorResumeId: 'same-native', spawnOptions: { directory: tmpdir(), resume: 'same-native',
          backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
          ...(boundary === 'preflight' ? {} : { terminal: { mode: 'tmux' as const } }) } },
      { reason: 'process-exit', code: 1, signal: null }, { forcedRestart: 'connected_service' as const, quotaRecoveryAttemptId: 'held-automatic' });
      await archiveEntered;
      if (boundary !== 'preflight') {
        releaseArchive();
        await Promise.race([adapterEntered, cycleCompleted.then(() => { throw new Error(`Automatic cycle ended before entering held adapter: ${JSON.stringify({ cycleOutcome, spawnOutcome })}`); })]);
      }
      const stopping = stop(sessionId);
      if (boundary === 'preflight') {
        // Stop must finish without waiting for a canceled network preflight.
        await stopping;
        releaseArchive();
      } else {
        await Promise.resolve();
        expect(stopSessionMocks.stopSession).not.toHaveBeenCalled();
        releaseAdapter();
        await stopping;
      }
      await cycleCompleted;
      expect(stopSessionMocks.stopSession).toHaveBeenCalledTimes(1);
      expect(spawnHappyCLI).not.toHaveBeenCalled();
      expect(spawnChildProcess).not.toHaveBeenCalled();
      expect(clearStop).not.toHaveBeenCalled();
    } finally {
      releaseArchive();
      releaseAdapter();
      vi.mocked(tmux.isTmuxAvailable).mockResolvedValue(false);
      if (run) { harness.requestShutdown('happier-cli'); await run; }
      vi.mocked(launch.buildHappyCliSubprocessLaunchSpec).mockReset();
      createManager.mockReset();
      if (previousCreateManager) createManager.mockImplementation(previousCreateManager);
      if (refreshBefore === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshBefore;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('makes explicit Stop supersede every automatic recovery owner without letting cleanup failure block retirement', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const usageLimitCancelSpy = vi.spyOn(UsageLimitRecoveryScheduler.prototype, 'cancel');
    const runtimeAuthCancelSpy = vi.spyOn(RuntimeAuthRecoveryScheduler.prototype, 'cancel');
    const temporaryThrottleCancelSpy = vi.spyOn(TemporaryThrottleRecoveryScheduler.prototype, 'stopRetrying');
    const sessionId = 'sess_explicit_stop_recovery';
    const recovery = {
      v: 1 as const,
      issueFingerprint: 'usage-limit:claude:turn-1:1000:2000',
      status: 'waiting' as const,
      armedAtMs: 1_000,
      resetAtMs: 2_000,
      nextCheckAtMs: 2_000,
      attemptCount: 0,
      maxAttempts: 3,
      lastProbeError: null,
      resumePromptMode: 'standard' as const,
      selectedAuth: { kind: 'native' as const },
    };
    let run: Promise<void> | null = null;

    try {
      vi.mocked(fetchSessionByIdCompat).mockResolvedValue(createSessionRecordFixture({
        id: sessionId,
        active: true,
        encryptionMode: 'plain',
        metadata: JSON.stringify({ sessionUsageLimitRecoveryV1: recovery }),
        dataEncryptionKey: null,
      }));
      updateSessionMetadataWithRetryMock.mockImplementation(async (params) => ({
        version: (params.rawSession.metadataVersion ?? 0) + 1,
        metadata: params.updater({ sessionUsageLimitRecoveryV1: recovery }),
      }));

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let stopSession = harness.getStopSession();
      for (let attempt = 0; attempt < 20 && !stopSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        stopSession = harness.getStopSession();
      }
      if (!stopSession) throw new Error('Expected stopSession to be registered');

      await expect(stopSession(sessionId)).resolves.toEqual({ status: 'stopped' });

      expect(usageLimitCancelSpy).toHaveBeenCalledWith({ sessionId });
      expect(runtimeAuthCancelSpy).toHaveBeenCalledWith({ sessionId });
      expect(temporaryThrottleCancelSpy).toHaveBeenCalledWith({ sessionId });
      const persistedMetadataCandidates = updateSessionMetadataWithRetryMock.mock.calls
        .filter(([call]) => (call as { sessionId?: string }).sessionId === sessionId)
        .map(([call]) => call.updater({ sessionUsageLimitRecoveryV1: recovery }));
      expect(persistedMetadataCandidates).toEqual(expect.arrayContaining([
        expect.objectContaining({
          sessionUsageLimitRecoveryV1: expect.objectContaining({
            issueFingerprint: recovery.issueFingerprint,
            armedAtMs: recovery.armedAtMs,
            status: 'cancelled',
            nextCheckAtMs: null,
          }),
        }),
      ]));

      usageLimitCancelSpy.mockRejectedValueOnce(new Error('durable recovery store unavailable'));
      await expect(stopSession(sessionId)).resolves.toEqual({ status: 'stopped' });

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      usageLimitCancelSpy.mockRestore();
      runtimeAuthCancelSpy.mockRestore();
      temporaryThrottleCancelSpy.mockRestore();
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('keeps a repeated exact Stop successful after the same daemon already completed it', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      stopSessionMocks.stopSession
        .mockResolvedValueOnce({ status: 'stopped' })
        .mockResolvedValue({ status: 'not_found' });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let stopSession = harness.getStopSession();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && (!stopSession || !spawnSession); attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        stopSession = harness.getStopSession();
        spawnSession = harness.getSpawnSession();
      }
      if (!stopSession || !spawnSession) throw new Error('Expected session lifecycle handlers to be registered');

      await expect(stopSession('sess_repeated_exact_stop')).resolves.toEqual({ status: 'stopped' });
      await expect(stopSession('sess_repeated_exact_stop')).resolves.toEqual({ status: 'stopped' });
      expect(stopSessionMocks.stopSession).toHaveBeenCalledTimes(2);

      await expect(spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: 'sess_repeated_exact_stop',
        existingSessionAttachPayload: { v: 2, encryptionMode: 'plain' },
      })).resolves.toMatchObject({ type: 'success' });
      await expect(stopSession('sess_repeated_exact_stop')).resolves.toEqual({ status: 'not_found' });
      expect(stopSessionMocks.stopSession).toHaveBeenCalledTimes(3);

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('allows immediate exact Resume after an exact successful Stop retires the cached preserved host on the same daemon', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      const sessionId = 'sess_preserved_stop_then_resume';
      const attachmentId = 'attachment-preserved-stop-then-resume' as NonNullable<
        import('@/integrations/terminalHost/_types').TerminalHostHandle['attachmentId']
      >;
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        disconnectedTerminalHostCandidates: [{
          sessionId,
          pid: 7713,
          happyHomeDir: '/tmp/happy',
          attachmentId,
          handle: {
            attachmentId,
            kind: 'zellij',
            sessionName: 'preserved-stop-then-resume',
            paneId: 'terminal_3',
            socketDir: '/tmp/preserved-stop-then-resume',
            attachMetadata: {
              attachStrategy: 'terminal_host',
              topology: 'shared',
              locality: 'same_machine',
              liveProbe: 'required',
            },
          },
          controlDescriptorStatus: 'missing',
        }],
        connectedServiceRestartIntents: [],
      });
      let releaseStop!: () => void;
      const stopPending = new Promise<void>((resolve) => {
        releaseStop = resolve;
      });
      stopSessionMocks.createStopSession.mockImplementationOnce((input) => vi.fn(async (stoppedSessionId) => {
        await input.onExactTerminalAttachmentRetired?.({
          happyHomeDir: '/tmp/happy',
          sessionId,
          attachmentInfo: {
            version: 2,
            attachmentId,
            sessionId,
            handle: {
              attachmentId,
              kind: 'zellij',
              sessionName: 'preserved-stop-then-resume',
              paneId: 'terminal_3',
              socketDir: '/tmp/preserved-stop-then-resume',
              attachMetadata: {
                attachStrategy: 'terminal_host',
                topology: 'shared',
                locality: 'same_machine',
                liveProbe: 'required',
              },
            },
            terminal: {
              mode: 'zellij',
              zellij: {
                sessionName: 'preserved-stop-then-resume',
                paneId: 'terminal_3',
                socketDirV1: '/tmp/preserved-stop-then-resume',
              },
            },
            updatedAt: 1,
          },
        });
        await stopPending;
        await input.retireExactTerminalControlServiceability?.({
          happyHomeDir: '/tmp/happy',
          sessionId,
          attachmentInfo: {
            version: 2,
            attachmentId,
            sessionId,
            handle: {
              attachmentId,
              kind: 'zellij',
              sessionName: 'preserved-stop-then-resume',
              paneId: 'terminal_3',
              socketDir: '/tmp/preserved-stop-then-resume',
              attachMetadata: {
                attachStrategy: 'terminal_host',
                topology: 'shared',
                locality: 'same_machine',
                liveProbe: 'required',
              },
            },
            terminal: {
              mode: 'zellij',
              zellij: {
                sessionName: 'preserved-stop-then-resume',
                paneId: 'terminal_3',
                socketDirV1: '/tmp/preserved-stop-then-resume',
              },
            },
            updatedAt: 1,
          },
        });
        return await stopSessionMocks.stopSession(stoppedSessionId);
      }));
      disconnectedTerminalHostSupervisionMock.mockResolvedValue({
        state: 'recoverable_unservable',
        reason: 'attachment_changed',
      });
      vi.mocked(fetchSessionByIdCompat).mockResolvedValueOnce(createSessionRecordFixture({
        id: sessionId,
        encryptionMode: 'plain',
        metadata: JSON.stringify({ flavor: 'claude', claudeSessionId: 'vendor-stop-then-resume', path: '/tmp' }),
        dataEncryptionKey: null,
      }));

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let stopSession = harness.getStopSession();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && (!stopSession || !spawnSession); attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        stopSession = harness.getStopSession();
        spawnSession = harness.getSpawnSession();
      }
      if (!stopSession || !spawnSession) throw new Error('Expected stopSession and spawnSession to be registered');

      for (let attempt = 0; attempt < 500; attempt += 1) {
        if (disconnectedTerminalHostSupervisionMock.mock.calls.length > 0) break;
        await new Promise((resolve) => setTimeout(resolve, 5));
      }
      expect(disconnectedTerminalHostSupervisionMock).toHaveBeenCalledTimes(1);
      disconnectedTerminalHostSupervisionMock.mockClear();

      const stopResult = stopSession(sessionId);
      await new Promise((resolve) => setTimeout(resolve, 0));
      const resumeResult = spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: sessionId,
        token: 'token-from-spawn-options',
      });
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(disconnectedTerminalHostSupervisionMock).not.toHaveBeenCalled();
      releaseStop();
      await expect(stopResult).resolves.toEqual({ status: 'stopped' });
      await expect(resumeResult).resolves.toMatchObject({ type: 'success' });

      expect(stopSessionMocks.stopSession).toHaveBeenCalledTimes(1);
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      expect(disconnectedTerminalHostSupervisionMock).not.toHaveBeenCalled();
      expect(updateSessionMetadataWithRetryMock).toHaveBeenCalledWith(expect.objectContaining({
        sessionId,
      }));
      const recoverableServiceability = {
        terminal: {
          mode: 'zellij',
          controlServiceabilityV1: {
            v: 1,
            attachmentId,
            state: 'recoverable_unservable',
            observedAt: 100,
            reason: 'control_descriptor_missing',
          },
        },
      };
      const retirementUpdate = updateSessionMetadataWithRetryMock.mock.calls
        .map(([call]) => call)
        .find((call) => {
          if (!call || typeof call !== 'object' || !('sessionId' in call) || call.sessionId !== sessionId) return false;
          const updated = call.updater(recoverableServiceability);
          const terminal = updated.terminal;
          if (!terminal || typeof terminal !== 'object' || !('controlServiceabilityV1' in terminal)) return false;
          const serviceability = terminal.controlServiceabilityV1;
          return Boolean(serviceability && typeof serviceability === 'object' && 'retired' in serviceability && serviceability.retired === true);
        });
      expect(retirementUpdate?.updater(recoverableServiceability)).toMatchObject({
        terminal: {
          mode: 'zellij',
          controlServiceabilityV1: {
            attachmentId,
            state: 'unknown',
            reason: 'attachment_retired',
            retired: true,
          },
        },
      });

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      });
      disconnectedTerminalHostSupervisionMock.mockResolvedValue({
        state: 'recoverable_unservable',
        reason: 'control_descriptor_missing',
      });
      stopSessionMocks.createStopSession.mockImplementation(() => stopSessionMocks.stopSession);
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('repairs dead legacy terminal topology through the canonical Stop owner before Resume', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        unresolvedTerminalHostSessionIds: ['sess_unresolved_terminal_topology'],
        connectedServiceRestartIntents: [],
      });
      stopSessionMocks.stopSession.mockResolvedValueOnce({ status: 'stopped' });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) throw new Error('Expected spawnSession to be registered');

      await expect(spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: 'sess_unresolved_terminal_topology',
        existingSessionAttachPayload: { v: 2, encryptionMode: 'plain' },
      })).resolves.toMatchObject({ type: 'success' });
      expect(stopSessionMocks.stopSession).toHaveBeenCalledWith('sess_unresolved_terminal_topology', {});
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      const respawnManager = sessionRespawnManagerCapture.instances[0];
      expect(respawnManager?.markStopRequested).toHaveBeenCalledWith(
        'sess_unresolved_terminal_topology',
        expect.objectContaining({ reason: 'daemon_stop_session' }),
      );
      expect(respawnManager?.clearStopRequested).toHaveBeenCalledWith('sess_unresolved_terminal_topology');

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      });
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('keeps explicit Resume fenced when canonical Stop cannot verify legacy retirement', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;

    try {
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        unresolvedTerminalHostSessionIds: ['sess_unresolved_terminal_topology'],
        connectedServiceRestartIntents: [],
      });
      stopSessionMocks.stopSession.mockResolvedValueOnce({
        status: 'incomplete',
        reason: 'legacy_attachment',
      });

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) throw new Error('Expected spawnSession to be registered');

      await expect(spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: 'sess_unresolved_terminal_topology',
        existingSessionAttachPayload: { v: 2, encryptionMode: 'plain' },
      })).resolves.toEqual({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
        errorMessage: 'This session has preserved terminal topology that is unreadable or legacy. Repair or migrate that topology before trying Resume again.',
      });
      expect(spawnHappyCLI).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const reattachModule = await import('./sessions/reattachFromMarkers');
      vi.mocked(reattachModule.reattachTrackedSessionsFromMarkers).mockResolvedValue({
        orphanedDeadDaemonSessions: [],
        connectedServiceRestartIntents: [],
      });
      stopSessionMocks.stopSession.mockResolvedValue({ status: 'stopped' });
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('waits for an unresponsive predecessor to exit before spawning the explicit resume successor', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    sessionRunnerActivityBoundaryMocks.readProcessRunState
      .mockResolvedValueOnce('servable')
      .mockResolvedValue('dead');
    vi.mocked(callSessionRpc).mockRejectedValueOnce(new Error('runner control RPC unavailable'));
    pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
      ok: true,
      sessionId: 'sess_stale_runner',
      rawSession: {
        id: 'sess_stale_runner',
        active: true,
        encryptionMode: 'plain',
      },
      mode: 'plain',
      ctx: pendingMaterializationRpcMocks.ctx,
    });

    try {
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      const trackedSessionCapture: {
        current: Map<number, {
          pid: number;
          happySessionId?: string;
          startedBy?: string;
          spawnOptions?: Record<string, unknown>;
          vendorResumeId?: string;
          stopRequestedAtMs?: number;
        }> | null;
      } = { current: null };
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
        trackedSessionCapture.current = pidToTrackedSession as typeof trackedSessionCapture.current;
        return vi.fn();
      });

      const { startDaemon } = await import('./startDaemon');
      const run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        const { logger } = await import('@/ui/logger');
        throw new Error(`Expected spawnSession to be registered; daemon debug=${JSON.stringify(vi.mocked(logger.debug).mock.calls.slice(-3))}`);
      }
      if (!trackedSessionCapture.current) {
        throw new Error('Expected tracked session map from webhook wiring');
      }
      trackedSessionCapture.current.set(12345, {
        pid: 12345,
        happySessionId: 'sess_stale_runner',
        startedBy: 'daemon',
        spawnOptions: {
          directory: '/tmp',
          backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
          existingSessionId: 'sess_stale_runner',
        },
      });

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_stale_runner',
        token: 'token-from-spawn-options',
        codexBackendMode: 'appServer',
      });

      expect(result).toMatchObject({ type: 'success' });
      expect(vi.mocked(callSessionRpc).mock.calls[0]?.[0]).toEqual(expect.objectContaining({
        method: 'sess_stale_runner:session.pendingQueue.wakeCapability.v1.get',
      }));
      // The daemon never overlaps runners: it only replaces the predecessor after process
      // inspection proves that the unresponsive runner exited.
      expect(stopSessionMocks.stopSession).not.toHaveBeenCalled();
      expect(spawnHappyCLI).toHaveBeenCalledOnce();
      expect(sessionRunnerActivityBoundaryMocks.readProcessRunState.mock.calls
        .filter(([pid]) => pid === 12345)).toHaveLength(2);

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(() => vi.fn());
      vi.mocked(callSessionRpc).mockReset();
      vi.mocked(callSessionRpc).mockResolvedValue({
        ok: true,
        didMaterialize: false,
        result: { type: 'no_pending' },
      });
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('refuses resume without launch or marker effects when the second probe reports termination', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const sessionId = 'sess_resume_turns_terminating';
    sessionRunnerActivityBoundaryMocks.readProcessRunState.mockResolvedValue('servable');
    sessionRunnerActivityBoundaryMocks.readSessionRunnerLockStatus.mockImplementation(async (params) => (
      params.sessionId === sessionId
        ? { ok: true, lock: { sessionId, pid: 8123, acquiredAtMs: 1 } }
        : { ok: false, reason: 'not_found' }
    ));
    let capabilityProbes = 0;
    vi.mocked(callSessionRpc).mockImplementation(async (params) => {
      if (params.method === `${sessionId}:session.pendingQueue.wakeCapability.v1.get`) {
        capabilityProbes += 1;
        // Drive the real Resume decision owner from adopt to wait_for_exit.
        return capabilityProbes === 1
          ? { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' }
          : { ok: false, error: 'pending_materialization_wake_unavailable', errorCode: 'runtime_terminating' };
      }
      return { ok: true, result: 'wake_published' };
    });
    pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
      ok: true,
      sessionId,
      rawSession: { id: sessionId, active: true, encryptionMode: 'plain' },
      mode: 'plain',
      ctx: pendingMaterializationRpcMocks.ctx,
    });
    vi.mocked(waitForSessionWebhook).mockResolvedValueOnce({ type: 'success', sessionId });

    let run: Promise<void> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      const spawnSession = await waitForSpawnSessionRegistration();
      const respawnManager = sessionRespawnManagerCapture.instances.at(-1);
      expect(respawnManager).toBeDefined();
      sessionRegistryCapture.writeSessionMarker.mockClear();
      respawnManager?.clearStopRequested.mockClear();

      const result = await spawnSession({
        directory: tmpdir(),
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: sessionId,
        token: 'token-from-spawn-options',
        codexBackendMode: 'appServer',
      });

      expect(capabilityProbes).toBeGreaterThanOrEqual(2);
      expect.soft(spawnHappyCLI).not.toHaveBeenCalled();
      expect.soft(spawnChildProcess).not.toHaveBeenCalled();
      expect.soft(sessionRegistryCapture.writeSessionMarker).not.toHaveBeenCalled();
      expect.soft(respawnManager?.clearStopRequested).not.toHaveBeenCalled();
      expect.soft(result).toEqual({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
        errorMessage: 'The previous session runtime is still shutting down. Retry resume after it exits.',
      });
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      exitSpy.mockRestore();
    }
  });

  it('waits for a terminating predecessor to exit before spawning the explicit resume successor', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let predecessorTerminationObserved = false;
    sessionRunnerActivityBoundaryMocks.readProcessRunState.mockImplementation(async () => (
      predecessorTerminationObserved ? 'dead' : 'servable'
    ));
    vi.mocked(callSessionRpc).mockImplementationOnce(async () => {
      predecessorTerminationObserved = true;
      return {
        ok: false,
        error: 'pending_materialization_wake_unavailable',
        errorCode: 'runtime_terminating',
      };
    });
    pendingMaterializationRpcMocks.resolveSessionTransportContext.mockResolvedValue({
      ok: true,
      sessionId: 'sess_terminating_predecessor',
      rawSession: {
        id: 'sess_terminating_predecessor',
        active: true,
        encryptionMode: 'plain',
      },
      mode: 'plain',
      ctx: pendingMaterializationRpcMocks.ctx,
    });
    vi.mocked(waitForSessionWebhook).mockImplementationOnce((params) => completeReportedSession(params, 'sess_terminating_predecessor'));

    let run: Promise<void> | null = null;
    try {
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      const trackedSessionCapture: { current: Map<number, any> | null } = { current: null };
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(({ pidToTrackedSession }) => {
        trackedSessionCapture.current = pidToTrackedSession;
        return vi.fn();
      });
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && (!spawnSession || !trackedSessionCapture.current); attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) throw new Error('Expected spawnSession to be registered');
      if (!trackedSessionCapture.current) throw new Error('Expected tracked session map to be registered');
      trackedSessionCapture.current.set(8123, {
        pid: 8123,
        startedBy: 'daemon',
        happySessionId: 'sess_terminating_predecessor',
      });

      const resumeResult = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_terminating_predecessor',
        token: 'token-from-spawn-options',
        codexBackendMode: 'appServer',
      });
      expect(predecessorTerminationObserved).toBe(true);
      expect(callSessionRpc).toHaveBeenNthCalledWith(1, expect.objectContaining({
        method: 'sess_terminating_predecessor:session.pendingQueue.wakeCapability.v1.get',
      }));
      expect(resumeResult).toEqual({
        type: 'success',
        sessionId: 'sess_terminating_predecessor',
        runnerAcceptance: 'newly_accepted',
      });
      await vi.waitFor(() => expect(callSessionRpc).toHaveBeenCalledWith(expect.objectContaining({
        method: 'sess_terminating_predecessor:session.pendingQueue.wake.v1',
        request: { protocolVersion: 1 },
      })));
      expect(callSessionRpc).toHaveBeenCalledTimes(3);

      expect(sessionRunnerActivityBoundaryMocks.readSessionRunnerLockStatus).toHaveBeenCalledOnce();
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      harness.requestShutdown('happier-cli');
      await run;
      run = null;
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      const onHappySessionWebhookModule = await import('./sessions/onHappySessionWebhook');
      vi.mocked(onHappySessionWebhookModule.createOnHappySessionWebhook).mockImplementation(() => vi.fn());
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('repairs a missing materialization identity before resuming an existing Claude connected-service session', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    vi.mocked(resolveConnectedServiceSwitchContinuity).mockResolvedValueOnce({
      mode: 'unsupported',
      reason: 'provider_session_state_unavailable_for_resume',
    });

    const storedSession = createSessionRecordFixture({
      id: 'sess_claude_repair',
      encryptionMode: 'plain',
      metadata: JSON.stringify({
        flavor: 'claude',
        claudeSessionId: 'vendor-claude-repair',
        path: '/tmp',
        connectedServices: {
          v: 1,
          bindingsByServiceId: {
            anthropic: {
              source: 'connected',
              selection: 'profile',
              profileId: 'profile-claude-repair',
            },
          },
        },
        connectedServicesUpdatedAt: 300,
      }),
      dataEncryptionKey: null,
    });
    vi.mocked(fetchSessionByIdCompat).mockImplementation(async ({ sessionId }) => (
      sessionId === 'sess_claude_repair'
        ? storedSession
        : createSessionRecordFixture({
            id: 'sess_plain',
            encryptionMode: 'plain',
            metadata: JSON.stringify({ flavor: 'codex', codexSessionId: 'vendor-plain-1', path: '/tmp' }),
            dataEncryptionKey: null,
          })
    ));
    vi.mocked(waitForSessionWebhook).mockImplementationOnce((params) => completeReportedSession(params, 'sess_claude_repair'));

    let run: Promise<unknown> | null = null;
    let shutdownRequested = false;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      const spawnSession = await waitForSpawnSessionRegistration();

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: 'sess_claude_repair',
        token: 'token-from-spawn-options',
      });

      expect(resolveConnectedServiceSwitchContinuity).not.toHaveBeenCalled();
      expect(updateSessionMetadataWithRetryMock).toHaveBeenCalledWith(expect.objectContaining({
        sessionId: 'sess_claude_repair',
      }));
      expect(resolveConnectedServiceAuthForSpawnMock).toHaveBeenCalled();
      expect(result).toEqual({
        type: 'success',
        sessionId: 'sess_claude_repair',
        runnerAcceptance: 'newly_accepted',
      });
      expect(resolveConnectedServiceAuthForSpawnMock).toHaveBeenCalledWith(expect.objectContaining({
        sessionId: 'sess_claude_repair',
        connectedServiceMaterializationIdentityV1: expect.objectContaining({ v: 1 }),
      }));
      const authCall = (resolveConnectedServiceAuthForSpawnMock.mock.calls as unknown as ReadonlyArray<readonly [unknown]>).at(0);
      const authInput = authCall?.[0] as {
        materializationKey?: unknown;
        connectedServiceMaterializationIdentityV1?: { id?: string };
      } | undefined;
      expect(authInput?.materializationKey).toBe(authInput?.connectedServiceMaterializationIdentityV1?.id);
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);

      shutdownRequested = true;
      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (!shutdownRequested) {
        harness.requestShutdown('happier-cli');
        await run?.catch(() => {});
      }
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('fails closed when resuming an existing connected-service session without identity or provider resume state', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';

    vi.mocked(fetchSessionByIdCompat).mockResolvedValueOnce(
      createSessionRecordFixture({
        id: 'sess_missing_identity_no_resume',
        encryptionMode: 'plain',
        metadata: JSON.stringify({
          flavor: 'codex',
          path: '/tmp',
          connectedServices: {
            v: 1,
            bindingsByServiceId: {
              'openai-codex': {
                source: 'connected',
                selection: 'group',
                groupId: 'happier',
                profileId: 'codex1',
              },
            },
          },
          connectedServicesUpdatedAt: 300,
        }),
        dataEncryptionKey: null,
      }),
    );

    let run: Promise<unknown> | null = null;
    let shutdownRequested = false;
    try {
      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 10 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_missing_identity_no_resume',
        token: 'token-from-spawn-options',
      });

      expect(result).toMatchObject({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.SPAWN_VALIDATION_FAILED,
        errorMessage: 'connected_service_materialization_identity_missing',
      });
      expect(isConnectedServiceUxDiagnosticSpawnErrorDetail(result.errorDetail)).toBe(true);
      if (!isConnectedServiceUxDiagnosticSpawnErrorDetail(result.errorDetail)) {
        throw new Error('expected connected-service diagnostic spawn detail');
      }
      expect(result.errorDetail.uxDiagnostic.code).toBe('connected_service_materialization_identity_missing');
      expect(result.errorDetail.uxDiagnostic.failurePhase).toBe('materialization');
      expect(resolveConnectedServiceSwitchContinuity).not.toHaveBeenCalled();
      expect(updateSessionMetadataWithRetryMock).not.toHaveBeenCalledWith(expect.objectContaining({
        sessionId: 'sess_missing_identity_no_resume',
      }));
      expect(resolveConnectedServiceAuthForSpawnMock).not.toHaveBeenCalled();
      expect(spawnHappyCLI).not.toHaveBeenCalled();

      shutdownRequested = true;
      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (!shutdownRequested) {
        harness.requestShutdown('happier-cli');
        await run?.catch(() => {});
      }
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('publishes one idempotent pending queue wake through the guarded live session RPC after fresh attach', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';

    const guardedRpcMock = vi.mocked(callSessionRpc);
    guardedRpcMock
      .mockResolvedValueOnce({ ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' })
      .mockResolvedValueOnce({ ok: true, result: 'wake_published' });

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; attempt < 20 && !spawnSession; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_plain',
        token: 'token-from-spawn-options',
        codexBackendMode: 'appServer',
      });

      expect(result).toMatchObject({ type: 'success', sessionId: 'sess_plain' });
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);

      // The advisory wake is asynchronous; prove the guarded RPC actually completed.
      await vi.waitFor(() => expect(guardedRpcMock).toHaveBeenCalledTimes(2));
      expect(guardedRpcMock.mock.calls[0]?.[0]).toEqual({
        token: 'token-daemon',
        sessionId: 'sess_plain',
        mode: 'plain',
        ctx: pendingMaterializationRpcMocks.ctx,
        method: 'sess_plain:session.pendingQueue.wakeCapability.v1.get',
        request: {},
      });
      expect(guardedRpcMock.mock.calls[1]?.[0]).toEqual(expect.objectContaining({
        method: 'sess_plain:session.pendingQueue.wake.v1',
        request: { protocolVersion: 1 },
      }));
      expect(materializeNextPendingQueueV2MessageViaHttp).not.toHaveBeenCalled();

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      guardedRpcMock.mockReset();
      guardedRpcMock.mockResolvedValue({
        ok: true,
        didMaterialize: false,
        result: { type: 'no_pending' },
      });
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('does not arm a daemon materialization retry timer after the one-shot attach wake', async () => {
    vi.useFakeTimers();
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    vi.mocked(callSessionRpc).mockImplementation(async (raw?: unknown) =>
      (raw as { method?: string } | undefined)?.method?.endsWith('wakeCapability.v1.get') === true
        ? { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' }
        : { ok: true, result: 'wake_published' });

    let run: Promise<void> | null = null;
    try {
      const { startDaemon } = await import('./startDaemon');

      run = startDaemon();
      // Registration is an event at the mocked control-server boundary. Fake
      // timer turns do not bound the real marker I/O that startup awaits.
      const spawnSession = await Promise.race([
        harness.waitForSpawnSessionRegistration(),
        run.then(() => { throw new Error('Daemon exited before spawnSession registration'); }),
      ]);

      const resultPromise = spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_plain',
        token: 'token-from-spawn-options',
        codexBackendMode: 'appServer',
      });
      await vi.advanceTimersByTimeAsync(0);
      await expect(resultPromise).resolves.toMatchObject({ type: 'success', sessionId: 'sess_plain' });

      await vi.waitFor(() => expect(callSessionRpc).toHaveBeenCalledTimes(2));
      const timerCountAfterWake = vi.getTimerCount();

      harness.requestShutdown('happier-cli');
      await vi.advanceTimersByTimeAsync(0);
      await run;
      run = null;

      await vi.advanceTimersByTimeAsync(60_000);
      expect(callSessionRpc).toHaveBeenCalledTimes(2);
      expect(vi.getTimerCount()).toBeLessThanOrEqual(timerCountAfterWake);
    } finally {
      try {
        if (run) {
          harness.requestShutdown('happier-cli');
          await vi.advanceTimersByTimeAsync(0);
          await run;
        }
      } finally {
        vi.useRealTimers();
        if (refreshEnvOriginal === undefined) {
          delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
        } else {
          process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
        }
        await restoreDaemonExitBoundary(exitSpy);
      }
    }
  });

  it('normalizes ~/ session directories before spawning the child runner and seeding requested-directory env', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    const homeOriginal = process.env.HOME;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    process.env.HOME = '/Users/tester';

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      const spawnSession = await waitForSpawnSessionRegistration();

      await spawnSession({
        directory: '~/Documents',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        token: 't',
        codexBackendMode: 'acp',
      });

      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      const firstCall = spawnHappyCLI.mock.calls[0];
      if (!firstCall) {
        throw new Error('Expected spawnHappyCLI to be called');
      }
      const opts = firstCall[1] as { cwd?: string; env?: NodeJS.ProcessEnv } | undefined;
      expect(opts?.cwd).toBe('/Users/tester/Documents');
      expect(opts?.env?.HAPPIER_SESSION_REQUESTED_DIRECTORY).toBe('/Users/tester/Documents');

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      if (homeOriginal === undefined) {
        delete process.env.HOME;
      } else {
        process.env.HOME = homeOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('allows macOS background-service spawns targeting Documents', async () => {
    if (!ORIGINAL_PLATFORM_DESCRIPTOR) {
      throw new Error('Expected process.platform to be configurable for this test');
    }
    Object.defineProperty(process, 'platform', { ...ORIGINAL_PLATFORM_DESCRIPTOR, value: 'darwin' });

    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    const startupSourceOriginal = process.env.HAPPIER_DAEMON_STARTUP_SOURCE;
    const homeOriginal = process.env.HOME;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    process.env.HAPPIER_DAEMON_STARTUP_SOURCE = 'background-service';
    process.env.HOME = '/Users/tester';

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      const spawnSession = await waitForSpawnSessionRegistration();

      const result = await spawnSession({
        directory: '~/Documents/project',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        token: 't',
        codexBackendMode: 'acp',
      });

      expect(result).toEqual({
        type: 'success',
        runnerAcceptance: 'newly_accepted',
        spawnNonce: expect.stringMatching(/^[0-9a-f-]{36}$/i),
        sessionIdStatus: 'pending',
      });
      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      const firstCall = spawnHappyCLI.mock.calls[0];
      if (!firstCall) {
        throw new Error('Expected spawnHappyCLI to be called');
      }
      const opts = firstCall[1] as { cwd?: string } | undefined;
      expect(opts?.cwd).toBe('/Users/tester/Documents/project');

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      if (startupSourceOriginal === undefined) {
        delete process.env.HAPPIER_DAEMON_STARTUP_SOURCE;
      } else {
        process.env.HAPPIER_DAEMON_STARTUP_SOURCE = startupSourceOriginal;
      }
      if (homeOriginal === undefined) {
        delete process.env.HOME;
      } else {
        process.env.HOME = homeOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('waits for webhook proof instead of passing an existing session id shortcut for attach spawns', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';

    const waitForSessionWebhookMock = vi.mocked(waitForSessionWebhook);
    waitForSessionWebhookMock.mockImplementationOnce(completeReportedSession);

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      const spawnSession = await waitForSpawnSessionRegistration();

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_plain',
        token: 't',
        codexBackendMode: 'acp',
      });

      expect(result).toEqual({
        type: 'success',
        sessionId: 'sess_plain',
        runnerAcceptance: 'newly_accepted',
      });
      expect(waitForSessionWebhookMock).toHaveBeenCalledTimes(1);
      const firstCall = waitForSessionWebhookMock.mock.calls[0]?.[0];
      expect(firstCall).not.toHaveProperty('resolveExistingSessionId');

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      waitForSessionWebhookMock.mockReset();
      waitForSessionWebhookMock.mockImplementation(completeReportedSession);
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('derives the exact configured ACP resume identity while attaching an existing session', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    vi.mocked(fetchSessionByIdCompat).mockResolvedValueOnce(createSessionRecordFixture({
      id: 'sess_plain',
      encryptionMode: 'plain',
      metadata: JSON.stringify({
        flavor: 'acp:custom-kiro',
        acpConfiguredBackendV1: { v: 1, updatedAt: 1, backendId: 'custom-kiro', title: 'Custom Kiro' },
        customAcpSessionId: 'provider-session-1',
        path: '/tmp',
      }),
      dataEncryptionKey: null,
    }));

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      const spawnSession = await waitForSpawnSessionRegistration();
      setConfiguredAcpCatalogForTest(true);

      await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'configuredAcpBackend', backendId: 'custom-kiro' },
        existingSessionId: 'sess_plain',
        token: 't',
      });

      expect(spawnHappyCLI).toHaveBeenCalledTimes(1);
      const firstCall = spawnHappyCLI.mock.calls[0];
      if (!firstCall) {
        throw new Error('Expected spawnHappyCLI to be called');
      }
      const argv = firstCall[0];
      expect(argv[0]).toBe('acp-catalog');
      expect(argv).toEqual(expect.arrayContaining(['--backend', 'custom-kiro']));
      expect(argv).toEqual(expect.arrayContaining(['--existing-session', 'sess_plain']));
      expect(argv).toEqual(expect.arrayContaining(['--resume', 'provider-session-1']));

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      spawnHappyCLI.mockClear();
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('routes an explicit load-capable configured ACP resume through the acp-catalog command', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';

    try {
      const { startDaemon } = await import('./startDaemon');
      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));
      const spawnSession = await waitForSpawnSessionRegistration();
      setConfiguredAcpCatalogForTest(true);

      await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'configuredAcpBackend', backendId: 'custom-kiro' },
        resume: 'configured-session-1',
        token: 't',
      });

      const argv = spawnHappyCLI.mock.calls[0]?.[0];
      expect(argv).toEqual(expect.arrayContaining([
        'acp-catalog',
        '--backend', 'custom-kiro',
        '--resume', 'configured-session-1',
      ]));

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      spawnHappyCLI.mockClear();
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('rejects configured ACP resume when the current catalog declares static load unsupported', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    try {
      const { startDaemon } = await import('./startDaemon');
      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));
      const spawnSession = await waitForSpawnSessionRegistration();
      setConfiguredAcpCatalogForTest(false);

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'configuredAcpBackend', backendId: 'custom-kiro' },
        resume: 'configured-session-1',
        token: 't',
      });

      expect(result).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.RESUME_NOT_SUPPORTED });
      expect(spawnHappyCLI).not.toHaveBeenCalled();
      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('rejects configured ACP resume when the exact configured target is disabled', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    try {
      const { startDaemon } = await import('./startDaemon');
      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));
      const spawnSession = await waitForSpawnSessionRegistration();
      setConfiguredAcpCatalogForTest(true, false);

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'configuredAcpBackend', backendId: 'custom-kiro' },
        resume: 'configured-session-1',
        token: 't',
      });

      expect(result).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.BACKEND_DISABLED });
      expect(spawnHappyCLI).not.toHaveBeenCalled();
      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('refuses to relaunch an inactive existing session whose built-in backend is disabled', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    try {
      const { startDaemon } = await import('./startDaemon');
      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));
      const spawnSession = await waitForSpawnSessionRegistration();
      setActiveAccountSettingsSnapshot({
        source: 'network', settingsVersion: Date.now(), loadedAtMs: Date.now(), settingsSecretsReadKeys: [],
        settings: accountSettingsParse({ backendEnabledByTargetKey: { 'agent:codex': false } }),
      });

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_plain',
        token: 't',
      });

      expect(result).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.BACKEND_DISABLED });
      expect(spawnHappyCLI).not.toHaveBeenCalled();
      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('refuses a disabled Claude resume before endpoint recovery can retire its terminal attachment', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    const { configuration } = await import('@/configuration');
    const originalHome = configuration.happyHomeDir;
    const fixtureHome = await mkdtemp(join(tmpdir(), 'happier-disabled-claude-recovery-'));
    Object.defineProperty(configuration, 'happyHomeDir', { value: fixtureHome });
    const attachments = await vi.importActual<typeof import('@/terminal/attachment/terminalAttachmentInfo')>('@/terminal/attachment/terminalAttachmentInfo');
    const sessionId = 'sess_disabled_claude_recovery';
    const attachmentId = 'attachment-disabled-claude' as NonNullable<
      import('@/integrations/terminalHost/_types').TerminalHostHandle['attachmentId']
    >;
    let run: Promise<void> | null = null;
    try {
      await attachments.writeTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId, attachmentId,
        handle: {
          attachmentId, kind: 'zellij', sessionName: 'disabled-claude-zellij', paneId: 'terminal_2',
          socketDir: '/tmp/disabled-claude-zellij',
          attachMetadata: { attachStrategy: 'terminal_host', topology: 'shared', locality: 'same_machine', liveProbe: 'required' },
        },
        terminal: { mode: 'zellij', zellij: { sessionName: 'disabled-claude-zellij', paneId: 'terminal_2', socketDirV1: '/tmp/disabled-claude-zellij' } } });
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockImplementation(attachments.readTerminalAttachmentInfo);
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockImplementation(attachments.removeTerminalAttachmentInfo);
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockResolvedValue({ paneAlive: false, paneDead: true, observedAt: 1 });
      const hosts = await import('@/integrations/terminalHost/defaultRegistry');
      const adapters = await hosts.createDefaultTerminalHostRegistry();
      vi.spyOn(adapters.zellij!, 'evaluateLiveness').mockImplementation(claudeEndpointRecoveryBoundaryMocks.evaluateLiveness);
      vi.spyOn(adapters.zellij!, 'dispose').mockImplementation(claudeEndpointRecoveryBoundaryMocks.dispose);
      vi.spyOn(hosts, 'createDefaultTerminalHostRegistry').mockResolvedValue(adapters);

      const { startDaemon } = await import('./startDaemon');
      run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));
      const spawnSession = await waitForSpawnSessionRegistration();
      setActiveAccountSettingsSnapshot({
        source: 'network', settingsVersion: Date.now(), loadedAtMs: Date.now(), settingsSecretsReadKeys: [],
        settings: accountSettingsParse({ backendEnabledByTargetKey: { 'agent:claude': false } }),
      });

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        existingSessionId: sessionId,
        token: 't',
      });

      expect(result).toMatchObject({ type: 'error', errorCode: SPAWN_SESSION_ERROR_CODES.BACKEND_DISABLED });
      expect(spawnHappyCLI).not.toHaveBeenCalled();
      expect(claudeEndpointRecoveryBoundaryMocks.dispose).not.toHaveBeenCalled();
      await expect(attachments.readTerminalAttachmentInfo({ happyHomeDir: fixtureHome, sessionId }))
        .resolves.toMatchObject({ attachmentId });
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      else process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.readTerminalAttachmentInfo.mockResolvedValue(null);
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockReset();
      claudeEndpointRecoveryBoundaryMocks.removeTerminalAttachmentInfo.mockResolvedValue(false);
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockReset();
      claudeEndpointRecoveryBoundaryMocks.evaluateLiveness.mockResolvedValue({ paneAlive: true, observedAt: 1 });
      claudeEndpointRecoveryBoundaryMocks.dispose.mockClear();
      Object.defineProperty(configuration, 'happyHomeDir', { value: originalHome });
      await rm(fixtureHome, { recursive: true, force: true });
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('returns INVALID_REQUEST when the existing session cannot be fetched for resume', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    vi.mocked(fetchSessionByIdCompat).mockResolvedValueOnce(null);

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      const spawnSession = await waitForSpawnSessionRegistration();

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_missing',
        token: 't',
        codexBackendMode: 'acp',
      });

      expect(result).toEqual({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.INVALID_REQUEST,
        errorMessage: 'Existing session not found or access denied for resume.',
      });

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('returns UNEXPECTED when fetching the existing session fails before resume attach', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    vi.mocked(fetchSessionByIdCompat).mockRejectedValueOnce(new Error('fetch exploded'));

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      const spawnSession = await waitForSpawnSessionRegistration();

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_fetch_error',
        token: 't',
        codexBackendMode: 'acp',
      });

      expect(result).toEqual({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
        errorMessage: 'Failed to fetch existing session for resume.',
      });

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('returns not_authenticated when fetching the existing session fails with stale auth before resume attach', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    vi.mocked(fetchSessionByIdCompat).mockRejectedValueOnce(
      createHttpStatusError(401, 'Unauthorized (401)', 'not_authenticated'),
    );

    try {
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      const spawnSession = await waitForSpawnSessionRegistration();

      const result = await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_stale_auth',
        token: 't',
        codexBackendMode: 'acp',
      });

      expect(result).toEqual({
        type: 'error',
        errorCode: SPAWN_SESSION_ERROR_CODES.UNEXPECTED,
        errorMessage: 'not_authenticated',
      });

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('marks control routes as shutting down once beforeShutdown quiesces quota producers', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    delete process.env.HAPPIER_DAEMON_STARTUP_SOURCE;
    delete process.env.HAPPIER_DAEMON_WAIT_FOR_AUTH;

    try {
      vi.resetModules();
      const persistence = await import('@/persistence');
      vi.mocked(persistence.readCredentials).mockResolvedValue({
        token: 'token_1',
        encryption: { type: 'legacy', secret: new Uint8Array(32).fill(7) },
      });
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      for (let attempt = 0; !harness.getBeforeShutdown() && attempt < 200; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const beforeShutdown = harness.getBeforeShutdown();
      const isShuttingDown = harness.getIsShuttingDown();
      if (!beforeShutdown || !isShuttingDown) {
        throw new Error('Expected control server shutdown hooks to be registered');
      }

      expect(isShuttingDown()).toBe(false);
      await beforeShutdown();
      expect(isShuttingDown()).toBe(true);

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('defers shutdown completion until pending machine RPC requests settle', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    process.env.HAPPIER_DAEMON_DIAGNOSTIC_DISABLE_MACHINE_SYNC = 'false';
    process.env.HAPPIER_DAEMON_DIAGNOSTIC_DISABLE_AUTOMATION_WORKER = 'false';
    delete process.env.HAPPIER_DAEMON_STARTUP_SOURCE;
    delete process.env.HAPPIER_DAEMON_WAIT_FOR_AUTH;

    harness.apiMachine.setRPCHandlers.mockClear();
    harness.apiMachine.awaitPendingRpcRequests.mockClear();

    let resolvePendingRpc!: () => void;
    harness.apiMachine.awaitPendingRpcRequests.mockImplementationOnce(
      async () => await new Promise<void>((resolve) => {
        resolvePendingRpc = resolve;
      }),
    );

    try {
	      vi.resetModules();
	      const persistence = await import('@/persistence');
	      vi.mocked(persistence.readCredentials).mockResolvedValue({
	        token: 'token_1',
	        encryption: { type: 'legacy', secret: new Uint8Array(32).fill(7) },
	      });
	      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      for (let attempt = 0; harness.apiMachine.setRPCHandlers.mock.calls.length === 0 && attempt < 200; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const hasMachineSync = harness.apiMachine.setRPCHandlers.mock.calls.length > 0;

      for (let attempt = 0; !harness.getBeforeShutdown() && attempt < 200; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const resolvedBeforeShutdown = harness.getBeforeShutdown();
      if (!resolvedBeforeShutdown) throw new Error('Expected beforeShutdown to be registered');

      if (!hasMachineSync) {
        await resolvedBeforeShutdown();
        expect(harness.apiMachine.awaitPendingRpcRequests).toHaveBeenCalledTimes(0);
        harness.requestShutdown('happier-cli');
        await run;
        return;
      }

      expect(harness.apiMachine.recoverDaemonTerminalSessionMutationJournals).toHaveBeenCalledTimes(1);

      let settled = false;
      const waitForBeforeShutdown = resolvedBeforeShutdown().then(() => {
        settled = true;
      });

      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(harness.apiMachine.awaitPendingRpcRequests).toHaveBeenCalledTimes(1);
      expect(settled).toBe(false);

      resolvePendingRpc();
      await waitForBeforeShutdown;

      expect(settled).toBe(true);

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      const persistence = await import('@/persistence');
      vi.mocked(persistence.readCredentials).mockResolvedValue(null);
      harness.apiMachine.awaitPendingRpcRequests.mockReset();
      harness.apiMachine.awaitPendingRpcRequests.mockImplementation(async () => {});
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('flushes daemon server work again after pending machine RPC requests settle', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    process.env.HAPPIER_DAEMON_DIAGNOSTIC_DISABLE_MACHINE_SYNC = 'false';
    process.env.HAPPIER_DAEMON_DIAGNOSTIC_DISABLE_AUTOMATION_WORKER = 'false';
    delete process.env.HAPPIER_DAEMON_STARTUP_SOURCE;
    delete process.env.HAPPIER_DAEMON_WAIT_FOR_AUTH;

    harness.apiMachine.setRPCHandlers.mockClear();
    harness.apiMachine.awaitPendingRpcRequests.mockClear();

    let resolvePendingRpc!: () => void;
    harness.apiMachine.awaitPendingRpcRequests.mockImplementationOnce(
      async () => await new Promise<void>((resolve) => {
        resolvePendingRpc = resolve;
      }),
    );

    const serverWorkScheduler = {
      enqueue: vi.fn(async () => ({ status: 'written' as const })),
      flushAll: vi.fn(async () => ({ timedOut: false })),
      recordEvent: vi.fn(),
      getSnapshot: vi.fn(() => ({
        pendingKeyCount: 0,
        pendingPayloadBytes: 0,
        purposes: {},
        keys: {},
      })),
    };

    try {
      vi.resetModules();
      vi.doMock('./serverWork', async (importOriginal) => {
        const actual = await importOriginal<typeof import('./serverWork')>();
        return {
          ...actual,
          createDaemonServerWorkScheduler: vi.fn(() => serverWorkScheduler),
        };
      });
      const persistence = await import('@/persistence');
      vi.mocked(persistence.readCredentials).mockResolvedValue({
        token: 'token_1',
        encryption: { type: 'legacy', secret: new Uint8Array(32).fill(7) },
      });
      const { startDaemon } = await import('./startDaemon');

      const run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      for (let attempt = 0; harness.apiMachine.setRPCHandlers.mock.calls.length === 0 && attempt < 200; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const hasMachineSync = harness.apiMachine.setRPCHandlers.mock.calls.length > 0;

      for (let attempt = 0; !harness.getBeforeShutdown() && attempt < 200; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const resolvedBeforeShutdown = harness.getBeforeShutdown();
      if (!resolvedBeforeShutdown) throw new Error('Expected beforeShutdown to be registered');

      if (!hasMachineSync) {
        await resolvedBeforeShutdown();
        expect(serverWorkScheduler.flushAll).toHaveBeenCalledTimes(1);
        harness.requestShutdown('happier-cli');
        await run;
        return;
      }

      let settled = false;
      const waitForBeforeShutdown = resolvedBeforeShutdown().then(() => {
        settled = true;
      });

      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(harness.apiMachine.awaitPendingRpcRequests).toHaveBeenCalledTimes(1);
      expect(serverWorkScheduler.flushAll).toHaveBeenCalledTimes(1);
      expect(settled).toBe(false);

      resolvePendingRpc();
      await waitForBeforeShutdown;

      expect(settled).toBe(true);
      expect(serverWorkScheduler.flushAll).toHaveBeenCalledTimes(2);

      harness.requestShutdown('happier-cli');
      await run;
    } finally {
      vi.doUnmock('./serverWork');
      const persistence = await import('@/persistence');
      vi.mocked(persistence.readCredentials).mockResolvedValue(null);
      harness.apiMachine.awaitPendingRpcRequests.mockReset();
      harness.apiMachine.awaitPendingRpcRequests.mockImplementation(async () => {});
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('uses the visible Windows console spawner when the resolved launch mode is console', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;
    const immutableEntrypoint = '/runtime/.runner-snapshots/0123456789abcdef/index.mjs';
    const runtimeDecision: HappyCliSubprocessRuntimeDecision = {
      runtime: 'node',
      argvPrefix: ['--no-warnings', '--no-deprecation', immutableEntrypoint],
      env: { HAPPIER_TEST_ADMITTED_CLOSURE: '0123456789abcdef' },
    };
    resolveHappyCliSubprocessRuntimeDecision.mockReturnValue(runtimeDecision);

    try {
      const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
      const { resolveWindowsRemoteSessionConsoleMode } = await import('./platform/windows/windowsSessionConsoleMode');
      const { startHappySessionInVisibleWindowsConsole } = await import('./platform/windows/spawnHappyCliVisibleConsole');
      const { startDaemon } = await import('./startDaemon');

      vi.mocked(buildHappyCliSubprocessLaunchSpec).mockImplementation((args, options) => ({
        runtime: 'node',
        filePath: 'node',
        args: [...(options?.runtimeDecision?.argvPrefix ?? ['/mutable/source/index.ts']), ...args],
        env: options?.runtimeDecision?.env ? { ...options.runtimeDecision.env } : undefined,
      }));
      vi.mocked(startHappySessionInVisibleWindowsConsole).mockClear();
      vi.mocked(resolveWindowsRemoteSessionConsoleMode).mockReturnValue('console');

      run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; !spawnSession && attempt < 100; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 10));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_plain',
        token: 't',
        codexBackendMode: 'acp',
        windowsRemoteSessionConsole: 'visible',
      });

      expect(startHappySessionInVisibleWindowsConsole).toHaveBeenCalledWith(expect.objectContaining({
        filePath: 'node',
        args: expect.arrayContaining([immutableEntrypoint, 'codex', '--happy-starting-mode', 'remote']),
        workingDirectory: '/tmp',
        env: expect.objectContaining({ HAPPIER_TEST_ADMITTED_CLOSURE: '0123456789abcdef' }),
      }));
      const launchOptions = vi.mocked(buildHappyCliSubprocessLaunchSpec).mock.calls.at(-1)?.[1];
      expect(launchOptions).toEqual(expect.objectContaining({
        preferWindowsPackagedBinary: true,
        runtimeDecision,
      }));
      expect(launchOptions?.runtimeDecision).toBe(runtimeDecision);
      expect(resolveHappyCliSubprocessRuntimeDecision).toHaveBeenCalledTimes(1);
      expect(spawnHappyCLI).not.toHaveBeenCalled();
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  it('uses the same admitted immutable runner decision for the Windows Terminal adapter', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const refreshEnvOriginal = process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;
    const immutableEntrypoint = '/runtime/.runner-snapshots/fedcba9876543210/index.mjs';
    const runtimeDecision: HappyCliSubprocessRuntimeDecision = {
      runtime: 'node',
      argvPrefix: ['--no-warnings', '--no-deprecation', immutableEntrypoint],
      env: { HAPPIER_TEST_ADMITTED_CLOSURE: 'fedcba9876543210' },
    };
    resolveHappyCliSubprocessRuntimeDecision.mockReturnValue(runtimeDecision);

    try {
      const { buildHappyCliSubprocessLaunchSpec } = await import('@/utils/spawnHappyCLI');
      const { resolveWindowsRemoteSessionConsoleMode } = await import('./platform/windows/windowsSessionConsoleMode');
      const { startHappySessionInWindowsTerminal } = await import('./platform/windows/spawnHappyCliWindowsTerminal');
      const { startDaemon } = await import('./startDaemon');

      vi.mocked(buildHappyCliSubprocessLaunchSpec).mockImplementation((args, options) => ({
        runtime: 'node',
        filePath: 'node',
        args: [...(options?.runtimeDecision?.argvPrefix ?? ['/mutable/source/index.ts']), ...args],
        env: options?.runtimeDecision?.env ? { ...options.runtimeDecision.env } : undefined,
      }));
      vi.mocked(startHappySessionInWindowsTerminal).mockClear();
      vi.mocked(resolveWindowsRemoteSessionConsoleMode).mockReturnValue('windows_terminal');

      run = startDaemon();
      await new Promise((resolve) => setTimeout(resolve, 0));

      let spawnSession = harness.getSpawnSession();
      for (let attempt = 0; !spawnSession && attempt < 100; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 10));
        spawnSession = harness.getSpawnSession();
      }
      if (!spawnSession) {
        throw new Error('Expected spawnSession to be registered');
      }

      await spawnSession({
        directory: '/tmp',
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        existingSessionId: 'sess_plain',
        token: 't',
        codexBackendMode: 'acp',
        windowsRemoteSessionLaunchMode: 'windows_terminal',
      });

      expect(startHappySessionInWindowsTerminal).toHaveBeenCalledWith(expect.objectContaining({
        filePath: 'node',
        args: expect.arrayContaining([immutableEntrypoint, 'codex', '--happy-starting-mode', 'remote']),
        workingDirectory: '/tmp',
        env: expect.objectContaining({ HAPPIER_TEST_ADMITTED_CLOSURE: 'fedcba9876543210' }),
      }));
      const launchOptions = vi.mocked(buildHappyCliSubprocessLaunchSpec).mock.calls.at(-1)?.[1];
      expect(launchOptions).toEqual(expect.objectContaining({
        preferWindowsPackagedBinary: true,
        runtimeDecision,
      }));
      expect(launchOptions?.runtimeDecision).toBe(runtimeDecision);
      expect(resolveHappyCliSubprocessRuntimeDecision).toHaveBeenCalledTimes(1);
      expect(spawnHappyCLI).not.toHaveBeenCalled();
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run;
      }
      if (refreshEnvOriginal === undefined) {
        delete process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED;
      } else {
        process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = refreshEnvOriginal;
      }
      await restoreDaemonExitBoundary(exitSpy);
    }
  });

  // An existing session's connected-service source authority and materialization identity come only
  // from the daemon's own authenticated read of that session, whether or not the request carries a
  // pre-resolved attach payload. Real direct producer, spawn resolver and Claude materializer on
  // synthetic homes; the session read and process launch are the file's fixture substitutes.
  it.each([
    { label: 'ordinary continuation keeps source A under daemon B', supplied: false, otherIdentity: false, fresh: false },
    { label: 'pre-resolved attach payload continuation keeps source A under daemon B', supplied: true, otherIdentity: false, fresh: false },
    { label: 'pre-resolved attach payload cannot materialize under a different identity', supplied: true, otherIdentity: true, fresh: false },
    { label: 'ordinary different identity is normalized to the persisted one', supplied: false, otherIdentity: true, fresh: false },
    { label: 'a fresh daemon-B caller into source A\'s home conflicts', supplied: false, otherIdentity: false, fresh: true },
  ])('connected-service continuation authority: $label', async ({ supplied, otherIdentity, fresh }) => {
    const { CLAUDE_CODE_RECOMMENDED_OAUTH_SCOPE } = await import('@/backends/claude/connectedServices/nativeAuth/claudeCodeCredentialScopes');
    if (ORIGINAL_PLATFORM_DESCRIPTOR) Object.defineProperty(process, 'platform', ORIGINAL_PLATFORM_DESCRIPTOR);
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    const originalEnv = {
      HOME: process.env.HOME,
      CLAUDE_CONFIG_DIR: process.env.CLAUDE_CONFIG_DIR,
      REFRESH: process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED,
    };
    process.env.HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED = 'false';
    let run: Promise<void> | null = null;
    const root = await mkdtemp(join(tmpdir(), 'happier-continuation-authority-'));
    const { buildConnectedServiceCredentialRecord } = await import('@happier-dev/protocol');
    const { createConnectedServiceMaterializationIdentity } = await import('./connectedServices/materialize/createConnectedServiceMaterializationIdentity');
    const { resolveDirectConnectedServiceEnvironment } = await import('@/cli/connectedServices/resolveDirectConnectedServiceEnvironment');
    const resolver = await vi.importActual<typeof import('./connectedServices/resolveConnectedServiceAuthForSpawn')>('./connectedServices/resolveConnectedServiceAuthForSpawn');
    const { ApiClient } = await import('@/api/api');
    const identity = createConnectedServiceMaterializationIdentity();
    const requestedIdentity = otherIdentity ? createConnectedServiceMaterializationIdentity() : identity;
    const profileId = `p-${randomUUID()}`;
    const bindings = { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'profile', profileId } } } as const;
    const settings = accountSettingsParse({
      connectedServicesProviderStateSharingSettingsV1: { v: 1, defaults: { configMode: 'linked', stateMode: 'isolated' }, byAgentId: {} },
    });
    const sourceA = join(root, 'A');
    const sourceB = join(root, 'B');
    for (const [source, name] of [[sourceA, 'A'], [sourceB, 'B']] as const) {
      await mkdir(join(source, 'projects'), { recursive: true });
      await writeFile(join(source, 'settings.json'), JSON.stringify({ mcpServers: { [name]: { command: `/${name}` } } }));
    }
    let currentToken = 'before';
    const api = {
      machineSyncClient: () => harness.apiMachine,
      getAccountEncryptionMode: async () => 'plain',
      readConnectedServiceCredentialHealth: vi.fn(async () => ({ kind: 'found', status: 'connected', health: null })),
      getConnectedServiceCredentialPlain: vi.fn(async () => ({
        revisionSemantics: 'revisioned',
        credentialRevision: `csr_${'a'.repeat(22)}`,
        content: { t: 'plain', v: buildConnectedServiceCredentialRecord({
          now: Date.now(), serviceId: 'claude-subscription', profileId, kind: 'oauth', expiresAt: Date.now() + 3_600_000,
          oauth: { accessToken: currentToken, refreshToken: 'refresh', idToken: null, scope: CLAUDE_CODE_RECOMMENDED_OAUTH_SCOPE, tokenType: 'Bearer', providerAccountId: 'acct', providerEmail: null },
        }) },
      })),
      getConnectedServiceCredentialSealed: async () => null,
      updateConnectedServiceCredentialHealth: vi.fn(async () => {}),
    };
    vi.mocked(ApiClient.create).mockResolvedValue(api as any);
    resolveConnectedServiceAuthForSpawnMock.mockReset();
    const boundaries: Array<{ nativeSourceKind: string; identityId: string | undefined }> = [];
    resolveConnectedServiceAuthForSpawnMock.mockImplementation((async (input: any) => {
      boundaries.push({ nativeSourceKind: input.nativeSource?.kind, identityId: input.connectedServiceMaterializationIdentityV1?.id });
      return await resolver.resolveConnectedServiceAuthForSpawn(input);
    }) as any);
    setActiveAccountSettingsSnapshot({ source: 'network', settingsVersion: 1, loadedAtMs: Date.now(), settingsSecretsReadKeys: [], settings });
    vi.mocked(fetchSessionByIdCompat).mockClear();
    vi.mocked(fetchSessionByIdCompat).mockResolvedValue(createSessionRecordFixture({
      id: 'sess_plain', active: false, encryptionMode: 'plain', dataEncryptionKey: null,
      metadata: JSON.stringify({ flavor: 'claude', path: root, connectedServices: bindings, connectedServiceMaterializationIdentityV1: identity }),
    }));
    try {
      process.env.HOME = root;
      process.env.CLAUDE_CONFIG_DIR = sourceA;
      const direct = await resolveDirectConnectedServiceEnvironment({
        agentId: 'claude', directory: root, sessionId: 'sess_plain',
        credentials: { token: 'synthetic', encryption: { type: 'legacy', secret: new Uint8Array(32).fill(7) } },
        accountSettings: settings, connectedServices: bindings,
        sessionMetadata: { connectedServiceMaterializationIdentityV1: identity },
      });
      const producedHome = direct!.env.CLAUDE_CONFIG_DIR!;
      const before = await readFile(join(producedHome, '.credentials.json'), 'utf8');
      // Observe only the daemon's spawn resolution, not the direct production above.
      boundaries.length = 0;
      currentToken = 'after';
      // The different-identity cases keep the daemon on source A, so only identity qualification can refuse them.
      process.env.CLAUDE_CONFIG_DIR = otherIdentity ? sourceA : sourceB;
      run = daemonStartupOwner.startDaemon();
      const spawnSession = await harness.waitForSpawnSessionRegistration();
      const result = await spawnSession({
        directory: root,
        backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
        connectedServices: bindings,
        connectedServiceMaterializationIdentityV1: requestedIdentity,
        ...(!fresh ? { existingSessionId: 'sess_plain' } : {}),
        ...(supplied ? { existingSessionAttachPayload: { v: 2, encryptionMode: 'plain' } } : {}),
        token: 't',
      } as any);
      const after = await readFile(join(producedHome, '.credentials.json'), 'utf8');
      const homeSettings = JSON.parse(await readFile(join(producedHome, 'settings.json'), 'utf8'));
      if (fresh) {
        expect(result.type).toBe('error');
        expect(after).toBe(before);
        expect(boundaries.map((boundary) => boundary.nativeSourceKind)).toEqual(['new_caller']);
      } else {
        expect(result.type).toBe('success');
        expect(vi.mocked(fetchSessionByIdCompat).mock.calls.length).toBeGreaterThan(0);
        expect(boundaries.length).toBeGreaterThan(0);
        for (const boundary of boundaries) {
          expect(boundary).toEqual({ nativeSourceKind: 'session_continuation', identityId: identity.id });
        }
        expect(homeSettings.mcpServers).toEqual({ A: { command: '/A' } });
        expect(after).not.toBe(before);
      }
    } finally {
      if (run) {
        harness.requestShutdown('happier-cli');
        await run.catch(() => {});
      }
      for (const [key, value] of [['HOME', originalEnv.HOME], ['CLAUDE_CONFIG_DIR', originalEnv.CLAUDE_CONFIG_DIR], ['HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED', originalEnv.REFRESH]] as const) {
        if (value === undefined) delete process.env[key]; else process.env[key] = value;
      }
      await restoreDaemonExitBoundary(exitSpy);
      await rm(root, { recursive: true, force: true });
    }
  });

});


// Kept outside the spawn-resume describe: its Herdr Unix-socket fixture is unnecessary here.
describe('signal-free pending queue wake: daemon injection', () => {
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); harness.resetControlRefs(); archiveHttp.read = null; });
  it('uses the private archive/credential/transport owner and refuses mismatch, archived and shutdown states', async () => {
    const processBoundary = await import('node:child_process');
    vi.spyOn(processBoundary, 'execFileSync').mockImplementation(() => { throw new Error('unexpected native command'); });
    vi.spyOn(processBoundary, 'execFile').mockImplementation(() => { throw new Error('unexpected native command'); });
    vi.spyOn(process, 'kill').mockImplementation(() => { throw new Error('unexpected signal'); });
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('unexpected HTTP'));
    vi.mocked(psList).mockResolvedValue([]);
    processInstanceBoundaryMocks.readProcessInstanceFingerprintSync.mockReturnValue('fixture-daemon-generation');
    const herdr = await import('@/integrations/herdr/client');
    vi.mocked(herdr.createHerdrClient).mockImplementation(() => { throw new Error('unexpected Herdr access'); });
    const persistence = await import('@/persistence');
    expect(vi.isMockFunction(persistence.readCredentials)).toBe(true);
    expect(vi.isMockFunction(processBoundary.execFileSync)).toBe(true);
    expect(vi.isMockFunction(psList)).toBe(true);
    const control = await import('./controlServer');
    const controlMock = vi.mocked(control.startDaemonControlServer); controlMock.mockClear();
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    vi.stubEnv('HAPPIER_CONNECTED_SERVICES_REFRESH_ENABLED', 'false');
    vi.stubEnv('HAPPIER_DAEMON_SESSION_RESPAWN_ENABLED', 'false');
    const observedArchiveIds: string[] = [];
    archiveHttp.read = async (id) => {
      observedArchiveIds.push(id);
      return { status: 200, data: { session: createSessionRecordFixture({ id, archivedAt: id === 'archived_full' ? 42 : null }) } };
    };
    pendingMaterializationRpcMocks.resolveSessionTransportContext.mockImplementation(async (...args: unknown[]) => {
      const { idOrPrefix } = args[0] as Parameters<typeof resolveSessionTransportContext>[0];
      return { ok: true, sessionId: idOrPrefix === 'prefix' ? 'expanded_full_id' : idOrPrefix,
        rawSession: { id: idOrPrefix, active: true, encryptionMode: 'plain' }, mode: 'plain' as const, ctx: pendingMaterializationRpcMocks.ctx };
    });
    pendingMaterializationRpcMocks.callSessionRpc.mockImplementation(async ({ method }) => method.endsWith('wakeCapability.v1.get')
      ? { ok: true, capability: 'pending_queue_wake_v1', protocolVersion: 1, method: 'session.pendingQueue.wake.v1' }
      : { ok: true, result: 'wake_published' });
    pendingMaterializationRpcMocks.callSessionRpc.mockClear();
    const registration = harness.waitForSpawnSessionRegistration();
    const run = daemonStartupOwner.startDaemon();
    try {
      await registration;
      const callback = controlMock.mock.calls[0]?.[0].handleSessionPendingQueueWake;
      expect(typeof callback).toBe('function');
      await expect(callback!({ sessionId: 'session_full_1' })).resolves.toEqual({ type: 'wake_published' });
      expect(observedArchiveIds).toContain('session_full_1');
      expect(pendingMaterializationRpcMocks.resolveSessionTransportContext).toHaveBeenCalledWith(expect.objectContaining({ credentials: expect.objectContaining({ token: 'token-daemon' }), idOrPrefix: 'session_full_1' }));
      expect(pendingMaterializationRpcMocks.callSessionRpc.mock.calls.map(([request]) => [request.method, request.request])).toEqual([
        ['session_full_1:session.pendingQueue.wakeCapability.v1.get', {}],
        ['session_full_1:session.pendingQueue.wake.v1', { protocolVersion: 1 }],
      ]);
      for (const [request] of pendingMaterializationRpcMocks.callSessionRpc.mock.calls) expect(request).toMatchObject({ token: 'token-daemon', sessionId: 'session_full_1', mode: 'plain', ctx: pendingMaterializationRpcMocks.ctx });
      pendingMaterializationRpcMocks.callSessionRpc.mockClear();
      await expect(callback!({ sessionId: 'prefix' })).resolves.toEqual({ type: 'unavailable', reason: 'session_mismatch' });
      expect(pendingMaterializationRpcMocks.callSessionRpc).not.toHaveBeenCalled();
      await expect(callback!({ sessionId: 'archived_full' })).rejects.toThrow('archived');
      expect(pendingMaterializationRpcMocks.callSessionRpc).not.toHaveBeenCalled();
      await harness.getBeforeShutdown()!();
      await expect(callback!({ sessionId: 'session_full_1' })).resolves.toEqual({ type: 'unavailable', reason: 'shutdown' });
      expect(spawnHappyCLI).not.toHaveBeenCalled(); expect(spawnChildProcess).not.toHaveBeenCalled(); expect(stopSessionMocks.stopSession).not.toHaveBeenCalled();
    } finally {
      harness.requestShutdown('happier-cli'); await run; exitSpy.mockRestore();
    }
  });
});
