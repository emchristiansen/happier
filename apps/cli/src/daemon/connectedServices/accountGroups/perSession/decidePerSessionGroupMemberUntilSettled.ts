import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

import { computeRestartDelayMs } from '@/subprocess/supervision/backoff';

import {
  decidePerSessionGroupMember,
  type DecidePerSessionGroupMemberInput,
  type PerSessionAssignmentDecision,
} from './decidePerSessionGroupMember';

/**
 * Pauses between reconciliation attempts of one unsettled reservation, bounded by the caller's deadline.
 * Eric, 2026-12-09: timeouts are at least 60 s, and a retry loop backs off so that retries never multiply load.
 * The pause was a fixed 1 s; with the caller's deadline raised to the floor that was up to 60 attempts.
 * It now starts at 1 s, doubles per attempt with up to one base delay of jitter, and is capped at the floor.
 */
export const PER_SESSION_CUSTODY_RETRY_BASE_DELAY_MS = 1_000;
export const PER_SESSION_CUSTODY_RETRY_MAX_DELAY_MS = TIMEOUT_FLOOR_MS;

export type SettledPerSessionAssignmentDecision = Exclude<PerSessionAssignmentDecision, { kind: 'custody_unresolved' }>;

/**
 * Runs one decision through R4 within the caller's existing deadline (spec A.5): while an unsettled
 * reservation cannot be reconciled, the same durable proposal is retried under the SAME deadline, so
 * no effect happens before either reconciliation or that deadline. At the deadline the decision
 * resolves to `reservation_uncertain` on the same ID and target.
 */
export async function decidePerSessionGroupMemberUntilSettled(
  input: DecidePerSessionGroupMemberInput,
  wait: (ms: number) => Promise<void> = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  random: () => number = Math.random,
): Promise<SettledPerSessionAssignmentDecision> {
  return await settleUnresolvedPerSessionDecision(input, await decidePerSessionGroupMember(input), wait, random);
}

/**
 * Continues one decision whose first pass left its reservation unsettled (`custody_unresolved`),
 * retrying the same durable proposal under the same deadline (R4). The first pass is the caller's.
 */
export async function settleUnresolvedPerSessionDecision(
  input: DecidePerSessionGroupMemberInput,
  firstPass: PerSessionAssignmentDecision,
  wait: (ms: number) => Promise<void>,
  random: () => number = Math.random,
): Promise<SettledPerSessionAssignmentDecision> {
  let decision = firstPass;
  let attempt = 0;
  while (decision.kind === 'custody_unresolved') {
    attempt += 1;
    const remainingMs = decision.deadlineAtMs - input.nowMs();
    const backoffMs = Math.min(PER_SESSION_CUSTODY_RETRY_MAX_DELAY_MS, computeRestartDelayMs({
      attempt,
      baseDelayMs: PER_SESSION_CUSTODY_RETRY_BASE_DELAY_MS,
      maxDelayMs: PER_SESSION_CUSTODY_RETRY_MAX_DELAY_MS,
      jitterMs: PER_SESSION_CUSTODY_RETRY_BASE_DELAY_MS,
      random,
    }));
    if (remainingMs > 0) await wait(Math.min(backoffMs, remainingMs));
    decision = await decidePerSessionGroupMember({
      ...input,
      resumeProposal: decision.pendingProposal,
      deadlineAtMs: decision.deadlineAtMs,
    });
  }
  return decision;
}
