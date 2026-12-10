import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';
import { withJsonOwnerFileLock } from '@/utils/fs/jsonOwnerFileLock';

// Eric, 2026-12-09: timeouts are at least 60 s. The lock acquire wait was 10 s; a lock held by a live owner is never
// stolen, so expiry only failed the operation and its caller retried. The wait returns once the lock is free.
const LOCK_TIMEOUT_MS = TIMEOUT_FLOOR_MS;
const LOCK_STALE_AFTER_MS = 30_000;

function lockPath(itemPath: string): string {
  return `${itemPath}.lock`;
}

/**
 * Serializes one outbox item's read/merge/write or removal across processes.
 * Atomic JSON replacement protects bytes; this lock protects the identity and
 * merge decision that must precede that replacement.
 */
export async function withRuntimeAuthFailureReportOutboxFileLock<T>(
  itemFilePath: string,
  effect: () => Promise<T>,
): Promise<T> {
  return await withJsonOwnerFileLock({
    lockPath: lockPath(itemFilePath),
    timeoutMs: LOCK_TIMEOUT_MS,
    staleAfterMs: LOCK_STALE_AFTER_MS,
    errorCode: 'runtime_auth_failure_report_outbox_lock_timeout',
  }, effect);
}
