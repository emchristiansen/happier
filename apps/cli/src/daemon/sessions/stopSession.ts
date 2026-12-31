import type { ChildProcess } from 'node:child_process';
import { logger } from '@/ui/logger';
import { TIMEOUT_FLOOR_MS, type StopSessionRequestSource } from '@happier-dev/protocol';
import { spawnBackgroundSync } from '@happier-dev/cli-common/process';
import type { TerminalHostAdapter } from '@/integrations/terminalHost/_types';
import type { TerminalHostRegistry } from '@/integrations/terminalHost/registry';
import {
  readTerminalAttachmentInfo,
  readTerminalAttachmentState,
  removeTerminalAttachmentInfo,
  type BoundTerminalAttachmentInfo,
  type BorrowedTerminalAttachmentInfo,
  type ExactTerminalAttachmentInfo,
  type LegacyTerminalAttachmentInfo,
  type TerminalAttachmentReadState,
} from '@/terminal/attachment/terminalAttachmentInfo';
import {
  executeConfirmedDeadTerminalAttachmentRetirement,
  executeTerminalHostDisposition,
} from '@/terminal/attachment/terminalHostDisposition';
import { buildLegacyTerminalAttachmentHostHandle } from '@/terminal/attachment/legacyTerminalAttachmentHandle';
import { isTerminalMode } from '@/terminal/runtime/terminalConfig';
import { evaluateTerminalHostLivenessForRecovery } from '@/integrations/terminalHost/livenessPolicy';
import { configuration } from '@/configuration';
import {
  killProcessTree,
  isProcessTreeTerminationIncomplete,
  killProcessTreeGuarded,
  type ProcessTreeRootIdentity,
} from '@/agent/runtime/process/killProcessTree';

import {
  processInstanceFingerprintMatches,
  readProcessInstanceFingerprintSync,
} from '@happier-dev/cli-common/processInstance';
import { processInstanceFingerprintsProveDifferentInstances } from '../processInstanceFingerprintEvidence';
import { isPidSafeHappySessionProcess } from '../pidSafety';
import { isPidAliveBySignal } from '../processRunState';
import { listSessionMarkers } from '../sessionRegistry';
import {
  isTrackedSessionRunnerCurrent,
  readTrackedSessionRunner,
  resolveTrackedSessionRunnerSignalTarget,
} from '../sessionRunnerProcessIdentity';
import { resolveTrackedSessionTerminalPresentation } from './resolveTrackedSessionTerminalPresentation';
import type { TrackedSession } from '../types';
import { readDaemonOwnedRunnerProcessGroupLeader, waitForOwnedRunnerProcessGroupEmpty } from './daemonOwnedRunnerProcessGroup';
import { recordTerminalHostKillAudit } from '@/daemon/sessionKillAudit';
import {
  incompleteStopSession,
  type StopSessionIncompleteReason,
  type StopSessionResult,
} from './stopSessionContract';
import type { StrandedTerminalAttachment } from './recoverStrandedTerminalControlServiceability';
import {
  type ExactTerminalControlServiceabilityRetirement,
} from './retireTerminalControlServiceability';

export type StopSessionOptions = Readonly<{
  source?: StopSessionRequestSource;
  transport?: 'machine_rpc' | 'local_http' | 'internal' | 'marker_fallback';
  /** Replacement Stop of one runner incarnation; see {@link ExactStopRunner}. */
  exactRunner?: ExactStopRunner;
}>;

function mapDispositionFailureReason(
  reason: 'legacy_attachment' | 'attachment_mismatch' | 'missing_topology_proof' | 'disposition_in_progress' | 'destroy_failed' | 'retirement_failed' | 'descriptor_retirement_failed',
): StopSessionIncompleteReason {
  return reason === 'retirement_failed'
    ? 'terminal_control_serviceability_retirement_failed'
    : reason === 'descriptor_retirement_failed'
      ? 'terminal_attachment_descriptor_retirement_failed'
    : reason;
}

function holdsOwnedProcessGroupLeader(session: TrackedSession | undefined, exactRunner: ExactStopRunner): boolean {
  if (!session || session.pid !== exactRunner.pid) return false;
  return readDaemonOwnedRunnerProcessGroupLeader(session) === exactRunner.ownedProcessGroupLeader;
}

function isTrackedChildStillLiveForPid(session: TrackedSession, pid: number): boolean {
  const child = session.childProcess;
  if (!child || child.pid !== pid) return false;
  if (child.exitCode !== null || child.signalCode !== null) return false;
  return true;
}

/**
 * Synchronous identity of a pid against the exact runner incarnation, read right before a signal:
 * `unreadable` means the process is alive but its instance cannot be established right now.
 */
type ExactRunnerIdentityReader = (pid: number) => ProcessTreeRootIdentity;

function isProcessAliveDefault(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return (error as NodeJS.ErrnoException | null)?.code === 'EPERM';
  }
}

/** Never infers `not_same` from a failed read while the pid is alive. */
function createExactRunnerIdentityReader(params: Readonly<{
  exactRunner: ExactStopRunner;
  readProcessInstanceFingerprint: (pid: number) => string | null;
  isProcessAlive: (pid: number) => boolean;
}>): ExactRunnerIdentityReader {
  const expected = params.exactRunner.processInstanceFingerprint;
  return (pid) => {
    if (pid !== params.exactRunner.pid) return 'not_same';
    const observed = String(params.readProcessInstanceFingerprint(pid) ?? '').trim();
    if (processInstanceFingerprintMatches(expected, observed)) return 'same';
    if (!params.isProcessAlive(pid)) return 'not_same';
    // A different value under the same scheme is a positively different instance. A missing value,
    // or one from another scheme (such as the `ps` fallback), says nothing about which process it is.
    if (processInstanceFingerprintsProveDifferentInstances(expected, observed)) return 'not_same';
    return 'unreadable';
  };
}

