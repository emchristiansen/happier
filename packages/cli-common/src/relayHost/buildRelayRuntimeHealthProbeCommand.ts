import { TIMEOUT_FLOOR_SECONDS } from '@happier-dev/protocol';

function quoteShellArg(value: string): string {
  const text = String(value ?? '');
  return `'${text.replace(/'/gu, `'\"'\"'`)}'`;
}

export const RELAY_RUNTIME_HEALTH_OK_TOKEN = 'HAPPIER_RELAY_HEALTH_OK';

/**
 * Builds a shell probe that asks the relay's health endpoint until it answers, up to `maxAttempts` times,
 * all within one deadline of `deadlineSeconds` from the probe's start.
 * Each attempt may wait up to TIMEOUT_FLOOR_SECONDS (Eric, 2026-12-09: timeouts are at least 60 s; curl's were
 * 2 s to connect and 3 s in all, wget's 3 s), but never past the deadline, so a relay that accepts connections
 * and never answers costs the deadline, not `maxAttempts` whole minutes. A refused connection fails at once.
 */
export function buildRelayRuntimeHealthProbeCommand(params: Readonly<{
  baseUrl: string;
  path?: string;
  maxAttempts: number;
  sleepSeconds: number;
  deadlineSeconds: number;
}>): string {
  const baseUrl = String(params.baseUrl ?? '').trim().replace(/\/+$/u, '');
  const rawPath = String(params.path ?? '').trim();
  const path = rawPath.length === 0
    ? '/health'
    : rawPath.startsWith('/')
      ? rawPath
      : `/${rawPath}`;
  const healthUrl = `${baseUrl}${path}`;
  const maxAttempts = Number.isFinite(params.maxAttempts) && params.maxAttempts > 0
    ? Math.floor(params.maxAttempts)
    : 1;
  const sleepSeconds = Number.isFinite(params.sleepSeconds) && params.sleepSeconds >= 0
    ? Math.floor(params.sleepSeconds)
    : 1;
  const deadlineSeconds = Number.isFinite(params.deadlineSeconds) && params.deadlineSeconds > 0
    ? Math.floor(params.deadlineSeconds)
    : TIMEOUT_FLOOR_SECONDS;

  return [
    'set -eu',
    `HEALTH_URL=${quoteShellArg(healthUrl)}`,
    'i=0',
    `MAX=${maxAttempts}`,
    `DEADLINE=$(($(date +%s) + ${deadlineSeconds}))`,
    'while [ "$i" -lt "$MAX" ]; do',
    '  REMAINING=$((DEADLINE - $(date +%s)))',
    '  if [ "$REMAINING" -le 0 ]; then exit 1; fi',
    `  if [ "$REMAINING" -gt ${TIMEOUT_FLOOR_SECONDS} ]; then REMAINING=${TIMEOUT_FLOOR_SECONDS}; fi`,
      '  if command -v curl >/dev/null 2>&1; then',
    `    if curl -fsS --connect-timeout "$REMAINING" --max-time "$REMAINING" "$HEALTH_URL" >/dev/null 2>&1; then echo ${RELAY_RUNTIME_HEALTH_OK_TOKEN}; exit 0; fi`,
    '  elif command -v wget >/dev/null 2>&1; then',
    `    if wget -qO- --timeout="$REMAINING" --tries=1 "$HEALTH_URL" >/dev/null 2>&1; then echo ${RELAY_RUNTIME_HEALTH_OK_TOKEN}; exit 0; fi`,
    '  else',
    '    exit 3',
    '  fi',
    '  i=$((i+1))',
    `  sleep ${sleepSeconds}`,
    'done',
    'exit 1',
  ].join('\n');
}
