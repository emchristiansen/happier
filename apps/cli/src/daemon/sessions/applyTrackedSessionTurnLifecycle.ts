import type { StopReason } from '@agentclientprotocol/sdk';
import { hasBuiltInAcpConfig } from '@happier-dev/agents';
import { logger } from '@/ui/logger';
import { resolveTrackedSessionCatalogAgentId } from './resolveTrackedSessionCatalogAgentId';
import type { RunnerBoundarySource } from '../connectedServices/connectedServiceTurnLifecycleContract';
import type { TrackedSession } from '../types';
import { updateSessionMarkerActiveTurn } from '../sessionRegistry';
import { z } from 'zod';
import { lazySchema } from '@happier-dev/protocol';

type TurnLifecycleEvent = 'prompt_or_steer' | 'task_started' | 'assistant_message_end' | 'turn_cancelled' | 'acp_prompt_completed' | 'acp_turn_settled';

export const TrackedSessionTurnLifecycleResultSchema = lazySchema(() => z.object({
  status: z.enum([
    'recorded',
    'ignored_missing_exact_turn',
    'ignored_session_not_found',
    'ignored_session_ambiguous',
    'ignored_turn_mismatch',
    'ignored_missing_prompt_completion',
    'ignored_marker_not_updated',
  ]),
  activeTurnId: z.string().nullable(),
}).strict());

export type TrackedSessionTurnLifecycleResult =
  z.infer<typeof TrackedSessionTurnLifecycleResultSchema>;

export async function applyTrackedSessionTurnLifecycle(input: Readonly<{
  trackedSessions: Iterable<TrackedSession>;
  sessionId: string;
  event: TurnLifecycleEvent;
  turnId?: string;
  updateSessionMarkerActiveTurn?: typeof updateSessionMarkerActiveTurn;
  runnerBoundarySource?: RunnerBoundarySource;
  acpPromptStopReason?: StopReason;
  onTurnBoundary?: () => void;
}>): Promise<TrackedSessionTurnLifecycleResult> {
  const matches = Array.from(input.trackedSessions).filter(
    (tracked) => tracked.happySessionId === input.sessionId,
  );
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
  // Foreground custody follows the observed turn even when the durable marker is unavailable.
  if (closesTurn) delete tracked.activeTurnId;
  else tracked.activeTurnId = turnId;
  let markerWrite: Promise<boolean>;
  try {
    markerWrite = (input.updateSessionMarkerActiveTurn ?? updateSessionMarkerActiveTurn)({
      pid: tracked.sessionRunnerPid ?? tracked.pid,
      sessionId: input.sessionId,
      activeTurnId: nextActiveTurnId,
    });
  } finally {
    // Deliver in arrival order so a slow marker write cannot release a later anonymous prompt.
    if (closesTurn) notifyBoundary('matched_active_turn');
  }
  const markerUpdated = await markerWrite;
  const activeTurnId = tracked.activeTurnId ?? null;
  if (activeTurnId !== nextActiveTurnId) return { status: 'ignored_turn_mismatch', activeTurnId };
  return {
    status: markerUpdated ? 'recorded' : 'ignored_marker_not_updated',
    activeTurnId,
  };
}
