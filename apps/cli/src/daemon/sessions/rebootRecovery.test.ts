import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { createRebootRecovery, SessionIntentError, type RebootRunner } from './rebootRecovery';

const dirs: string[] = [];
afterEach(() => {
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function fixture() {
  const directory = mkdtempSync(join(tmpdir(), 'boot-'));
  dirs.push(directory);
  const report = vi.fn();
  const isRunning = vi.fn(async () => false);
  const open = () => createRebootRecovery({ directory, report, warn: vi.fn(), isRunning, getActiveRegisteredRunner: async () => null });
  return { open, directory, report, isRunning };
}

describe.runIf(process.platform === 'linux')('runner reboot recovery', () => {
  it('keeps intent across starts, clearing only the admitted interruption', async () => {
    const { open } = fixture();
    const daemon = open();
    daemon.register('PID-123');
    daemon.register('busy');
    daemon.recordTurn('busy', 'turn');
    const resume = vi.fn(async (_runner: RebootRunner) => 'restored' as const);
    await daemon.drain(resume);
    expect(resume).not.toHaveBeenCalled();
    const next = open();
    await next.drain(resume);
    await next.drain(resume);
    expect(resume).toHaveBeenCalledTimes(1);
    expect(resume.mock.calls[0]?.[0]).toMatchObject({ sessionId: 'busy', turnId: 'turn', interrupted: true });
    await open().drain(resume);
    expect(resume.mock.calls[1]?.[0]).toMatchObject({ sessionId: 'busy', turnId: null });
  });

  it('does not interrupt a runner whose lock survived without an adopted PID marker', async () => {
    const { open, isRunning } = fixture();
    open().register('busy', 'turn');
    isRunning.mockResolvedValue(true);
    const resume = vi.fn(async () => 'restored' as const);
    const daemon = open();
    expect(await daemon.drain(resume)).toBe(true);
    expect(resume).not.toHaveBeenCalled();
    isRunning.mockResolvedValue(false);
    await daemon.drain(resume);
    expect(resume).toHaveBeenCalledWith(expect.objectContaining({ turnId: 'turn', interrupted: true }), expect.any(Function), false);
  });

  it('retains work across a second crash between launch and Pending admission', async () => {
    const { open } = fixture();
    open().register('busy', 'turn');
    await open().drain(async () => 'retry');
    const next = open();
    next.adopt({ pid: 42, happySessionId: 'busy', startedBy: 'daemon' });
    const resume = vi.fn(async (_runner: RebootRunner) => 'restored' as const);
    await next.drain(resume);
    expect(resume.mock.calls[0]?.[0].turnId).toBe('turn');
  });

  it('reports typed persistence errors, retries, and never acknowledges a failed registration', async () => {
    const { open, directory, report } = fixture();
    const daemon = open();
    rmSync(directory, { recursive: true });
    expect(() => daemon.register('bad')).toThrow(SessionIntentError);
    expect(report.mock.calls[0]?.[0]).toMatchObject({ code: 'session_intent_persistence_failed', operation: 'write' });
    report.mockImplementationOnce(() => mkdirSync(directory));
    daemon.register('bad');
    const resume = vi.fn(async () => 'restored' as const);
    await open().drain(resume);
    expect(resume).toHaveBeenCalledTimes(1);
  });

  it('keeps failed recoveries across daemon restarts, lets peers proceed and honors explicit stop', async () => {
    const { open } = fixture();
    const first = open();
    for (const id of ['bad', 'ok', 'stop']) first.register(id);
    const daemon = open();
    const seen: string[] = [];
    await daemon.drain(async ({ sessionId }) => {
      seen.push(sessionId);
      if (sessionId === 'bad') throw new Error('offline');
      if (sessionId === 'stop') daemon.cancel(sessionId);
      return 'restored';
    });
    expect(seen.sort()).toEqual(['bad', 'ok', 'stop']);
    const retried: string[] = [];
    await open().drain(async ({ sessionId }) => {
      retried.push(sessionId);
      return 'retired';
    });
    expect(retried.sort()).toEqual(['bad', 'ok']);
  });
});
