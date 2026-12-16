import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

import { fetchSessionByIdCompat } from '@/session/transport/http/sessionsHttp';
import { delay } from '@/utils/time';

import { isSessionActiveArchiveError, setSessionArchivedStateById } from './sessionArchivedStateById';

// Eric, 2026-12-09: timeouts are at least 60 s. Was 10_000; on expiry the archive error went back to the caller, which retried.
const DEFAULT_ARCHIVE_TIMEOUT_MS = TIMEOUT_FLOOR_MS;
const DEFAULT_ARCHIVE_POLL_INTERVAL_MS = 200;

export async function archiveSessionOnceInactive(params: Readonly<{
  token: string;
  sessionId: string;
  timeoutMs?: number;
  pollIntervalMs?: number;
}>): Promise<Readonly<{ archivedAt: number | null }>> {
  const deadlineMs = Date.now() + (params.timeoutMs ?? DEFAULT_ARCHIVE_TIMEOUT_MS);
  const pollIntervalMs = params.pollIntervalMs ?? DEFAULT_ARCHIVE_POLL_INTERVAL_MS;

  while (true) {
    try {
      return await setSessionArchivedStateById({
        token: params.token,
        sessionId: params.sessionId,
        archived: true,
      });
    } catch (error) {
      if (!isSessionActiveArchiveError(error)) {
        throw error;
      }
      if (Date.now() >= deadlineMs) {
        throw error;
      }
    }

    const rawSession = await fetchSessionByIdCompat({
      token: params.token,
      sessionId: params.sessionId,
    }).catch(() => null);

    if (!rawSession || rawSession.active === true) {
      await delay(pollIntervalMs);
    }
  }
}
