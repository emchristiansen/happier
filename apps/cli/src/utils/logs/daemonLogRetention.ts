/**
 * The daemon's log-retention pass: trim old daemon logs, then sweep session logs. Only the
 * running daemon calls this (from its retention loop in startDaemon); see `logRetention.ts`.
 */

import { closeSync, lstatSync, openSync, readSync } from 'node:fs';
import { basename } from 'node:path';
import { pruneLogsByCount, type PruneLogsByCountResult } from './pruneLogsByCount';
import { DAEMON_STDERR_LOG_PATH_ENV, DAEMON_STDERR_LOG_SUFFIX, DAEMON_STDERR_PID_PREFIX, DAEMON_LOG_SUFFIX, resolveDaemonLogKeepCount, type EnvLike } from './logRetention';
import { sweepSessionLogs, type SweepSessionLogsResult } from './sweepSessionLogs';

export type DaemonLogRetentionParams = Readonly<{
  logsDir: string;
  /** The running daemon's own log: never deleted by either step. */
  currentLogPath: string;
  env?: EnvLike;
}>;

export type DaemonLogRetentionResult = Readonly<{
  daemonLogs: PruneLogsByCountResult;
  sessionLogs: SweepSessionLogsResult;
}>;

/** Keep the newest `HAPPIER_DAEMON_LOG_KEEP_COUNT` `*-daemon.log` files by name, plus the current one. Never throws. */
export async function trimDaemonLogs(params: DaemonLogRetentionParams): Promise<PruneLogsByCountResult> {
  const stderrPath = (params.env ?? process.env)[DAEMON_STDERR_LOG_PATH_ENV];
  return await pruneLogsByCount({
    dir: params.logsDir,
    suffix: DAEMON_LOG_SUFFIX,
    keepCount: resolveDaemonLogKeepCount(params.env ?? process.env),
    keepPath: params.currentLogPath,
    keepPaths: stderrPath ? [stderrPath] : [],
    keepFile: keepLiveDaemonCapture,
  });
}

/**
 * Trim daemon logs, then sweep session logs. The session sweep's crash-evidence skip does not
 * apply to daemon logs, which have no crash evidence. Never throws.
 */
export async function runDaemonLogRetention(params: DaemonLogRetentionParams): Promise<DaemonLogRetentionResult> {
  const daemonLogs = await trimDaemonLogs(params);
  const sessionLogs = await sweepSessionLogs({
    logsDir: params.logsDir,
    protectedPaths: [params.currentLogPath],
    ...(params.env ? { env: params.env } : {}),
  });
  return { daemonLogs, sessionLogs };
}

function isProcessAlive(pid: number): boolean {
  try {
    process.kill(pid, 0)
    return true
  } catch (error) {
    return Boolean(
      error
      && typeof error === 'object'
      && 'code' in error
      && error.code === 'EPERM',
    )
  }
}

// The launcher owns the file until its detached child writes the PID line.
// Read only that line's space, never load the crash output into the daemon.
function keepLiveDaemonCapture(path: string): boolean {
  if (!path.endsWith(DAEMON_STDERR_LOG_SUFFIX)) return false
  const launcher = /-pid-(\d+)-/.exec(basename(path))
  if (launcher && isProcessAlive(Number(launcher[1]))) return true
  try {
    if (!lstatSync(path).isFile()) return false
    const fd = openSync(path, 'r')
    try {
      const header = Buffer.alloc(DAEMON_STDERR_PID_PREFIX.length + String(0x7fffffff).length + 1)
      const length = readSync(fd, header, 0, header.length, 0)
      const line = header.toString('utf8', 0, length).split('\n', 1)[0] ?? ''
      if (!line.startsWith(DAEMON_STDERR_PID_PREFIX)) return false
      const pid = Number(line.slice(DAEMON_STDERR_PID_PREFIX.length))
      return Number.isSafeInteger(pid) && pid > 0 && isProcessAlive(pid)
    } finally {
      closeSync(fd)
    }
  } catch {
    return true
  }
}
