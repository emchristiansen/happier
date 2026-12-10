import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

import type { CatalogAgentId } from '@/backends/types';

// Eric, 2026-12-09: timeouts are at least 60 s. Was 8 s; a slow-starting agent was killed and probed again every 30 s.
const DEFAULT_ACP_PROBE_TIMEOUT_MS = TIMEOUT_FLOOR_MS;
// Upper bound on a probe timeout taken from the transport's own init timeout. Was 30 s, under the new 60 s default,
// so it must rise to have any effect; 120 s honours a slow agent's longer init timeout while still bounding the probe.
const MAX_TRANSPORT_DERIVED_ACP_PROBE_TIMEOUT_MS = 2 * TIMEOUT_FLOOR_MS;

function parseTimeoutMs(raw: string | undefined): number | null {
    if (!raw) return null;
    const n = Number.parseInt(raw, 10);
    if (!Number.isFinite(n) || n <= 0) return null;
    // An override cannot go under the 60 s floor (Eric, 2026-12-09).
    return Math.max(TIMEOUT_FLOOR_MS, n);
}

export function resolveAcpProbeTimeoutMs(
    agentName: CatalogAgentId,
    transportInitTimeoutMsRaw?: number,
): number {
    const transportInitTimeoutMs =
      typeof transportInitTimeoutMsRaw === 'number' && Number.isFinite(transportInitTimeoutMsRaw) && transportInitTimeoutMsRaw > 0
        ? transportInitTimeoutMsRaw
        : null;
    const fallbackDefaultMs =
      typeof transportInitTimeoutMs === 'number'
        ? Math.max(
            DEFAULT_ACP_PROBE_TIMEOUT_MS,
            Math.min(transportInitTimeoutMs, MAX_TRANSPORT_DERIVED_ACP_PROBE_TIMEOUT_MS),
          )
        : DEFAULT_ACP_PROBE_TIMEOUT_MS;

    const perAgent = parseTimeoutMs(process.env[`HAPPIER_ACP_PROBE_TIMEOUT_${agentName.toUpperCase()}_MS`]);
    if (typeof perAgent === 'number') return perAgent;

    const global = parseTimeoutMs(process.env.HAPPIER_ACP_PROBE_TIMEOUT_MS);
    if (typeof global === 'number') return global;

    return fallbackDefaultMs;
}
