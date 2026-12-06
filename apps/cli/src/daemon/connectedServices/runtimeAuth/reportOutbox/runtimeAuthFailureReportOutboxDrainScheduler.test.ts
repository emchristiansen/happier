import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  resetRuntimeAuthFailureReportOutboxDrainSchedulerForTests,
  scheduleRuntimeAuthFailureReportOutboxDrainToDaemon,
} from './runtimeAuthFailureReportOutboxDrainScheduler';
import type { RuntimeAuthFailureReportOutboxItem } from './runtimeAuthFailureReportOutboxTypes';
import { logger as defaultLogger } from '@/ui/logger';

function buildQueuedItem(input: Readonly<{
  reportId: string;
  sessionId: string;
  createdAtMs: number;
  updatedAtMs: number;
  attemptCount: number;
}>): RuntimeAuthFailureReportOutboxItem {
  return {
    schemaVersion: 1,
    fileId: `report-${input.reportId}`,
    reportKey: `runtime-auth-failure-report:v1:${input.reportId}`,
    reportId: input.reportId,
    sessionId: input.sessionId,
    switchesThisTurn: 0,
    classification: {
      kind: 'usage_limit',
      serviceId: 'claude-subscription',
      profileId: 'primary',
      groupId: null,
      resetsAtMs: null,
      planType: null,
      rateLimits: null,
      source: 'structured_provider_error',
    },
    attemptCount: input.attemptCount,
    createdAtMs: input.createdAtMs,
    updatedAtMs: input.updatedAtMs,
  };
}

const peekNothingQueued = async (): Promise<RuntimeAuthFailureReportOutboxItem[]> => [];

