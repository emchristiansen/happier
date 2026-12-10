/**
 * Whether a profile-bound credential-refresh restart is still needed when its signal is due.
 *
 * The restart was required because the runner could not take refreshed credential revision R.
 * By the time the restart reaches its turn boundary, the profile may have been refreshed again
 * (revision R2). Pending restarts for one session coalesce in the deferral queue, so R2's own
 * restart may have joined R's: if R's check then refuses because R is no longer the latest
 * revision, both are dropped and the runner keeps a revoked credential (build-master, 2026-12-10
 * 09:15: Claude exited on "OAuth token revoked" and the session stayed dead until a manual stop).
 *
 * A newer revision makes the restart more necessary, not less: the replacement runner materializes
 * whatever revision is current. The restart is needed while the profile still has a credential and
 * the runner does not already run the current revision.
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
  if (input.currentRevision === input.requiredRevision) return true;
  return input.runningRevision !== null && input.currentRevision !== input.runningRevision;
}
