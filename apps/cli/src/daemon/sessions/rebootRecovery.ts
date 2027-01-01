import { createHash, randomUUID } from 'node:crypto';
import { closeSync, fsyncSync, openSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';

import { createSpawnConcurrencyGate } from '../spawn/createSpawnConcurrencyGate';
import type { TrackedSession } from '../types';
import { isPidPlaceholderSessionId } from './pidPlaceholderSessionId';

const record = z.object({
  sessionId: z.string().min(1),
  turnId: z.string().min(1).nullable(),
  interrupted: z.boolean(),
  adopted: z.object({ pid: z.number().int().positive(), since: z.number() }).optional(),
});
export type RebootRunner = z.infer<typeof record>;
type Resume = (entry: RebootRunner, current: () => boolean, alreadyRunning: boolean) => Promise<'restored' | 'retired' | 'retry'>;

export class SessionIntentError extends Error {
  readonly code = 'session_intent_persistence_failed';
  constructor(readonly operation: 'read' | 'write' | 'remove', cause: unknown) {
    super(`Session intent ${operation} failed`, { cause });
  }
}

function filename(sessionId: string) {
  return `runner-v1-${createHash('sha256').update(sessionId).digest('hex')}.json`;
}

// The daemon lock serializes writers. Commit the turn and the intent in the same
// rename. A successful unlink needs the same directory barrier as a rename.
function persist(directory: string, sessionId: string, value: RebootRunner | null) {
  const file = join(directory, filename(sessionId));
  if (value) {
    const tmp = file + '.' + randomUUID() + '.tmp';
    const fd = openSync(tmp, 'wx', 0o600);
    try {
      try {
        writeFileSync(fd, JSON.stringify(value));
        fsyncSync(fd);
      } finally {
        closeSync(fd);
      }
      renameSync(tmp, file);
    } catch (error) {
      rmSync(tmp, { force: true });
      throw error;
    }
  } else {
    rmSync(file, { force: true });
  }
  const fd = openSync(directory, 'r');
  try { fsyncSync(fd); } finally { closeSync(fd); }
}

// Runners can outlive the daemon. When there is no control endpoint, the runner
// must still be able to retire its own intent before leaving.
export function retireRunnerIntent(directory: string, sessionId: string) {
  persist(directory, sessionId, null);
}

export function createRebootRecovery(input: {
  directory: string;
  concurrency?: number;
  isRunning: (sessionId: string) => Promise<boolean>;
  getActiveRegisteredRunner: (sessionId: string) => Promise<TrackedSession | null>;
  report: (error: SessionIntentError, sessionId?: string) => void;
  warn: (reason: string, sessionId: string) => void;
}) {
  const records = new Map<string, RebootRunner>();
  const pending = new Set<string>();
  const enabled = process.platform === 'linux';
  function durable<T>(operation: SessionIntentError['operation'], action: () => T, sessionId?: string): T {
    try {
      return action();
    } catch (cause) {
      input.report(new SessionIntentError(operation, cause), sessionId);
      try {
        return action();
      } catch (retryCause) {
        throw new SessionIntentError(operation, retryCause);
      }
    }
  }
  if (enabled) {
    for (const file of durable('read', () => readdirSync(input.directory))) {
      if (!/^runner-v1-[a-f0-9]{64}\.json$/.test(file)) continue;
      const item = durable('read', () => {
        const saved = record.parse(JSON.parse(readFileSync(join(input.directory, file), 'utf8')));
        if (filename(saved.sessionId) !== file) throw new Error('Session intent identity mismatch');
        return saved;
      });
      records.set(item.sessionId, item);
      pending.add(item.sessionId);
    }
  }
  function commit(item: RebootRunner) {
    durable('write', () => persist(input.directory, item.sessionId, item), item.sessionId);
    records.set(item.sessionId, item);
  }
  function register(sessionId: string, turnId: string | null = null, newRunner = false) {
    if (!enabled || !sessionId || isPidPlaceholderSessionId(sessionId)) return;
    const previous = records.get(sessionId);
    if (!previous) commit({ sessionId, turnId, interrupted: false });
    else if (previous.adopted && newRunner) {
      // An explicit replacement supersedes the adopted runner's exit evidence.
      commit({ sessionId, turnId: previous.turnId, interrupted: previous.interrupted });
    }
  }
  function cancel(sessionId: string) {
    if (!records.has(sessionId)) return;
    durable('remove', () => retireRunnerIntent(input.directory, sessionId), sessionId);
    records.delete(sessionId);
    pending.delete(sessionId);
  }
  const gate = createSpawnConcurrencyGate(input.concurrency ?? 1);
  let draining = false;
  return {
    register,
    cancel,
    // A surviving runner still owns its turn. Older builds have only the PID marker.
    adopt(tracked: TrackedSession) {
      const id = tracked.happySessionId?.trim();
      if (!id || !enabled) return;
      if (isPidPlaceholderSessionId(id)) return;
      const pid = tracked.sessionRunnerPid ?? tracked.pid;
      const previous = records.get(id);
      if (previous?.adopted?.pid !== pid) {
        commit({
          ...(previous ?? { sessionId: id, turnId: tracked.activeTurnId ?? null, interrupted: false }),
          adopted: { pid, since: Date.now() },
        });
      }
      const item = records.get(id);
      if (!item) return;
      // Recheck the adopted process at connection time. It can die during startup.
      if (item.turnId && !item.interrupted) tracked.activeTurnId = item.turnId;
      else delete tracked.activeTurnId;
    },
    recordTurn(sessionId: string, turnId: string | null) {
      const prior = records.get(sessionId);
      if (!prior || (prior.turnId === turnId && !prior.interrupted)) return;
      commit({ ...prior, turnId, interrupted: false });
      pending.delete(sessionId);
    },
    async drain(resume: Resume, ready = () => true) {
      if (draining) return false;
      draining = true;
      try {
        const outcomes = await Promise.allSettled(Array.from(pending, id => gate.run(async () => {
          if (!ready() || !pending.has(id)) return;
          const saved = records.get(id)!;
          // A lock may prove the runner survived even if no PID marker was adopted.
          const running = await input.isRunning(id);
          if (!ready() || !pending.has(id) || records.get(id) !== saved) return;
          if (running) {
            // A lock or accepted child fences duplicate spawns, but can still fail its webhook.
            const registered = await input.getActiveRegisteredRunner(id);
            if (!registered || !ready() || !pending.has(id) || records.get(id) !== saved) return;
            // A competing Resume can supply the new runner, but only a surviving
            // runner can still be executing the turn recorded before startup.
            if (!saved.interrupted && (!saved.turnId || registered.reattachedFromDiskMarker)) {
              pending.delete(id);
              return;
            }
          }
          // Persist interruption before launching. A second daemon may adopt
          // the replacement before the first one has reached Pending admission.
          const item = saved.turnId && !saved.interrupted ? { ...saved, interrupted: true } : saved;
          if (item !== saved) commit(item);
          const current = () => ready() && pending.has(id) && records.get(id) === item;
          let result: Awaited<ReturnType<Resume>>;
          try {
            result = await resume(item, current, running);
          } catch (error) {
            if (error instanceof SessionIntentError) throw error;
            result = 'retry';
          }
          if (!current()) return;
          if (result === 'retry') return input.warn('retry', id);
          if (result === 'retired') return cancel(id);
          if (item.interrupted || item.adopted) commit({ sessionId: id, turnId: null, interrupted: false });
          pending.delete(id);
        })));
        // Keep the gate closed until all other sessions have settled, even on disk failure.
        const failure = outcomes.find(outcome => outcome.status === 'rejected');
        if (failure) throw failure.reason;
        return pending.size > 0;
      } finally {
        draining = false;
      }
    },
  };
}
