import { normalizeConnectedServiceAuthGroupQuotaMeter } from '@/daemon/connectedServices/accountGroups/quotas/projection';
import {
  isConnectedServiceAuthGroupMeterExhausted,
  isConnectedServiceAuthGroupUsageMeter,
} from '@/daemon/connectedServices/accountGroups/quotas/quotaUsability';

import { mapCodexRateLimitPayloadToQuotaMeters } from './mapCodexRateLimitSnapshot';

/** The provider account a Codex turn ran on, or that a live `account/read` named. */
export type CodexProviderAccountId = string;

/**
 * Whether one rate-limit read is proven to describe the failed turn's account: the live account
 * named a nonempty id equal to the turn's account both before the read was requested and after it
 * was answered, the runtime applied that account at both ends, and the runtime's identity generation
 * did not move in between, so no switch happened at all (an A-to-B-to-A round trip passes both
 * endpoint checks; only the generation shows it). Anything less (no live id, a different live id,
 * any switch in between, a failed read) proves nothing.
 */
export function isCodexRateLimitReadProvenForAccount(input: Readonly<{
  turnAccountId: CodexProviderAccountId;
  liveAccountIdBeforeRead: string | null | undefined;
  liveAccountIdAfterRead: string | null | undefined;
  appliedAccountIdBeforeRead: CodexProviderAccountId | null;
  appliedAccountIdAfterRead: CodexProviderAccountId | null;
  /** The runtime's identity generation when the read was requested, and when it was answered. */
  identityGenerationBeforeRead: number;
  identityGenerationAfterRead: number;
}>): boolean {
  const named = (value: string | null | undefined) => (typeof value === 'string' ? value.trim() : '');
  const turn = named(input.turnAccountId);
  return turn.length > 0
    && named(input.liveAccountIdBeforeRead) === turn
    && named(input.liveAccountIdAfterRead) === turn
    && input.appliedAccountIdBeforeRead === input.turnAccountId
    && input.appliedAccountIdAfterRead === input.turnAccountId
    && input.identityGenerationBeforeRead === input.identityGenerationAfterRead;
}

/**
 * When the spent allowance resets, from one proven provider rate-limit read: the latest reset among
 * the usage windows shown spent (0% remaining) with a reset still ahead of `nowMs`. The member stays
 * spent until every spent window has reset, so the latest one counts. Relative resets are read
 * against `receivedAtMs`, the time the read was answered. Null when no spent window has a future reset.
 */
export function resolveCodexSpentUsageWindowResetAtMs(input: Readonly<{
  rawSnapshot: unknown;
  receivedAtMs: number;
  nowMs: number;
}>): number | null {
  const resets = mapCodexRateLimitPayloadToQuotaMeters(input.rawSnapshot, input.receivedAtMs)
    .map(normalizeConnectedServiceAuthGroupQuotaMeter)
    .filter((meter) => isConnectedServiceAuthGroupUsageMeter(meter) && isConnectedServiceAuthGroupMeterExhausted(meter))
    .map((meter) => meter.resetAtMs)
    .filter((resetAtMs): resetAtMs is number => resetAtMs !== null && resetAtMs > input.nowMs);
  return resets.length > 0 ? Math.max(...resets) : null;
}

/**
 * Codex's usage-limit turn error carries no reset time (its app-server error names only
 * `usageLimitExceeded`; the reset appears only in the human message). The runtime reads the
 * provider's rate limits once, at the failure, and keeps the reset only when that read is proven to
 * describe the failed turn's account (`isCodexRateLimitReadProvenForAccount`). Nothing earlier is
 * retained or consumed. A usage-limit classification with no reset takes that proven reset; anything
 * else is returned unchanged, and a failure with no proven reset is reported with the reset unknown.
 * The daemon records the reset on the member (`quotaExhaustedUntilMs`, `providerResetsAtMs`), and
 * every draw excludes the member until then.
 */
export function withCodexUsageLimitResetFromRateLimits<
  T extends Readonly<{ kind: string; resetsAtMs: number | null }>,
>(input: Readonly<{
  classification: T | null;
  provenResetAtMs: number | null;
}>): T | null {
  const { classification, provenResetAtMs } = input;
  if (!classification || classification.kind !== 'usage_limit' || classification.resetsAtMs !== null) return classification;
  return provenResetAtMs === null ? classification : { ...classification, resetsAtMs: provenResetAtMs };
}
