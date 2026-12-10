import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

// Eric, 2026-12-09: timeouts are at least 60 s. Was 10_000; a lock held by a live owner is never stolen, so a longer
// wait only waits, while a short one failed the operation and its caller retried. The proof TTL below moves with it.
export const SESSION_HANDOFF_PREPARE_TARGET_JOB_RECORD_LOCK_TIMEOUT_MS = TIMEOUT_FLOOR_MS;

// A missing-runner proof can spend the full record-lock wait before the canonical transition
// revalidates it. Keep one bounded lock margin so an ordinary delayed acquisition does not expire
// the proof at the exact point where it becomes load-bearing.
export const SESSION_HANDOFF_PREPARE_TARGET_JOB_RECOVERY_PROOF_TTL_MS =
  SESSION_HANDOFF_PREPARE_TARGET_JOB_RECORD_LOCK_TIMEOUT_MS + 5_000;
