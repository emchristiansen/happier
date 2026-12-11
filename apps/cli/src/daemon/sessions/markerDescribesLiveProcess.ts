import { resolveCatalogAgentIdForCliSubcommand } from '@/backends/catalog';
import type { SpawnSessionOptions } from '@/rpc/handlers/registerSessionHandlers';
import type { DaemonSessionMarker } from '../sessionRegistry';

/**
 * Why a live marker does not describe the process now at its pid.
 *
 * A marker is keyed only by pid, and pids are reused. A marker whose runner died long ago can find
 * an unrelated runner at its pid; adopting it binds that process to the marker's session and
 * records the wrong backend in the session's respawn recipe (12-10: a Claude session respawned as
 * Codex from a 12-05 marker whose pid a Codex runner had taken).
 */
export type StaleMarkerReason =
  /** The live command names a different Happier session with `--existing-session`. */
  | 'session_differs'
  /** Both process-instance fingerprints are known and differ: another incarnation holds the pid. */
  | 'incarnation_differs'
  /** The marker's recorded backend and the live command's backend are both known and differ. */
  | 'backend_differs';

export type MarkerProcessMatch =
  | Readonly<{ kind: 'matches' }>
  | Readonly<{ kind: 'stale'; reason: StaleMarkerReason }>;

export function extractExistingSessionIdFromCommand(command: string): string | null {
  const match = /(?:^|\s)--existing-session(?:=|\s+)(\S+)/.exec(command);
  const sessionId = typeof match?.[1] === 'string' ? match[1].trim() : '';
  return sessionId || null;
}

export function extractBackendTargetFromCommand(command: string): SpawnSessionOptions['backendTarget'] | undefined {
  const happyStartingModeIndex = command.indexOf(' --happy-starting-mode');
  if (happyStartingModeIndex <= 0) return undefined;
  const beforeHappyStartingMode = command.slice(0, happyStartingModeIndex).trim();
  const subcommand = beforeHappyStartingMode.split(/\s+/).pop()?.trim() ?? '';
  if (!subcommand) return undefined;
  const agentId = resolveCatalogAgentIdForCliSubcommand(subcommand);
  return agentId ? { kind: 'builtInAgent', agentId } : undefined;
}

function readMarkerBuiltInAgentId(marker: Readonly<Pick<DaemonSessionMarker, 'respawn'>>): string | null {
  const respawn: unknown = marker.respawn;
  if (!respawn || typeof respawn !== 'object') return null;
  const backendTarget: unknown = (respawn as { backendTarget?: unknown }).backendTarget;
  if (!backendTarget || typeof backendTarget !== 'object') return null;
  const target = backendTarget as { kind?: unknown; agentId?: unknown };
  return target.kind === 'builtInAgent' && typeof target.agentId === 'string' ? target.agentId : null;
}

/**
 * Whether a live marker may be trusted for the process at its pid. The pid alone proves nothing.
 * The checks run in one order, the same for adoption and for recovery. First, the live command's
 * own `--existing-session`, when present, decides: it names the session the process serves.
 * Without it, when both process-instance fingerprints are known they decide. Only when one is
 * unknown must the recorded backend agree with the live command's backend, when both are known.
 * A legacy marker that records neither cannot be disproved and still matches.
 *
 * A marker that matches by session but not by incarnation still names the right session; what it
 * recorded about its own incarnation (launch evidence, active turn) is not carried over, which
 * `readMarkerLaunchForProcess` and adoption's own same-incarnation requirement already enforce.
 */
export function markerDescribesLiveProcess(params: Readonly<{
  marker: Readonly<Pick<DaemonSessionMarker, 'happySessionId' | 'processInstanceFingerprint' | 'respawn'>>;
  liveCommand: string;
  liveProcessInstanceFingerprint: string | undefined;
}>): MarkerProcessMatch {
  const markerSessionId = typeof params.marker.happySessionId === 'string' ? params.marker.happySessionId.trim() : '';
  const liveSessionId = extractExistingSessionIdFromCommand(params.liveCommand);
  if (liveSessionId) {
    return liveSessionId === markerSessionId ? { kind: 'matches' } : { kind: 'stale', reason: 'session_differs' };
  }
  if (params.marker.processInstanceFingerprint && params.liveProcessInstanceFingerprint) {
    // The same incarnation is proof by itself: a backend the marker recorded wrongly is a fault
    // of that record, not evidence of another process.
    return params.marker.processInstanceFingerprint === params.liveProcessInstanceFingerprint
      ? { kind: 'matches' }
      : { kind: 'stale', reason: 'incarnation_differs' };
  }
  const markerAgentId = readMarkerBuiltInAgentId(params.marker);
  const liveBackendTarget = extractBackendTargetFromCommand(params.liveCommand);
  const liveAgentId = liveBackendTarget?.kind === 'builtInAgent' ? liveBackendTarget.agentId : null;
  if (markerAgentId && liveAgentId && markerAgentId !== liveAgentId) {
    return { kind: 'stale', reason: 'backend_differs' };
  }
  return { kind: 'matches' };
}
