import { PendingInputCustody } from '@/agent/runtime/sessionInput/pendingInputCustody';
import { describe, expect, it, vi } from 'vitest';

import { MessageQueue2 } from '@/agent/runtime/modeMessageQueue';
import type { PermissionMode } from '@/api/types';
import type { PermissionModeQueuedPrompt } from '@/agent/runtime/permission/permissionModeQueuedPrompt';
import {
  createSessionProviderInputConsumer,
  type SessionProviderInputConsumerSession,
} from '@/agent/runtime/sessionInput/SessionProviderInputConsumer';

import { registerPermissionModeMessageQueueBinding, type InFlightSteerController } from './bindPermissionModeQueue';

type Row = Readonly<{ text: string; permissionMode?: PermissionMode; sendNow?: true }>;
type SentSteer = Readonly<{ text: string; localId: string | null | undefined; localIds: readonly string[] | undefined }>;

/**
 * A runner for one ACP session in an active, steerable turn: the server holds `rows` as
 * `steer_if_active` Pending rows, each claim hands the next one to the binding the way the session
 * client does, and the session client's rider fan-out is modelled for blocks and acceptance.
 */
function steerRunner(rows: readonly Row[], steerOpts?: Readonly<{
  isProviderNativeCommand?: InFlightSteerController['isProviderNativeCommand'];
  steerText?: InFlightSteerController['steerText'];
  applyConfigDeltaInFlight?: InFlightSteerController['applyConfigDeltaInFlight'];
  /** Runs after the binding received the claimed row `index`, before the claim answers. */
  afterClaim?: (index: number) => void;
}>) {
  const providerCalls: string[] = [];
  let handler: ((message: any, info?: any) => void | Promise<void>) | null = null;
  const riders = new Map<string, readonly string[]>();
  const expand = (localIds: readonly string[]) => localIds.flatMap((localId) => [localId, ...(riders.get(localId) ?? [])]);
  const blocked: Array<{ localId: string; reason: string; providerEffect?: string }> = [];
  const settlements: string[] = [];
  const session = {
    onUserMessage: (fn: (message: any, info?: any) => void | Promise<void>) => { handler = fn; },
    updateMetadata: vi.fn(async () => {}),
    blockPendingMessageDelivery: vi.fn(async (params: { localIds: readonly string[] | null | undefined; reason: string; providerEffect?: 'none' }) => {
      for (const localId of expand(params.localIds ?? [])) {
        blocked.push({ localId, reason: params.reason, ...(params.providerEffect ? { providerEffect: params.providerEffect } : {}) });
      }
      return true;
    }),
    bindPendingBatchRiders: vi.fn((params: { carrierLocalId: string; riderLocalIds: readonly string[] }) => {
      if (params.riderLocalIds.length === 0) riders.delete(params.carrierLocalId);
      else riders.set(params.carrierLocalId, params.riderLocalIds);
    }),
  };
  /** The provider accepted the input whose only identity is `localId`: settle it and its riders. */
  const accept = (localId: string) => { settlements.push(...expand([localId])); };

  const sent: SentSteer[] = [];
  let permissionMode: PermissionMode | undefined = 'default';
  const queue = new MessageQueue2<{ permissionMode: PermissionMode; appendSystemPrompt?: string | null }, PermissionModeQueuedPrompt>(
    (mode) => mode.permissionMode,
    { batcher: (messages) => messages[0]! },
  );
  const binding = registerPermissionModeMessageQueueBinding({
    session,
    queue,
    getCurrentPermissionMode: () => permissionMode,
    setCurrentPermissionMode: (mode) => { permissionMode = mode; },
    inFlightSteer: {
      isTurnInFlight: () => true,
      ...(steerOpts?.isProviderNativeCommand ? { isProviderNativeCommand: steerOpts.isProviderNativeCommand } : {}),
      supportsInFlightSteer: () => true,
      steerText: steerOpts?.steerText ?? (async (text, options) => {
        providerCalls.push(`steer ${options?.localId}`);
        sent.push({ text, localId: options?.localId, localIds: options?.localIds });
        if (options?.localId) accept(options.localId);
      }),
      cancelActiveTurn: async () => { providerCalls.push('cancel'); },
      ...(steerOpts?.applyConfigDeltaInFlight ? { applyConfigDeltaInFlight: steerOpts.applyConfigDeltaInFlight } : {}),
    },
  });

  let next = 0;
  const consumerSession: SessionProviderInputConsumerSession = {
    waitForProviderInputAdmission: async (signal) => !signal.aborted,
    waitForPendingEligibilityUpdate: async () => false,
    bindPendingBatchRiders: session.bindPendingBatchRiders,
    blockPendingMessageDelivery: session.blockPendingMessageDelivery,
    materializeNextPendingMessageSafely: vi.fn(async () => {
      if (next >= rows.length) return { type: 'no_pending' as const };
      const index = next;
      next += 1;
      const row = rows[index]!;
      await handler!({
        role: 'user',
        content: { type: 'text', text: row.text },
        localId: `l${index}`,
        createdAt: Date.UTC(2026, 11, 9, 20, 0, index),
        meta: { sentFrom: 'cli', ...(row.permissionMode ? { permissionMode: row.permissionMode } : {}) },
      }, row.sendNow ? {
        seq: null,
        providerAcceptancePending: true,
        pendingProviderAction: 'interrupt_and_send',
        pendingRequestedAction: { v: 1, kind: 'send_now' },
      } : {
        seq: null,
        providerAcceptancePending: true,
        pendingProviderAction: 'steer',
        pendingRequestedAction: { v: 1, kind: 'steer_if_active' },
      });
      steerOpts?.afterClaim?.(index);
      return { type: 'materialized' as const, localId: `l${index}` } as Awaited<ReturnType<SessionProviderInputConsumerSession['materializeNextPendingMessageSafely']>>;
    }),
  };
  const consumer = createSessionProviderInputConsumer({
    messageQueue: queue,
    session: consumerSession,
    steerClaimPass: binding.steerClaimPass,
  });
  return { consumer, queue, session, sent, blocked, settlements, riders, claimed: () => next, accept, providerCalls, binding };
}

