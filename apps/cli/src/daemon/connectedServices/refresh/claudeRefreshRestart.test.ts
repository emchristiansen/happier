import { createClaudeProviderActivityLedger, readClaudeProviderTaskActivity } from '@/backends/claude/providerActivity/createClaudeProviderActivityLedger';
import { createClaudeProviderRuntimeActivityAdapter } from '@/backends/claude/providerActivity/createClaudeProviderRuntimeActivityAdapter';
import { afterEach, expect, it, vi } from 'vitest';
import { createClaudeRefreshRestartGate, type ClaudeProviderTaskState, type ClaudeRefreshRestartDecision } from './claudeRefreshRestart';

afterEach(() => vi.useRealTimers());

it.each([['local_bash', 'command'], ['monitor', 'monitoring']])('waits for %s alone and reports it every half hour until authentication fails', async (task_type, kind) => {
  vi.useFakeTimers();
  const gate = createClaudeRefreshRestartGate();
  const owner = {};
  const ledger = createClaudeProviderActivityLedger();
  const adapter = createClaudeProviderRuntimeActivityAdapter({
    providerActivityLedger: ledger,
    contributionHandle: { report: async () => {}, markUnknown: async () => {}, dispose: async () => {} },
  });
  await adapter.activateObservation('observer-installed');
  const activity = readClaudeProviderTaskActivity({ type: 'system', subtype: 'task_started', task_type, task_id: 't1', session_id: 's1' });
  if (!activity) throw new Error('Missing typed start');
  await adapter.observeActivity({ activity, evidence: 'live' });
  const stuck = vi.fn(() => ledger.activeTaskKinds());
  const signal = vi.fn();
  const done = gate.run<{ signaled: boolean }>({
    owner, profileId: 'work', launchRevision: 'launch', read: async () => adapter.readObservedState(), turnInProgress: () => false,
    consumeIdle: () => false, log: vi.fn(), stuck, superseded: { signaled: false },
    request: async (probe, check) => {
      expect(await probe()).toBe('auth_failed');
      signal(check());
      return { signaled: true };
    },
  });
  expect(gate.matchesLaunch(owner, 'work', 'launch')).toBe(true);
  expect(gate.matchesLaunch({}, 'work', 'launch')).toBe(false);
  expect(gate.matchesLaunch(owner, 'other', 'launch')).toBe(false);
  expect(gate.matchesLaunch(owner, 'work', 'previous')).toBe(false);
  await vi.advanceTimersByTimeAsync(60 * 60_000);
  expect(signal).not.toHaveBeenCalled();
  expect(stuck).toHaveBeenCalledTimes(2);
  expect(stuck).toHaveLastReturnedWith([kind]);
  expect(gate.authFailed(owner, 'other')).toBe(false);
  expect(gate.authFailed(owner, 'work')).toBe(true);
  expect(gate.authFailed(owner, 'work')).toBe(true);
  await done;
  await vi.advanceTimersByTimeAsync(30 * 60_000);
  expect(stuck).toHaveBeenCalledTimes(2);
  expect(signal.mock.calls).toEqual([['auth_failed']]);
});

it('retains a live rejection across another refresh of the same running profile', async () => {
  vi.useFakeTimers();
  const gate = createClaudeRefreshRestartGate();
  const owner = {};
  const signal = vi.fn();
  const start = () => gate.run<{ signaled: boolean }>({
    owner, profileId: 'work', turnInProgress: () => true,
    read: () => new Promise<ClaudeProviderTaskState>(() => {}),
    log: vi.fn(), consumeIdle: () => false, superseded: { signaled: false },
    request: async (probe, check) => {
      await probe();
      signal(check());
      return { signaled: true };
    },
  });
  const first = start();
  expect(gate.authFailed(owner, 'work')).toBe(true);
  const next = start();
  await vi.advanceTimersByTimeAsync(0);
  expect(signal.mock.calls).toEqual([['auth_failed']]);
  await expect(first).resolves.toEqual({ signaled: false });
  await expect(next).resolves.toEqual({ signaled: true });
});

it('consumes an early rejection once for its own runner and profile, and drops it on exit', async () => {
  vi.useFakeTimers();
  const gate = createClaudeRefreshRestartGate();
  const owner = {};
  const signal = vi.fn();
  const rejection = { credentialRevision: 'rev-a' };
  const start = (runner: object, profileId: string) => gate.run<{ signaled: boolean }>({
    owner: runner, profileId, rejection, read: async () => 'active', turnInProgress: () => true,
    consumeIdle: () => false, log: vi.fn(), superseded: { signaled: false },
    request: async (_, check) => { signal(runner, profileId, check()); return { signaled: true }; },
  });
  expect(gate.authFailed(owner, 'work', rejection)).toBe(false);
  const otherRunner = start({}, 'work');
  const otherProfile = start(owner, 'home');
  await vi.advanceTimersByTimeAsync(0);
  expect(signal).not.toHaveBeenCalled();
  const matching = start(owner, 'work');
  await vi.advanceTimersByTimeAsync(0);
  expect(signal.mock.calls).toEqual([[owner, 'work', 'auth_failed']]);
  await matching;
  const next = start(owner, 'work');
  await vi.advanceTimersByTimeAsync(0);
  gate.forget(owner);
  gate.authFailed(owner, 'work', rejection);
  gate.forget(owner);
  const reused = start(owner, 'work');
  await vi.advanceTimersByTimeAsync(0);
  gate.stop();
  await Promise.all([otherRunner, otherProfile, next, reused]);
  expect(signal).toHaveBeenCalledOnce();
});

