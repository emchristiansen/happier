import { describe, expect, it } from 'vitest';
import { HAPPIER_STRUCTURED_INPUT_METADATA_KEY_V1 } from '@happier-dev/protocol';

import { MessageQueue2 } from './modeMessageQueue';
import { renderPendingQueueBatchEnvelope } from './sessionInput/pendingQueueBatchEnvelope';
import { PENDING_QUEUE_BATCH_LIMITS } from './sessionInput/pendingQueueBatchConstants';

const enqueue = { v: 1, kind: 'enqueue' } as const;
const steerIfActive = { v: 1, kind: 'steer_if_active' } as const;
const sendNow = { v: 1, kind: 'send_now' } as const;

function pushClaimed(
  queue: MessageQueue2<string>,
  text: string,
  localId: string,
  extra?: Partial<{
    mode: string;
    pendingProviderAction: 'send' | 'steer' | 'interrupt_and_send';
    pendingRequestedAction: typeof enqueue | typeof steerIfActive | typeof sendNow;
    providerPromptMeta: unknown;
    sentAtMs: number;
    userMessageSeq: number;
  }>,
): void {
  queue.push(text, extra?.mode ?? 'remote', {
    userMessageLocalId: localId,
    providerAcceptancePending: true,
    pendingProviderAction: extra?.pendingProviderAction ?? 'send',
    pendingRequestedAction: extra?.pendingRequestedAction ?? enqueue,
    ...(extra?.providerPromptMeta === undefined ? {} : { providerPromptMeta: extra.providerPromptMeta }),
    ...(extra?.sentAtMs === undefined ? {} : { sentAtMs: extra.sentAtMs }),
    ...(extra?.userMessageSeq === undefined ? {} : { userMessageSeq: extra.userMessageSeq }),
  });
}

const limits = PENDING_QUEUE_BATCH_LIMITS;
// Every send time in these tests is within the late-delivery threshold of this clock.
const NOW = 10_000;