const allLocalIds = (count: number) => Array.from({ length: count }, (_, index) => `l${index}`);

describe('registerPermissionModeMessageQueueBinding (batched steers)', () => {
  it('does not submit held steer text under a replacement handle', async () => {
    const old = new PendingInputCustody('l0', vi.fn(), () => {});
    const replacement = new PendingInputCustody('l0', vi.fn(), () => {});
    let current = old;
    const runner = steerRunner([{ text: 'old' }], { afterClaim: () => { current = replacement; } });
    Object.assign(runner.session, { pendingInputCustody: () => current, canDispatchPendingProviderInput: () => true });
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(old.outcome || runner.sent.length).toBeTruthy());
    expect(runner.sent).toEqual([]);
    expect(replacement.outcome).toBeUndefined();
  });

  it('does not block a replacement handle when the original steer fails', async () => {
    const old = new PendingInputCustody('l0', vi.fn(), () => {});
    const replacement = new PendingInputCustody('l0', vi.fn(), () => {});
    let current = old;
    const runner = steerRunner([{ text: 'old' }], { steerText: async () => {
      current = replacement;
      throw new Error('old steer failed');
    } });
    Object.assign(runner.session, { pendingInputCustody: () => current, canDispatchPendingProviderInput: () => true });
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(old.outcome || runner.blocked.length).toBeTruthy());
    expect(runner.blocked).toEqual([]);
    expect(replacement.outcome).toBeUndefined();
  });

  it('releases a claimed steer when its rider was already recovered', async () => {
    const runner = steerRunner([{ text: 'first' }, { text: 'recovered' }]);
    const carrier = new PendingInputCustody('l0', reason => runner.blocked.push({ localId: 'l0', reason }), () => {});
    const rider = new PendingInputCustody('l1', vi.fn(), () => {});
    Object.assign(runner.session, {
      pendingInputCustody: (id: string) => id === 'l0' ? carrier : rider,
      canDispatchPendingProviderInput: (id: string) => id !== 'l1',
    });
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(runner.blocked.length + runner.sent.length).toBeGreaterThan(0));
    expect(runner.sent).toEqual([]);
    expect(runner.blocked.map(row => row.localId)).toEqual(['l0']);
  });

  it('sends the steers one drain pass claims as one steer, with one carrier and the rest as riders', async () => {
    const runner = steerRunner([{ text: 'first' }, { text: 'second' }, { text: 'third' }]);
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(runner.sent).toHaveLength(1));
    const [steer] = runner.sent;
    expect(steer.localId).toBe('l0');
    expect(steer.localIds).toEqual(['l0']);
    expect(steer.text.startsWith('<happier_queued_messages count="3">')).toBe(true);
    expect(steer.text.indexOf('first')).toBeLessThan(steer.text.indexOf('second'));
    expect(steer.text.indexOf('second')).toBeLessThan(steer.text.indexOf('third'));
    expect(runner.session.bindPendingBatchRiders).toHaveBeenCalledWith({ carrierLocalId: 'l0', riderLocalIds: ['l1', 'l2'] });
    expect(runner.queue.size()).toBe(0);
  });

  it('keeps one waiting steer exactly as it was sent', async () => {
    const runner = steerRunner([{ text: 'only one' }]);
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(runner.sent).toHaveLength(1));
    expect(runner.sent[0]).toEqual({ text: 'only one', localId: 'l0', localIds: ['l0'] });
    expect(runner.session.bindPendingBatchRiders).not.toHaveBeenCalled();
  });

  it('takes at most 16 steers in one pass and leaves the rest on the server for the next', async () => {
    const runner = steerRunner(Array.from({ length: 20 }, (_, index) => ({ text: `m${index}` })));
    await runner.consumer.drainPending({ reason: 'active-turn' });
    expect(runner.claimed()).toBe(16);
    await vi.waitFor(() => expect(runner.sent).toHaveLength(1));
    expect(runner.sent[0].text.startsWith('<happier_queued_messages count="16">')).toBe(true);
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(runner.sent).toHaveLength(2));
    expect(runner.sent[1]).toMatchObject({ localId: 'l16' });
    expect(runner.sent[1].text.startsWith('<happier_queued_messages count="4">')).toBe(true);
  });

  it('returns every message of a rejected batch steer to the Pending queue', async () => {
    const runner = steerRunner(
      [{ text: 'a' }, { text: 'b' }, { text: 'c' }],
      { steerText: async () => { throw new Error('provider refused the steer'); } },
    );
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(runner.blocked).toHaveLength(3));
    expect(runner.blocked).toEqual(allLocalIds(3).map((localId) => ({ localId, reason: 'steering_unavailable' })));
    expect(runner.settlements).toEqual([]);
  });

  it('splits the batch at a permission-mode change: the changing row starts its own steer and applies the mode once', async () => {
    const applyConfigDeltaInFlight = vi.fn(async () => ({ status: 'applied' as const }));
    const runner = steerRunner(
      [{ text: 'a' }, { text: 'b' }, { text: 'c', permissionMode: 'yolo' }, { text: 'd', permissionMode: 'yolo' }],
      { applyConfigDeltaInFlight },
    );
    // The row that changes the mode ends the pass that claimed it; its batch goes out alone.
    await runner.consumer.drainPending({ reason: 'active-turn' });
    expect(runner.claimed()).toBe(3);
    await vi.waitFor(() => expect(runner.sent).toHaveLength(2));
    expect(runner.sent[0]).toMatchObject({ localId: 'l0' });
    expect(runner.sent[0].text.startsWith('<happier_queued_messages count="2">')).toBe(true);
    expect(runner.riders.get('l0')).toEqual(['l1']);
    expect(runner.sent[1]).toEqual({ text: 'c', localId: 'l2', localIds: ['l2'] });
    expect(applyConfigDeltaInFlight).toHaveBeenCalledTimes(1);
    expect(applyConfigDeltaInFlight).toHaveBeenCalledWith({ permissionMode: 'yolo' });
  });

  it('lets the row that changes the mode carry the rows after it in the same mode', async () => {
    const applyConfigDeltaInFlight = vi.fn(async () => ({ status: 'applied' as const }));
    const runner = steerRunner(
      [{ text: 'c', permissionMode: 'yolo' }, { text: 'd', permissionMode: 'yolo' }],
      { applyConfigDeltaInFlight },
    );
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(runner.sent).toHaveLength(1));
    expect(runner.sent[0]).toMatchObject({ localId: 'l0' });
    expect(runner.riders.get('l0')).toEqual(['l1']);
    expect(applyConfigDeltaInFlight).toHaveBeenCalledTimes(1);
  });

  it('unbinds a batch that cannot reach the turn before any provider effect and returns each row on its own', async () => {
    const runner = steerRunner(
      [{ text: 'b', permissionMode: 'yolo' }, { text: 'c', permissionMode: 'yolo' }],
      { applyConfigDeltaInFlight: async () => ({ status: 'unsupported' as const }) },
    );
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(runner.blocked).toHaveLength(2));
    expect(runner.sent).toEqual([]);
    expect(runner.riders.has('l0')).toBe(false);
    expect(runner.blocked).toEqual([
      { localId: 'l0', reason: 'steering_unavailable', providerEffect: 'none' },
      { localId: 'l1', reason: 'steering_unavailable', providerEffect: 'none' },
    ]);
  });

  it('settles every message of an accepted batch at least once, and a repeated delivery only settles again', async () => {
    const runner = steerRunner([{ text: 'a' }, { text: 'b' }, { text: 'c' }]);
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(runner.sent).toHaveLength(1));
    expect(new Set(runner.settlements)).toEqual(new Set(allLocalIds(3)));
    // A lost settlement acknowledgement can lead the server to re-offer a row; settling it again is harmless.
    runner.accept('l0');
    expect(new Set(runner.settlements)).toEqual(new Set(allLocalIds(3)));
  });

  it('sends the steers held before an interrupt ahead of the cancellation, and claims no further in that pass', async () => {
    const runner = steerRunner([{ text: 'a' }, { text: 'b' }, { text: 'now', sendNow: true }, { text: 'later' }]);
    await runner.consumer.drainPending({ reason: 'active-turn' });
    expect(runner.claimed()).toBe(3);
    await vi.waitFor(() => expect(runner.providerCalls).toEqual(['steer l0', 'cancel']));
    expect(runner.riders.get('l0')).toEqual(['l1']);
    expect(runner.queue.size()).toBe(1);
  });

  it('gives a row claimed as admission closes one disposition: the block, never a steer', async () => {
    let close: () => void = () => {};
    const runner = steerRunner([{ text: 'a' }, { text: 'b' }], { afterClaim: (index) => { if (index === 1) close(); } });
    close = () => { void runner.consumer.closeProviderInputAdmissionAndWaitForDispatches(); };
    await runner.consumer.drainPending({ reason: 'active-turn' });
    await vi.waitFor(() => expect(runner.sent).toHaveLength(1));
    expect(runner.sent[0]).toEqual({ text: 'a', localId: 'l0', localIds: ['l0'] });
    expect(runner.blocked).toEqual([{ localId: 'l1', reason: 'runtime_disposed_before_delivery' }]);
  });
});

