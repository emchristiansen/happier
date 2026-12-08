import { afterEach, describe, expect, it, vi } from 'vitest';
import { SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY, type SessionUsageLimitRecoveryV1 } from '@happier-dev/protocol';

import {
  readPreSwitchUsageLimitRecovery,
  type PreSwitchUsageLimitRecovery,
} from '@/session/usageLimitRecoveryControls/persistUsageLimitRecoveryFieldDurably';

import { waitForCondition } from '@/testkit/async/waitFor';
import { createInactiveUsageLimitRecoveryCheckOwner } from './inactiveUsageLimitRecoveryCheckOwner';
import { settleUsageLimitRecoveryAfterAccountSwitch } from './settleUsageLimitRecoveryAfterAccountSwitch';
import { UsageLimitRecoveryScheduler } from './UsageLimitRecoveryScheduler';

const sessionId = 'c123456789012345678901234';
// Registration commits in a microtask or two; these bound only a broken test.
const REGISTRATION_TIMEOUT_MS = 2_000;
const REGISTRATION_POLL_MS = 1;
// Far beyond the test: no wake fires while it runs.
const NEXT_CHECK_AT_MS = 10_000_000;

function waitingRecovery(issueFingerprint: string, armedAtMs: number): SessionUsageLimitRecoveryV1 {
  return {
    v: 1, status: 'waiting', issueFingerprint, armedAtMs,
    resetAtMs: null, nextCheckAtMs: NEXT_CHECK_AT_MS, attemptCount: 0, maxAttempts: 3, lastProbeError: null,
    resumePromptMode: 'standard', selectedAuth: { kind: 'native' },
  };
}

function cancelled(recovery: SessionUsageLimitRecoveryV1): SessionUsageLimitRecoveryV1 {
  return { ...recovery, status: 'cancelled', nextCheckAtMs: null };
}

function preSwitch(recovery: SessionUsageLimitRecoveryV1): PreSwitchUsageLimitRecovery {
  return readPreSwitchUsageLimitRecovery({ [SESSION_USAGE_LIMIT_RECOVERY_METADATA_KEY]: recovery });
}