async function taskkillWindowsDaemonChild(params: Readonly<{
  pid: number;
  session: TrackedSession;
  normalizedSessionId: string;
  isCurrent: () => boolean;
  logPidReuseRefusal: (message: string) => void;
  readExactRunnerIdentity?: ExactRunnerIdentityReader;
  recordKillAudit: typeof recordTerminalHostKillAudit;
}>): Promise<boolean> {
  if (!isTrackedChildStillLiveForPid(params.session, params.pid)) {
    params.logPidReuseRefusal(`[DAEMON RUN] Refusing to taskkill PID ${params.pid} for session ${params.normalizedSessionId} (tracked child is no longer live)`);
    return false;
  }

  const safe = await isPidSafeHappySessionProcess({
    pid: params.pid,
    expectedProcessCommandHash: params.session.processCommandHash,
    expectedProcessInstanceFingerprint: params.session.processInstanceFingerprint,
  });
  if (!safe || !params.isCurrent() || !isTrackedChildStillLiveForPid(params.session, params.pid)) {
    params.logPidReuseRefusal(`[DAEMON RUN] Refusing to taskkill PID ${params.pid} for session ${params.normalizedSessionId} (PID reuse safety)`);
    return false;
  }
  // The safety check above awaited; an exact runner must still hold immediately before taskkill.
  if (params.readExactRunnerIdentity && params.readExactRunnerIdentity(params.pid) !== 'same') {
    params.logPidReuseRefusal(`[DAEMON RUN] Refusing to taskkill PID ${params.pid} for session ${params.normalizedSessionId} (exact runner instance changed)`);
    return false;
  }

  params.recordKillAudit({
    actor: 'daemon.stop-session',
    reason: 'stop-session',
    sessionId: params.normalizedSessionId,
    runnerPid: params.pid,
    zellijName: null,
    signal: 'SIGTERM',
    callSite: 'daemon.sessions.stopSession.pid',
  });
  const result = spawnBackgroundSync('taskkill', ['/F', '/T', '/PID', String(params.pid)], { stdio: 'ignore' });
  if ((result.status ?? 1) !== 0) {
    logger.debug(`[DAEMON RUN] taskkill failed for daemon-spawned session ${params.normalizedSessionId} (pid=${params.pid})`);
    return false;
  }

  params.session.stopRequestedAtMs = Date.now();
  logger.debug(`[DAEMON RUN] taskkill requested for daemon-spawned session process tree ${params.normalizedSessionId} (pid=${params.pid})`);
  return true;
}

async function forceKillTrackedRunner(params: Readonly<{
  trackingPid: number;
  expectedSession: TrackedSession;
  expectedRunner: ReturnType<typeof readTrackedSessionRunner>;
  pidToTrackedSession: ReadonlyMap<number, TrackedSession>;
  normalizedSessionId: string;
  logPidReuseRefusal: (message: string) => void;
  recordKillAudit: typeof recordTerminalHostKillAudit;
  logWarning: (message: string, ...args: unknown[]) => void;
  exactRunner?: ExactStopRunner;
  readExactRunnerIdentity?: ExactRunnerIdentityReader;
}>): Promise<ForcedRunnerKillResult> {
  const isCurrent = () => params.pidToTrackedSession.get(params.trackingPid) === params.expectedSession
    && isTrackedSessionRunnerCurrent(params.expectedSession, params.expectedRunner);
  const runner = resolveTrackedSessionRunnerSignalTarget(params.expectedSession);
  if (!runner || !isCurrent()) {
    params.logPidReuseRefusal(
      `[DAEMON RUN] Refusing to SIGKILL PID ${params.expectedRunner.pid} for session ${params.normalizedSessionId} (tracked runner identity changed)`,
    );
    return 'not_signaled';
  }
  // An exact-runner Stop names one incarnation; a session whose reported runner is another PID is
  // not that incarnation, so it is sent nothing and the Stop stays incomplete.
  if (params.exactRunner && runner.pid !== params.exactRunner.pid) {
    params.logPidReuseRefusal(
      `[DAEMON RUN] Refusing to SIGKILL PID ${runner.pid} for session ${params.normalizedSessionId} (reported runner is not the exact runner ${params.exactRunner.pid})`,
    );
    return 'exact_runner_incomplete';
  }

  const safe = await isPidSafeHappySessionProcess(params.exactRunner
    ? { pid: runner.pid, expectedProcessInstanceFingerprint: params.exactRunner.processInstanceFingerprint }
    : {
        pid: runner.pid,
        expectedProcessCommandHash: runner.processCommandHash,
        expectedProcessInstanceFingerprint: runner.processInstanceFingerprint,
      });
  if (!safe || !isCurrent()) {
    params.logPidReuseRefusal(
      `[DAEMON RUN] Refusing to SIGKILL PID ${runner.pid} for session ${params.normalizedSessionId} (PID reuse safety)`,
    );
    return 'not_signaled';
  }

  params.recordKillAudit({
    actor: 'daemon.stop-session',
    reason: 'stop-session-timeout',
    sessionId: params.normalizedSessionId,
    runnerPid: runner.pid,
    zellijName: null,
    signal: 'SIGKILL',
    callSite: 'daemon.sessions.stopSession.pid',
  });

  const readExactRunnerIdentity = params.readExactRunnerIdentity;
  if (process.platform === 'win32') {
    if (readExactRunnerIdentity && readExactRunnerIdentity(runner.pid) !== 'same') return 'exact_runner_incomplete';
    const result = spawnBackgroundSync('taskkill', ['/F', '/T', '/PID', String(runner.pid)], { stdio: 'ignore' });
    if ((result.status ?? 1) !== 0) {
      logger.debug(
        `[DAEMON RUN] Forced taskkill failed for session ${params.normalizedSessionId} (pid=${runner.pid})`,
      );
      return 'not_signaled';
    }
    logger.debug(
      `[DAEMON RUN] Forced taskkill requested for session process tree ${params.normalizedSessionId} (pid=${runner.pid})`,
    );
    return 'signaled';
  }

  const root = params.expectedSession.startedBy === 'daemon' && params.expectedSession.childProcess?.pid === runner.pid
    ? params.expectedSession.childProcess
    : null;
  if (root && !isTrackedChildStillLiveForPid(params.expectedSession, runner.pid)) {
    return 'not_signaled';
  }
  // Only the daemon's own runner spawn (`detached: true`) makes the runner lead its own process
  // group; a reattached, tmux, hosted-terminal or terminal-started runner is a bare PID here.
  const processGroup = root ? 'owned' as const : undefined;
  try {
    if (!readExactRunnerIdentity) {
      // An ordinary Stop keeps best-effort cleanup; `snapshot` coverage guarantees no whole tree.
      const { coverage } = await killProcessTree(root ?? { pid: runner.pid }, { graceMs: 1, processGroup });
      logger.debug(
        `[DAEMON RUN] Forced process-tree termination of session ${params.normalizedSessionId} (pid=${runner.pid}) reached ${coverage} coverage`,
      );
    } else {
      // An exact runner's root is signalled only while it is still that incarnation: the helper awaits
      // between signals, and a reused pid must never receive the escalation.
      const outcome = await killProcessTreeGuarded(root ?? { pid: runner.pid }, {
        graceMs: 1,
        processGroup,
        readRootIdentity: () => readExactRunnerIdentity(runner.pid),
      });
      if (outcome !== 'completed') {
        params.logWarning(
          `[DAEMON RUN] Exact-runner forced Stop for session ${params.normalizedSessionId} stopped signalling PID ${runner.pid} (${outcome}); Stop is incomplete`,
        );
        return 'exact_runner_incomplete';
      }
    }
    logger.debug(
      `[DAEMON RUN] Requested forced process-tree termination for session ${params.normalizedSessionId} (pid=${runner.pid})`,
    );
    return 'signaled';
  } catch (error) {
    logger.debug(
      `[DAEMON RUN] Failed to force-kill session ${params.normalizedSessionId} (pid=${runner.pid}):`,
      error,
    );
    // An exact runner's cleanup that could not be verified (for example, members of its group outlived
    // its root) is incomplete; a later exit probe of the root PID alone must not count it as stopped.
    return readExactRunnerIdentity || isProcessTreeTerminationIncomplete(error) ? 'exact_runner_incomplete' : 'not_signaled';
  }
}

