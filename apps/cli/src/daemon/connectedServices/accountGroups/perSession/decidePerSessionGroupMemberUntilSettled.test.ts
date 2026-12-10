import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { DecidePerSessionGroupMemberInput, PerSessionAssignmentDecision } from './decidePerSessionGroupMember';

const decideMock = vi.hoisted(() => vi.fn<(input: DecidePerSessionGroupMemberInput) => Promise<PerSessionAssignmentDecision>>());

vi.mock('./decidePerSessionGroupMember', () => ({
  decidePerSessionGroupMember: decideMock,
}));

import {
  PER_SESSION_CUSTODY_RETRY_BASE_DELAY_MS,
  PER_SESSION_CUSTODY_RETRY_MAX_DELAY_MS,
  settleUnresolvedPerSessionDecision,
} from './decidePerSessionGroupMemberUntilSettled';

function unresolved(deadlineAtMs: number): PerSessionAssignmentDecision {
  return {
    kind: 'custody_unresolved',
    pendingProposal: { profileId: 'a' } as never,
    detail: 'reconcile_failed',
    deadlineAtMs,
  };
}

const settled = { kind: 'no_candidate', selection: {} as never } as PerSessionAssignmentDecision;

describe('settleUnresolvedPerSessionDecision', () => {
  beforeEach(() => {
    decideMock.mockReset();
  });

  it('backs off exponentially between reconciliation attempts, capped by the remaining deadline', async () => {
    let nowMs = 0;
    const deadlineAtMs = 60_000;
    const waits: number[] = [];
    decideMock.mockImplementation(async () => (nowMs >= deadlineAtMs ? settled : unresolved(deadlineAtMs)));

    const decision = await settleUnresolvedPerSessionDecision(
      { nowMs: () => nowMs } as unknown as DecidePerSessionGroupMemberInput,
      unresolved(deadlineAtMs),
      async (ms) => {
        waits.push(ms);
        nowMs += ms;
      },
      () => 0,
    );

    expect(decision).toBe(settled);
    expect(waits).toEqual([1_000, 2_000, 4_000, 8_000, 16_000, 29_000]);
    expect(decideMock).toHaveBeenCalledTimes(waits.length);
  });

  it('adds jitter within the base delay and never waits past the cap', async () => {
    let nowMs = 0;
    const deadlineAtMs = 10 * 60_000;
    const waits: number[] = [];
    decideMock.mockImplementation(async () => (nowMs >= deadlineAtMs ? settled : unresolved(deadlineAtMs)));

    await settleUnresolvedPerSessionDecision(
      { nowMs: () => nowMs } as unknown as DecidePerSessionGroupMemberInput,
      unresolved(deadlineAtMs),
      async (ms) => {
        waits.push(ms);
        nowMs += ms;
      },
      () => 1,
    );

    expect(waits[0]).toBeGreaterThan(PER_SESSION_CUSTODY_RETRY_BASE_DELAY_MS);
    expect(waits[0]).toBeLessThanOrEqual(PER_SESSION_CUSTODY_RETRY_BASE_DELAY_MS * 2 + 1);
    for (const ms of waits) expect(ms).toBeLessThanOrEqual(PER_SESSION_CUSTODY_RETRY_MAX_DELAY_MS);
    expect(waits.filter((ms) => ms === PER_SESSION_CUSTODY_RETRY_MAX_DELAY_MS).length).toBeGreaterThan(0);
  });
});
