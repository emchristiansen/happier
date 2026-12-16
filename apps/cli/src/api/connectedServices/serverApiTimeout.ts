import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

export const CONNECTED_SERVICES_SERVER_API_TIMEOUT_ENV_KEY = 'HAPPIER_CONNECTED_SERVICES_API_TIMEOUT_MS';
// Eric, 2026-12-09: timeouts are at least 60 s. The default was 30_000 and the env floor 1_000; both are now
// the floor, so neither the default nor an override can make a connected-services call time out and retry sooner.
export const DEFAULT_CONNECTED_SERVICES_SERVER_API_TIMEOUT_MS = TIMEOUT_FLOOR_MS;

const MIN_CONNECTED_SERVICES_SERVER_API_TIMEOUT_MS = TIMEOUT_FLOOR_MS;
export const MAX_CONNECTED_SERVICES_SERVER_API_TIMEOUT_MS = 120_000;

type TimeoutEnv = Readonly<Record<string, string | undefined>>;

export function resolveConnectedServicesServerApiTimeoutMs(
  env: TimeoutEnv = process.env,
): number {
  const raw = env[CONNECTED_SERVICES_SERVER_API_TIMEOUT_ENV_KEY]?.trim();
  if (!raw) return DEFAULT_CONNECTED_SERVICES_SERVER_API_TIMEOUT_MS;

  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return DEFAULT_CONNECTED_SERVICES_SERVER_API_TIMEOUT_MS;

  const timeoutMs = Math.trunc(parsed);
  if (timeoutMs <= 0) return DEFAULT_CONNECTED_SERVICES_SERVER_API_TIMEOUT_MS;
  return Math.max(
    MIN_CONNECTED_SERVICES_SERVER_API_TIMEOUT_MS,
    Math.min(MAX_CONNECTED_SERVICES_SERVER_API_TIMEOUT_MS, timeoutMs),
  );
}
