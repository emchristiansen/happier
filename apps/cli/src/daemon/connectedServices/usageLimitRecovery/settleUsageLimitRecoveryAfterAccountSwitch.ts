import type { UsageLimitRecoveryAccountSwitchSettlement } from '@/session/usageLimitRecoveryControls/persistUsageLimitRecoveryFieldDurably';

/**
 * A completed manual account switch (`happier session switch-account`, or the app's switch) moves
 * the session onto an account the caller chose or the draw found with room. Its usage-limit
 * recovery was about the previous account, so it is settled: first in session metadata, the
 * app-facing record, through the same metadata write the recovery owners use; then the daemon
 * owner that would otherwise wake later and act on the old account is cancelled, the runtime-auth
 * attempt by its exact id, or the inactive usage-limit owner for a session-owned recovery.
 */
export async function settleUsageLimitRecoveryAfterAccountSwitch(input: Readonly<{
  sessionId: string;
  persistSettlement: () => Promise<UsageLimitRecoveryAccountSwitchSettlement>;
  cancelRuntimeAuthRecoveryAttempt: (attempt: Readonly<{ sessionId: string; attemptId: string }>) => Promise<unknown>;
  cancelInactiveUsageLimitRecovery: (sessionId: string) => Promise<unknown>;
}>): Promise<UsageLimitRecoveryAccountSwitchSettlement> {
  const settlement = await input.persistSettlement();
  if (settlement.kind === 'nothing_to_settle') return settlement;
  const attemptId = settlement.settled.runtimeAuthRecoveryAttemptId;
  if (attemptId) {
    await input.cancelRuntimeAuthRecoveryAttempt({ sessionId: input.sessionId, attemptId });
  } else {
    await input.cancelInactiveUsageLimitRecovery(input.sessionId);
  }
  return settlement;
}
