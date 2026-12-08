import type {
  PreSwitchUsageLimitRecovery,
  UsageLimitRecoveryAccountSwitchSettlement,
  UsageLimitRecoveryIdentity,
} from '@/session/usageLimitRecoveryControls/persistUsageLimitRecoveryFieldDurably';

import type { createInactiveUsageLimitRecoveryCheckOwner } from './inactiveUsageLimitRecoveryCheckOwner';
import type { UsageLimitRecoveryScheduler } from './UsageLimitRecoveryScheduler';

type InactiveUsageLimitRecovery = Readonly<{
  owner: Pick<ReturnType<typeof createInactiveUsageLimitRecoveryCheckOwner>, 'cancelExact'>;
  scheduler: UsageLimitRecoveryScheduler;
}>;

/**
 * What a successful manual switch did. `unchanged` means the session was already on the requested
 * binding: nothing moved, so a wait for that account is still genuine and is never settled.
 */
export type AccountSwitchAction = 'unchanged' | 'restart_requested' | 'hot_applied' | 'metadata_updated';

/**
 * A completed manual account switch (`happier session switch-account`, or the app's switch) moves
 * the session onto an account the caller chose or the draw found with room. Its usage-limit
 * recovery was about the previous account, so it is settled: first in session metadata, the
 * app-facing record, through the same metadata write the recovery owners use, and only if the
 * recovery there is still the one read before the switch; then the daemon owner that would
 * otherwise wake later and act on the old account is cancelled. Both owners are cancelled by the
 * exact identity that was settled (the runtime-auth attempt id, or the fingerprint and arming
 * time), so a newer recovery registered meanwhile keeps its entry and runner.
 */
export async function settleUsageLimitRecoveryAfterAccountSwitch(input: Readonly<{
  sessionId: string;
  switchAction: AccountSwitchAction;
  preSwitchRecovery: PreSwitchUsageLimitRecovery;
  persistSettlement: (preSwitchRecovery: UsageLimitRecoveryIdentity) => Promise<UsageLimitRecoveryAccountSwitchSettlement>;
  cancelRuntimeAuthRecoveryAttempt: (attempt: Readonly<{ sessionId: string; attemptId: string }>) => Promise<unknown>;
  inactiveUsageLimitRecovery: InactiveUsageLimitRecovery;
}>): Promise<UsageLimitRecoveryAccountSwitchSettlement> {
  if (input.switchAction === 'unchanged' || input.preSwitchRecovery.kind === 'none') return { kind: 'nothing_to_settle' };
  const settlement = await input.persistSettlement(input.preSwitchRecovery.identity);
  if (settlement.kind === 'nothing_to_settle') return settlement;
  const { settled } = settlement;
  if (settled.runtimeAuthRecoveryAttemptId) {
    await input.cancelRuntimeAuthRecoveryAttempt({ sessionId: input.sessionId, attemptId: settled.runtimeAuthRecoveryAttemptId });
  } else {
    await input.inactiveUsageLimitRecovery.owner.cancelExact({
      sessionId: input.sessionId,
      issueFingerprint: settled.issueFingerprint,
      armedAtMs: settled.armedAtMs,
      scheduler: input.inactiveUsageLimitRecovery.scheduler,
    });
  }
  return settlement;
}
