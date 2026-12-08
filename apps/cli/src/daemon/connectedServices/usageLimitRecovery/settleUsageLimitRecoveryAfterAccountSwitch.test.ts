import { describe, expect, it, vi } from 'vitest';
import type { SessionUsageLimitRecoveryV1 } from '@happier-dev/protocol';

import { settleUsageLimitRecoveryAfterAccountSwitch } from './settleUsageLimitRecoveryAfterAccountSwitch';

const sessionId = 'c123456789012345678901234';

function cancelledRecovery(runtimeAuthRecoveryAttemptId: string | null): SessionUsageLimitRecoveryV1 {
  return {
    v: 1, status: 'cancelled', issueFingerprint: 'quota-interruption', armedAtMs: 100,
    ...(runtimeAuthRecoveryAttemptId ? { runtimeAuthRecoveryAttemptId } : {}),
    resetAtMs: null, nextCheckAtMs: null, attemptCount: 1, maxAttempts: 3, lastProbeError: null,
    resumePromptMode: 'standard', selectedAuth: { kind: 'native' },
  };
}

describe('settleUsageLimitRecoveryAfterAccountSwitch', () => {
  it('cancels the exact daemon attempt after settling a daemon-owned recovery', async () => {
    const order: string[] = [];
    const cancelRuntimeAuthRecoveryAttempt = vi.fn(async () => { order.push('runtime_auth'); });
    const cancelInactiveUsageLimitRecovery = vi.fn(async () => { order.push('inactive'); });
    const settled = cancelledRecovery('previous-account');
    const result = await settleUsageLimitRecoveryAfterAccountSwitch({
      sessionId,
      persistSettlement: async () => { order.push('metadata'); return { kind: 'settled', settled }; },
      cancelRuntimeAuthRecoveryAttempt,
      cancelInactiveUsageLimitRecovery,
    });
    expect(result).toEqual({ kind: 'settled', settled });
    expect(order).toEqual(['metadata', 'runtime_auth']);
    expect(cancelRuntimeAuthRecoveryAttempt).toHaveBeenCalledWith({ sessionId, attemptId: 'previous-account' });
    expect(cancelInactiveUsageLimitRecovery).not.toHaveBeenCalled();
  });

  it('cancels the inactive usage-limit owner after settling a session-owned recovery', async () => {
    const cancelRuntimeAuthRecoveryAttempt = vi.fn(async () => {});
    const cancelInactiveUsageLimitRecovery = vi.fn(async () => {});
    await settleUsageLimitRecoveryAfterAccountSwitch({
      sessionId,
      persistSettlement: async () => ({ kind: 'settled', settled: cancelledRecovery(null) }),
      cancelRuntimeAuthRecoveryAttempt,
      cancelInactiveUsageLimitRecovery,
    });
    expect(cancelInactiveUsageLimitRecovery).toHaveBeenCalledWith(sessionId);
    expect(cancelRuntimeAuthRecoveryAttempt).not.toHaveBeenCalled();
  });

  it('touches no daemon owner when nothing needed settling', async () => {
    const cancelRuntimeAuthRecoveryAttempt = vi.fn(async () => {});
    const cancelInactiveUsageLimitRecovery = vi.fn(async () => {});
    expect(await settleUsageLimitRecoveryAfterAccountSwitch({
      sessionId,
      persistSettlement: async () => ({ kind: 'nothing_to_settle' }),
      cancelRuntimeAuthRecoveryAttempt,
      cancelInactiveUsageLimitRecovery,
    })).toEqual({ kind: 'nothing_to_settle' });
    expect(cancelRuntimeAuthRecoveryAttempt).not.toHaveBeenCalled();
    expect(cancelInactiveUsageLimitRecovery).not.toHaveBeenCalled();
  });
});