/**
 * `exact_runner_incomplete`: the exact runner's root stopped being identifiable or became another
 * process during forced escalation, or its owned process group could no longer be validated, so it
 * was sent nothing further; or its termination could not be verified. That is never completed cleanup.
 */
// After the root exits, its process-group members normally finish their own SIGTERM handling shortly.
// Eric, 2026-12-09: timeouts are at least 60 s. Was 3 s: expiry made the Stop incomplete (runner_exit_timeout) and the
// caller retried; a healthy group empties quickly, so only a stuck group pays the wait.
const EXACT_RUNNER_GROUP_EXIT_TIMEOUT_MS = TIMEOUT_FLOOR_MS;
const EXACT_RUNNER_GROUP_EXIT_POLL_MS = 25;

type ForcedRunnerKillResult = 'signaled' | 'not_signaled' | 'exact_runner_incomplete';

/**
 * The one runner incarnation a replacement Stop may signal. Stop refuses, signalling nothing, unless
 * this pid is the session's only tracked runner, and re-verifies the process instance before every signal.
 */
export type ExactStopRunner = Readonly<{
  pid: number;
  processInstanceFingerprint: string;
  /**
   * The daemon's live spawn of this runner, which leads the runner's process group. Stop signals
   * nothing unless the session's tracked runner still holds this same handle.
   */
  ownedProcessGroupLeader: ChildProcess;
}>;

function trackedSessionMatchesStop(pid: number, session: TrackedSession, normalizedSessionId: string): boolean {
  const isPidFallback = normalizedSessionId.startsWith('PID-');
  const fallbackPid = isPidFallback ? Number.parseInt(normalizedSessionId.replace('PID-', ''), 10) : NaN;
  const happySessionId = typeof session.happySessionId === 'string' ? session.happySessionId : '';
  const existingSessionId =
    session.spawnOptions && typeof (session.spawnOptions as any).existingSessionId === 'string'
      ? String((session.spawnOptions as any).existingSessionId).trim()
      : '';
  return (
    happySessionId === normalizedSessionId ||
    existingSessionId === normalizedSessionId ||
    (isPidFallback && Number.isFinite(fallbackPid) && pid === fallbackPid)
  );
}

function selectTrackedRunnersForStop(
  pidToTrackedSession: ReadonlyMap<number, TrackedSession>,
  normalizedSessionId: string,
): Readonly<{
  pidsToStop: number[];
  expectedByTrackingPid: Map<number, { session: TrackedSession; runner: ReturnType<typeof readTrackedSessionRunner> }>;
}> {
  const pidsToStop: number[] = [];
  const expectedByTrackingPid = new Map<number, { session: TrackedSession; runner: ReturnType<typeof readTrackedSessionRunner> }>();
  for (const [pid, session] of pidToTrackedSession.entries()) {
    if (trackedSessionMatchesStop(pid, session, normalizedSessionId)) {
      pidsToStop.push(pid);
      expectedByTrackingPid.set(pid, { session, runner: readTrackedSessionRunner(session) });
    }
  }
  return { pidsToStop, expectedByTrackingPid };
}

/** Whether a Stop of this session would signal exactly the named runner and no other process. */
export function isExactStopRunnerSoleTrackedRunner(params: Readonly<{
  pidToTrackedSession: ReadonlyMap<number, TrackedSession>;
  sessionId: string;
  exactRunner: ExactStopRunner;
}>): boolean {
  const normalizedSessionId = String(params.sessionId ?? '').trim();
  if (!normalizedSessionId || normalizedSessionId.startsWith('PID-')) return false;
  const { pidsToStop } = selectTrackedRunnersForStop(params.pidToTrackedSession, normalizedSessionId);
  return pidsToStop.length === 1 && pidsToStop[0] === params.exactRunner.pid;
}

