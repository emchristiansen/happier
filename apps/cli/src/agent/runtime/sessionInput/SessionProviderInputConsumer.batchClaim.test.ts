import { describe, expect, it, vi } from 'vitest';

import { MessageQueue2 } from '@/agent/runtime/modeMessageQueue';
import type { MaterializeNextPendingOptions } from '@/api/session/sessionClientPort';

import { createSessionProviderInputConsumer, type SessionProviderInputConsumerSession } from './SessionProviderInputConsumer';

type TestMode = { id: string };

/**
 * A server queue of `count` rows. Each claim pushes the oldest unclaimed row into the local queue
 * the way the session client's delivery path does, then answers `materialized`.
 */
function serverQueue(count: number, opts?: { modeAt?: (index: number) => string; textAt?: (index: number) => string }) {
  const queue = new MessageQueue2<TestMode>((mode) => mode.id);
  let next = 0;
  const claims: MaterializeNextPendingOptions[] = [];
  const materializeNextPendingMessageSafely = vi.fn(async (materializeOpts?: MaterializeNextPendingOptions) => {
    claims.push(materializeOpts ?? {});
    if (next >= count) return { type: 'no_pending' as const };
    const index = next;
    next += 1;
    queue.pushClaimed(opts?.textAt?.(index) ?? `m${index}`, { id: opts?.modeAt?.(index) ?? 'default' }, {
      userMessageLocalId: `l${index}`,
      providerAcceptancePending: true,
      pendingProviderAction: 'send',
      pendingRequestedAction: { v: 1, kind: 'enqueue' },
    });
    return { type: 'materialized' as const, localId: `l${index}` } as Awaited<ReturnType<SessionProviderInputConsumerSession['materializeNextPendingMessageSafely']>>;
  });
  const session: SessionProviderInputConsumerSession = {
    waitForProviderInputAdmission: async (signal) => !signal.aborted,
    materializeNextPendingMessageSafely,
    waitForPendingEligibilityUpdate: async () => false,
    bindPendingBatchRiders: vi.fn(),
  };
  return { queue, session, claims, claimed: () => next };
}

async function nextBatch(consumer: ReturnType<typeof createSessionProviderInputConsumer<TestMode, string>>) {
  return await consumer.waitForNextInput({ abortSignal: new AbortController().signal });
}

describe('SessionProviderInputConsumer batch claiming', () => {
  it('claims everything waiting up to the message limit, oldest first, and leaves the rest on the server', async () => {
    const server = serverQueue(40);
    const consumer = createSessionProviderInputConsumer({ messageQueue: server.queue, session: server.session });
    const sizes: number[] = [];
    const carriers: string[] = [];
    for (let round = 0; round < 3; round += 1) {
      const batch = await nextBatch(consumer);
      sizes.push(1 + (batch?.riderLocalIds?.length ?? 0));
      carriers.push(batch!.userMessageLocalIds![0]);
      if (round === 0) expect(server.claimed()).toBe(16);
    }
    expect(sizes).toEqual([16, 16, 8]);
    expect(carriers).toEqual(['l0', 'l16', 'l32']);
  });

  it('names the claimed rows it holds so they do not hold back the next claim', async () => {
    const server = serverQueue(3);
    const consumer = createSessionProviderInputConsumer({ messageQueue: server.queue, session: server.session });
    await nextBatch(consumer);
    expect(server.claims.map((claim) => claim.batchHeldLocalIds ?? [])).toEqual([[], ['l0'], ['l0', 'l1'], ['l0', 'l1', 'l2']]);
  });

  it('stops claiming at a row with a different mode, which opens the next batch', async () => {
    const server = serverQueue(4, { modeAt: (index) => (index === 2 ? 'plan' : 'default') });
    const consumer = createSessionProviderInputConsumer({ messageQueue: server.queue, session: server.session });
    const first = await nextBatch(consumer);
    expect(first).toMatchObject({ userMessageLocalIds: ['l0'], riderLocalIds: ['l1'] });
    const second = await nextBatch(consumer);
    expect(second).toMatchObject({ userMessageLocalIds: ['l2'], message: 'm2' });
    expect(second?.riderLocalIds).toBeUndefined();
    const third = await nextBatch(consumer);
    expect(third).toMatchObject({ userMessageLocalIds: ['l3'] });
  });

  it('stops at the byte cap; the row that overflowed it waits locally and opens the next batch', async () => {
    const text = 'x'.repeat(30_000);
    const server = serverQueue(4, { textAt: () => text });
    const consumer = createSessionProviderInputConsumer({ messageQueue: server.queue, session: server.session });
    const first = await nextBatch(consumer);
    expect(first?.riderLocalIds).toEqual(['l1']);
    expect(server.claimed()).toBe(3);
    const second = await nextBatch(consumer);
    expect(second).toMatchObject({ userMessageLocalIds: ['l2'], riderLocalIds: ['l3'] });
  });

  it('claims one row at a time for a session that cannot bind riders', async () => {
    const server = serverQueue(3);
    const { bindPendingBatchRiders: _omitted, ...session } = server.session;
    const consumer = createSessionProviderInputConsumer({ messageQueue: server.queue, session });
    const batch = await nextBatch(consumer);
    expect(batch).toMatchObject({ userMessageLocalIds: ['l0'], message: 'm0' });
    expect(server.claimed()).toBe(1);
  });
});

describe('SessionProviderInputConsumer batch claiming never holds an admitted row', () => {
  it('returns the rows it has when an extending claim waits on runtime activity', async () => {
    const queue = new MessageQueue2<TestMode>((mode) => mode.id);
    let claims = 0;
    const waitForTailChange = vi.fn(() => new Promise<boolean>(() => {}));
    const session: SessionProviderInputConsumerSession = {
      waitForProviderInputAdmission: async (signal) => !signal.aborted,
      materializeNextPendingMessageSafely: async () => {
        claims += 1;
        if (claims > 1) return { type: 'deferred', reason: 'runtime_activity_unknown' } as Awaited<ReturnType<SessionProviderInputConsumerSession['materializeNextPendingMessageSafely']>>;
        queue.pushClaimed('m0', { id: 'default' }, {
          userMessageLocalId: 'l0', providerAcceptancePending: true,
          pendingProviderAction: 'send', pendingRequestedAction: { v: 1, kind: 'enqueue' },
        });
        return { type: 'materialized', localId: 'l0' } as Awaited<ReturnType<SessionProviderInputConsumerSession['materializeNextPendingMessageSafely']>>;
      },
      waitForPendingEligibilityUpdate: async () => false,
      bindPendingBatchRiders: vi.fn(),
      readRuntimeActivitySnapshotTail: () => ({ sequence: 1, custody: {}, settlement: null }) as never,
      waitForRuntimeActivitySnapshotTailChange: waitForTailChange,
    };
    const consumer = createSessionProviderInputConsumer({ messageQueue: queue, session });
    const batch = await nextBatch(consumer);
    expect(batch).toMatchObject({ message: 'm0', userMessageLocalIds: ['l0'] });
    expect(claims).toBe(2);
    expect(waitForTailChange).not.toHaveBeenCalled();
  });
});
