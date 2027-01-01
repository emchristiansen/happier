import type { RuntimeAuthFailureReportBody, RuntimeAuthFailureReportResult } from '@/daemon/controlServer';
import { logger as defaultLogger } from '@/ui/logger';
import { peekRuntimeAuthFailureReportOutboxItems } from './runtimeAuthFailureReportOutbox';
import { drainRuntimeAuthFailureReportOutboxToDaemon } from './runtimeAuthFailureReportOutboxDrain';

type RuntimeAuthFailureReportOutboxDrainLogger = Readonly<{
  debug: (message: string, error?: unknown) => void;
  /**
   * File-only sink for the chain-end warning. Report-path callers may pass a debug-only logger;
   * the warning then goes to the default logger's file. It never reaches stdout, which belongs to
   * the provider terminal in agent sessions.
   */
  warnFile?: (message: string, fields: unknown) => void;
}>;

type Timer = ReturnType<typeof setTimeout>;

const DEFAULT_DRAIN_DELAY_MS = 2_000;
const DEFAULT_RETRY_DELAY_MS = 10_000;
/**
 * The cap on the backoff between automatic drain passes while reports stay queued. There is no cap
 * on the NUMBER of passes: a queued report is a limit or auth failure the daemon has not taken
 * custody of, and a session with work must never idle on a limit (Eric's rule, 2026-12-05). Until
 * 2026-12-06 the chain stopped after 8 passes (about 4 minutes); on 2026-12-06 the explainer's and
 * the queue-owner's reports were refused with a retryable 503 for 9 minutes and then sat in the
 * outbox until a person restarted the sessions. 60 s keeps the steady load at one local daemon
 * request a minute per runner, and bounds how long a report waits after the daemon can take it.
 * Reconsider if runner counts make one request a minute per runner measurable on the daemon.
 */
const DEFAULT_MAX_RETRY_DELAY_MS = 60_000;
const DEFAULT_DRAIN_LIMIT = 8;

let scheduledTimer: Timer | null = null;
let drainInFlight = false;

function clearScheduledTimer(clearTimeoutFn: typeof clearTimeout = clearTimeout): void {
  if (!scheduledTimer) return;
  clearTimeoutFn(scheduledTimer);
  scheduledTimer = null;
}

function unrefTimer(timer: Timer): void {
  const maybeUnref = (timer as { unref?: () => void }).unref;
  if (typeof maybeUnref === 'function') {
    maybeUnref.call(timer);
  }
}

function readDelayMs(value: number | undefined, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? Math.trunc(value)
    : fallback;
}

export function resetRuntimeAuthFailureReportOutboxDrainSchedulerForTests(): void {
  clearScheduledTimer();
  drainInFlight = false;
}

type DrainScheduleInput = Readonly<{
  outboxDir?: string;
  logger?: RuntimeAuthFailureReportOutboxDrainLogger;
  logPrefix?: string;
  delayMs?: number;
  retryDelayMs?: number;
  limit?: number;
  nowMs?: () => number;
  setTimeoutFn?: typeof setTimeout;
  clearTimeoutFn?: typeof clearTimeout;
  drain?: typeof drainRuntimeAuthFailureReportOutboxToDaemon;
  peekQueuedItems?: typeof peekRuntimeAuthFailureReportOutboxItems;
}>;

function scheduleDrain(input: DrainScheduleInput, automaticAttempt: number): void {
  if (scheduledTimer || drainInFlight) return;

  const setTimeoutFn = input.setTimeoutFn ?? setTimeout;
  const clearTimeoutFn = input.clearTimeoutFn ?? clearTimeout;
  const delayMs = readDelayMs(input.delayMs, DEFAULT_DRAIN_DELAY_MS);
  scheduledTimer = setTimeoutFn(() => {
    clearScheduledTimer(clearTimeoutFn);
    void drainOnce(input, automaticAttempt);
  }, delayMs);
  unrefTimer(scheduledTimer);
}

export function scheduleRuntimeAuthFailureReportOutboxDrainToDaemon(
  input: DrainScheduleInput = {},
): void {
  scheduleDrain(input, 1);
}