export function createStopSession(params: Readonly<{
  pidToTrackedSession: Map<number, TrackedSession>;
  logPidReuseRefusal?: (message: string) => void;
  logWarning?: (message: string, ...args: unknown[]) => void;
  terminalHostAdapters?: TerminalHostRegistry;
  loadTerminalHostAdapters?: () => Promise<TerminalHostRegistry>;
  readAttachmentState?: typeof readTerminalAttachmentState;
  readAttachmentInfo?: typeof readTerminalAttachmentInfo;
  removeAttachmentInfo?: typeof removeTerminalAttachmentInfo;
  waitForTrackedRunnersExit?: (input: Readonly<{
    sessionId: string;
    trackedPids: readonly number[];
  }>) => Promise<boolean>;
  /** Immediate positive-death probe used by marker fallback before attempting a signal. */
  areTrackedRunnersExited?: (input: Readonly<{
    sessionId: string;
    trackedPids: readonly number[];
  }>) => Promise<boolean>;
  onExactTerminalAttachmentRetired?: (input: Readonly<{
    happyHomeDir: string;
    sessionId: string;
    attachmentInfo: ExactTerminalAttachmentInfo;
  }>) => Promise<void>;
  retireExactTerminalControlServiceability?: (input: Readonly<{
    happyHomeDir: string;
    sessionId: string;
    attachmentInfo: ExactTerminalAttachmentInfo;
  }>) => Promise<ExactTerminalControlServiceabilityRetirement | void>;
  recoverStrandedTerminalControlServiceability?: (input: Readonly<{
    sessionId: string;
    expectedAttachment?: StrandedTerminalAttachment;
  }>) => Promise<StopSessionResult | null>;
  expectedTerminalAttachmentId?: string;
  /** Marker fallback must positively prove plain topology when no attachment descriptor exists. */
  requireTerminalTopologyProof?: boolean;
  /** Exact persisted topology for reconstructed dead-runner candidates not represented by spawn options. */
  provenTerminalHostKindsByPid?: ReadonlyMap<number, TerminalHostAdapter['kind']>;
  /** Process-instance reader for exact-runner Stop; the daemon's own reader by default. */
  readProcessInstanceFingerprint?: (pid: number) => string | null;
  /** Liveness check for exact-runner Stop; `process.kill(pid, 0)` by default. */
  isProcessAlive?: (pid: number) => boolean;
  /** Wait for an exact runner's process group to empty after its root exits; EXACT_RUNNER_GROUP_EXIT_TIMEOUT_MS by default. */
  exactRunnerGroupExitTimeoutMs?: number;
}>): (sessionId: string, options?: StopSessionOptions) => Promise<StopSessionResult> {
  const { pidToTrackedSession } = params;
  const readProcessInstanceFingerprint = params.readProcessInstanceFingerprint ?? readProcessInstanceFingerprintSync;
  const isProcessAlive = params.isProcessAlive ?? isProcessAliveDefault;
  const exactRunnerGroupExitTimeoutMs = params.exactRunnerGroupExitTimeoutMs ?? EXACT_RUNNER_GROUP_EXIT_TIMEOUT_MS;
  const logPidReuseRefusal = params.logPidReuseRefusal ?? ((message: string): void => logger.warn(message));
  const logWarning = params.logWarning ?? ((message: string, ...args: unknown[]): void => logger.warn(message, ...args));

  // Stop a session by sessionId or PID fallback
  return async (sessionId: string, options: StopSessionOptions = {}): Promise<StopSessionResult> => {
    const stopStartedAtMs = Date.now();
    const requestContext = {
      requestSource: options.source ?? null,
      requestTransport: options.transport ?? 'internal',
    };
    logger.infoFile('[DAEMON STOP] Attempting Stop', { event: 'session_stop_attempt', sessionId, ...requestContext });
    const recordKillAudit: typeof recordTerminalHostKillAudit = (record) => {
      recordTerminalHostKillAudit({ ...record, ...requestContext });
    };
    logger.debug(`[DAEMON RUN] Attempting to stop session ${sessionId}`);

    const normalizedSessionId = String(sessionId ?? '').trim();
    if (!normalizedSessionId) return incompleteStopSession('invalid_session_id');
    const isPidFallback = normalizedSessionId.startsWith('PID-');
    const exactRunner = options?.exactRunner;
    const readExactRunnerIdentity = exactRunner
      ? createExactRunnerIdentityReader({ exactRunner, readProcessInstanceFingerprint, isProcessAlive })
      : undefined;
    if (exactRunner && !isExactStopRunnerSoleTrackedRunner({ pidToTrackedSession, sessionId: normalizedSessionId, exactRunner })) {
      logWarning(`[DAEMON RUN] Refusing exact-runner Stop for session ${normalizedSessionId}: PID ${exactRunner.pid} is not the session's only tracked runner`);
      return incompleteStopSession('runner_signal_incomplete');
    }
    // An exact-runner Stop retires the runner for a replacement, so it must reach the runner's whole
    // tree. Only the daemon's own process-group-leader spawn can: refuse anything else before any signal.
    if (exactRunner && !holdsOwnedProcessGroupLeader(pidToTrackedSession.get(exactRunner.pid), exactRunner)) {
      logWarning(`[DAEMON RUN] Refusing exact-runner Stop for session ${normalizedSessionId}: PID ${exactRunner.pid} is not the daemon's own live process-group-leader spawn`);
      return incompleteStopSession('runner_signal_incomplete');
    }

    const matchesTrackedSession = (pid: number, session: TrackedSession): boolean =>
      trackedSessionMatchesStop(pid, session, normalizedSessionId);
    const { pidsToStop, expectedByTrackingPid } = selectTrackedRunnersForStop(pidToTrackedSession, normalizedSessionId);

    const readAttachmentInfo = params.readAttachmentInfo ?? readTerminalAttachmentInfo;
    const readAttachmentState = params.readAttachmentState
      ?? (params.readAttachmentInfo
        ? async (input: Parameters<typeof readTerminalAttachmentInfo>[0]): Promise<TerminalAttachmentReadState> => {
            const info = await params.readAttachmentInfo!(input);
            return info ? { status: 'present', info } : { status: 'absent' };
          }
        : readTerminalAttachmentState);
    const attachmentState: TerminalAttachmentReadState = !isPidFallback
      ? await readAttachmentState({
        happyHomeDir: configuration.happyHomeDir,
        sessionId: normalizedSessionId,
      }).catch(() => ({ status: 'unreadable', reason: 'io_error' } as const))
      : { status: 'absent' };
    if (attachmentState.status === 'unreadable') {
      logWarning(`[DAEMON RUN] Refusing to stop session ${normalizedSessionId} without readable terminal topology evidence`);
      return incompleteStopSession('missing_topology_proof');
    }
    const attachmentInfo = attachmentState.status === 'present' ? attachmentState.info : null;
    if (
      params.expectedTerminalAttachmentId
      && (
        !attachmentInfo
        || attachmentInfo.version === 1
        || attachmentInfo.attachmentId !== params.expectedTerminalAttachmentId
      )
    ) {
      logWarning(`[DAEMON RUN] Refusing to stop replacement terminal attachment for session ${normalizedSessionId}`);
      return incompleteStopSession('attachment_mismatch');
    }
    const notifyExactTerminalAttachmentRetired = async (
      retiredAttachmentInfo: ExactTerminalAttachmentInfo,
    ): Promise<void> => {
      if (!params.onExactTerminalAttachmentRetired) return;
      await params.onExactTerminalAttachmentRetired({
        happyHomeDir: configuration.happyHomeDir,
        sessionId: normalizedSessionId,
        attachmentInfo: retiredAttachmentInfo,
      }).catch((error) => {
        logWarning(`[DAEMON RUN] Terminal attachment retired but provider artifacts could not be cleaned for session ${normalizedSessionId}`, error);
      });
    };
    if (!isPidFallback) {
      const terminalModes = await Promise.all(pidsToStop.map(async (pid) => {
        const session = pidToTrackedSession.get(pid);
        if (session && (await resolveTrackedSessionTerminalPresentation(session))?.kind === 'provider_attach') return 'plain';
        const provenTerminalHostKind = params.provenTerminalHostKindsByPid?.get(pid);
        if (provenTerminalHostKind) return provenTerminalHostKind;
        if (!session) return undefined;
        if (typeof session.tmuxSessionId === 'string') return 'tmux';
        const terminal = (session.spawnOptions as { terminal?: { mode?: unknown } } | undefined)?.terminal;
        return typeof terminal?.mode === 'string' ? terminal.mode : undefined;
      }));
      if (params.requireTerminalTopologyProof && terminalModes.some((mode) => mode === undefined)) {
        logWarning(`[DAEMON RUN] Refusing to stop marker-derived session ${normalizedSessionId} without explicit terminal topology provenance`);
        return incompleteStopSession('missing_topology_proof');
      }
      const matchedTerminalHost = terminalModes.some((mode) => isTerminalMode(mode) && mode !== 'plain');
      if (!attachmentInfo && matchedTerminalHost) {
        logWarning(`[DAEMON RUN] Refusing to destroy terminal host without committed attachment identity for session ${normalizedSessionId}`);
        return incompleteStopSession('missing_attachment_identity');
      }
    }

    let terminalHostAdaptersPromise: Promise<TerminalHostRegistry | null> | null = null;
    const loadTerminalHostAdapters = async (): Promise<TerminalHostRegistry | null> => {
      if (params.terminalHostAdapters) return params.terminalHostAdapters;
      terminalHostAdaptersPromise ??= params.loadTerminalHostAdapters?.().catch((error) => {
        logWarning(`[DAEMON RUN] Failed to acquire terminal host cleanup adapters for session ${normalizedSessionId}`, error);
        return null;
      }) ?? Promise.resolve(null);
      return await terminalHostAdaptersPromise;
    };
    const readExitedMarkerRunnerPids = async (): Promise<readonly number[]> => {
      try {
        const markers = (await listSessionMarkers({ requireComplete: true }))
          .filter((marker) => marker.happySessionId.trim() === normalizedSessionId);
        for (const [pid, session] of pidToTrackedSession) {
          if (matchesTrackedSession(pid, session)) return [];
        }
        if (markers.some((marker) => isPidAliveBySignal(marker.pid))) return [];
        return markers.filter((marker) => marker.startedBy === 'daemon').map((marker) => marker.pid);
      } catch (error) {
        logWarning(`[DAEMON RUN] Could not verify persisted runner exit for session ${normalizedSessionId}`, error);
        return [];
      }
    };
    const retireLegacyAttachmentAfterPositiveDeath = async (
      legacyAttachment: LegacyTerminalAttachmentInfo,
      trackedExitedRunnerPids?: readonly number[],
    ): Promise<StopSessionResult> => {
      const handle = buildLegacyTerminalAttachmentHostHandle(
        legacyAttachment,
        configuration.happyHomeDir,
      );
      if (!handle) {
        const persistedWindowsPid = legacyAttachment.terminal.mode === 'windows_terminal'
          || legacyAttachment.terminal.mode === 'windows_console'
          ? legacyAttachment.terminal.windows?.pid
          : undefined;
        const isPlain = legacyAttachment.terminal.mode === 'plain';
        if (!isPlain && (
          typeof persistedWindowsPid !== 'number' || !Number.isSafeInteger(persistedWindowsPid) || persistedWindowsPid <= 0
        )) {
          return incompleteStopSession('legacy_attachment');
        }
        const exitedRunnerPids = trackedExitedRunnerPids ?? await readExitedMarkerRunnerPids();
        const runnerExitProven = isPlain
          ? exitedRunnerPids.length > 0
          : exitedRunnerPids.some((pid) => pid === persistedWindowsPid);
        if (!runnerExitProven) {
          return incompleteStopSession('legacy_attachment');
        }
      } else {
        const adapters = await loadTerminalHostAdapters();
        const adapter = adapters?.[handle.kind];
        if (!adapter) return incompleteStopSession('terminal_host_adapter_unavailable');
        const probe = await evaluateTerminalHostLivenessForRecovery(adapter, handle);
        if (probe.status === 'alive') return incompleteStopSession('legacy_attachment');
        if (probe.status === 'inconclusive') return incompleteStopSession('missing_topology_proof');
      }

      const disposition = await executeConfirmedDeadTerminalAttachmentRetirement({
        happyHomeDir: configuration.happyHomeDir,
        sessionId: normalizedSessionId,
        expectedAttachmentInfo: legacyAttachment,
        readAttachmentInfo,
        removeAttachmentInfo: params.removeAttachmentInfo ?? removeTerminalAttachmentInfo,
      });
      return disposition.status === 'retired'
        ? { status: 'stopped' }
        : incompleteStopSession(
            disposition.status === 'parked'
              ? mapDispositionFailureReason(disposition.reason)
              : 'terminal_attachment_descriptor_retirement_failed',
          );
    };

    const releaseBorrowedAttachment = async (
      attachmentInfo: BorrowedTerminalAttachmentInfo,
      options?: { requireMatchingProjection: boolean },
    ): Promise<StopSessionResult> => {
      const retirementStartedAtMs = Date.now();
      const needsStrandedProof = options?.requireMatchingProjection === true;
      const runnerTracked = () => [...pidToTrackedSession].some(([pid, session]) => matchesTrackedSession(pid, session));
      if (needsStrandedProof && runnerTracked()) return incompleteStopSession('tracked_runner_absent');
      let blockedRetirement: StopSessionIncompleteReason | undefined;
      const disposition = await executeTerminalHostDisposition({
        happyHomeDir: configuration.happyHomeDir,
        sessionId: normalizedSessionId,
        expectedAttachmentId: attachmentInfo.attachmentId,
        expectedAttachmentInfo: attachmentInfo,
        intent: { kind: 'release_borrowed_host', reason: 'explicit_user_stop' },
        readAttachmentInfo,
        readAttachmentState,
        removeAttachmentInfo: params.removeAttachmentInfo ?? removeTerminalAttachmentInfo,
        beforeDescriptorRetirement: async ({ attachmentInfo: currentAttachmentInfo }) => {
          if (needsStrandedProof && runnerTracked()) {
            blockedRetirement = 'tracked_runner_absent';
            throw new Error('terminal_control_serviceability_runner_replaced');
          }
          const retirement = await params.retireExactTerminalControlServiceability?.({
            happyHomeDir: configuration.happyHomeDir,
            sessionId: normalizedSessionId,
            attachmentInfo: currentAttachmentInfo,
          });
          if (needsStrandedProof && retirement === 'superseded') {
            blockedRetirement = 'attachment_mismatch';
            throw new Error('terminal_control_serviceability_retirement_superseded');
          }
        },
      });
      if (disposition.status !== 'retired') {
        return incompleteStopSession(
          blockedRetirement ?? (disposition.status === 'parked'
            ? mapDispositionFailureReason(disposition.reason)
            : 'terminal_attachment_descriptor_retirement_failed'),
        );
      }
      await notifyExactTerminalAttachmentRetired(attachmentInfo);
      logger.infoFile('[DAEMON STOP] Borrowed attachment retirement completed', {
        sessionId: normalizedSessionId,
        elapsedMs: Date.now() - retirementStartedAtMs,
        totalElapsedMs: Date.now() - stopStartedAtMs,
      });
      return { status: 'stopped' };
    };

    if (pidsToStop.length === 0) {
      if (attachmentInfo?.version === 1) {
        return await retireLegacyAttachmentAfterPositiveDeath(attachmentInfo);
      }
      if (!isPidFallback && params.recoverStrandedTerminalControlServiceability) {
        try {
          const recovered = await params.recoverStrandedTerminalControlServiceability({
            sessionId: normalizedSessionId,
            ...(attachmentInfo ? { expectedAttachment: attachmentInfo } : {}),
          });
          if (recovered?.status === 'stopped' && attachmentInfo?.version === 3) {
            return await releaseBorrowedAttachment(attachmentInfo, { requireMatchingProjection: true });
          }
          if (recovered?.status === 'stopped' && attachmentInfo?.version === 2) {
            const removed = await (params.removeAttachmentInfo ?? removeTerminalAttachmentInfo)({
              happyHomeDir: configuration.happyHomeDir,
              sessionId: normalizedSessionId,
              expectedAttachmentId: attachmentInfo.attachmentId,
              expectedTerminal: attachmentInfo.terminal,
            }).catch(() => false);
            if (!removed) {
              return incompleteStopSession('terminal_attachment_descriptor_retirement_failed');
            }
            await notifyExactTerminalAttachmentRetired(attachmentInfo);
          }
          if (recovered) return recovered;
        } catch (error) {
          logWarning(`[DAEMON RUN] Failed to inspect stranded terminal control for session ${normalizedSessionId}`, error);
          return incompleteStopSession('missing_topology_proof');
        }
      }
      if (attachmentInfo) {
        logWarning(`[DAEMON RUN] Refusing to destroy terminal attachment without exact tracked-runner exit proof for session ${normalizedSessionId}`);
        return incompleteStopSession('tracked_runner_absent');
      }
      logger.debug(`[DAEMON RUN] Session ${normalizedSessionId} not found`);
      return { status: 'not_found' };
    }

    let terminalHostAdapterForDisposition: TerminalHostAdapter | null = null;
    if (attachmentInfo?.version === 2) {
      const adapters = await loadTerminalHostAdapters();
      terminalHostAdapterForDisposition = adapters?.[attachmentInfo.handle.kind] ?? null;
      if (!terminalHostAdapterForDisposition) {
        return incompleteStopSession('terminal_host_adapter_unavailable');
      }
    }
    const isTrackedCandidateCurrent = (trackingPid: number): boolean => {
      const expected = expectedByTrackingPid.get(trackingPid);
      const current = pidToTrackedSession.get(trackingPid);
      return Boolean(expected && current === expected.session && isTrackedSessionRunnerCurrent(current, expected.runner));
    };
    const observeRunnersAlreadyExited = async (trackedPids: readonly number[]) => Boolean(
      params.areTrackedRunnersExited && trackedPids.every(isTrackedCandidateCurrent)
      && await params.areTrackedRunnersExited({
          sessionId: normalizedSessionId,
          trackedPids,
        }).catch(() => false),
    );
    const runnersAlreadyExited = await observeRunnersAlreadyExited(pidsToStop);
    let stoppedAny = false;
    const signaledPids: number[] = runnersAlreadyExited ? [...pidsToStop] : [];
    const confirmedExitedPids: number[] = runnersAlreadyExited ? [...pidsToStop] : [];
    for (const pid of runnersAlreadyExited ? [] : pidsToStop) {
      const session = pidToTrackedSession.get(pid);
      if (!session || !isTrackedCandidateCurrent(pid)) continue;
      const runner = resolveTrackedSessionRunnerSignalTarget(session);
      if (!runner) continue;

      if (exactRunner && runner.pid !== pid) {
        logPidReuseRefusal(`[DAEMON RUN] Refusing to signal PID ${runner.pid} for session ${normalizedSessionId} (reported runner is not the exact runner ${pid})`);
        continue;
      }
      if (exactRunner && !await isPidSafeHappySessionProcess({
        pid,
        expectedProcessInstanceFingerprint: exactRunner.processInstanceFingerprint,
      })) {
        logPidReuseRefusal(`[DAEMON RUN] Refusing to signal PID ${pid} for session ${normalizedSessionId} (exact runner instance changed)`);
        continue;
      }
      // Admission held custody before the awaits above, which the root's exit can overtake: the exit
      // lifecycle retires the record and its group stops being this runner's. Re-establish custody
      // synchronously at the signal itself; stale custody sends nothing, by group or by handle.
      if (exactRunner && (
        pidToTrackedSession.get(pid) !== session
        || !holdsOwnedProcessGroupLeader(session, exactRunner)
        || readExactRunnerIdentity?.(pid) !== 'same'
      )) {
        logPidReuseRefusal(`[DAEMON RUN] Refusing to signal PID ${pid} for session ${normalizedSessionId} (exact runner custody ended before the signal)`);
        continue;
      }

      if (session.startedBy === 'daemon' && session.childProcess?.pid === runner.pid && runner.pid === pid) {
        if (process.platform === 'win32') {
          if (await taskkillWindowsDaemonChild({
            pid,
            session,
            normalizedSessionId,
            isCurrent: () => isTrackedCandidateCurrent(pid),
            logPidReuseRefusal,
            recordKillAudit,
            ...(readExactRunnerIdentity ? { readExactRunnerIdentity } : {}),
          })) {
            stoppedAny = true;
            signaledPids.push(pid);
          }
          continue;
        }

        try {
          try {
            // Prefer killing the full process group when the daemon spawned a detached session runner.
            recordKillAudit({
              actor: 'daemon.stop-session',
              reason: 'stop-session',
              sessionId: normalizedSessionId,
              runnerPid: pid,
              zellijName: null,
              signal: 'SIGTERM',
              callSite: 'daemon.sessions.stopSession.pid',
            });
            process.kill(-pid, 'SIGTERM');
            session.stopRequestedAtMs = Date.now();
            logger.debug(
              `[DAEMON RUN] Sent SIGTERM to daemon-spawned session process group ${normalizedSessionId} (pid=${pid})`,
            );
            stoppedAny = true;
            signaledPids.push(pid);
            continue;
          } catch {
            // fall through
          }

          recordKillAudit({
            actor: 'daemon.stop-session',
            reason: 'stop-session',
            sessionId: normalizedSessionId,
            runnerPid: pid,
            zellijName: null,
            signal: 'SIGTERM',
            callSite: 'daemon.sessions.stopSession.pid',
          });
          session.childProcess.kill('SIGTERM');
          session.stopRequestedAtMs = Date.now();
          logger.debug(`[DAEMON RUN] Sent SIGTERM to daemon-spawned session ${normalizedSessionId} (pid=${pid})`);
          stoppedAny = true;
          signaledPids.push(pid);
        } catch (error) {
          logger.debug(`[DAEMON RUN] Failed to kill session ${normalizedSessionId} (pid=${pid}):`, error);
        }
        continue;
      }

      // PID reuse safety: verify the PID is still a Happy runner and matches the strongest persisted
      // identity. An exact runner's instance was already verified above.
      const safe = exactRunner !== undefined || await isPidSafeHappySessionProcess({
        pid: runner.pid,
        expectedProcessCommandHash: runner.processCommandHash,
        expectedProcessInstanceFingerprint: runner.processInstanceFingerprint,
      });
      if (!safe || !isTrackedCandidateCurrent(pid)) {
        logPidReuseRefusal(`[DAEMON RUN] Refusing to SIGTERM PID ${runner.pid} for session ${normalizedSessionId} (PID reuse safety)`);
        continue;
      }

      try {
        recordKillAudit({
          actor: 'daemon.stop-session',
          reason: 'stop-session',
          sessionId: normalizedSessionId,
          runnerPid: runner.pid,
          zellijName: null,
          signal: 'SIGTERM',
          callSite: 'daemon.sessions.stopSession.pid',
        });
        process.kill(runner.pid, 'SIGTERM');
        session.stopRequestedAtMs = Date.now();
        logger.debug(`[DAEMON RUN] Sent SIGTERM to session runner PID ${runner.pid} (${normalizedSessionId})`);
        stoppedAny = true;
        signaledPids.push(pid);
      } catch (error) {
        logger.debug(`[DAEMON RUN] Failed to kill session runner PID ${runner.pid}:`, error);
      }
    }

    const unsignaledPids = pidsToStop.filter((pid) => !signaledPids.includes(pid));
    if (
      unsignaledPids.length > 0
      && await observeRunnersAlreadyExited(unsignaledPids)
    ) {
      confirmedExitedPids.push(...unsignaledPids);
    }

    if (stoppedAny) {
      logger.debug(`[DAEMON RUN] Stop requested for session ${normalizedSessionId}; waiting for exit observation`);
    }
    const runnersWithStopDisposition = new Set([...signaledPids, ...confirmedExitedPids]);
    if (runnersWithStopDisposition.size !== pidsToStop.length) {
      logWarning(`[DAEMON RUN] Stop signaling was incomplete for session ${normalizedSessionId}`);
      return incompleteStopSession('runner_signal_incomplete');
    }
    if (!params.waitForTrackedRunnersExit) {
      logWarning(`[DAEMON RUN] Stop cannot prove runner exit for session ${normalizedSessionId}`);
      return incompleteStopSession('runner_exit_observer_unavailable');
    }
    let runnersExited = confirmedExitedPids.length === pidsToStop.length
      || await params.waitForTrackedRunnersExit({
        sessionId: normalizedSessionId,
        trackedPids: pidsToStop,
      });
    if (!runnersExited) {
      logWarning(
        `[DAEMON RUN] Timed out waiting for tracked runner exit; escalating to forced termination for session ${normalizedSessionId}`,
      );
      let forceSignaledAny = false;
      const exitedBeforeForcePids = new Set<number>();
      for (const pid of pidsToStop) {
        if (await observeRunnersAlreadyExited([pid])) {
          exitedBeforeForcePids.add(pid);
          continue;
        }
        const expected = expectedByTrackingPid.get(pid);
        if (!expected) continue;
        const forced = await forceKillTrackedRunner({
          trackingPid: pid,
          expectedSession: expected.session,
          expectedRunner: expected.runner,
          pidToTrackedSession,
          normalizedSessionId,
          logPidReuseRefusal,
          recordKillAudit,
          logWarning,
          ...(exactRunner && readExactRunnerIdentity ? { exactRunner, readExactRunnerIdentity } : {}),
        });
        // An exact runner that could not be signalled to completion is never counted as stopped,
        // whatever a later exit wait or presence probe would conclude.
        if (forced === 'exact_runner_incomplete') return incompleteStopSession('runner_signal_incomplete');
        forceSignaledAny = forced === 'signaled' || forceSignaledAny;
      }


      if (exitedBeforeForcePids.size === pidsToStop.length) {
        runnersExited = true;
      } else if (forceSignaledAny) {
        runnersExited = await params.waitForTrackedRunnersExit({
          sessionId: normalizedSessionId,
          trackedPids: pidsToStop,
        });
      } else if (params.areTrackedRunnersExited) {
        // Identity inspection may await OS discovery while the runner exits. Refusal to
        // signal remains fail-closed, but it is not a physical liveness observation.
        runnersExited = await observeRunnersAlreadyExited(pidsToStop);
      }
      if (!runnersExited) {
        logWarning(
          `[DAEMON RUN] Forced termination did not prove tracked runner exit; preserving terminal attachment for session ${normalizedSessionId}`,
        );
        return incompleteStopSession('runner_exit_timeout');
      }
    }

    // Every arm above (already exited, graceful wait, forced escalation) proves only that the root
    // PID is gone. An exact-runner Stop retires the runner for a replacement, so it also needs the
    // runner's whole owned process group gone: a member that survived the root would keep running
    // beside the replacement. Nothing is signalled here; an unproven empty group is incomplete.
    if (exactRunner && process.platform !== 'win32' && !await waitForOwnedRunnerProcessGroupEmpty(exactRunner.pid, {
      timeoutMs: exactRunnerGroupExitTimeoutMs,
      pollIntervalMs: EXACT_RUNNER_GROUP_EXIT_POLL_MS,
    })) {
      logWarning(
        `[DAEMON RUN] Exact-runner root PID ${exactRunner.pid} exited, but its process group still has members (or could not be proven empty); Stop is incomplete for session ${normalizedSessionId}`,
      );
      return incompleteStopSession('runner_exit_timeout');
    }

    // A reported runner can be promoted to its own tracking key while Stop is waiting.
    // A newly tracked or promoted runner needs its own positive exit observation before host retirement.
    if ([...pidToTrackedSession].some(([pid, session]) =>
      !isTrackedCandidateCurrent(pid)
      && (session.happySessionId === normalizedSessionId
        || session.spawnOptions?.existingSessionId === normalizedSessionId
        || pidsToStop.some((trackingPid) => expectedByTrackingPid.get(trackingPid)?.runner.pid === pid)),
    )) {
      return incompleteStopSession('runner_signal_incomplete');
    }

    logger.infoFile('[DAEMON STOP] Runner exit proven', {
      sessionId: normalizedSessionId,
      elapsedMs: Date.now() - stopStartedAtMs,
      trackedRunnerCount: pidsToStop.length,
    });
    const retirementStartedAtMs = Date.now();
    if (attachmentInfo?.version === 3) return await releaseBorrowedAttachment(attachmentInfo);

    if (attachmentInfo?.version === 2) {
      if (!terminalHostAdapterForDisposition) {
        return incompleteStopSession('terminal_host_adapter_unavailable');
      }
      const disposition = await executeTerminalHostDisposition({
        happyHomeDir: configuration.happyHomeDir,
        sessionId: normalizedSessionId,
        expectedAttachmentId: attachmentInfo.attachmentId,
        expectedAttachmentInfo: attachmentInfo,
        intent: { kind: 'destroy_owned_host', reason: 'explicit_user_stop' },
        adapter: terminalHostAdapterForDisposition,
        readAttachmentInfo,
        readAttachmentState,
        removeAttachmentInfo: params.removeAttachmentInfo ?? removeTerminalAttachmentInfo,
        beforeDescriptorRetirement: async ({ attachmentInfo: currentAttachmentInfo }) => {
          logger.infoFile('[DAEMON STOP] Exact host disposal proven', {
            sessionId: normalizedSessionId,
            elapsedMs: Date.now() - retirementStartedAtMs,
          });
          const serviceabilityStartedAtMs = Date.now();
          // A replacement projection already superseded this exact attachment. That is a
          // successful fence for the old host: preserve the replacement and retire only the
          // still-matching local descriptor.
          await params.retireExactTerminalControlServiceability?.({
            happyHomeDir: configuration.happyHomeDir,
            sessionId: normalizedSessionId,
            attachmentInfo: currentAttachmentInfo,
          });
          logger.infoFile('[DAEMON STOP] Control serviceability retirement completed', {
            sessionId: normalizedSessionId,
            elapsedMs: Date.now() - serviceabilityStartedAtMs,
          });
        },
      });
      if (disposition.status === 'destroyed') {
        if (disposition.retirementFailed) {
          logWarning('[DAEMON RUN] Exact terminal host was destroyed but control serviceability retirement failed', {
            sessionId: normalizedSessionId,
            attachmentId: attachmentInfo.attachmentId,
          });
          return incompleteStopSession('terminal_control_serviceability_retirement_failed');
        }
        if (disposition.descriptorRetained) {
          return incompleteStopSession('terminal_attachment_descriptor_retirement_failed');
        }
        await notifyExactTerminalAttachmentRetired(attachmentInfo);
        logger.infoFile('[DAEMON STOP] Exact attachment retirement completed', {
          sessionId: normalizedSessionId,
          elapsedMs: Date.now() - retirementStartedAtMs,
          totalElapsedMs: Date.now() - stopStartedAtMs,
        });
        return { status: 'stopped' };
      }
      return disposition.status === 'parked'
        ? incompleteStopSession(mapDispositionFailureReason(disposition.reason))
        : incompleteStopSession('destroy_failed');
    }
    if (attachmentInfo?.version === 1) {
      return await retireLegacyAttachmentAfterPositiveDeath(
        attachmentInfo,
        Array.from(expectedByTrackingPid.values(), ({ runner }) => runner.pid),
      );
    }
    return { status: 'stopped' };
  };
}
