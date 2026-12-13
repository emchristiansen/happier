import { createClaudeProviderActivityLedger } from '@/backends/claude/providerActivity/createClaudeProviderActivityLedger';
import { createClaudeProviderRuntimeActivityAdapter } from '@/backends/claude/providerActivity/createClaudeProviderRuntimeActivityAdapter';
import { afterEach, expect, it, vi } from 'vitest';
import { createClaudeRefreshRestartGate, type ClaudeProviderTaskState, type ClaudeRefreshRestartDecision } from './claudeRefreshRestart';

afterEach(() => vi.useRealTimers());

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
      ? { type, sessionId: 's1', taskId, headless: true }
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
