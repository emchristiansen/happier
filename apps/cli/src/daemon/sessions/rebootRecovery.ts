import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { z } from 'zod';

import { createSpawnConcurrencyGate } from '../spawn/createSpawnConcurrencyGate';
import { isPidPlaceholderSessionId } from './pidPlaceholderSessionId';

const runner = z.object({ sessionId: z.string().min(1), turnId: z.string().nullable() });
const record = z.object({
  bootId: z.string().min(1),
  live: z.array(runner),
  pending: z.array(runner),
});
export type RebootRunner = z.infer<typeof runner>;
type Resume = (entry: RebootRunner, current: () => boolean) => Promise<'restored' | 'retired' | 'retry'>;

export function readLinuxBootId(): string | null {
  if (process.platform !== 'linux') return null;
  try {
    return readFileSync('/proc/sys/kernel/random/boot_id', 'utf8').trim() || null;
  } catch {
    return null;
  }
}

// The daemon lock owns this file. Keep the last live set separate from work
// owed by an earlier boot so a daemon restart during recovery loses neither.
export function createRebootRecovery(input: {
  file: string;
  concurrency?: number;
  bootId: string | null;
  warn: (reason: string, sessionId?: string) => void;
}) {
  const { file, bootId, warn } = input;
  let live: RebootRunner[] = [];
  const pending = new Map<string, RebootRunner>();
  let previous = '';
  if (bootId) {
    try {
      const saved = record.parse(JSON.parse(readFileSync(file, 'utf8')));
      for (const item of saved.pending) pending.set(item.sessionId, item);
      if (saved.bootId === bootId) live = saved.live;
      else for (const item of saved.live) {
        if (item.turnId || !pending.has(item.sessionId)) pending.set(item.sessionId, item);
      }
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') warn('read');
    }
  }

  function save() {
    if (!bootId) return;
    const next = JSON.stringify({ bootId, live, pending: [...pending.values()] });
    if (previous === next) return;
    try {
      writeFileSync(file + '.tmp', next, { mode: 0o600 });
      renameSync(file + '.tmp', file);
      previous = next;
    } catch {
      warn('write');
    }
  }

  const gate = createSpawnConcurrencyGate(input.concurrency ?? 1);
  let draining = false;
  return {
    capture(children: Iterable<{ happySessionId?: string; activeTurnId?: string }>) {
      if (!bootId) return;
      const sessions = new Map<string, RebootRunner>();
      for (const child of children) {
        const sessionId = child.happySessionId?.trim();
        if (sessionId && !isPidPlaceholderSessionId(sessionId) && (child.activeTurnId || !sessions.has(sessionId))) {
          sessions.set(sessionId, { sessionId, turnId: child.activeTurnId ?? null });
        }
      }
      live = [...sessions.values()];
      save();
    },
    cancel(sessionId: string) {
      pending.delete(sessionId);
      live = live.filter(entry => entry.sessionId !== sessionId);
      save();
    },
    async drain(resume: Resume, ready = () => true) {
      if (draining) return false;
      draining = true;
      try {
        await Promise.all(Array.from(pending, ([id, item]) => gate.run(async () => {
          const current = () => ready() && pending.has(id);
          if (!current()) return;
          try {
            const result = await resume(item, current);
            if (result !== 'retry') {
              pending.delete(id);
              save();
            } else warn('retry', id);
          } catch {
            warn('retry', id);
          }
        })));
        return pending.size > 0;
      } finally {
        draining = false;
      }
    },
  };
}
