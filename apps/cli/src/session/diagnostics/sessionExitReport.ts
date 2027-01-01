import { mkdir, writeFile } from 'node:fs/promises';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { configuration } from '../../configuration';

export type SessionExitReport = {
  observedAt: number;
  observedBy: 'daemon' | 'session';
  reason: string;
  code?: number | null;
  signal?: string | null;
  terminationKind?: string | null;
  terminationSignal?: string | null;
  terminationRequestedAt?: number | null;
  terminationReason?: string | null;
  lastRpcMethod?: string | null;
  lastRpcAt?: number | null;
  error?: string | null;
};

function readExistingReportSync(path: string): Record<string, unknown> {
  try {
    const parsed = JSON.parse(readFileSync(path, 'utf8'));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed as Record<string, unknown>
      : {};
  } catch {
    return {};
  }
}

function reportPath(baseDir: string, sessionId: string | null | undefined, pid: number): string {
  const sessionPart = sessionId ? `session-${sessionId}` : 'session-unknown';
  return join(baseDir, `${sessionPart}-pid-${pid}.json`);
}

// Earlier runners wrote their termination reason here before closing relay presence.
// Daemon exit diagnostics merge into the same file and can replace observedAt.
export function hasDeliberateRunnerExit(sessionId: string, pid: number, since: number): boolean {
  if (/[/\\]/.test(sessionId)) return false;
  const baseDir = join(configuration.happyHomeDir, 'logs', 'session-exit');
  const report = readExistingReportSync(reportPath(baseDir, sessionId, pid));
  return report.sessionId === sessionId && report.pid === pid
    && typeof report.terminationRequestedAt === 'number' && report.terminationRequestedAt >= since
    && (report.terminationKind === 'killSession'
      || (report.terminationKind === 'signal' && report.terminationSignal === 'SIGINT'));
}

/**
 * Persist a small, structured "why did this session stop?" record to disk.
 *
 * This is intentionally local-only so we can keep richer diagnostics without
 * expanding server schema or leaking sensitive details.
 */
export async function writeSessionExitReport(opts: {
  baseDir?: string;
  sessionId?: string | null;
  pid: number;
  report: SessionExitReport;
}): Promise<string> {
  const baseDir = opts.baseDir ?? join(configuration.happyHomeDir, 'logs', 'session-exit');
  await mkdir(baseDir, { recursive: true });

  const path = reportPath(baseDir, opts.sessionId, opts.pid);

  const payload = {
    ...readExistingReportSync(path),
    sessionId: opts.sessionId ?? null,
    pid: opts.pid,
    ...opts.report,
  };

  await writeFile(path, JSON.stringify(payload, null, 2), 'utf8');
  return path;
}

export function writeSessionExitReportSync(opts: {
  baseDir?: string;
  sessionId?: string | null;
  pid: number;
  report: SessionExitReport;
}): string {
  const baseDir = opts.baseDir ?? join(configuration.happyHomeDir, 'logs', 'session-exit');
  mkdirSync(baseDir, { recursive: true });

  const path = reportPath(baseDir, opts.sessionId, opts.pid);

  const payload = {
    ...readExistingReportSync(path),
    sessionId: opts.sessionId ?? null,
    pid: opts.pid,
    ...opts.report,
  };

  writeFileSync(path, JSON.stringify(payload, null, 2), 'utf8');
  return path;
}
