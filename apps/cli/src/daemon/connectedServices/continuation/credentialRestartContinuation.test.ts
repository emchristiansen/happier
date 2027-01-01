import { describe, expect, it, vi } from 'vitest';

import type { Credentials } from '@/persistence';
import type { sendSessionMessage } from '@/session/services/sendSessionMessage';

import { GENERIC_CONTINUATION_RESUME_PROMPT } from './continuationResumePrompt';
import { createConnectedServiceContinuationMessageDispatcher } from './createConnectedServiceContinuationMessageDispatcher';
import {
  continueSessionAfterCredentialRestart,
  readCredentialRestartRunnerWork,
} from './credentialRestartContinuation';

const credentials: Credentials = {
  token: 'token',
  encryption: { type: 'legacy', secret: new Uint8Array(32) },
};

function createSendMessage() {
  return vi.fn(async (input: Readonly<{ localId?: string }>) => ({
    ok: true as const,
    sessionId: 'session-1',
    localId: input.localId ?? 'missing',
    waited: false,
  }));
}

async function restartAndContinue(input: Readonly<{
  trackedActiveTurnId: string | null;
  readServerSession: Parameters<typeof readCredentialRestartRunnerWork>[0]['readServerSession'];
}>) {
  const sendMessage = createSendMessage();
  const work = await readCredentialRestartRunnerWork({
    sessionId: 'session-1',
    previousPid: 4242,
    trackedActiveTurnId: input.trackedActiveTurnId,
    readServerSession: input.readServerSession,
  });
  const result = await continueSessionAfterCredentialRestart({
    sessionId: 'session-1',
    previousPid: 4242,
    work,
    resumePromptMode: 'standard',
    customResumePrompt: null,
    dispatcher: createConnectedServiceContinuationMessageDispatcher({
      credentials,
      sendMessage: sendMessage as unknown as typeof sendSessionMessage,
    }),
  });
  return { work, result, sendMessage };
}

