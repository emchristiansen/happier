import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';
import { RPC_METHODS } from '@happier-dev/protocol/rpc';

function parsePositiveIntOrDefault(value: string | undefined, fallback: number): number {
    if (typeof value !== 'string') return fallback;
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

/** An override of a wait is raised to Eric's floor (2026-12-09: timeouts are at least 60 s). */
function parseWaitMsOrFloor(value: string | undefined): number {
    return Math.max(TIMEOUT_FLOOR_MS, parsePositiveIntOrDefault(value, TIMEOUT_FLOOR_MS));
}

// Eric, 2026-12-09: timeouts are at least 60 s. The waits for a method to register were 750 ms (session-scoped),
// 10 s (stop session) and 15 s (direct and external sessions); a caller answered "unavailable" right after a daemon
// reconnect retried, so each is now the floor.
const SESSION_SCOPED_RPC_METHOD_AVAILABILITY_GRACE_MS = parseWaitMsOrFloor(
    process.env.HAPPIER_RPC_METHOD_AVAILABILITY_GRACE_MS,
);

const SESSION_SCOPED_RPC_METHOD_AVAILABILITY_POLL_MS = parsePositiveIntOrDefault(
    process.env.HAPPIER_RPC_METHOD_AVAILABILITY_POLL_MS,
    25,
);

// The poll interval doubles after each look up to this, so a 60 s wait looks about 60 times rather than 2,400
// (each look can be a Redis read): a registration right after a reconnect is still seen within 25 ms, and a
// method that never registers costs one look a second.
const RPC_METHOD_AVAILABILITY_POLL_MAX_MS = 1_000;

const STOP_SESSION_RPC_METHOD_AVAILABILITY_GRACE_MS = parseWaitMsOrFloor(
    process.env.HAPPIER_STOP_SESSION_RPC_METHOD_AVAILABILITY_GRACE_MS,
);

const DIRECT_SESSIONS_RPC_METHOD_AVAILABILITY_GRACE_MS = parseWaitMsOrFloor(
    process.env.HAPPIER_DIRECT_SESSIONS_RPC_METHOD_AVAILABILITY_GRACE_MS,
);

const LONG_STARTUP_GRACE_SCOPED_DAEMON_RPC_METHOD_PREFIXES = [
    "daemon.directSessions.",
    "daemon.externalSessions.",
] as const;

export function resolveRpcMethodAvailabilityGraceMs(method: string): number {
    const scopeSeparatorIndex = method.indexOf(':');
    const normalizedMethod = scopeSeparatorIndex >= 0 ? method.slice(scopeSeparatorIndex + 1) : method;
    if (scopeSeparatorIndex >= 0 && normalizedMethod === RPC_METHODS.STOP_SESSION) {
        return STOP_SESSION_RPC_METHOD_AVAILABILITY_GRACE_MS;
    }
    if (LONG_STARTUP_GRACE_SCOPED_DAEMON_RPC_METHOD_PREFIXES.some((prefix) => normalizedMethod.startsWith(prefix))) {
        return DIRECT_SESSIONS_RPC_METHOD_AVAILABILITY_GRACE_MS;
    }

    if (scopeSeparatorIndex < 0) return 0;

    return SESSION_SCOPED_RPC_METHOD_AVAILABILITY_GRACE_MS;
}

/** The first poll interval of the wait for a method to register. */
export function resolveRpcMethodAvailabilityPollMs(): number {
    return SESSION_SCOPED_RPC_METHOD_AVAILABILITY_POLL_MS;
}

/** The poll interval after one of `previousPollMs`: doubled, up to `RPC_METHOD_AVAILABILITY_POLL_MAX_MS`. */
export function nextRpcMethodAvailabilityPollMs(previousPollMs: number): number {
    return Math.max(previousPollMs, Math.min(RPC_METHOD_AVAILABILITY_POLL_MAX_MS, previousPollMs * 2));
}