async function drainOnce(input: DrainScheduleInput, automaticPass: number): Promise<void> {
  if (drainInFlight) return;

  const logger = input.logger ?? defaultLogger;
  const logPrefix = input.logPrefix ?? '[connected-services]';
  const drain = input.drain ?? drainRuntimeAuthFailureReportOutboxToDaemon;

  drainInFlight = true;
  try {
    await drain({
      ...(input.outboxDir ? { outboxDir: input.outboxDir } : {}),
      limit: input.limit ?? DEFAULT_DRAIN_LIMIT,
      ...(input.nowMs ? { nowMs: input.nowMs } : {}),
    });
  } catch (error) {
    logger.debug(`${logPrefix} Failed to drain connected-service runtime auth failure report outbox (non-fatal)`, error);
  } finally {
    drainInFlight = false;
  }

  // The chain ends only when the outbox is empty: every report is delivered or dropped by its owner.
  const queued = await readQueuedItems({ input, logger, logPrefix });
  if (queued.kind === 'empty') return;

  const retryDelayMs = readDelayMs(input.retryDelayMs, DEFAULT_RETRY_DELAY_MS);
  const delayAfterPass = (pass: number): number => Math.min(retryDelayMs * (2 ** (pass - 1)), DEFAULT_MAX_RETRY_DELAY_MS);
  const delayMs = delayAfterPass(automaticPass);
  if (delayMs === DEFAULT_MAX_RETRY_DELAY_MS && (automaticPass === 1 || delayAfterPass(automaticPass - 1) < DEFAULT_MAX_RETRY_DELAY_MS)) {
    // Logged once per chain, when it settles at the capped delay: the reports are still queued and
    // the chain keeps retrying.
    warnQueuedReportsStillRetrying({ input, logger, logPrefix, automaticPasses: automaticPass, retryDelayMs: delayMs, queued });
  }
  scheduleDrain({ ...input, delayMs }, automaticPass + 1);
}

type QueuedItems =
  | Readonly<{ kind: 'empty' }>
  | Readonly<{ kind: 'queued'; items: Awaited<ReturnType<typeof peekRuntimeAuthFailureReportOutboxItems>> }>
  /** The outbox could not be read; it is treated as still holding reports, so the chain retries. */
  | Readonly<{ kind: 'unreadable' }>;

async function readQueuedItems(params: Readonly<{
  input: DrainScheduleInput;
  logger: RuntimeAuthFailureReportOutboxDrainLogger;
  logPrefix: string;
}>): Promise<QueuedItems> {
  const peekQueuedItems = params.input.peekQueuedItems ?? peekRuntimeAuthFailureReportOutboxItems;
  try {
    const items = await peekQueuedItems({
      ...(params.input.outboxDir ? { outboxDir: params.input.outboxDir } : {}),
    });
    return items.length > 0 ? { kind: 'queued', items } : { kind: 'empty' };
  } catch (error) {
    params.logger.debug(
      `${params.logPrefix} Failed to read connected-service runtime auth failure report outbox after a drain pass; retrying (non-fatal)`,
      error,
    );
    return { kind: 'unreadable' };
  }
}

function warnQueuedReportsStillRetrying(params: Readonly<{
  input: DrainScheduleInput;
  logger: RuntimeAuthFailureReportOutboxDrainLogger;
  logPrefix: string;
  automaticPasses: number;
  retryDelayMs: number;
  queued: Exclude<QueuedItems, Readonly<{ kind: 'empty' }>>;
}>): void {
  const nowMs = params.input.nowMs?.() ?? Date.now();
  const oldest = params.queued.kind === 'queued' ? params.queued.items[0] ?? null : null;
  const message = `${params.logPrefix} Connected-service runtime auth failure reports are still queued; the drain chain keeps retrying at its capped delay`;
  const fields = {
    automaticPasses: params.automaticPasses,
    retryDelayMs: params.retryDelayMs,
    queuedItemCount: params.queued.kind === 'queued' ? params.queued.items.length : null,
    oldestQueuedItem: oldest ? {
      reportId: oldest.reportId,
      sessionId: oldest.sessionId,
      createdAtMs: oldest.createdAtMs,
      updatedAtMs: oldest.updatedAtMs,
      ageSinceCreatedMs: nowMs - oldest.createdAtMs,
      attemptCount: oldest.attemptCount,
    } : null,
  };
  try {
    if (params.logger.warnFile) {
      params.logger.warnFile(message, fields);
      return;
    }
    defaultLogger.warnFile(message, fields);
  } catch {
    // A failing diagnostic sink must not change the outbox or its drain chain.
  }
}

type ReportIntake = (body: RuntimeAuthFailureReportBody) => Promise<RuntimeAuthFailureReportResult>;

export function createDaemonRuntimeAuthReportOutbox(
  intake: ReportIntake,
  isRetiredSessionReporter: (sessionId: string, pid: number) => boolean,
  outboxDir?: string,
) {
  // Scan the entire shared outbox. Sessions awaiting reattachment must
  // never block later reports behind the runner's eight-item limit.
  const drain = () => drainRuntimeAuthFailureReportOutboxToDaemon({ outboxDir, notify: intake, isRetiredSessionReporter });
  const schedule = () => scheduleRuntimeAuthFailureReportOutboxDrainToDaemon({ outboxDir, drain });
  return {
    async intake(body: RuntimeAuthFailureReportBody) {
      const result = await intake(body);
      // A legacy runner submits its own PID even for another session's file.
      // Wake the daemon on a retryable refusal. Only the persisted report
      // goes back through intake, never the rejected body with its PID removed.
      if (body.reportingPid && body.reportId && !result.ok
        && result.errorCode === 'connected_service_runtime_auth_recovery_intake_failed') {
        schedule();
      }
      return result;
    },
    async drainAtStartup() {
      try {
        const result = await drain();
        if (result.retried > 0) schedule();
        return result;
      } catch (error) {
        schedule();
        throw error;
      }
    },
  };
}