it.each(['later rotation', 'different recovery', 'live refresh or member switch'])('waits for idle after a %s supersedes a rejection', async (recovery) => {
  vi.useFakeTimers();
  const gate = createClaudeRefreshRestartGate();
  const owner = {};
  const rejection = { credentialRevision: 'rev-a' };
  const signal = vi.fn();
  let busy = true;
  expect(gate.authFailed(owner, 'work', rejection)).toBe(false);
  const applied = recovery === 'live refresh or member switch';
  if (applied) gate.hotApplied(owner, ['claude-subscription']);
  const start = (cause?: typeof rejection) => gate.run<{ signaled: boolean }>({
    owner, profileId: 'work', rejection: cause,
    read: async () => busy ? 'active' : 'idle', turnInProgress: () => busy,
    consumeIdle: () => true, log: vi.fn(), superseded: { signaled: false },
    request: async (_, check) => { signal(check()); return { signaled: true }; },
  });
  // Even a delayed handoff of the original refresh cannot revive a recovered rejection.
  const delayed = applied ? start(rejection) : undefined;
  await vi.advanceTimersByTimeAsync(0);
  const later = start(recovery === 'different recovery' ? { ...rejection } : undefined);
  await vi.advanceTimersByTimeAsync(0);
  expect(signal).not.toHaveBeenCalled();
  busy = false;
  gate.revisit(owner);
  await Promise.all([delayed, later]);
  expect(signal.mock.calls).toEqual([['provider_idle']]);
});

it('checks again on each tick and logs only fresh blockers until a missed idle wake is recovered', async () => {
  vi.useFakeTimers();
  const gate = createClaudeRefreshRestartGate();
  const states: ClaudeProviderTaskState[] = ['active', 'unknown', 'idle'];
  let last: ClaudeProviderTaskState = 'unknown';
  const stuck = vi.fn(() => last);
  const signal = vi.fn();
  const done = gate.run<{ signaled: boolean }>({
    owner: {}, read: async () => last = states.shift() ?? 'idle', turnInProgress: () => false,
    consumeIdle: () => true, log: vi.fn(), stuck, superseded: { signaled: false },
    request: async (probe, check) => {
      await probe();
      signal(check());
      return { signaled: true };
    },
  });
  await vi.advanceTimersByTimeAsync(30 * 60_000);
  expect(stuck).toHaveLastReturnedWith('unknown');
  expect(signal).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(30 * 60_000);
  expect(signal.mock.calls).toEqual([['provider_idle']]);
  expect(stuck).toHaveBeenCalledTimes(1);
  await done;
});

it('does not label unclassified work as an agent', () => {
  const ledger = createClaudeProviderActivityLedger();
  ledger.apply({ type: 'started', sessionId: 's', taskId: 'untyped' });
  expect(ledger.activeTaskKinds()).toEqual(['unknown']);
  ledger.apply({ type: 'started', sessionId: 's', taskId: 'known', source: 'hook-agent-launch' });
  expect(ledger.activeTaskKinds()).toEqual(['unknown', 'agent']);
});

function runner(initial: ClaudeProviderTaskState) {
  vi.useFakeTimers();
  const gate = createClaudeRefreshRestartGate();
  const owner = {};
  const log = vi.fn();
  let state = initial;
  const signal = vi.fn();
  const request = async (probe: () => Promise<ClaudeRefreshRestartDecision>, atSignal: () => ClaudeRefreshRestartDecision) => {
    await probe();
    const reason = atSignal();
    if (reason === 'defer' || reason === 'superseded') return { signaled: false };
    signal(reason);
    return { signaled: true };
  };
  const start = (beforeSignal = () => {}) => gate.run({
    owner, consumeIdle: () => true, read: async () => state, turnInProgress: () => false, log,
    request: (probe, atSignal) => { beforeSignal(); return request(probe, atSignal); },
    superseded: { signaled: false },
  });
  return { start, log, signal, observe(next: ClaudeProviderTaskState) { state = next; gate.revisit(owner); } };
}