describe('settleUsageLimitRecoveryAfterAccountSwitch', () => {
  const schedulers: UsageLimitRecoveryScheduler[] = [];
  afterEach(() => { for (const scheduler of schedulers.splice(0)) scheduler.dispose(); });

  function createInactiveRecovery() {
    const owner = createInactiveUsageLimitRecoveryCheckOwner();
    const scheduler = new UsageLimitRecoveryScheduler({ nowMs: () => 1_000 });
    schedulers.push(scheduler);
    const register = async (recovery: SessionUsageLimitRecoveryV1, runCheckNow: () => Promise<unknown>) => {
      owner.schedule({ sessionId, recovery, runCheckNow, scheduler, onPersistenceError: (error) => { throw error; } });
      await waitForCondition(() => scheduler.read(sessionId)?.issueFingerprint === recovery.issueFingerprint
        && owner.hasRunner(sessionId), { timeoutMs: REGISTRATION_TIMEOUT_MS, intervalMs: REGISTRATION_POLL_MS, label: 'recovery registered' });
    };
    return { owner, scheduler, register };
  }

  it('cancels the settled session-owned recovery and its runner', async () => {
    const inactive = createInactiveRecovery();
    const settledRecovery = waitingRecovery('previous-account', 100);
    await inactive.register(settledRecovery, async () => ({ ok: true }));
    const cancelRuntimeAuthRecoveryAttempt = vi.fn(async () => {});

    await settleUsageLimitRecoveryAfterAccountSwitch({
      sessionId, switchAction: 'restart_requested', preSwitchRecovery: preSwitch(settledRecovery),
      persistSettlement: async () => ({ kind: 'settled', settled: cancelled(settledRecovery) }),
      cancelRuntimeAuthRecoveryAttempt,
      inactiveUsageLimitRecovery: { owner: inactive.owner, scheduler: inactive.scheduler },
    });

    expect(inactive.scheduler.read(sessionId)).toMatchObject({ issueFingerprint: 'previous-account', status: 'cancelled' });
    expect(inactive.owner.hasRunner(sessionId)).toBe(false);
    expect(cancelRuntimeAuthRecoveryAttempt).not.toHaveBeenCalled();
  });

  it('keeps a replacement registered before cancellation, with its scheduled entry and runner', async () => {
    const inactive = createInactiveRecovery();
    const settledRecovery = waitingRecovery('previous-account', 100);
    const replacement = waitingRecovery('new-account', 200);
    const runReplacement = vi.fn(async () => ({ ok: true, status: 'waiting' }));
    await inactive.register(settledRecovery, async () => ({ ok: true }));

    await settleUsageLimitRecoveryAfterAccountSwitch({
      sessionId, switchAction: 'restart_requested', preSwitchRecovery: preSwitch(settledRecovery),
      persistSettlement: async () => {
        // A limit on the new account registers its own recovery while the metadata write runs.
        await inactive.register(replacement, runReplacement);
        return { kind: 'settled', settled: cancelled(settledRecovery) };
      },
      cancelRuntimeAuthRecoveryAttempt: vi.fn(async () => {}),
      inactiveUsageLimitRecovery: { owner: inactive.owner, scheduler: inactive.scheduler },
    });

    expect(inactive.scheduler.read(sessionId)).toMatchObject({
      issueFingerprint: 'new-account', armedAtMs: 200, status: 'waiting', nextCheckAtMs: NEXT_CHECK_AT_MS,
    });
    expect(inactive.owner.hasRunner(sessionId)).toBe(true);
    await inactive.owner.run(sessionId);
    expect(runReplacement).toHaveBeenCalledOnce();
  });

  it('cancels a daemon-owned recovery by its exact attempt and leaves the inactive owner alone', async () => {
    const inactive = createInactiveRecovery();
    const sessionOwned = waitingRecovery('session-owned', 100);
    await inactive.register(sessionOwned, async () => ({ ok: true }));
    const cancelRuntimeAuthRecoveryAttempt = vi.fn(async () => {});
    const settled = { ...cancelled(waitingRecovery('daemon-owned', 50)), runtimeAuthRecoveryAttemptId: 'previous-account' };

    await settleUsageLimitRecoveryAfterAccountSwitch({
      sessionId, switchAction: 'hot_applied', preSwitchRecovery: preSwitch(settled),
      persistSettlement: async () => ({ kind: 'settled', settled }),
      cancelRuntimeAuthRecoveryAttempt,
      inactiveUsageLimitRecovery: { owner: inactive.owner, scheduler: inactive.scheduler },
    });

    expect(cancelRuntimeAuthRecoveryAttempt).toHaveBeenCalledWith({ sessionId, attemptId: 'previous-account' });
    expect(inactive.scheduler.read(sessionId)).toMatchObject({ issueFingerprint: 'session-owned', status: 'waiting' });
    expect(inactive.owner.hasRunner(sessionId)).toBe(true);
  });

  it('touches no owner when nothing needed settling', async () => {
    const inactive = createInactiveRecovery();
    const recovery = waitingRecovery('armed-after-switch', 300);
    await inactive.register(recovery, async () => ({ ok: true }));
    const cancelRuntimeAuthRecoveryAttempt = vi.fn(async () => {});

    expect(await settleUsageLimitRecoveryAfterAccountSwitch({
      sessionId, switchAction: 'restart_requested', preSwitchRecovery: preSwitch(waitingRecovery('before-switch', 100)),
      persistSettlement: async () => ({ kind: 'nothing_to_settle' }),
      cancelRuntimeAuthRecoveryAttempt,
      inactiveUsageLimitRecovery: { owner: inactive.owner, scheduler: inactive.scheduler },
    })).toEqual({ kind: 'nothing_to_settle' });
    expect(cancelRuntimeAuthRecoveryAttempt).not.toHaveBeenCalled();
    expect(inactive.scheduler.read(sessionId)).toMatchObject({ issueFingerprint: 'armed-after-switch', status: 'waiting' });
    expect(inactive.owner.hasRunner(sessionId)).toBe(true);
  });

  it('settles nothing when the session was already on the requested account', async () => {
    const inactive = createInactiveRecovery();
    // A genuine wait for the account the session is on.
    const pending = waitingRecovery('current-account', 100);
    await inactive.register(pending, async () => ({ ok: true }));
    const persistSettlement = vi.fn(async () => ({ kind: 'settled' as const, settled: cancelled(pending) }));
    const cancelRuntimeAuthRecoveryAttempt = vi.fn(async () => {});

    expect(await settleUsageLimitRecoveryAfterAccountSwitch({
      sessionId, switchAction: 'unchanged', preSwitchRecovery: preSwitch(pending),
      persistSettlement,
      cancelRuntimeAuthRecoveryAttempt,
      inactiveUsageLimitRecovery: { owner: inactive.owner, scheduler: inactive.scheduler },
    })).toEqual({ kind: 'nothing_to_settle' });
    expect(persistSettlement).not.toHaveBeenCalled();
    expect(cancelRuntimeAuthRecoveryAttempt).not.toHaveBeenCalled();
    expect(inactive.scheduler.read(sessionId)).toMatchObject({ issueFingerprint: 'current-account', status: 'waiting' });
    expect(inactive.owner.hasRunner(sessionId)).toBe(true);
  });
});
