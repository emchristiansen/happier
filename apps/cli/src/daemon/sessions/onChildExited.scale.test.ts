import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { describe, expect, it, vi } from 'vitest';

import { createDeferred } from '@/testkit/async/deferred';
import type { TrackedSession } from '../types';
import { createOnChildExited, shareStoppedRunnerExit } from './onChildExited';
import { waitForTrackedRunnerProcessesExit } from './waitForTrackedRunnerProcessesExit';

describe('stopped runner exit', () => {
  it.each(['event', 'probe'])('retires once among 250 sessions when the %s arrives first', async (first) => {
    const child = spawn(process.execPath, ['-e', 'process.stdin.resume()'], { stdio: ['pipe', 'ignore', 'ignore'] });
    const exited = once(child, 'exit');
    child.stdin.end();
    await exited;
    const pid = child.pid!;
    const sessions = new Map<number, TrackedSession>();
    for (let i = 1; i < 250; i++) {
      sessions.set(pid + i, { pid: pid + i, happySessionId: `other-${i}`, startedBy: 'daemon' });
    }
    const retirement = createDeferred();
    sessions.set(pid, { pid, childProcess: child, startedBy: 'daemon', happySessionId: 'stopped', stopRequestedAtMs: Date.now() });
    const removeSessionMarkerFn = vi.fn(() => retirement.promise);
    const handle = shareStoppedRunnerExit(sessions, createOnChildExited({
      pidToTrackedSession: sessions, spawnResourceCleanupByPid: new Map(), sessionAttachCleanupByPid: new Map(),
      getApiMachineForSessions: () => null, removeSessionMarkerFn,
    }));
    const observed = createDeferred();
    const event = () => handle(pid, { reason: 'process-exited', code: child.exitCode, signal: child.signalCode });
    const probe = () => waitForTrackedRunnerProcessesExit({
      runners: [{ pid }], timeoutMs: 0, pollIntervalMs: 0, readRunState: async () => 'dead',
      onExitObserved: (observedPid, exit) => {
        const completion = handle(observedPid, exit);
        observed.resolve();
        return completion;
      },
    });
    const firstEvent = first === 'event' ? event() : null;
    const stop = probe();
    await observed.promise;
    const childExit = firstEvent ?? event();
    let settled = false;
    void Promise.race([stop, childExit]).then(() => { settled = true; });
    await new Promise<void>((resolve) => setImmediate(resolve));
    const settledBeforeRetirement = settled;
    retirement.resolve();
    await childExit;
    expect(await stop).toBe(true);
    expect(settledBeforeRetirement).toBe(false);
    expect(removeSessionMarkerFn).toHaveBeenCalledOnce();
    expect(sessions.has(pid)).toBe(false);
    expect(sessions.size).toBe(249);
  });

  it('allows retry after failed retirement and keeps a reused PID independent', async () => {
    const pid = 100;
    const session = { pid, startedBy: 'daemon', stopRequestedAtMs: 1, happySessionId: 'original' };
    const sessions = new Map([[pid, session]]);
    const release = createDeferred();
    let attempts = 0;
    const handle = shareStoppedRunnerExit(sessions, async (observedPid) => {
      if (sessions.get(observedPid) === session && ++attempts === 1) {
        await release.promise;
      }
      sessions.delete(observedPid);
    });
    const exit = { reason: 'process-missing', code: null, signal: null };
    const failure = expect(handle(pid, exit)).rejects.toThrow('marker failure');
    sessions.set(pid, { ...session, happySessionId: 'replacement' });
    await handle(pid, exit);
    expect(sessions.has(pid)).toBe(false);
    release.reject(new Error('marker failure'));
    await failure;
    sessions.set(pid, session);
    await handle(pid, exit);
    expect(sessions.has(pid)).toBe(false);
    expect(attempts).toBe(2);
  });
});
