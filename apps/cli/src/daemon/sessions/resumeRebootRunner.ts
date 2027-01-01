import { randomUUID } from 'node:crypto';
import { awaitSpawnedSessionId, type SpawnSessionNonceResolver } from '@/session/services/awaitSpawnedSessionId';
import { hasDeliberateRunnerExit } from '@/session/diagnostics/sessionExitReport';
import type { Credentials } from '@/persistence';
import { tryDecryptSessionMetadata } from '@/session/transport/encryption/sessionEncryptionContext';
import { fetchSessionByIdCompat } from '@/session/transport/http/sessionsHttp';
import type { SpawnSessionOptions, SpawnSessionResult } from '@/rpc/handlers/registerSessionHandlers';

import { CREDENTIAL_INTERRUPTION, createConnectedServiceContinuationMessageDispatcher } from '../connectedServices/continuation/createConnectedServiceContinuationMessageDispatcher';
import { SessionRunnerRespawnSuppressedError } from '../processSupervision/sessionRunnerRespawn';
import { resolveSessionStartupTimeoutMs } from '../spawn/waitForSessionWebhook';
import { buildInactiveSessionResumeSpawnOptions } from './runtimeSnapshot/buildInactiveSessionResumeSpawnOptions';
import type { RebootRunner } from './rebootRecovery';

export async function resumeRebootRunner(input: {
  entry: RebootRunner;
  credentials: Credentials;
  machineId: string;
  current: () => boolean;
  spawn: (options: SpawnSessionOptions) => Promise<SpawnSessionResult>;
  resolveSpawn: SpawnSessionNonceResolver;
  alreadyRunning?: boolean;
  present: () => Promise<boolean>;
}): Promise<'restored' | 'retired' | 'retry'> {
  const { sessionId, turnId } = input.entry;
  const { credentials, current } = input;
  const rawSession = await fetchSessionByIdCompat({ token: credentials.token, sessionId });
  if (!rawSession) return 'retired';
  if (rawSession.id !== sessionId) return 'retry';
  if (rawSession.archivedAt != null) return 'retired';
  // Publisher timeout and crashes also leave active=false and can cancel a turn.
  // Only corroborated user termination can retire an unarchived adopted runner.
  const adopted = input.entry.adopted;
  if (!input.alreadyRunning && rawSession.active === false && adopted
    && hasDeliberateRunnerExit(sessionId, adopted.pid, adopted.since)) return 'retired';
  if (rawSession.share != null) return 'retry';
  const metadata = tryDecryptSessionMetadata({ credentials, rawSession });
  if (!metadata) return 'retry';
  const options = buildInactiveSessionResumeSpawnOptions({
    sessionId, rawSession, metadata, initialTranscriptAfterSeq: rawSession.seq,
  });
  if (!options) return 'retry';
  if (options.machineId !== input.machineId) return 'retry';
  if (!current()) return 'retry';

  if (!input.alreadyRunning) {
    // Automatic admission fences explicit Stop. A racing pending activation or
    // fresh builder can already own this session, without --existing-session.
    try {
      const spawnNonce = `reboot:${sessionId}:${randomUUID()}`;
      const result = await input.spawn({ ...options, spawnNonce });
      if (result.type !== 'success' || result.sessionId !== sessionId) return 'retry';
      // Accepted is not ready. Use the same terminal webhook outcome as CLI background Resume.
      const ready = await awaitSpawnedSessionId({
        result: { type: 'success', sessionIdStatus: 'pending', spawnNonce },
        resolveSpawnSessionByNonce: input.resolveSpawn,
        timeoutMs: resolveSessionStartupTimeoutMs(),
      });
      if (ready.type !== 'success' || ready.sessionId !== sessionId) return 'retry';
    } catch (error) {
      if (!(error instanceof SessionRunnerRespawnSuppressedError && error.reason === 'already_running')) throw error;
    }
  }
  if (!current() || !await input.present()) return 'retry';
  if (input.entry.interrupted && turnId) {
    if (rawSession.latestTurnId === turnId && rawSession.latestTurnStatus === 'completed') return 'restored';
    let completed = false;
    const dispatcher = createConnectedServiceContinuationMessageDispatcher({ credentials });
    const admission = await dispatcher.enqueueInterruptedOriginContinuation({
      sessionId,
      attemptId: CREDENTIAL_INTERRUPTION,
      interruptedOriginId: turnId,
      interruption: 'forced_turn_cancelled',
      resumePromptMode: 'standard',
      isCurrent: ({ rawSession: latest }) => {
        if (!current() || latest.archivedAt != null || latest.latestTurnId !== turnId) return false;
        completed = latest.latestTurnStatus === 'completed';
        return !completed;
      },
    });
    if (!completed && admission.status !== 'enqueued') return 'retry';
  }
  return 'restored';
}