it.each(['active', 'unknown'] as const)('preserves %s work and restarts once at idle without a new turn', async (initial) => {
  const r = runner(initial);
  const done = r.start();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.log).toHaveBeenCalledWith('defer');
  expect(r.signal).not.toHaveBeenCalled();
  r.observe('idle');
  await expect(done).resolves.toEqual({ signaled: true });
  r.observe('idle');
  await vi.runAllTimersAsync();
  expect(r.signal.mock.calls).toEqual([['provider_idle']]);
  expect(r.log.mock.calls).toEqual([['defer'], ['provider_idle']]);
});

it('waits through expiry and another rotation when background work starts during signal validation', async () => {
  const r = runner('idle');
  const first = r.start(() => r.observe('active'));
  await vi.advanceTimersByTimeAsync(0);
  const second = r.start();
  await expect(first).resolves.toEqual({ signaled: false });
  await vi.advanceTimersByTimeAsync(601_000);
  expect(r.signal).not.toHaveBeenCalled();
  r.observe('idle');
  await expect(second).resolves.toEqual({ signaled: true });
  expect(r.signal.mock.calls).toEqual([['provider_idle']]);
});

it('keeps an ongoing turn even when the provider task ledger is idle', async () => {
  vi.useFakeTimers();
  const gate = createClaudeRefreshRestartGate();
  const owner = {};
  let turn = true;
  const request = vi.fn(async (probe: () => Promise<ClaudeRefreshRestartDecision>, check: () => ClaudeRefreshRestartDecision) => {
    await probe();
    return { signaled: check() === 'provider_idle' };
  });
  const done = gate.run({ owner, turnInProgress: () => turn, consumeIdle: () => true, log: vi.fn(), superseded: { signaled: false },
    read: async () => 'idle', request });
  await vi.advanceTimersByTimeAsync(0);
  expect(request).not.toHaveBeenCalled();
  turn = false;
  gate.revisit(owner);
  await expect(done).resolves.toEqual({ signaled: true });
});

it('refuses an idle grant revoked during binding validation before the wake arrives', async () => {
  vi.useFakeTimers();
  const gate = createClaudeRefreshRestartGate();
  const owner = {};
  let active = false;
  let grant = false;
  let first = true;
  const signal = vi.fn();
  const done = gate.run({ owner, turnInProgress: () => false, superseded: { signaled: false }, log: vi.fn(),
    read: async (arm: boolean) => {
      if (arm && !active) grant = true;
      return active ? 'active' : 'idle';
    },
    consumeIdle: () => { const held = grant; grant = false; return held; },
    request: async (probe, check) => {
      await probe();
      if (first) {
        first = false;
        await Promise.resolve(); // Account currentness is still being checked in the daemon.
        active = true;
        grant = false; // The runner observes work before its notification reaches the daemon.
      }
      if (check() !== 'provider_idle') return { signaled: false };
      signal();
      return { signaled: true };
    },
  });
  await vi.advanceTimersByTimeAsync(0);
  expect(signal).not.toHaveBeenCalled();
  active = false;
  gate.revisit(owner);
  await expect(done).resolves.toEqual({ signaled: true });
  expect(signal).toHaveBeenCalledOnce();
});

it('waits for the last background task between turns and restarts exactly once on its terminal event', async () => {
  vi.useFakeTimers();
  const gate = createClaudeRefreshRestartGate();
  const owner = {};
  const adapter = createClaudeProviderRuntimeActivityAdapter({
    providerActivityLedger: createClaudeProviderActivityLedger(),
    contributionHandle: { report: async () => {}, markUnknown: async () => {}, dispose: async () => {} },
    notifyDaemon: async () => gate.revisit(owner),
  });
  await adapter.activateObservation('observer-installed');
  const observe = (type: 'started' | 'terminal', taskId: string) =>
    adapter.observeActivity({ activity: type === 'started' && taskId !== 'agent'
      ? { type, sessionId: 's1', taskId, headlessKind: taskId === 'bash' ? 'command' : 'monitoring' }
      : { type, sessionId: 's1', taskId }, evidence: 'live' });
  await observe('started', 'agent');
  await observe('started', 'bash');
  await observe('started', 'monitor');
  const signal = vi.fn();
  const done = gate.run({
    owner, read: async () => adapter.readObservedState(),
    consumeIdle: () => true, turnInProgress: () => false, log: vi.fn(), superseded: { signaled: false },
    request: async (probe, check) => {
      await probe();
      const decision = check();
      if (decision !== 'provider_idle') return { signaled: false };
      signal(decision);
      return { signaled: true };
    },
  });
  await observe('terminal', 'bash');
  await observe('terminal', 'monitor');
  await vi.advanceTimersByTimeAsync(181_000);
  expect(signal).not.toHaveBeenCalled();
  await observe('terminal', 'agent');
  await expect(done).resolves.toEqual({ signaled: true });
  expect(signal.mock.calls).toEqual([['provider_idle']]);
});
