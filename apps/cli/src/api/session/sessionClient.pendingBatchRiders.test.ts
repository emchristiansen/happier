import { afterEach, describe, expect, it, vi } from 'vitest';

import { createPlainSessionFixture } from '@/testkit/backends/sessionFixtures';
import {
  type ApiSessionSocketStub,
  createApiSessionSocketStub,
} from '@/testkit/backends/apiSessionSocketHarness';

let sessionSocketStub: ApiSessionSocketStub | null = null;
let userSocketStub: ApiSessionSocketStub | null = null;
const blockPendingDeliveryMock = vi.fn();

vi.mock('./sockets', () => ({
  createUserScopedSocket: () => {
    if (!userSocketStub) throw new Error('Missing user socket stub');
    return userSocketStub;
  },
}));

vi.mock('./connection/createSessionSocketTransport', () => ({
  createSessionSocketTransport: () => {
    if (!sessionSocketStub) throw new Error('Missing session socket stub');
    return {
      socket: sessionSocketStub,
      transport: {
        connect: async () => {},
        disconnect: async () => {},
        destroy: async () => {},
        isConnected: () => sessionSocketStub?.connected === true,
        onConnected: () => () => {},
        onDisconnected: () => () => {},
        onError: () => () => {},
      },
    };
  },
}));

vi.mock('./pendingQueueV2Transport', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./pendingQueueV2Transport')>();
  return {
    ...actual,
    blockPendingQueueV2Delivery: (...args: unknown[]) => blockPendingDeliveryMock(...args),
    listPendingQueueV2DeliveryStatusesFromServer: async () => [],
  };
});

const committed = (localId: string, seq: number) => ({
  ok: true, didResolve: true, pendingCount: 0, pendingBlockedCount: 0, pendingVersion: 3,
  message: {
    id: `committed-${localId}`, seq, localId, messageRole: 'user',
    content: { t: 'plain', v: { role: 'user', content: { type: 'text', text: localId } } },
    createdAt: 1_000, updatedAt: 1_000,
  },
});

async function createBatchClient(localIds: readonly string[]) {
  vi.resetModules();
  vi.useFakeTimers();
  blockPendingDeliveryMock.mockReset();
  blockPendingDeliveryMock.mockResolvedValue({});
  const settled: string[] = [];
  let seq = 10;
  sessionSocketStub = createApiSessionSocketStub({
    connected: true,
    emitWithAck: async (event, payload) => {
      if (event !== 'pending-delivery-accepted-v1') return { ok: true };
      const localId = (payload as { localId: string }).localId;
      settled.push(localId);
      seq += 1;
      return committed(localId, seq);
    },
  });
  userSocketStub = createApiSessionSocketStub({ connected: true, emitWithAckResult: { ok: true } });
  const { ApiSessionClient } = await import('./sessionClient');
  const client = new ApiSessionClient('tok', createPlainSessionFixture({ id: 's1' }));
  // Seed claims as materialization leaves them; outcomes enter through the production producer.
  const state = client as unknown as {
    canonicalPendingDeliveryByLocalId: Map<string, { state: { mode: 'provider'; unresolved: true } }>;
  };
  for (const localId of localIds) {
    state.canonicalPendingDeliveryByLocalId.set(localId, { state: { mode: 'provider', unresolved: true } });
  }
  const observe = client.bindProviderInputOutcomeProducer({
    providerId: 'codex', mode: 'unifiedTerminal', matchesCurrentSession: () => true,
  });
  return { client, observe, settled };
}

describe('pending batch riders follow their carrier', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('settles every rider after the provider accepts the carrier', async () => {
    const { client, observe, settled } = await createBatchClient(['carrier', 'rider-1', 'rider-2']);
    client.bindPendingBatchRiders({ carrierLocalId: 'carrier', riderLocalIds: ['rider-1', 'rider-2'] });
    expect(settled).toEqual([]);
    observe({ kind: 'accepted', localId: 'carrier' });
    await vi.advanceTimersByTimeAsync(0);
    expect(settled).toEqual(['carrier', 'rider-1', 'rider-2']);
    for (const localId of ['carrier', 'rider-1', 'rider-2']) {
      expect(client.hasCanonicalPendingProviderInputDelivery(localId)).toBe(false);
      expect(client.getCommittedUserMessageSeq(localId)).not.toBeNull();
    }
  });

  it('settles nothing for a rider before the carrier is accepted', async () => {
    const { client, observe, settled } = await createBatchClient(['carrier', 'rider-1']);
    client.bindPendingBatchRiders({ carrierLocalId: 'carrier', riderLocalIds: ['rider-1'] });
    observe({ kind: 'custody_observed', localId: 'carrier' });
    await vi.advanceTimersByTimeAsync(0);
    expect(settled).toEqual([]);
    expect(client.hasCanonicalPendingProviderInputDelivery('rider-1')).toBe(true);
    expect(client.hasPendingProviderInputAcceptance('rider-1')).toBe(false);
  });

  it('blocks every rider when the provider refuses the carrier before effect', async () => {
    const { client, observe } = await createBatchClient(['carrier', 'rider-1']);
    client.bindPendingBatchRiders({ carrierLocalId: 'carrier', riderLocalIds: ['rider-1'] });
    observe({ kind: 'rejected_before_effect', localId: 'carrier', reason: 'steering_unavailable' });
    await vi.advanceTimersByTimeAsync(0);
    expect(blockPendingDeliveryMock.mock.calls.map(([params]) => (params as { localId: string }).localId))
      .toEqual(['carrier', 'rider-1']);
  });

  it('blocks every rider when the carrier is blocked', async () => {
    const { client } = await createBatchClient(['carrier', 'rider-1', 'unrelated']);
    client.bindPendingBatchRiders({ carrierLocalId: 'carrier', riderLocalIds: ['rider-1'] });
    await client.blockPendingMessageDelivery({ localIds: ['carrier'], reason: 'unknown' });
    expect(blockPendingDeliveryMock.mock.calls.map(([params]) => (params as { localId: string }).localId))
      .toEqual(['carrier', 'rider-1']);
  });

  it('binds only riders the client holds, and nothing for a carrier it does not hold', async () => {
    const { client, observe, settled } = await createBatchClient(['carrier', 'rider-1']);
    client.bindPendingBatchRiders({ carrierLocalId: 'absent', riderLocalIds: ['rider-1'] });
    client.bindPendingBatchRiders({ carrierLocalId: 'carrier', riderLocalIds: ['not-held', 'carrier'] });
    observe({ kind: 'accepted', localId: 'carrier' });
    await vi.advanceTimersByTimeAsync(0);
    expect(settled).toEqual(['carrier']);
    expect(client.hasCanonicalPendingProviderInputDelivery('rider-1')).toBe(true);
  });
});

describe('claims held for a batch', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('do not hold back the next claim, while any other unaccepted claim still does', async () => {
    const { client } = await createBatchClient(['held-0', 'held-1']);
    const gate = client as unknown as {
      reconcileCanonicalPendingDeliveriesBeforeMaterialization(
        requestedLocalId?: string, batchHeldLocalIds?: readonly string[],
      ): Promise<boolean>;
    };
    await expect(gate.reconcileCanonicalPendingDeliveriesBeforeMaterialization()).resolves.toBe(false);
    await expect(gate.reconcileCanonicalPendingDeliveriesBeforeMaterialization(undefined, ['held-0'])).resolves.toBe(false);
    await expect(gate.reconcileCanonicalPendingDeliveriesBeforeMaterialization(undefined, ['held-0', 'held-1'])).resolves.toBe(true);
  });
});
