import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { createRebootRecovery, type RebootRunner } from './rebootRecovery';

const dirs: string[] = [];
afterEach(() => {
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function fixture() {
  const dir = mkdtempSync(join(tmpdir(), 'boot-'));
  dirs.push(dir);
  const open = (bootId: string) => createRebootRecovery({
    file: join(dir, 'sessions.json'), bootId, warn: vi.fn(),
  });
  return open;
}

describe('runner reboot recovery', () => {
  it('restores fresh and resumed runners once across a boot, preserving interrupted turn identity', async () => {
    const open = fixture();
    const daemon = open('old');
    daemon.capture([{ happySessionId: 'stopped' }]);
    daemon.capture([{ happySessionId: 'PID-123' }, { happySessionId: 'fresh' }, { happySessionId: 'busy', activeTurnId: 'turn' }]);
    const resume = vi.fn(async (_runner: RebootRunner) => 'restored' as const);
    await open('old').drain(resume);
    expect(resume).not.toHaveBeenCalled();
    const next = open('new');
    next.capture([]);
    await next.drain(resume);
    expect(resume.mock.calls.map(([entry]) => entry)).toEqual([
      { sessionId: 'fresh', turnId: null }, { sessionId: 'busy', turnId: 'turn' },
    ]);
    await open('new').drain(resume);
    expect(resume).toHaveBeenCalledTimes(2);
  });

  it('keeps failed recoveries across daemon restarts, lets peers proceed and honors explicit stop', async () => {
    const open = fixture();
    open('one').capture(['bad', 'ok', 'stop'].map(happySessionId => ({ happySessionId })));
    const daemon = open('two');
    const seen: string[] = [];
    await daemon.drain(async ({ sessionId }) => {
      seen.push(sessionId);
      if (sessionId === 'bad') throw new Error('offline');
      if (sessionId === 'stop') {
        daemon.cancel(sessionId);
        return 'retry';
      }
      return 'restored';
    });
    expect(seen).toEqual(['bad', 'ok', 'stop']);
    const retried: string[] = [];
    await open('two').drain(async ({ sessionId }) => {
      retried.push(sessionId);
      return 'retired';
    });
    expect(retried).toEqual(['bad']);
  });
});
