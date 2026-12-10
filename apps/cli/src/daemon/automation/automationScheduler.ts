import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

export function resolveAutomationPollingConfig(env: NodeJS.ProcessEnv): {
  leaseDurationMs: number;
  heartbeatMs: number;
} {
  const readInt = (value: string | undefined, fallback: number, min: number, max: number): number => {
    const parsed = Number.parseInt((value ?? '').trim(), 10);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
  };

  // Eric, 2026-12-09: timeouts are at least 60 s. The lease was 30 s with a 5 s override floor; an expired lease lets
  // the server hand the run to another worker, so a slow heartbeat risked duplicate execution. The default keeps the old
  // ratio of twice the automation HTTP timeout (now the floor), so one heartbeat at lease/2 that runs to its full timeout
  // still lands before the lease lapses.
  const leaseDurationMs = readInt(env.HAPPIER_AUTOMATION_LEASE_MS, 2 * TIMEOUT_FLOOR_MS, TIMEOUT_FLOOR_MS, 15 * 60_000);
  return {
    leaseDurationMs,
    heartbeatMs: readInt(env.HAPPIER_AUTOMATION_HEARTBEAT_MS, Math.floor(leaseDurationMs / 2), 1_000, 60_000),
  };
}
