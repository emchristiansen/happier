import { normalizeConnectedServiceAuthGroupQuotaMeter } from '@/daemon/connectedServices/accountGroups/quotas/projection';
import {
  isConnectedServiceAuthGroupMeterExhausted,
  isConnectedServiceAuthGroupUsageMeter,
} from '@/daemon/connectedServices/accountGroups/quotas/quotaUsability';

import { mapCodexRateLimitPayloadToQuotaMeters } from './mapCodexRateLimitSnapshot';

/** The account a Codex runtime was serving: the pair that names one member's provider account. */
export type CodexRateLimitAccount = Readonly<{
  profileId: string;
  activeAccountId: string;
}>;

/**
 * The last provider rate-limit snapshot a Codex runtime received (`account/rateLimits/updated` or
 * `account/rateLimits/read`), when it was received, and the account the runtime was serving then.
 * The provider's relative reset fields are read against `observedAtMs`.
 */
export type CodexRateLimitObservation = Readonly<{
  rawSnapshot: unknown;
  observedAtMs: number;
  account: CodexRateLimitAccount | null;
}>;

/**
 * When the spent allowance of a usage-limit failure resets, from the provider's own rate-limit
 * windows: the latest reset among the usage windows the snapshot shows spent (0% remaining) with a
 * reset still ahead of `nowMs`. The member stays spent until every spent window has reset, so the
 * latest one counts. Null when the snapshot shows no spent window with a future reset.
 */
export function resolveCodexSpentUsageWindowResetAtMs(
  observation: CodexRateLimitObservation,
  nowMs: number,
): number | null {
  const resets = mapCodexRateLimitPayloadToQuotaMeters(observation.rawSnapshot, observation.observedAtMs)
    .map(normalizeConnectedServiceAuthGroupQuotaMeter)
    .filter((meter) => isConnectedServiceAuthGroupUsageMeter(meter) && isConnectedServiceAuthGroupMeterExhausted(meter))
    .map((meter) => meter.resetAtMs)
    .filter((resetAtMs): resetAtMs is number => resetAtMs !== null && resetAtMs > nowMs);
  return resets.length > 0 ? Math.max(...resets) : null;
}

/**
 * Codex's usage-limit turn error carries no reset time (its app-server error names only
 * `usageLimitExceeded`; the reset appears only in the human message). The provider's structured
 * reset is in the rate-limit snapshot the runtime already holds. A usage-limit classification with no
 * reset takes it from that snapshot, but only when the snapshot was received while the runtime served
 * the same account as the failed turn; any other classification, or a snapshot of another account,
 * is returned unchanged. The daemon records the reset on the member (`quotaExhaustedUntilMs`,
 * `providerResetsAtMs`), and every draw excludes the member until then.
 */
export function withCodexUsageLimitResetFromRateLimits<
  T extends Readonly<{ kind: string; resetsAtMs: number | null }>,
>(input: Readonly<{
  classification: T | null;
  failedAccount: CodexRateLimitAccount | null;
  observation: CodexRateLimitObservation | null;
  nowMs: number;
}>): T | null {
  const { classification, failedAccount, observation } = input;
  if (!classification || classification.kind !== 'usage_limit' || classification.resetsAtMs !== null) return classification;
  if (!failedAccount || !observation?.account) return classification;
  if (observation.account.profileId !== failedAccount.profileId
    || observation.account.activeAccountId !== failedAccount.activeAccountId) {
    return classification;
  }
  const resetsAtMs = resolveCodexSpentUsageWindowResetAtMs(observation, input.nowMs);
  return resetsAtMs === null ? classification : { ...classification, resetsAtMs };
}
