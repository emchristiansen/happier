import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

// Used when no other timeout is given. Eric, 2026-12-09: timeouts are at least 60 s (was 1 s).
const MIN_PROMPT_SUBMIT_TIMEOUT_MS = TIMEOUT_FLOOR_MS;

export function resolvePromptSubmitTimeoutMs(params: Readonly<{
  remainingTimeoutMs?: number | undefined;
  fallbackTimeoutMs?: number | undefined;
}> = {}): number {
  const candidates = [
    params.remainingTimeoutMs,
    params.fallbackTimeoutMs,
  ].filter((value): value is number => value !== undefined && Number.isFinite(value) && value > 0);
  if (candidates.length === 0) {
    return MIN_PROMPT_SUBMIT_TIMEOUT_MS;
  }
  return Math.ceil(Math.max(...candidates));
}
