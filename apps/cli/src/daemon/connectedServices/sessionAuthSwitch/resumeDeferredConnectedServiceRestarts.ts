/**
 * Durable half of the connected-service turn-boundary restart (Eric's exactly-once rule: work is
 * recorded before it starts; work in flight when something died is decided afresh, never dropped).
 *
 * A connected-service restart (a pool switch onto another account, or a credential restart) waits in
 * the in-memory turn-deferral queue for the session's turn to end. Before it is queued the daemon
 * records it in the session marker: the respawn descriptor is rewritten to the target bindings and
 * `connectedServiceRestartIntent` is set. The record is settled by the restart itself (respawn success
 * or terminal, or a refused signal clears it). A daemon that stops before the turn ends leaves the
 * record in place; the next daemon reattaches the runner with the target bindings as its spawn options
 * and its exact active turn, and this pass requests the restart again through the same deferral queue,
 * so it runs at that turn's end. A duplicate restart after a crash is possible; a lost one is not.
 */

import { ConnectedServiceBindingsV1Schema } from '@happier-dev/protocol';

import type { TrackedSession } from '@/daemon/types';

import type { ConnectedServiceSwitchDeferralQueue, ConnectedServiceSwitchTarget } from './connectedServiceSwitchDeferralQueue';

/**
 * Delay between the turn boundary and the restart signal for a restart resumed after a daemon restart.
 * Provenance: the default of HAPPIER_CONNECTED_SERVICES_AUTH_SWITCH_RESTART_SIGNAL_DELAY_MS that every
 * live switch path uses (startDaemon.ts), copied on 2026-12-08 so a resumed restart behaves as the one it
 * replaces; it lets the turn-end transcript write land before the runner is stopped.
 */
export const CONNECTED_SERVICE_RESUMED_RESTART_SIGNAL_DELAY_MS = 250;

/** The deferral key the manual switch path already uses when one restart rebinds several services. */
export const MULTI_SERVICE_SWITCH_TARGET_SERVICE_ID = '__multi_service_switch__';

/** A restart recorded in a live runner's session marker and not settled when the previous daemon stopped. */
export type PendingConnectedServiceRestartIntent = Readonly<{
  sessionId: string;
  pid: number;
  requestedAtMs: number;
}>;

export type ResumedConnectedServiceRestart =
  | Readonly<{ kind: 'requested'; sessionId: string; pid: number; turn: 'awaiting_turn_end' | 'idle' }>
  | Readonly<{ kind: 'runner_not_tracked'; sessionId: string; pid: number }>;

export type ReRequestConnectedServiceRestart = (input: Readonly<{
  sessionId: string;
  tracked: TrackedSession;
}>) => Promise<unknown>;

export function resumeDeferredConnectedServiceRestarts(input: Readonly<{
  intents: ReadonlyArray<PendingConnectedServiceRestartIntent>;
  trackedSessions: ReadonlyArray<TrackedSession>;
  turnDeferralQueue: Pick<ConnectedServiceSwitchDeferralQueue, 'isTurnInFlight' | 'recordTurnLifecycleEvent'>;
  requestRestart: ReRequestConnectedServiceRestart;
  onRestartFailed: (input: Readonly<{ sessionId: string; pid: number; error: unknown }>) => void;
}>): ReadonlyArray<ResumedConnectedServiceRestart> {
  const outcomes: ResumedConnectedServiceRestart[] = [];
  for (const intent of input.intents) {
    const tracked = input.trackedSessions.find((candidate) => (
      candidate.pid === intent.pid && candidate.happySessionId === intent.sessionId
    ));
    if (!tracked) {
      outcomes.push({ kind: 'runner_not_tracked', sessionId: intent.sessionId, pid: intent.pid });
      continue;
    }
    // The previous daemon's in-memory turn state died with it; the marker's exact active turn is the
    // durable copy. Restore it so the re-requested restart waits for that turn's end instead of
    // cutting into it.
    const awaitingTurnEnd = typeof tracked.activeTurnId === 'string' && tracked.activeTurnId.length > 0;
    if (awaitingTurnEnd && !input.turnDeferralQueue.isTurnInFlight(intent.sessionId)) {
      input.turnDeferralQueue.recordTurnLifecycleEvent({ sessionId: intent.sessionId, event: 'prompt_or_steer' });
    }
    void input.requestRestart({ sessionId: intent.sessionId, tracked }).catch((error: unknown) => {
      input.onRestartFailed({ sessionId: intent.sessionId, pid: intent.pid, error });
    });
    outcomes.push({
      kind: 'requested',
      sessionId: intent.sessionId,
      pid: intent.pid,
      turn: awaitingTurnEnd ? 'awaiting_turn_end' : 'idle',
    });
  }
  return outcomes;
}

/**
 * The deferral-queue key for a resumed restart, read from the target bindings the marker's respawn
 * descriptor restored. The group generation is not part of the durable record, so it is 0: any newer
 * switch for the session (a real generation, or a different target) supersedes the resumed request.
 */
export function resolveResumedConnectedServiceRestartTarget(connectedServices: unknown): ConnectedServiceSwitchTarget {
  const parsed = ConnectedServiceBindingsV1Schema.safeParse(connectedServices);
  const connected = parsed.success
    ? Object.entries(parsed.data.bindingsByServiceId).flatMap(([serviceId, binding]) => (
      binding.source === 'connected' ? [{ serviceId, binding }] : []
    ))
    : [];
  const only = connected.length === 1 ? connected[0] : undefined;
  if (!only) {
    return { serviceId: MULTI_SERVICE_SWITCH_TARGET_SERVICE_ID, profileId: '', groupId: '', generation: 0 };
  }
  const { serviceId, binding } = only;
  return {
    serviceId,
    profileId: 'profileId' in binding && typeof binding.profileId === 'string' ? binding.profileId : '',
    groupId: 'groupId' in binding && typeof binding.groupId === 'string' ? binding.groupId : '',
    generation: 0,
  };
}
