import { randomUUID } from 'node:crypto';

import type { SessionContinuationResumePromptModeV1 } from '@happier-dev/protocol';

import type { Credentials } from '@/persistence';
import type { SpawnSessionOptions, SpawnSessionResult } from '@/rpc/handlers/registerSessionHandlers';
import { tryDecryptSessionMetadata } from '@/session/transport/encryption/sessionEncryptionContext';
import { fetchSessionByIdCompat, fetchSessionsPage } from '@/session/transport/http/sessionsHttp';

import { createConnectedServiceContinuationMessageDispatcher } from '../connectedServices/continuation/createConnectedServiceContinuationMessageDispatcher';
import { SessionRunnerRespawnSuppressedError } from '../processSupervision/sessionRunnerRespawn';
import { createSpawnConcurrencyGate } from '../spawn/createSpawnConcurrencyGate';
import { buildInactiveSessionResumeSpawnOptions } from './runtimeSnapshot/buildInactiveSessionResumeSpawnOptions';

type StartupRecovery = Readonly<{
  credentials: Credentials;
  machineId: string;
  concurrency: number;
  online: () => boolean;
  stopped: (sessionId: string) => boolean;
  registered: (sessionId: string) => Promise<'survivor' | 'replacement' | null>;
  isRunning: (sessionId: string) => Promise<boolean>;
  spawn: (options: SpawnSessionOptions, isCurrent: () => boolean) => Promise<SpawnSessionResult>;
  prompt: (sessionId: string) => Promise<{ resumePromptMode: SessionContinuationResumePromptModeV1; customResumePrompt: string | null }>;
  warn: (sessionId?: string, error?: unknown) => void;
}>;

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
      if (!rawSession || rawSession.archivedAt != null || !rawSession.active || rawSession.share != null) return true;
      if (rawSession.machineId && rawSession.machineId !== input.machineId) return true;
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
        try {
          const result = await input.spawn({ ...options, spawnNonce: randomUUID() }, current);
          if (result.type !== 'success' || result.sessionId !== sessionId) return false;
        } catch (error) {
          if (!(error instanceof SessionRunnerRespawnSuppressedError && error.reason === 'already_running')) throw error;
        }
        runner = await input.registered(sessionId);
      }
      if (runner === 'survivor') return true;
      if (!runner || !current()) return false;
      // A competing Resume can have delivered newer input before registration.
      const turn = rawSession.latestTurnId ?? null;
      if (turn !== origin) return true;
      const dispatcher = createConnectedServiceContinuationMessageDispatcher({ credentials });
      await dispatcher.enqueueInterruptedOriginContinuation({
        sessionId, attemptId: 'daemon-startup', interruptedOriginId: origin ?? 'before-first-turn',
        runnerRestart: true,
        interruption: 'forced_turn_cancelled', ...await input.prompt(sessionId),
        isCurrent: async ({ rawSession: latest }) => {
          if (latest.archivedAt != null || (latest.latestTurnId ?? null) !== turn) return false;
          if (await input.registered(sessionId) !== 'replacement' || !current()) {
            throw new Error('Startup runner lost before continuation');
          }
          return true;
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