describe('credential-refresh restart continuation', () => {
  it.each([
    [{ latestTurnStatus: 'completed', pendingCount: 1 }, 'pending_input'],
    [null, 'server_unreadable'],
  ] as const)('does not admit a refresh on %j', async (session, evidence) => {
    const work = await readCredentialRestartRunnerWork({
      sessionId: 'session-1', previousPid: 4242, trackedActiveTurnId: null,
      readServerSession: async () => session,
    });
    expect(work).toMatchObject({ kind: 'interrupted', evidence });
  });

  it('resumes a session whose provider tasks were still running past the daemon turn boundary', async () => {
    // The 2026-12-10 incidents: the daemon saw its turn end, signalled the runner, and the
    // background agents it killed were never re-offered; the replacement sat idle.
    const { work, result, sendMessage } = await restartAndContinue({
      trackedActiveTurnId: null,
      readServerSession: async () => ({
        latestTurnId: 'session-turn:closed',
        latestTurnStatus: 'completed',
        runtimeActivityState: 'active',
        runtimeActivityActiveCount: 2,
      }),
    });

    expect(work).toMatchObject({
      kind: 'interrupted',
      interruptedOriginId: 'session-turn:closed',
      evidence: 'server_runtime_activity',
    });
    expect(result.status).toBe('enqueued');
    expect(sendMessage).toHaveBeenCalledTimes(1);
    expect(sendMessage).toHaveBeenCalledWith(expect.objectContaining({
      idOrPrefix: 'session-1',
      message: GENERIC_CONTINUATION_RESUME_PROMPT,
      pendingAdmissionMode: 'continuation_if_no_queued_user_input',
      resumeInactiveSession: false,
    }));
  });

  it('resumes the turn the daemon still tracked as open at the signal', async () => {
    const { work, result } = await restartAndContinue({
      trackedActiveTurnId: 'session-turn:open',
      readServerSession: async () => ({ latestTurnId: 'session-turn:open', latestTurnStatus: 'in_progress' }),
    });

    expect(work).toMatchObject({ kind: 'interrupted', interruptedOriginId: 'session-turn:open', evidence: 'daemon_tracked_turn' });
    expect(result.status).toBe('enqueued');
  });

  it('resumes a turn the server still shows in progress', async () => {
    const { work } = await restartAndContinue({
      trackedActiveTurnId: null,
      readServerSession: async () => ({ latestTurnId: 'session-turn:running', latestTurnStatus: 'in_progress' }),
    });

    expect(work).toMatchObject({ kind: 'interrupted', interruptedOriginId: 'session-turn:running', evidence: 'server_turn_in_progress' });
  });

  it('treats an unreadable server as interrupted work, never as idle', async () => {
    const { work, result } = await restartAndContinue({
      trackedActiveTurnId: null,
      readServerSession: async () => { throw new Error('server unavailable'); },
    });

    expect(work).toMatchObject({
      kind: 'interrupted',
      interruptedOriginId: 'credential-restart-runner:4242',
      evidence: 'server_unreadable',
    });
    expect(result.status).toBe('enqueued');
  });

  it('leaves an idle session idle: no continuation is sent', async () => {
    const { work, result, sendMessage } = await restartAndContinue({
      trackedActiveTurnId: null,
      readServerSession: async () => ({
        latestTurnId: 'session-turn:done',
        latestTurnStatus: 'completed',
        runtimeActivityState: 'idle',
        runtimeActivityActiveCount: 0,
      }),
    });

    expect(work).toEqual({ kind: 'idle' });
    expect(result.status).toBe('not_interrupted');
    expect(sendMessage).not.toHaveBeenCalled();
  });

  it('reuses the Pending local id across runner replacements, so a repeat cannot queue a second continuation', async () => {
    const first = await restartAndContinue({
      trackedActiveTurnId: 'session-turn:open',
      readServerSession: async () => null,
    });
    const second = await restartAndContinue({
      trackedActiveTurnId: 'session-turn:open',
      readServerSession: async () => null,
    });

    expect(first.result.status).toBe('enqueued');
    expect(second.result).toEqual(first.result);
    expect(second.sendMessage.mock.calls[0]?.[0].localId).toBe(first.sendMessage.mock.calls[0]?.[0].localId);
  });

  it('does not follow a turn the replacement already started from new input', async () => {
    const sendMessage = createSendMessage();
    const work = await readCredentialRestartRunnerWork({
      sessionId: 'session-1',
      previousPid: 4242,
      trackedActiveTurnId: null,
      readServerSession: async () => ({
        latestTurnId: 'session-turn:interrupted',
        latestTurnStatus: 'completed',
        runtimeActivityState: 'active',
        runtimeActivityActiveCount: 1,
      }),
    });
    const result = await continueSessionAfterCredentialRestart({
      sessionId: 'session-1',
      previousPid: 4242,
      work,
      resumePromptMode: 'standard',
      customResumePrompt: null,
      dispatcher: createConnectedServiceContinuationMessageDispatcher({
        credentials,
        sendMessage: sendMessage as unknown as typeof sendSessionMessage,
      }),
    });
    const canAdmit = (sendMessage.mock.calls[0]?.[0] as unknown as {
      canAdmit: (context: Readonly<{ rawSession: Record<string, unknown>; metadata: null }>) => boolean | Promise<boolean>;
    }).canAdmit;

    expect(result.status).toBe('enqueued');
    expect(await canAdmit({ rawSession: { latestTurnId: 'session-turn:interrupted', latestTurnStatus: 'cancelled' }, metadata: null })).toBe(true);
    expect(await canAdmit({ rawSession: { latestTurnId: 'session-turn:newer-user-input', latestTurnStatus: 'in_progress' }, metadata: null })).toBe(false);
    expect(await canAdmit({ rawSession: { latestTurnId: 'session-turn:interrupted', archivedAt: 1 }, metadata: null })).toBe(false);
  });

  it.each([
    { latestTurnStatus: 'failed', classification: { serviceId: 'claude-subscription', perSessionMemberHome: true } },
    { latestTurnStatus: 'in_progress', classification: { serviceId: 'claude-subscription', perSessionMemberHome: true } },
    { latestTurnStatus: 'in_progress', classification: { serviceId: 'claude-subscription', groupGeneration: 1 } },
  ])('uses one Pending id when auth expiry wakes the restart waiter ($latestTurnStatus, $classification)', async ({ latestTurnStatus, classification }) => {
    const ids = new Set<string>();
    let turnId = 'interrupted';
    const dispatcher = createConnectedServiceContinuationMessageDispatcher({
      credentials,
      sendMessage: async (input) => {
        const localId = input.continuationLocalIdForTurn?.(turnId) ?? input.localId!;
        ids.add(localId);
        return { ok: true, sessionId: 'session-1', localId, waited: false };
      },
    });
    const common = { sessionId: 'session-1', resumePromptMode: 'standard', customResumePrompt: null } as const;
    const retry = () => dispatcher.enqueueInterruptedOriginContinuation({
      ...common, attemptId: 'scheduler', interruptedOriginId: 'report', interruption: 'provider_failed_turn',
      recoveryKind: 'auth_expired', ...classification,
    });
    const work = await readCredentialRestartRunnerWork({
      sessionId: common.sessionId, previousPid: 2320866, trackedActiveTurnId: null,
      readServerSession: async () => ({ latestTurnId: turnId, latestTurnStatus }),
    });
    // The woken waiter can continue the same turn as the scheduler retry.
    // If the turn had already failed at the signal, only the retry sends.
    const [restart, recovery] = await Promise.all([
      continueSessionAfterCredentialRestart({ ...common, serviceId: 'claude-subscription', previousPid: 2320866, work, dispatcher }), retry(),
    ]);
    expect(recovery.status).toBe('enqueued');
    expect(restart.status).toBe(latestTurnStatus === 'failed' ? 'not_interrupted' : 'enqueued');
    expect(ids.size).toBe(1);
    await dispatcher.enqueueInterruptedOriginContinuation({
      ...common, attemptId: 'other', interruptedOriginId: 'other', interruption: 'provider_failed_turn',
      recoveryKind: 'auth_expired', serviceId: 'openai-codex',
    });
    expect(ids.size).toBe(2);
    await continueSessionAfterCredentialRestart({
      ...common, previousPid: 23, serviceId: 'openai-codex', dispatcher,
      work: { kind: 'interrupted', evidence: 'daemon_tracked_turn', interruptedOriginId: turnId,
        latestTurnAtSignal: { kind: 'read', turnId } },
    });
    // Runner replacement and boot recovery share the same turn across services.
    expect(ids.size).toBe(2);
    turnId = 'later';
    await retry();
    expect(ids.size).toBe(3);
  });
});
