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

  it('delivers claimed rows one at a time when it has no limits', async () => {
    const bindPendingBatchRiders = vi.fn();
    const consumer = createSessionProviderInputConsumer({
      messageQueue: queueWithClaimedRows(2),
      session: session({ bindPendingBatchRiders }),
    });
    const batch = await consumer.waitForNextInput({ abortSignal: new AbortController().signal });
    expect(batch).toMatchObject({ message: 'message 0', userMessageLocalIds: ['l0'] });
    expect(batch?.riderLocalIds).toBeUndefined();
    expect(bindPendingBatchRiders).not.toHaveBeenCalled();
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
