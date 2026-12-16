/**
 * Live auth verification for the active server profile.
 *
 * Hits `GET /v1/account/profile` with the stored bearer token and a timeout
 * of at least TIMEOUT_FLOOR_MS. We interpret the outcome conservatively so offline/network failures
 * DON'T cause a false "expired" report:
 *
 * The canonical validator owns token validity. Preserve its result so
 * diagnostics can distinguish rejection from an unavailable server.
 */

import {
  validateStoredAuthTokenAgainstServer,
  type ActiveServerStoredTokenValidationResult,
} from '@/auth/validateStoredAuthTokenAgainstActiveServer';
import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

export type LiveAuthResult = ActiveServerStoredTokenValidationResult;

// Eric, 2026-12-09: timeouts are at least 60 s. Was 3 s, which reported a slow server as unreachable.
const DEFAULT_TIMEOUT_MS = TIMEOUT_FLOOR_MS;

export async function checkAuthLive(params: Readonly<{
  serverUrl: string;
  token: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}>): Promise<LiveAuthResult> {
  const url = String(params.serverUrl ?? '').trim();
  const token = String(params.token ?? '').trim();
  if (!url || !token) return { state: 'unknown', httpStatus: null, reasonCode: 'missing-profile-credentials' };
  const timeoutMs = params.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const fetchImpl = params.fetchImpl ?? fetch;

  return validateStoredAuthTokenAgainstServer({
    token,
    serverUrl: url,
    timeoutMs,
    fetchImpl,
  });
}
