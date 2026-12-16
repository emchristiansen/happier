/**
 * Whether a profile-bound credential-refresh restart is still needed when its signal is due.
 *
 * The restart was required because the runner could not take refreshed credential revision R.
 * By the time the restart reaches its turn boundary, the profile's revision may have moved on
 * (R2) without this daemon requesting another restart for the runner, for example a refresh made
 * elsewhere. Checking for R exactly then refused the restart, and the runner kept a revoked
 * credential (build-master, 2026-12-10 09:15: Claude exited on "OAuth token revoked" and the
 * session stayed dead until a manual stop).
 *
 * A newer revision makes the restart more necessary, not less: the replacement runner materializes
 * whatever revision is current. The restart is needed while the profile still has a credential and
 * the runner is not known to run the current revision already.
 */
export function isProfileCredentialRestartStillNeeded(input: Readonly<{
  /** The revision whose failed live application required this restart. */
  requiredRevision: string;
  /** The profile's current revision on the server; null when the profile has no credential. */
  currentRevision: string | null;
  /** The revision the runner was launched with; null when the runtime did not record one. */
  runningRevision: string | null;
}>): boolean {
  if (input.currentRevision === null) return false;
  return input.currentRevision === input.requiredRevision || input.currentRevision !== input.runningRevision;
}
