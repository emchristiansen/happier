import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

function parseTimeoutMs(raw: string | undefined, fallback: number): number {
  const value = (raw ?? '').trim();
  if (!value) return fallback;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(0, Math.min(600_000, Math.trunc(parsed)));
}

export function readPushFetchTokensTimeoutMs(): number {
  // Eric, 2026-12-09: timeouts are at least 60 s. The default was 15_000; it and any positive override are now at
  // least the floor, so a slow server does not trip the failure cooldown and a later retry. 0 still means no timeout.
  const timeoutMs = parseTimeoutMs(process.env.HAPPIER_PUSH_FETCH_TOKENS_TIMEOUT_MS, TIMEOUT_FLOOR_MS);
  return timeoutMs === 0 ? 0 : Math.max(TIMEOUT_FLOOR_MS, timeoutMs);
}

export function readPushFetchTokensFailureCooldownMs(): number {
  return parseTimeoutMs(process.env.HAPPIER_PUSH_FETCH_TOKENS_FAILURE_COOLDOWN_MS, 30_000);
}

export function isPushDebugEnabled(): boolean {
  const raw = typeof process.env.HAPPIER_DEBUG_PUSH === 'string' ? process.env.HAPPIER_DEBUG_PUSH.trim().toLowerCase() : '';
  return raw === '1' || raw === 'true' || raw === 'yes' || raw === 'on';
}