describe('MessageQueue2 claimed-row batches', () => {
  it('delivers every claimed row alone when no limits are given', async () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    pushClaimed(queue, 'one', 'l0');
    pushClaimed(queue, 'two', 'l1');
    const first = await queue.waitForMessagesAndGetAsString();
    expect(first).toMatchObject({ message: 'one', userMessageLocalIds: ['l0'] });
    expect(first?.riderLocalIds).toBeUndefined();
    await expect(queue.waitForMessagesAndGetAsString()).resolves.toMatchObject({ message: 'two', userMessageLocalIds: ['l1'] });
  });

  it('keeps a batch of one exactly as before', async () => {
    const meta = { happierProvenanceV1: { v: 1, kind: 'happierSession', sourceSessionId: 'sender', via: 'mcp' } };
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    pushClaimed(queue, 'alone', 'l0', { providerPromptMeta: meta, sentAtMs: 1_000, userMessageSeq: 4 });
    const batch = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(batch).toEqual({
      message: 'alone',
      mode: 'remote',
      hash: 'remote',
      isolate: false,
      maxUserMessageSeq: 4,
      userMessageLocalIds: ['l0'],
      providerAcceptancePending: true,
      providerPromptMeta: meta,
      pendingProviderAction: 'send',
      pendingRequestedAction: enqueue,
    });
  });

  it('joins consecutive claimed rows oldest first under one carrier', async () => {
    const meta = { model: 'm', happierProvenanceV1: { v: 1, kind: 'happierSession', sourceSessionId: 'sender', via: 'mcp' } };
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    pushClaimed(queue, 'one', 'l0', { providerPromptMeta: meta, sentAtMs: 1_000, userMessageSeq: 2 });
    pushClaimed(queue, 'two', 'l1', { pendingRequestedAction: steerIfActive, sentAtMs: 2_000, userMessageSeq: 5 });
    pushClaimed(queue, 'three', 'l2');
    const batch = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(batch?.message).toBe(renderPendingQueueBatchEnvelope([
      { text: 'one', localId: 'l0', sentAtMs: 1_000, meta },
      { text: 'two', localId: 'l1', sentAtMs: 2_000, meta: undefined },
      { text: 'three', localId: 'l2', sentAtMs: null, meta: undefined },
    ], NOW));
    expect(batch).toMatchObject({
      userMessageLocalIds: ['l0'],
      riderLocalIds: ['l1', 'l2'],
      maxUserMessageSeq: 5,
      providerAcceptancePending: true,
      pendingProviderAction: 'send',
      pendingRequestedAction: enqueue,
      // The carrier's sender is named in its own header; the finalizer must not wrap the batch.
      providerPromptMeta: { model: 'm' },
    });
    expect(queue.size()).toBe(0);
  });

  it.each([
    ['a different mode', { mode: 'plan' }],
    ['a different provider action', { pendingProviderAction: 'steer' as const }],
    ['an urgent requested action', { pendingRequestedAction: sendNow }],
    ['structured input', { providerPromptMeta: { [HAPPIER_STRUCTURED_INPUT_METADATA_KEY_V1]: { mentions: [] } } }],
  ])('ends a batch at a row with %s, which is then delivered alone or opens the next batch', async (_name, extra) => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    pushClaimed(queue, 'one', 'l0');
    pushClaimed(queue, 'two', 'l1');
    pushClaimed(queue, 'odd', 'l2', extra);
    pushClaimed(queue, 'four', 'l3');
    const first = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(first).toMatchObject({ userMessageLocalIds: ['l0'], riderLocalIds: ['l1'] });
    const second = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(second?.userMessageLocalIds).toEqual(['l2']);
    expect(second?.message).toBe('odd');
    const third = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(third).toMatchObject({ message: 'four', userMessageLocalIds: ['l3'] });
  });

  it('delivers a slash command alone', async () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    pushClaimed(queue, ' /review', 'l0');
    pushClaimed(queue, 'two', 'l1');
    await expect(queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits }))
      .resolves.toMatchObject({ message: ' /review', userMessageLocalIds: ['l0'] });
    await expect(queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits }))
      .resolves.toMatchObject({ message: 'two', userMessageLocalIds: ['l1'] });
  });

  it('does not join an unclaimed local message to claimed rows', async () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    pushClaimed(queue, 'claimed', 'l0');
    queue.push('local', 'remote');
    const first = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(first).toMatchObject({ message: 'claimed', userMessageLocalIds: ['l0'] });
    expect(first?.riderLocalIds).toBeUndefined();
  });

  it('takes at most the message limit and leaves the rest queued in order', async () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    for (let index = 0; index < 40; index += 1) pushClaimed(queue, `m${index}`, `l${index}`);
    const sizes: number[] = [];
    const carriers: string[] = [];
    while (queue.size() > 0) {
      const batch = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
      sizes.push(1 + (batch?.riderLocalIds?.length ?? 0));
      carriers.push(batch!.userMessageLocalIds[0]);
    }
    expect(sizes).toEqual([16, 16, 8]);
    expect(carriers).toEqual(['l0', 'l16', 'l32']);
  });

  it('counts the whole rendered batch text against the byte cap', async () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    const text = 'x'.repeat(100);
    for (let index = 0; index < 4; index += 1) pushClaimed(queue, text, `l${index}`);
    const twoEntries = renderPendingQueueBatchEnvelope([
      { text, localId: 'l0', sentAtMs: null, meta: undefined },
      { text, localId: 'l1', sentAtMs: null, meta: undefined },
    ], NOW);
    const cap = Buffer.byteLength(twoEntries, 'utf8');
    const batch = await queue.waitForMessagesAndGetAsString(undefined, {
      claimedRowBatchLimits: { maxMessages: 16, maxTextBytes: cap },
    });
    expect(batch?.message).toBe(twoEntries);
    expect(batch?.riderLocalIds).toEqual(['l1']);
    expect(queue.size()).toBe(2);
  });

  it('delivers a single row over the byte cap alone and whole', async () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    const big = 'é'.repeat(40);
    pushClaimed(queue, big, 'l0');
    pushClaimed(queue, 'small', 'l1');
    const batch = await queue.waitForMessagesAndGetAsString(undefined, {
      claimedRowBatchLimits: { maxMessages: 16, maxTextBytes: 10 },
    });
    expect(batch?.message).toBe(big);
    expect(batch?.riderLocalIds).toBeUndefined();
    expect(queue.size()).toBe(1);
  });

  it('renders object messages through the queue text adapter', async () => {
    type Prompt = Readonly<{ text: string; localId: string | null }>;
    const queue = new MessageQueue2<string, Prompt>((mode) => mode, {
      now: () => NOW,
      batcher: (prompts) => prompts[0],
      messageText: { read: (prompt) => prompt.text, replace: (prompt, text) => ({ ...prompt, text }) },
    });
    for (const [text, localId] of [['one', 'l0'], ['two', 'l1']] as const) {
      queue.push({ text, localId }, 'remote', {
        userMessageLocalId: localId,
        providerAcceptancePending: true,
        pendingProviderAction: 'send',
        pendingRequestedAction: enqueue,
      });
    }
    const batch = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(batch?.message).toEqual({
      localId: 'l0',
      text: renderPendingQueueBatchEnvelope([
        { text: 'one', localId: 'l0', sentAtMs: null, meta: undefined },
        { text: 'two', localId: 'l1', sentAtMs: null, meta: undefined },
      ], NOW),
    });
  });
});

