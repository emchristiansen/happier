import { hasActiveSessionRuntimeActivity, type SessionContinuationResumePromptModeV1 } from '@happier-dev/protocol';

import type { createConnectedServiceContinuationMessageDispatcher } from './createConnectedServiceContinuationMessageDispatcher';

/**
 * Why a credential-refresh restart interrupted work in the runner it retired.
 *
 * The refresh restart waits for the daemon's turn boundary, but that boundary only covers turns the
 * daemon itself opened. A Claude provider keeps working after it: background agents and shells run
 * on, and their completions start provider turns the daemon never sees. Killing the runner then
 * kills that work, and the replacement runner, which starts its provider only on input, sits idle.
 */
export type CredentialRestartInterruptionEvidence =
  /** The daemon tracked an open turn on the runner at the signal. */
  | 'daemon_tracked_turn'
  /** The server's latest turn was still in progress at the signal. */
  | 'server_turn_in_progress'
  | 'pending_input'
  /** The server's runtime activity showed provider tasks (background agents or shells) running. */
  | 'server_runtime_activity'
  /** The server could not be read; a missed continuation is a stuck session, so this counts as work. */
  | 'server_unreadable';

/** The server's latest turn as read at the signal, which the continuation is fenced against. */
export type CredentialRestartLatestTurnAtSignal =
  | Readonly<{ kind: 'read'; turnId: string | null }>
  | Readonly<{ kind: 'unread' }>;

export type CredentialRestartRunnerWork =
  | Readonly<{ kind: 'idle' }>
  | Readonly<{
      kind: 'interrupted';
      /** The turn the restart interrupted; the continuation's identity is derived from it. */
      interruptedOriginId: string;
      evidence: CredentialRestartInterruptionEvidence;
      latestTurnAtSignal: CredentialRestartLatestTurnAtSignal;
    }>;

/** The fields of the server's session record this decision reads. */
export type CredentialRestartServerSession = Readonly<{
  pendingCount?: number;
  latestTurnId?: string | null;
  latestTurnStatus?: string | null;
  runtimeActivityState?: string | null;
  runtimeActivityActiveCount?: number | null;
}>;

function nonEmpty(value: string | null | undefined): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Reads, just before the restart signal, whether the runner about to be retired holds work that
 * the replacement must resume. An idle runner (no tracked turn, a settled latest turn and no
 * provider tasks) needs nothing: its replacement may wait for the next message.
 */
export async function readCredentialRestartRunnerWork(input: Readonly<{
  sessionId: string;
  previousPid: number;
  trackedActiveTurnId: string | null | undefined;
  readServerSession: (sessionId: string) => Promise<CredentialRestartServerSession | null>;
}>): Promise<CredentialRestartRunnerWork> {
  const trackedTurnId = nonEmpty(input.trackedActiveTurnId);
  let session: CredentialRestartServerSession | null;
  let evidence: CredentialRestartInterruptionEvidence | null = trackedTurnId ? 'daemon_tracked_turn' : null;
  try {
    session = await input.readServerSession(input.sessionId);
  } catch {
    session = null;
  }
  if (!session) {
    evidence ??= 'server_unreadable';
  } else {
    if (!evidence && (session.pendingCount ?? 0) > 0) evidence = 'pending_input';
    if (!evidence && session.latestTurnStatus === 'in_progress') evidence = 'server_turn_in_progress';
    if (!evidence && hasActiveSessionRuntimeActivity({
      state: session.runtimeActivityState,
      activeCount: session.runtimeActivityActiveCount,
    })) evidence = 'server_runtime_activity';
  }
  if (!evidence) return { kind: 'idle' };
  return {
    kind: 'interrupted',
    interruptedOriginId: trackedTurnId
      ?? nonEmpty(session?.latestTurnId)
      ?? `credential-restart-runner:${input.previousPid}`,
    evidence,
    latestTurnAtSignal: session
      ? { kind: 'read', turnId: nonEmpty(session.latestTurnId) }
      : { kind: 'unread' },
  };
}

export type CredentialRestartContinuationResult =
  | Readonly<{ status: 'not_interrupted' | 'disabled' | 'suppressed_newer_user_input' }>
  | Readonly<{ status: 'enqueued'; localId: string }>;

/**
 * After the replacement runner is up, re-offers the interrupted work as one ordinary Pending
 * continuation, the same prompt the usage-limit and runtime-auth recoveries send. Queued user input
 * wins over it (`continuation_if_no_queued_user_input`), and the replacement already drains that.
 */
export async function continueSessionAfterCredentialRestart(input: Readonly<{
  sessionId: string;
  previousPid: number;
  serviceId?: string;
  work: CredentialRestartRunnerWork;
  resumePromptMode: SessionContinuationResumePromptModeV1;
  customResumePrompt: string | null;
  dispatcher: Pick<ReturnType<typeof createConnectedServiceContinuationMessageDispatcher>, 'enqueueInterruptedOriginContinuation'>;
}>): Promise<CredentialRestartContinuationResult> {
  if (input.work.kind === 'idle') return { status: 'not_interrupted' };
  const latestTurnAtSignal = input.work.latestTurnAtSignal;
  return await input.dispatcher.enqueueInterruptedOriginContinuation({
    // A turn the replacement has already started (a user message it took) supersedes the
    // interrupted work: the continuation must not follow it.
    isCurrent: ({ rawSession }) => {
      if (rawSession.archivedAt != null) return false;
      const latestTurnId = nonEmpty(rawSession.latestTurnId);
      return latestTurnAtSignal.kind === 'read'
        ? latestTurnId === latestTurnAtSignal.turnId
        : rawSession.latestTurnStatus !== 'in_progress';
    },
    sessionId: input.sessionId,
    attemptId: `credential-restart:${input.previousPid}`,
    interruptedOriginId: input.work.interruptedOriginId,
    interruption: 'forced_turn_cancelled',
    runnerRestart: { turnId: latestTurnAtSignal.kind === 'read' ? latestTurnAtSignal.turnId : undefined },
    resumePromptMode: input.resumePromptMode,
    customResumePrompt: input.customResumePrompt,
  });
}
