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
  const start = (expiry: number, beforeSignal = () => {}) => gate.run({
    owner, expiresAt: Date.now() + expiry, read: async () => state, turnInProgress: () => false, log,
    request: (probe, atSignal) => { beforeSignal(); return request(probe, atSignal); },
    superseded: { signaled: false },
  });
  return { start, log, signal, observe(next: ClaudeProviderTaskState) { state = next; gate.revisit(owner); } };
}

it.each(['active', 'unknown'] as const)('preserves %s work and restarts once at idle without a new turn', async (initial) => {
  const r = runner(initial);
  const done = r.start(600_000);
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

it('rechecks during the signal delay and wakes at the original deadline after another rotation', async () => {
  const r = runner('idle');
  const first = r.start(180_000, () => r.observe('active'));
  await vi.advanceTimersByTimeAsync(0);
  const second = r.start(600_000);
  await expect(first).resolves.toEqual({ signaled: false });
  await vi.advanceTimersByTimeAsync(59_999);
  expect(r.signal).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  await expect(second).resolves.toEqual({ signaled: true });
  expect(r.signal.mock.calls).toEqual([['old_token_expiry_deadline']]);
  expect(r.log).toHaveBeenCalledWith('old_token_expiry_deadline');
});
