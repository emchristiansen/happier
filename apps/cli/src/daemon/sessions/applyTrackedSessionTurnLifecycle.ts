import type { StopReason } from '@agentclientprotocol/sdk';
import { hasBuiltInAcpConfig } from '@happier-dev/agents';
import { logger } from '@/ui/logger';
import { resolveTrackedSessionCatalogAgentId } from './resolveTrackedSessionCatalogAgentId';
import type { RunnerBoundarySource, TrackedSessionTurnLifecycleResult } from '../connectedServices/connectedServiceTurnLifecycleContract';
import type { TrackedSession } from '../types';
import { updateSessionMarkerActiveTurn } from '../sessionRegistry';

type TurnLifecycleEvent = 'prompt_or_steer' | 'task_started' | 'assistant_message_end' | 'turn_cancelled' | 'acp_prompt_completed' | 'acp_turn_settled';

type TurnInput = Readonly<{
  commitTurn?: (sessionId: string, turnId: string | null) => void;
  trackedSessions: Iterable<TrackedSession>;
  sessionId: string;
  event: TurnLifecycleEvent;
  turnId?: string;
  updateSessionMarkerActiveTurn?: typeof updateSessionMarkerActiveTurn;
  runnerBoundarySource?: RunnerBoundarySource;
  acpPromptStopReason?: StopReason;
  onTurnBoundary?: () => void;
}>;

const transitions = new WeakMap<TrackedSession, Promise<TrackedSessionTurnLifecycleResult>>();

export async function applyTrackedSessionTurnLifecycle(input: TurnInput): Promise<TrackedSessionTurnLifecycleResult> {
  const tracked = Array.from(input.trackedSessions).filter(session => session.happySessionId === input.sessionId);
  const apply = () => applyTransition(input, tracked);
  if (tracked.length !== 1) return apply();
  // Match a terminal event against the committed result of the preceding start.
  const owner = tracked[0]!;
  const preceding = transitions.get(owner);
  const transition = preceding ? preceding.then(apply, apply) : apply();
  transitions.set(owner, transition);
  try {
    return await transition;
  } finally {
    if (transitions.get(owner) === transition) transitions.delete(owner);
  }
}

async function applyTransition(input: TurnInput, matches: TrackedSession[]): Promise<TrackedSessionTurnLifecycleResult> {
  const isPromptCompletion = input.event === 'acp_prompt_completed' || input.event === 'acp_turn_settled';
  const isTerminal = isPromptCompletion || input.event === 'assistant_message_end' || input.event === 'turn_cancelled';
  const requiresPromptCompletion = input.runnerBoundarySource === 'acp' ||
    matches.some((session) => hasBuiltInAcpConfig(resolveTrackedSessionCatalogAgentId(session)));
  const notifyBoundary = (branch: string) => {
    logger.debug('[DAEMON RUN] Observed restart turn boundary', { sessionId: input.sessionId, turnId: input.turnId, event: input.event, branch });
    input.onTurnBoundary?.();
  };
  const allowIdleFallback = isTerminal && !isPromptCompletion && !requiresPromptCompletion;
  if (matches.length !== 1 && allowIdleFallback && input.runnerBoundarySource === 'runner' && !matches.some((session) => session.activeTurnId)) {
    notifyBoundary('untracked_or_ambiguous_idle');
  }
  if (matches.length === 0) {
    return { status: 'ignored_session_not_found', activeTurnId: null };
  }
  if (matches.length !== 1) {
    return { status: 'ignored_session_ambiguous', activeTurnId: null };
  }

  const tracked = matches[0]!;
  // A terminal report publishes the tracked identity before its first marker.
  // Hold this transition (and subsequent turns in the same queue) until the write settles.
  if (tracked.reportMarkerCustody) await tracked.reportMarkerCustody.pending;
  const currentActiveTurnId = tracked.activeTurnId ?? null;
  const turnId = typeof input.turnId === 'string' ? input.turnId.trim() : '';
  if (!turnId) {
    if (allowIdleFallback && !currentActiveTurnId) notifyBoundary('missing_turn_id_idle');
    return { status: 'ignored_missing_exact_turn', activeTurnId: currentActiveTurnId };
  }

  if (isTerminal && currentActiveTurnId !== turnId) {
    if (allowIdleFallback && !currentActiveTurnId) notifyBoundary('unmatched_turn_idle');
    return { status: 'ignored_turn_mismatch', activeTurnId: currentActiveTurnId };
  }

  if (input.event === 'acp_prompt_completed' && !input.acpPromptStopReason) {
    return { status: 'ignored_missing_prompt_completion', activeTurnId: currentActiveTurnId };
  }
  // The runner terminal proves turn ownership to recovery while ACP retains restart custody.
  const closesTurn = isTerminal && (!requiresPromptCompletion || isPromptCompletion);

  const nextActiveTurnId = closesTurn ? null : turnId;
  const updated = await (input.updateSessionMarkerActiveTurn ?? updateSessionMarkerActiveTurn)({
    pid: tracked.sessionRunnerPid ?? tracked.pid,
    sessionId: input.sessionId,
    activeTurnId: nextActiveTurnId,
  });
  if (!updated) return { status: 'ignored_marker_not_updated', activeTurnId: currentActiveTurnId };
  input.commitTurn?.(input.sessionId, nextActiveTurnId);
  if (closesTurn) {
    delete tracked.activeTurnId;
    notifyBoundary('matched_active_turn');
  } else {
    tracked.activeTurnId = turnId;
  }
  return { status: 'recorded', activeTurnId: nextActiveTurnId };
}