describe('runtimeAuthFailureReportOutboxDrainScheduler', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    resetRuntimeAuthFailureReportOutboxDrainSchedulerForTests();
  });

  afterEach(() => {
    resetRuntimeAuthFailureReportOutboxDrainSchedulerForTests();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('coalesces duplicate schedules into one outbox drain', async () => {
    const drain = vi.fn(async () => ({ delivered: 1, dropped: 0, retried: 0 }));

    scheduleRuntimeAuthFailureReportOutboxDrainToDaemon({
      outboxDir: '/tmp/outbox',
      delayMs: 10,
      drain,
      peekQueuedItems: peekNothingQueued,
    });
    scheduleRuntimeAuthFailureReportOutboxDrainToDaemon({
      outboxDir: '/tmp/outbox',
      delayMs: 10,
      drain,
      peekQueuedItems: peekNothingQueued,
    });

    expect(drain).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(10);

    expect(drain).toHaveBeenCalledOnce();
    expect(drain).toHaveBeenCalledWith({
      outboxDir: '/tmp/outbox',
      limit: 8,
    });
  });

  it('backs off and retries while the outbox still holds reports', async () => {
    const drain = vi
      .fn()
      .mockResolvedValueOnce({ delivered: 0, dropped: 0, retried: 1 })
      .mockResolvedValueOnce({ delivered: 1, dropped: 0, retried: 0 });
    const queuedItem = buildQueuedItem({
      reportId: 'runtime-auth-report:retry', sessionId: 'session-retry',
      createdAtMs: 1_700_000_000_000, updatedAtMs: 1_700_000_000_000, attemptCount: 1,
    });
    const peekQueuedItems = vi.fn()
      .mockResolvedValueOnce([queuedItem])
      .mockResolvedValueOnce([]);

    scheduleRuntimeAuthFailureReportOutboxDrainToDaemon({
      delayMs: 10,
      retryDelayMs: 20,
      drain,
      peekQueuedItems,
    });

    await vi.advanceTimersByTimeAsync(10);
    expect(drain).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(19);
    expect(drain).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(1);
    expect(drain).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(120_000);
    expect(drain).toHaveBeenCalledTimes(2);
  });

  // Incident 2026-12-06: the daemon refused the explainer's and the queue-owner's limit reports with a
  // retryable 503 for 9 minutes; the chain stopped after 8 passes and the reports sat queued until a
  // person restarted the sessions. The chain now never gives up while reports are queued.
  it('never gives up while reports stay queued, at a backoff capped at 60 s, and says so once', async () => {
    const drain = vi.fn(async () => ({ delivered: 0, dropped: 0, retried: 1 }));
    const peekQueuedItems = vi.fn(async () => [buildQueuedItem({
      reportId: 'runtime-auth-report:refused', sessionId: 'session-refused',
      createdAtMs: 1_700_000_000_000, updatedAtMs: 1_700_000_000_000, attemptCount: 9,
    })]);
    const logger = { debug: vi.fn(), warnFile: vi.fn() };

    scheduleRuntimeAuthFailureReportOutboxDrainToDaemon({
      delayMs: 10,
      retryDelayMs: 10_000,
      nowMs: () => 1_700_000_090_000,
      logger,
      logPrefix: '[test]',
      drain,
      peekQueuedItems,
    });

    await vi.advanceTimersByTimeAsync(10);
    // Passes 1 to 3 wait 10, 20 and 40 s; every later pass waits the 60 s cap.
    await vi.advanceTimersByTimeAsync(10_000 + 20_000 + 40_000);
    expect(drain).toHaveBeenCalledTimes(4);
    await vi.advanceTimersByTimeAsync(59_999);
    expect(drain).toHaveBeenCalledTimes(4);
    await vi.advanceTimersByTimeAsync(1);
    expect(drain).toHaveBeenCalledTimes(5);
    await vi.advanceTimersByTimeAsync(60_000 * 100);
    expect(drain).toHaveBeenCalledTimes(105);

    expect(logger.warnFile).toHaveBeenCalledOnce();
    expect(logger.warnFile).toHaveBeenCalledWith(
      '[test] Connected-service runtime auth failure reports are still queued; the drain chain keeps retrying at its capped delay',
      {
        automaticPasses: 4,
        retryDelayMs: 60_000,
        queuedItemCount: 1,
        oldestQueuedItem: {
          reportId: 'runtime-auth-report:refused',
          sessionId: 'session-refused',
          createdAtMs: 1_700_000_000_000,
          updatedAtMs: 1_700_000_000_000,
          ageSinceCreatedMs: 90_000,
          attemptCount: 9,
        },
      },
    );
  });

  it('keeps draining when a full pass leaves reports beyond its limit', async () => {
    const drain = vi.fn(async () => ({ delivered: 8, dropped: 0, retried: 0 }));
    const peekQueuedItems = vi.fn()
      .mockResolvedValueOnce([buildQueuedItem({
        reportId: 'runtime-auth-report:beyond-limit', sessionId: 'session-beyond-limit',
        createdAtMs: 1_700_000_000_000, updatedAtMs: 1_700_000_000_000, attemptCount: 1,
      })])
      .mockResolvedValueOnce([]);

    scheduleRuntimeAuthFailureReportOutboxDrainToDaemon({
      delayMs: 10,
      retryDelayMs: 20,
      drain,
      peekQueuedItems,
    });
    await vi.advanceTimersByTimeAsync(10);
    await vi.advanceTimersByTimeAsync(120_000);

    expect(drain).toHaveBeenCalledTimes(2);
    expect(peekQueuedItems).toHaveBeenCalledWith({});
  });

  it('retries when the outbox cannot be read after a pass', async () => {
    const drain = vi.fn(async () => ({ delivered: 0, dropped: 0, retried: 0 }));
    const peekQueuedItems = vi.fn()
      .mockRejectedValueOnce(new Error('EIO'))
      .mockResolvedValueOnce([]);
    const logger = { debug: vi.fn(), warnFile: vi.fn() };

    scheduleRuntimeAuthFailureReportOutboxDrainToDaemon({
      delayMs: 10, retryDelayMs: 20, logger, logPrefix: '[test]', drain, peekQueuedItems,
    });
    await vi.advanceTimersByTimeAsync(10);
    await vi.advanceTimersByTimeAsync(120_000);

    expect(drain).toHaveBeenCalledTimes(2);
    expect(logger.debug).toHaveBeenCalledOnce();
  });

  it('writes the still-queued warning only to the default log file when the caller passes a debug-only logger', async () => {
    const drain = vi.fn(async () => ({ delivered: 0, dropped: 0, retried: 1 }));
    const peekQueuedItems = vi.fn(async () => [
      buildQueuedItem({
        reportId: 'runtime-auth-report:default-sink',
        sessionId: 'session-default-sink',
        createdAtMs: 1_700_000_000_000,
        updatedAtMs: 1_700_000_000_000,
        attemptCount: 1,
      }),
    ]);
    const warnFile = vi.spyOn(defaultLogger, 'warnFile').mockImplementation(() => {});
    const consoleWarn = vi.spyOn(defaultLogger, 'warn');
    const stdout = vi.spyOn(console, 'log');

    scheduleRuntimeAuthFailureReportOutboxDrainToDaemon({
      delayMs: 10,
      retryDelayMs: 60_000,
      nowMs: () => 1_700_000_001_000,
      logger: { debug: vi.fn() },
      logPrefix: '[test]',
      drain,
      peekQueuedItems,
    });
    await vi.advanceTimersByTimeAsync(10);
    await vi.advanceTimersByTimeAsync(120_000);

    expect(warnFile).toHaveBeenCalledOnce();
    expect(warnFile).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({
      queuedItemCount: 1,
      oldestQueuedItem: expect.objectContaining({ reportId: 'runtime-auth-report:default-sink' }),
    }));
    expect(consoleWarn).not.toHaveBeenCalled();
    expect(stdout).not.toHaveBeenCalled();
  });

  it('does not warn when the automatic chain drains the outbox clean', async () => {
    const drain = vi
      .fn()
      .mockResolvedValueOnce({ delivered: 0, dropped: 0, retried: 1 })
      .mockResolvedValueOnce({ delivered: 1, dropped: 0, retried: 0 });
    const queuedOnce = buildQueuedItem({
      reportId: 'runtime-auth-report:clean', sessionId: 'session-clean',
      createdAtMs: 1_700_000_000_000, updatedAtMs: 1_700_000_000_000, attemptCount: 1,
    });
    const peekQueuedItems = vi.fn().mockResolvedValueOnce([queuedOnce]).mockResolvedValueOnce([]);
    const logger = { debug: vi.fn(), warnFile: vi.fn() };

    scheduleRuntimeAuthFailureReportOutboxDrainToDaemon({
      delayMs: 10,
      retryDelayMs: 20,
      logger,
      drain,
      peekQueuedItems,
    });
    await vi.advanceTimersByTimeAsync(10);
    await vi.advanceTimersByTimeAsync(20);
    await vi.advanceTimersByTimeAsync(120_000);

    expect(drain).toHaveBeenCalledTimes(2);
    expect(peekQueuedItems).toHaveBeenCalledTimes(2);
    expect(logger.warnFile).not.toHaveBeenCalled();
    expect(logger.debug).not.toHaveBeenCalled();
  });
});