describe('registerPermissionModeMessageQueueBinding (batched steers across a rebind)', () => {
  it('drops the previous Session\'s held steers and sends the new Session\'s alone, even under a reused localId', async () => {
    const released = vi.fn();
    const claim = new PendingInputCustody('l0', released);
    const successor = new PendingInputCustody('l0', vi.fn(), () => {});
    const handlers = new Map<string, (message: any, info?: any) => void | Promise<void>>();
    const makeSession = (name: string) => ({
      pendingInputCustody: () => name === 'A' ? claim : successor,
      onUserMessage: (fn: (message: any, info?: any) => void | Promise<void>) => { handlers.set(name, fn); },
      updateMetadata: vi.fn(async () => {}),
      blockPendingMessageDelivery: vi.fn(async () => true),
      bindPendingBatchRiders: vi.fn(),
    });
    const sessionA = makeSession('A');
    const sessionB = makeSession('B');
    const sent: Array<{ text: string; localId: string | null | undefined }> = [];
    const binding = registerPermissionModeMessageQueueBinding({
      session: sessionA,
      queue: new MessageQueue2<{ permissionMode: PermissionMode }, PermissionModeQueuedPrompt>((mode) => mode.permissionMode, { batcher: (m) => m[0]! }),
      getCurrentPermissionMode: () => 'default',
      setCurrentPermissionMode: () => {},
      inFlightSteer: {
        isTurnInFlight: () => true,
        supportsInFlightSteer: () => true,
        steerText: async (text, options) => { sent.push({ text, localId: options?.localId }); },
      },
    });
    const claimedSteer = { seq: null, providerAcceptancePending: true, pendingProviderAction: 'steer', pendingRequestedAction: { v: 1, kind: 'steer_if_active' } };
    binding.steerClaimPass.begin();
    await handlers.get('A')!({ role: 'user', content: { type: 'text', text: 'from A' }, localId: 'l0', meta: {} }, claimedSteer);
    binding.bindSession(sessionB);
    expect(released).toHaveBeenCalledExactlyOnceWith('runtime_disposed_before_delivery');
    await handlers.get('B')!({ role: 'user', content: { type: 'text', text: 'from B' }, localId: 'l0', meta: {} }, claimedSteer);
    binding.steerClaimPass.end();
    await vi.waitFor(() => expect(sent).toHaveLength(1));
    expect(sent).toEqual([{ text: 'from B', localId: 'l0' }]);
    expect(sessionA.bindPendingBatchRiders).not.toHaveBeenCalled();
    expect(sessionB.bindPendingBatchRiders).not.toHaveBeenCalled();
  });

  it('keeps a batch dequeued for the previous Session from taking the new Session\'s row under the same localId', async () => {
    const handlers = new Map<string, (message: any, info?: any) => void | Promise<void>>();
    const makeSession = (name: string) => ({
      onUserMessage: (fn: (message: any, info?: any) => void | Promise<void>) => { handlers.set(name, fn); },
      updateMetadata: vi.fn(async () => {}),
      blockPendingMessageDelivery: vi.fn(async () => true),
      bindPendingBatchRiders: vi.fn(),
    });
    const sessionB = makeSession('B');
    const sent: Array<{ text: string; localId: string | null | undefined }> = [];
    const binding = registerPermissionModeMessageQueueBinding({
      session: makeSession('A'),
      queue: new MessageQueue2<{ permissionMode: PermissionMode }, PermissionModeQueuedPrompt>((mode) => mode.permissionMode, { batcher: (m) => m[0]! }),
      getCurrentPermissionMode: () => 'default',
      setCurrentPermissionMode: () => {},
      inFlightSteer: {
        isTurnInFlight: () => true,
        supportsInFlightSteer: () => true,
        steerText: async (text, options) => { sent.push({ text, localId: options?.localId }); },
      },
    });
    const claimedSteer = { seq: null, providerAcceptancePending: true, pendingProviderAction: 'steer', pendingRequestedAction: { v: 1, kind: 'steer_if_active' } };
    // The rebind and B's row land just after A's batch leaves the held queue, before its members are read.
    const original = MessageQueue2.prototype.waitForMessagesAndGetAsString;
    let rebound = false;
    const spy = vi.spyOn(MessageQueue2.prototype, 'waitForMessagesAndGetAsString').mockImplementation(function (this: MessageQueue2<any, any>, ...args) {
      const result = original.apply(this, args);
      if (!rebound) {
        rebound = true;
        binding.bindSession(sessionB);
        binding.steerClaimPass.begin();
        void handlers.get('B')!({ role: 'user', content: { type: 'text', text: 'from B' }, localId: 'l0', meta: {} }, claimedSteer);
        binding.steerClaimPass.end();
      }
      return result;
    });
    try {
      binding.steerClaimPass.begin();
      await handlers.get('A')!({ role: 'user', content: { type: 'text', text: 'from A' }, localId: 'l0', meta: {} }, claimedSteer);
      binding.steerClaimPass.end();
      await vi.waitFor(() => expect(sent).toHaveLength(1));
      await new Promise((resolve) => setImmediate(resolve));
      expect(sent).toEqual([{ text: 'from B', localId: 'l0' }]);
    } finally {
      spy.mockRestore();
    }
  });
});

it('releases all ACP riders when combined steer preparation throws', async () => {
  const runner = steerRunner([{ text: 'one' }, { text: 'two' }, { text: 'three' }], {
    isProviderNativeCommand: async () => { throw new Error('catalog unavailable'); },
  });
  Object.assign(runner.session, { getMetadataSnapshot: () => ({}) });
  await runner.consumer.drainPending({ reason: 'active-turn' });
  await vi.waitFor(() => expect(runner.blocked.length).toBeGreaterThan(0));
  expect(runner.blocked.map(row => row.localId)).toEqual(allLocalIds(3));
  expect(runner.sent).toEqual([]);
});
