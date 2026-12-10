import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';
import { isPidAliveBySignal as probePidAliveBySignal } from '../../scripts/process_tree.cjs';

const execFileAsync = promisify(execFile);

/**
 * Coarse process run state for daemon liveness decisions.
 *
 * A session runner must be ABLE TO SERVE (consume its pending queue, answer RPC) for the daemon
 * to refuse a resume as "already running". `process.kill(pid, 0)` alone lies for two classes:
 * - `stopped`: SIGSTOPped/traced (`ps` state `T`/`t`) — alive, holds its lock, serves nothing.
 * - `zombie`: defunct (`ps` state `Z`) — signalable on some platforms, permanently dead.
 *
 * Incident class: daemon log 2026-06-12 "Resume requested ... but session is already running"
 * while the runner cannot serve; the user message is materialized into the pending queue and
 * never consumed.
 */
export type ProcessRunState = 'dead' | 'servable' | 'stopped' | 'zombie';

export function isPidAliveBySignal(pid: number, onProbeFailure?: () => void): boolean {
  return probePidAliveBySignal(pid, onProbeFailure);
}

function classifyPosixStateChar(stateOutput: string): ProcessRunState | null {
  const stateChar = stateOutput.trim().charAt(0);
  if (!stateChar) return null;
  if (stateChar === 'T' || stateChar === 't') return 'stopped';
  if (stateChar === 'Z') return 'zombie';
  return 'servable';
}

/**
 * Reads the run state of a process. Fail-closed: when the process is alive but its state cannot
 * be inspected (ps failure, unsupported platform), it is reported `servable` so callers keep the
 * existing duplicate-spawn protection. Windows has no SIGSTOP/zombie semantics → alive = servable.
 */
// Eric, 2026-12-09: timeouts are at least 60 s. Was 5 s; expiry fell back to `servable`.
const PS_STATE_READ_TIMEOUT_MS = TIMEOUT_FLOOR_MS;

async function readPosixStateOutput(pid: number): Promise<string> {
  const { stdout } = await execFileAsync('ps', ['-p', String(Math.floor(pid)), '-o', 'state='], {
    timeout: PS_STATE_READ_TIMEOUT_MS,
  });
  return stdout;
}

export async function readProcessRunState(pid: number, deps?: Readonly<{
  isPidAlive?: (pid: number) => boolean;
  platform?: NodeJS.Platform;
  /** The OS process-state boundary (`ps -o state=` output); rejects when the pid has no row. */
  readPosixStateOutput?: (pid: number) => Promise<string>;
}>): Promise<ProcessRunState> {
  if (!Number.isFinite(pid) || pid <= 0) return 'dead';
  const isPidAlive = deps?.isPidAlive ?? isPidAliveBySignal;
  const platform = deps?.platform ?? process.platform;
  const readStateOutput = deps?.readPosixStateOutput ?? readPosixStateOutput;
  const alive = isPidAlive(pid);

  if (platform === 'win32') {
    return alive ? 'servable' : 'dead';
  }

  try {
    const classified = classifyPosixStateChar(await readStateOutput(pid));
    if (classified) return classified;
  } catch {
    // ps exits non-zero when the pid does not exist; fall through to the signal probe.
  }
  // The runner may exit while ps is pending. Re-observe the signal boundary instead of
  // retaining the pre-probe snapshot; unobservable live PIDs still fail closed as servable.
  return isPidAlive(pid) ? 'servable' : 'dead';
}
