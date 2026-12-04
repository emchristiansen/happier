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

/** One usage window as the provider last reported it for one account; the reset is absolute. */
export type CodexRateLimitWindowEvidence = Readonly<{
  remainingPct: number | null;
  resetAtMs: number | null;
}>;

/**
 * The provider's own usage windows for exactly one account, built only from rate-limit updates that
 * account produced. Each update's relative resets were made absolute at the time it was received, so
 * a later sparse update never re-times them.
 */
export type CodexRateLimitResetEvidence = Readonly<{
  account: CodexRateLimitAccount;
  windowsByMeterId: ReadonlyMap<string, CodexRateLimitWindowEvidence>;
}>;

/** Which account produced a rate-limit update, as far as the runtime could prove it. */
export type CodexRateLimitUpdateProducer =
  /** The update is attributed to this account (live-account proof, or the runtime's applied identity unchanged since the update arrived). */
  | Readonly<{ kind: 'verified'; account: CodexRateLimitAccount }>
  /** A live-account read contradicted the runtime's applied identity: no account may own this update. */
  | Readonly<{ kind: 'contradicted' }>
  /** No account identity was applied when the update arrived. */
  | Readonly<{ kind: 'unattributed' }>;

function sameAccount(left: CodexRateLimitAccount, right: CodexRateLimitAccount): boolean {
  return left.profileId === right.profileId && left.activeAccountId === right.activeAccountId;
}

/**
 * Folds one provider rate-limit update into the reset evidence.
 * - Only a verified producing account's update is recorded, and only from the update's own fields:
 *   nothing retained from another account (or from the runtime's merged display snapshot) is ever
 *   attributed to it.
 * - An update from another account than the evidence's replaces the evidence entirely.
 * - A sparse update from the same account overrides only the window fields it carries; a window it
 *   leaves out, or a field it leaves out, keeps its earlier value and its earlier absolute reset.
 * - A contradicted update discards the evidence: the runtime no longer knows which account it serves.
 * - An unattributed update changes nothing.
 */
export function recordCodexRateLimitResetEvidence(input: Readonly<{
  previous: CodexRateLimitResetEvidence | null;
  rawUpdate: unknown;
  receivedAtMs: number;
  producer: CodexRateLimitUpdateProducer;
}>): CodexRateLimitResetEvidence | null {
  const { producer } = input;
  if (producer.kind === 'contradicted') return null;
  if (producer.kind === 'unattributed') return input.previous;
  const retained = input.previous && sameAccount(input.previous.account, producer.account)
    ? input.previous.windowsByMeterId
    : new Map<string, CodexRateLimitWindowEvidence>();
  const windowsByMeterId = new Map(retained);
  for (const meter of mapCodexRateLimitPayloadToQuotaMeters(input.rawUpdate, input.receivedAtMs)
    .map(normalizeConnectedServiceAuthGroupQuotaMeter)
    .filter(isConnectedServiceAuthGroupUsageMeter)) {
    const earlier = windowsByMeterId.get(meter.meterId);
    windowsByMeterId.set(meter.meterId, {
      remainingPct: meter.remainingPct ?? earlier?.remainingPct ?? null,
      resetAtMs: meter.resetAtMs ?? earlier?.resetAtMs ?? null,
    });
  }
  return { account: producer.account, windowsByMeterId };
}

/**
 * When the spent allowance resets, from the provider's own usage windows: the latest reset among the
 * windows shown spent (0% remaining) with a reset still ahead of `nowMs`. The member stays spent until
 * every spent window has reset, so the latest one counts. Null when no spent window has a future reset.
 */
export function resolveCodexSpentUsageWindowResetAtMs(
  evidence: CodexRateLimitResetEvidence,
  nowMs: number,
): number | null {
  const resets = [...evidence.windowsByMeterId.entries()]
    .filter(([meterId, window]) => isConnectedServiceAuthGroupMeterExhausted({
      meterId, limitCategory: 'usage_limit', remainingPct: window.remainingPct, resetAtMs: window.resetAtMs, providerLimitId: null,
    }))
    .map(([, window]) => window.resetAtMs)
    .filter((resetAtMs): resetAtMs is number => resetAtMs !== null && resetAtMs > nowMs);
  return resets.length > 0 ? Math.max(...resets) : null;
}

/**
 * Codex's usage-limit turn error carries no reset time (its app-server error names only
 * `usageLimitExceeded`; the reset appears only in the human message). The provider's structured
 * reset is in the rate-limit updates the runtime already receives. A usage-limit classification with
 * no reset takes it from the reset evidence of the account the failed turn was issued on, and from no
 * other; any other classification is returned unchanged. The daemon records the reset on the member
 * (`quotaExhaustedUntilMs`, `providerResetsAtMs`), and every draw excludes the member until then.
 */
export function withCodexUsageLimitResetFromRateLimits<
  T extends Readonly<{ kind: string; resetsAtMs: number | null }>,
>(input: Readonly<{
  classification: T | null;
  failedAccount: CodexRateLimitAccount | null;
  evidence: CodexRateLimitResetEvidence | null;
  nowMs: number;
}>): T | null {
  const { classification, failedAccount, evidence } = input;
  if (!classification || classification.kind !== 'usage_limit' || classification.resetsAtMs !== null) return classification;
  if (!failedAccount || !evidence || !sameAccount(evidence.account, failedAccount)) return classification;
  const resetsAtMs = resolveCodexSpentUsageWindowResetAtMs(evidence, input.nowMs);
  return resetsAtMs === null ? classification : { ...classification, resetsAtMs };
}
