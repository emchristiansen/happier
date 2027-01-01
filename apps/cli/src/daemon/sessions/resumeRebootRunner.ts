import { randomUUID } from 'node:crypto';

import type { SessionContinuationResumePromptModeV1 } from '@happier-dev/protocol';

import type { Credentials } from '@/persistence';
import type { SpawnSessionOptions, SpawnSessionResult } from '@/rpc/handlers/registerSessionHandlers';
import { tryDecryptSessionMetadata } from '@/session/transport/encryption/sessionEncryptionContext';
import { fetchSessionById, fetchSessionByIdCompat, fetchSessionsPage, fetchSessionTurnsProjection, type RawSessionRecord } from '@/session/transport/http/sessionsHttp';

import { createConnectedServiceContinuationMessageDispatcher } from '../connectedServices/continuation/createConnectedServiceContinuationMessageDispatcher';
import { SessionRunnerRespawnSuppressedError } from '../processSupervision/sessionRunnerRespawn';
import { createSpawnConcurrencyGate } from '../spawn/createSpawnConcurrencyGate';
import { buildInactiveSessionResumeSpawnOptions } from './runtimeSnapshot/buildInactiveSessionResumeSpawnOptions';

type StartupRecovery = Readonly<{
  credentials: Credentials;
  machineId: string;
  startupAt: number;
  concurrency: number;
  online: () => boolean;
  stopped: (sessionId: string) => boolean;
  registered: (sessionId: string) => Promise<{ activeTurnId?: string | null } | null>;
  isRunning: (sessionId: string) => Promise<boolean>;
  spawn: (options: SpawnSessionOptions, isCurrent: () => boolean, checkBeforeLaunch: () => Promise<void>) => Promise<SpawnSessionResult>;
  prompt: (sessionId: string) => Promise<{ resumePromptMode: SessionContinuationResumePromptModeV1; customResumePrompt: string | null }>;
  warn: (sessionId?: string, error?: unknown) => void;
}>;

function eligible(session: RawSessionRecord | null, machineId: string): session is RawSessionRecord {
  return !!session && session.active && session.archivedAt == null && session.share == null
    && (!session.machineId || session.machineId === machineId);
}

// Hold a slot through registration. The normal spawn gate only covers launch.
export function startSessionRecovery(input: StartupRecovery): () => void {
  const gate = createSpawnConcurrencyGate(input.concurrency);
  const timers = new Set<ReturnType<typeof setTimeout>>();
  let closed = false;
  const ready = () => !closed && input.online();
  const retry = (run: () => void) => {
    if (closed) return;
    const timer = setTimeout(() => {
      timers.delete(timer);
      run();
    }, 60_000);
    timers.add(timer);
    timer.unref();
  };

  const recover = (sessionId: string, origin: string | null) => {
    const current = () => ready() && !input.stopped(sessionId);
    void gate.run(async () => {
      if (!current()) return false;
      const { credentials } = input;
      const rawSession = await fetchSessionByIdCompat({ token: credentials.token, sessionId });
      if (rawSession && rawSession.id !== sessionId) return false;
      if (!eligible(rawSession, input.machineId)) return true;
      const metadata = tryDecryptSessionMetadata({ credentials, rawSession });
      if (!metadata) return false;
      if (metadata.machineId && metadata.machineId !== input.machineId) return true;
      const options = buildInactiveSessionResumeSpawnOptions({
        sessionId, rawSession, metadata, initialTranscriptAfterSeq: rawSession.seq,
      });
      if (!options) return false;
      if (options.machineId !== input.machineId) return true;

      let runner = await input.registered(sessionId);
      if (!runner && current() && !await input.isRunning(sessionId)) {
        let ended = false;
        try {
          const result = await input.spawn({ ...options, spawnNonce: randomUUID() }, current, async () => {
            // A separate signal prevents joining a read begun before the spawn queue.
            const latest = await fetchSessionById({ token: credentials.token, sessionId, signal: new AbortController().signal });
            if (!eligible(latest, input.machineId)) {
              ended = true;
              throw new SessionRunnerRespawnSuppressedError('stop_requested');
            }
          });
          if (result.type !== 'success' || result.sessionId !== sessionId) return false;
        } catch (error) {
          if (ended) return true;
          if (!(error instanceof SessionRunnerRespawnSuppressedError && error.reason === 'already_running')) throw error;
        }
        runner = await input.registered(sessionId);
      }
      if (!runner || !current()) return false;
      if ((rawSession.latestTurnId ?? null) !== origin) return true;
      // Credential recovery can start and even finish a turn before the first
      // active page arrives. A status update alone can also close the old turn.
      if (origin && (rawSession.latestTurnStatusObservedAt ?? 0) >= input.startupAt) {
        const projection = await fetchSessionTurnsProjection({ token: credentials.token, sessionId });
        const turn = projection?.turns.find(candidate => candidate.turnId === origin);
        if (!turn) return false;
        if (projection?.latestTurnId !== origin || turn.startedAt >= input.startupAt) return true;
      }
      const dispatcher = createConnectedServiceContinuationMessageDispatcher({ credentials });
      await dispatcher.enqueueInterruptedOriginContinuation({
        sessionId, attemptId: 'daemon-startup', interruptedOriginId: origin ?? 'before-first-turn',
        runnerRestart: { turnId: origin },
        interruption: 'forced_turn_cancelled', ...await input.prompt(sessionId),
        isCurrent: async ({ rawSession: latest }) => {
          if (!eligible(latest, input.machineId) || (latest.latestTurnId ?? null) !== origin) return false;
          const registered = await input.registered(sessionId);
          if (!registered || !current()) {
            throw new Error('Startup runner lost before continuation');
          }
          return !(origin && registered.activeTurnId === origin && latest.latestTurnStatus === 'in_progress');
        },
      });
      return true;
    }).then(done => {
      if (!done) reschedule();
    }, reschedule);

    function reschedule(error?: unknown) {
      if (closed || input.stopped(sessionId)) return;
      input.warn(sessionId, error);
      retry(() => recover(sessionId, origin));
    }
  };

  // Only the first connection starts discovery. Resume a failed page in place.
  const scan = async (cursor?: string): Promise<void> => {
    try {
      while (ready()) {
        const page = await fetchSessionsPage({ token: input.credentials.token, activeOnly: true, cursor });
        if (closed) return;
        if (page.hasNext && (!page.nextCursor || page.nextCursor === cursor)) throw new Error('Invalid active session cursor');
        for (const row of page.sessions) {
          if (row.active && row.archivedAt == null && row.share == null) {
            recover(row.id, row.latestTurnId ?? null);
          }
        }
        if (!page.hasNext || !page.nextCursor) return;
        cursor = page.nextCursor;
      }
    } catch (error) {
      input.warn(undefined, error);
    }
    retry(() => void scan(cursor));
  };
  void scan();
  return () => {
    closed = true;
    for (const timer of timers) clearTimeout(timer);
    timers.clear();
  };
}
