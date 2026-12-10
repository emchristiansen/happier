function readPositiveIntEnvMs(key: string, fallback: number, opts?: Readonly<{ min?: number; max?: number }>): number {
  const raw = String(process.env[key] ?? '').trim();
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed)) return fallback;
  const min = typeof opts?.min === 'number' ? opts.min : 1;
  const max = typeof opts?.max === 'number' ? opts.max : Number.MAX_SAFE_INTEGER;
  if (parsed < min) return fallback;
  return Math.min(max, Math.trunc(parsed));
}

/**
 * The shortest time anything here may wait before it gives up. Eric, 2026-12-09 16:47 PST: "let's say
 * that timeouts are like at least 60 seconds for anything ... There might be nothing that we want to
 * time out, but for the things that we do, 60 seconds". At 16:45 he added that a 2 to 10 s wait is
 * fine, and that the harm is the cascade of time-out-and-retry: at 16:43, 837 "materialize request
 * failed" in five minutes across 41 of 80 active runners, from 10 s ACK timeouts on a busy relay.
 * Before lowering any timeout below this, ask Eric.
 */
export const SESSION_TIMEOUT_FLOOR_MS = 60_000;
// Connecting the session socket. Was 10 s; raised to the floor (Eric, 2026-12-09 16:47).
const DEFAULT_SOCKET_CONNECT_TIMEOUT_MS = SESSION_TIMEOUT_FLOOR_MS;
/**
 * Waiting for the server's ACK on a session socket event. Was 10 s. It must exceed the longest the
 * server may take to answer: the relay answers a pending materialization when its claim completes,
 * which since 2026-12-09 waits its turn for the write connection. 90 s is the floor plus half again,
 * so a slow answer arrives rather than a retry of a claim still in flight (Eric, 2026-12-09 16:47;
 * the 1.5x margin is the runtime engineer's, 2026-12-09). Re-measure the relay's claim latency
 * under load before lowering it.
 */
const DEFAULT_SOCKET_ACK_TIMEOUT_MS = 90_000;
const DEFAULT_SESSION_WAIT_IDLE_CONFIRM_MS = 250;
// Waiting for a session to stop. Was 10 s; raised to the floor (Eric, 2026-12-09 16:47).
const DEFAULT_SESSION_STOP_TIMEOUT_MS = SESSION_TIMEOUT_FLOOR_MS;
const DEFAULT_SESSION_STOP_POLL_INTERVAL_MS = 200;
// Writing archive metadata. Was 3 s; raised to the floor (Eric, 2026-12-09 16:47).
const DEFAULT_SESSION_ARCHIVE_METADATA_TIMEOUT_MS = SESSION_TIMEOUT_FLOOR_MS;
// Draining critical metadata at shutdown. Was 3 s; raised to the floor (Eric, 2026-12-09 16:47).
const DEFAULT_SESSION_CRITICAL_METADATA_DRAIN_TIMEOUT_MS = SESSION_TIMEOUT_FLOOR_MS;
// The largest value the environment may set for any of the timeouts above: ten times the floor, so
// an operator can wait longer still. Chosen by the runtime engineer, 2026-12-09.
const SESSION_TIMEOUT_ENV_MAX_MS = 10 * SESSION_TIMEOUT_FLOOR_MS;

export function resolveSessionControlSocketConnectTimeoutMs(): number {
  return readPositiveIntEnvMs('HAPPIER_SESSION_SOCKET_CONNECT_TIMEOUT_MS', DEFAULT_SOCKET_CONNECT_TIMEOUT_MS, { min: 1, max: SESSION_TIMEOUT_ENV_MAX_MS });
}

export function resolveSessionControlSocketAckTimeoutMs(): number {
  return readPositiveIntEnvMs('HAPPIER_SESSION_SOCKET_ACK_TIMEOUT_MS', DEFAULT_SOCKET_ACK_TIMEOUT_MS, { min: 1, max: SESSION_TIMEOUT_ENV_MAX_MS });
}

export function resolveSessionControlWaitIdleConfirmMs(): number {
  return readPositiveIntEnvMs(
    'HAPPIER_SESSION_WAIT_IDLE_CONFIRM_MS',
    DEFAULT_SESSION_WAIT_IDLE_CONFIRM_MS,
    { min: 1, max: 5_000 },
  );
}

export function resolveSessionControlStopTimeoutMs(): number {
  return readPositiveIntEnvMs('HAPPIER_SESSION_STOP_TIMEOUT_MS', DEFAULT_SESSION_STOP_TIMEOUT_MS, { min: 1, max: SESSION_TIMEOUT_ENV_MAX_MS });
}

export function resolveSessionControlStopPollIntervalMs(): number {
  return readPositiveIntEnvMs(
    'HAPPIER_SESSION_STOP_POLL_INTERVAL_MS',
    DEFAULT_SESSION_STOP_POLL_INTERVAL_MS,
    { min: 1, max: 5_000 },
  );
}

export function resolveSessionArchiveMetadataTimeoutMs(): number {
  return readPositiveIntEnvMs(
    'HAPPIER_SESSION_ARCHIVE_METADATA_TIMEOUT_MS',
    DEFAULT_SESSION_ARCHIVE_METADATA_TIMEOUT_MS,
    { min: 1, max: SESSION_TIMEOUT_ENV_MAX_MS },
  );
}

export function resolveSessionCriticalMetadataDrainTimeoutMs(): number {
  return readPositiveIntEnvMs(
    'HAPPIER_SESSION_CRITICAL_METADATA_DRAIN_TIMEOUT_MS',
    DEFAULT_SESSION_CRITICAL_METADATA_DRAIN_TIMEOUT_MS,
    { min: 1, max: SESSION_TIMEOUT_ENV_MAX_MS },
  );
}