describe('MessageQueue2 claimed-row order and room', () => {
  it('keeps fresh claims in claim order, ahead of local input', async () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    queue.push('local', 'remote');
    for (const localId of ['l0', 'l1', 'l2']) {
      queue.pushClaimed(localId, 'remote', {
        userMessageLocalId: localId, providerAcceptancePending: true,
        pendingProviderAction: 'send', pendingRequestedAction: enqueue,
      });
    }
    const batch = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(batch).toMatchObject({ userMessageLocalIds: ['l0'], riderLocalIds: ['l1', 'l2'] });
    await expect(queue.waitForMessagesAndGetAsString()).resolves.toMatchObject({ message: 'local' });
  });

  it('puts a returned batch back ahead of rows claimed after it', async () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    pushClaimed(queue, 'later claim', 'l1', { mode: 'plan' });
    queue.unshift('returned batch', 'remote', {
      userMessageLocalId: 'l0', providerAcceptancePending: true,
      pendingProviderAction: 'send', pendingRequestedAction: enqueue,
    });
    await expect(queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits }))
      .resolves.toMatchObject({ message: 'returned batch', userMessageLocalIds: ['l0'] });
  });

  it('keeps an unclaimed front push at the very front', async () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    pushClaimed(queue, 'claimed', 'l0');
    queue.unshift('control', 'remote');
    await expect(queue.waitForMessagesAndGetAsString()).resolves.toMatchObject({ message: 'control' });
  });

  it('delivers claimed rows before a clear instead of dropping them, and still drops local input', async () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    pushClaimed(queue, 'one', 'l0');
    queue.push('local draft', 'remote');
    pushClaimed(queue, 'two', 'l1');
    queue.pushIsolateAndClear('/clear', 'remote', { userMessageLocalId: 'l2', providerAcceptancePending: true, pendingProviderAction: 'send' });
    const first = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(first).toMatchObject({ userMessageLocalIds: ['l0'], riderLocalIds: ['l1'] });
    const second = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(second).toMatchObject({ message: '/clear', isolate: true, userMessageLocalIds: ['l2'] });
    expect(queue.size()).toBe(0);
  });

  it('reports room only while the queue holds one batchable run under both limits', () => {
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => NOW });
    expect(queue.claimedRowBatchHasRoom(limits)).toBe(false);
    pushClaimed(queue, 'one', 'l0');
    expect(queue.claimedRowBatchHasRoom(limits)).toBe(true);
    expect(queue.claimedRowBatchHasRoom({ maxMessages: 1, maxTextBytes: 65_536 })).toBe(false);
    expect(queue.claimedRowBatchHasRoom({ maxMessages: 16, maxTextBytes: 3 })).toBe(false);
    queue.push('local', 'remote');
    expect(queue.claimedRowBatchHasRoom(limits)).toBe(false);
    expect(queue.claimedRowLocalIds()).toEqual(['l0']);
  });
});

describe('MessageQueue2 late claimed rows', () => {
  it('prefixes a claimed row delivered late with the late-delivery line, read from the queue clock', async () => {
    const deliveredAt = 1_000 + 6 * 60_000;
    const queue = new MessageQueue2<string>((mode) => mode, { now: () => deliveredAt });
    pushClaimed(queue, 'late one', 'l0', { sentAtMs: 1_000 });
    const batch = await queue.waitForMessagesAndGetAsString(undefined, { claimedRowBatchLimits: limits });
    expect(batch?.message).toBe(renderPendingQueueBatchEnvelope([
      { text: 'late one', localId: 'l0', sentAtMs: 1_000, meta: undefined },
    ], deliveredAt));
    expect(batch?.message).toMatch(/^Sent .*, delivered 6 min late\. /);
  });
});
