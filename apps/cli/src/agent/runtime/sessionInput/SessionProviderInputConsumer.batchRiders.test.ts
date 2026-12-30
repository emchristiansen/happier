import { describe, expect, it, vi } from 'vitest';

import { MessageQueue2 } from '@/agent/runtime/modeMessageQueue';

import { createSessionProviderInputConsumer, type SessionProviderInputConsumerSession } from './SessionProviderInputConsumer';
import { PENDING_QUEUE_BATCH_LIMITS } from './pendingQueueBatchConstants';

type TestMode = { id: string };

function queueWithClaimedRows(count: number): MessageQueue2<TestMode> {
  const queue = new MessageQueue2<TestMode>(() => 'hash');
  for (let index = 0; index < count; index += 1) {
    queue.push(`message ${index}`, { id: 'mode' }, {
      userMessageLocalId: `l${index}`,
      providerAcceptancePending: true,
      pendingProviderAction: 'send',
      pendingRequestedAction: { v: 1, kind: 'enqueue' },
    });
  }
  return queue;
}

function session(overrides: Partial<SessionProviderInputConsumerSession> = {}): SessionProviderInputConsumerSession {
  return {
    waitForProviderInputAdmission: async (signal) => !signal.aborted,
    materializeNextPendingMessageSafely: async () => ({ type: 'no_pending' }),
    waitForPendingEligibilityUpdate: async () => false,
    ...overrides,
  };
}

describe('SessionProviderInputConsumer claimed-row batches', () => {
  it('retries a stale claim without a wake before returning a short group', async () => {
    const queue = queueWithClaimedRows(1);
    let attempts = 0;
    const consumer = createSessionProviderInputConsumer({
      messageQueue: queue,
      session: session({
        bindPendingBatchRiders: vi.fn(),
        materializeNextPendingMessageSafely: async () => {
          if (++attempts <= 2) return { type: 'deferred', reason: 'pending_version_mismatch' };
          if (attempts > 3) return { type: 'no_pending' };
          queue.push('second', { id: 'mode' }, {
            userMessageLocalId: 'l1', providerAcceptancePending: true,
            pendingProviderAction: 'send', pendingRequestedAction: { v: 1, kind: 'enqueue' },
          });
          return { type: 'materialized', localId: 'l1', seq: null, content: null };
        },
      }),
    });
    const batch = await consumer.waitForNextInput({ abortSignal: new AbortController().signal });
    expect(batch?.riderLocalIds).toEqual(['l1']);
  });
  it('binds the riders to the carrier before handing the batch to the provider loop', async () => {
    const bindPendingBatchRiders = vi.fn();
    const consumer = createSessionProviderInputConsumer({
      messageQueue: queueWithClaimedRows(3),
      session: session({ bindPendingBatchRiders }),
      claimedRowBatchLimits: PENDING_QUEUE_BATCH_LIMITS,
    });
    const batch = await consumer.waitForNextInput({ abortSignal: new AbortController().signal });
    expect(batch?.userMessageLocalIds).toEqual(['l0']);
    expect(batch?.riderLocalIds).toEqual(['l1', 'l2']);
    expect(bindPendingBatchRiders).toHaveBeenCalledExactlyOnceWith({ carrierLocalId: 'l0', riderLocalIds: ['l1', 'l2'] });
  });

  it('uses the named batch limits when it is given none', async () => {
    const bindPendingBatchRiders = vi.fn();
    const consumer = createSessionProviderInputConsumer({
      messageQueue: queueWithClaimedRows(20),
      session: session({ bindPendingBatchRiders }),
    });
    const batch = await consumer.waitForNextInput({ abortSignal: new AbortController().signal });
    expect(batch?.riderLocalIds).toHaveLength(PENDING_QUEUE_BATCH_LIMITS.maxMessages - 1);
  });

  it('delivers claimed rows one at a time when its session cannot bind riders', async () => {
    const consumer = createSessionProviderInputConsumer({
      messageQueue: queueWithClaimedRows(2),
      session: session(),
      claimedRowBatchLimits: PENDING_QUEUE_BATCH_LIMITS,
    });
    const batch = await consumer.waitForNextInput({ abortSignal: new AbortController().signal });
    expect(batch).toMatchObject({ message: 'message 0', userMessageLocalIds: ['l0'] });
    expect(batch?.riderLocalIds).toBeUndefined();
  });
});
