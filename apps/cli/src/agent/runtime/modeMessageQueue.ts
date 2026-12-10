import { logger } from '@/ui/logger';
import { readNonBlankOpaqueIdentifier } from '@/utils/opaqueIdentifiers';
import {
  HAPPIER_SESSION_MESSAGE_PROVENANCE_META_KEY,
  HAPPIER_STRUCTURED_INPUT_METADATA_KEY_V1,
  type PendingProviderAction,
} from '@happier-dev/protocol';
import {
  measurePendingQueueBatchTextBytes,
  type PendingQueueBatchLimits,
} from '@/agent/runtime/sessionInput/pendingQueueBatchConstants';
import {
  renderPendingQueueBatchEnvelope,
  type PendingQueueBatchEnvelopeEntry,
} from '@/agent/runtime/sessionInput/pendingQueueBatchEnvelope';

export type { PendingProviderAction } from '@happier-dev/protocol';

export type MessageQueueBatch<Mode, Message> = {
  message: Message;
  mode: Mode;
  isolate: boolean;
  hash: string;
  /**
   * Owed-delivery watermark attribution (A3-HIGH-1): max server user-row seq among the items
   * consumed into this batch, or null when none carried one. `userMessageLocalIds` carries the
   * same ownership proof for rows whose server seq is not known until the socket echo arrives.
   */
  maxUserMessageSeq: number | null;
  userMessageLocalIds: string[];
  /**
   * Claimed Pending rows carried inside this batch's text besides its carrier.
   *
   * A batch of claimed rows has one carrier, its first row, whose localId is the only entry of
   * `userMessageLocalIds` and the only identity backends see. The riders' outcomes follow the
   * carrier's in the session client (`bindPendingBatchRiders`). Absent for every other batch.
   */
  riderLocalIds?: string[];
  providerAcceptancePending?: boolean;
  pendingProviderAction?: PendingProviderAction;
  pendingRequestedAction?: import('@happier-dev/protocol').PendingRequestedActionV1;
  providerPromptMeta?: unknown;
};

type EnqueueMessageOptions = {
  userMessageSeq?: number | null;
  userMessageLocalId?: string | null;
  userMessageLocalIds?: readonly string[] | null;
  providerAcceptancePending?: boolean | null;
  pendingProviderAction?: PendingProviderAction;
  pendingRequestedAction?: import('@happier-dev/protocol').PendingRequestedActionV1;
  /** Original input metadata consumed by the shared provider-prompt finalizer. */
  providerPromptMeta?: unknown;
  /** The Pending row's server creation time (ms since epoch), when the transport supplied one. */
  sentAtMs?: number | null;
};

type QueueItem<Mode, Message> = {
  message: Message;
  mode: Mode;
  modeHash: string;
  isolate: boolean;
  userMessageSeq: number | null;
  userMessageLocalIds: string[];
  providerAcceptancePending: boolean;
  pendingProviderAction?: PendingProviderAction;
  pendingRequestedAction?: import('@happier-dev/protocol').PendingRequestedActionV1;
  providerPromptMeta?: unknown;
  sentAtMs: number | null;
};

type MessageBatcher<Message> = (messages: Message[]) => Message;

/** How the queue reads and replaces the provider text of one queued message. */
export type MessageQueueText<Message> = Readonly<{
  read: (message: Message) => string;
  replace: (message: Message, text: string) => Message;
}>;

export type CollectMessageQueueBatchOptions = Readonly<{
  /**
   * When supplied, consecutive claimed Pending rows that may share one provider input are
   * delivered together, up to these limits. When absent, every claimed row is delivered alone.
   */
  claimedRowBatchLimits?: PendingQueueBatchLimits;
}>;

const BATCHABLE_PENDING_PROVIDER_ACTIONS: ReadonlySet<PendingProviderAction> = new Set(['send', 'steer']);
const BATCHABLE_PENDING_REQUESTED_ACTION_KINDS: ReadonlySet<string> = new Set(['enqueue', 'steer_if_active']);

/** A Pending row claimed from the server and not yet handed to the provider. */
function isClaimedRow(item: Readonly<{ isolate: boolean; providerAcceptancePending: boolean; pendingProviderAction?: PendingProviderAction }>): boolean {
  return !item.isolate && item.providerAcceptancePending && item.pendingProviderAction !== undefined;
}

function normalizeSentAtMs(value: number | null | undefined): number | null {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null;
}

function hasStructuredInput(meta: unknown): boolean {
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) return false;
  return (meta as Record<string, unknown>)[HAPPIER_STRUCTURED_INPUT_METADATA_KEY_V1] != null;
}

function withoutSenderProvenance(meta: unknown): unknown {
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) return meta;
  if (!(HAPPIER_SESSION_MESSAGE_PROVENANCE_META_KEY in meta)) return meta;
  const { [HAPPIER_SESSION_MESSAGE_PROVENANCE_META_KEY]: _provenance, ...rest } = meta as Record<string, unknown>;
  return rest;
}

function defaultStringText<Message>(): MessageQueueText<Message> {
  return {
    read: (message) => {
      if (typeof message !== 'string') {
        throw new Error('MessageQueue2: non-string message without a message text adapter');
      }
      return message;
    },
    replace: (_message, text) => text as unknown as Message,
  };
}

function normalizeUserMessageSeq(value: number | null | undefined): number | null {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : null;
}

function normalizeUserMessageLocalIds(input?: {
  userMessageLocalId?: string | null;
  userMessageLocalIds?: readonly string[] | null;
}): string[] {
  const values = [
    ...(input?.userMessageLocalId ? [input.userMessageLocalId] : []),
    ...(input?.userMessageLocalIds ?? []),
  ];
  const seen = new Set<string>();
  const normalized: string[] = [];
  for (const value of values) {
    const id = readNonBlankOpaqueIdentifier(value) ?? '';
    if (!id || seen.has(id)) continue;
    seen.add(id);
    normalized.push(id);
  }
  return normalized;
}

function defaultStringBatcher(messages: unknown[]): string {
  if (!messages.every((value) => typeof value === 'string')) {
    throw new Error('MessageQueue2: non-string message without a custom batcher');
  }
  return (messages as string[]).join('\n');
}

/**
 * A mode-aware message queue that stores messages with their modes.
 * Returns consistent batches of messages with the same mode.
 */
export class MessageQueue2<Mode, Message = string> {
  public queue: Array<QueueItem<Mode, Message>> = []; // public for tests
  private waiter: ((hasMessages: boolean) => void) | null = null;
  private closed = false;
  private onMessageHandler: ((message: Message, mode: Mode) => void) | null = null;
  readonly modeHasher: (mode: Mode) => string;
  private readonly batcher: MessageBatcher<Message>;
  private readonly messageText: MessageQueueText<Message>;
  private readonly now: () => number;
  private lastWaitLogAt = 0;
  private lastAbortLogAt = 0;

  constructor(
    modeHasher: (mode: Mode) => string,
    opts?: {
      onMessageHandler?: ((message: Message, mode: Mode) => void) | null;
      batcher?: MessageBatcher<Message>;
      /** Required for a non-string message type whose claimed rows may be batched. */
      messageText?: MessageQueueText<Message>;
      /** The clock a batch's delivery time is read from; `Date.now` unless a test supplies one. */
      now?: () => number;
    },
  ) {
    this.modeHasher = modeHasher;
    this.onMessageHandler = opts?.onMessageHandler ?? null;
    this.batcher = opts?.batcher ?? (defaultStringBatcher as unknown as MessageBatcher<Message>);
    this.messageText = opts?.messageText ?? defaultStringText<Message>();
    this.now = opts?.now ?? Date.now;
    logger.debug('[MessageQueue2] Initialized');
  }

  setOnMessage(handler: ((message: Message, mode: Mode) => void) | null): void {
    this.onMessageHandler = handler;
  }

  push(
    message: Message,
    mode: Mode,
    opts?: EnqueueMessageOptions,
  ): void {
    if (this.closed) {
      throw new Error('Cannot push to closed queue');
    }

    const modeHash = this.modeHasher(mode);

    this.queue.push({
      message,
      mode,
      modeHash,
      isolate: false,
      userMessageSeq: normalizeUserMessageSeq(opts?.userMessageSeq),
      userMessageLocalIds: normalizeUserMessageLocalIds(opts),
      providerAcceptancePending: opts?.providerAcceptancePending === true,
      sentAtMs: normalizeSentAtMs(opts?.sentAtMs),
      ...(opts?.providerPromptMeta == null ? {} : { providerPromptMeta: opts.providerPromptMeta }),
      ...(opts?.pendingProviderAction ? { pendingProviderAction: opts.pendingProviderAction } : {}),
      ...(opts?.pendingRequestedAction ? { pendingRequestedAction: opts.pendingRequestedAction } : {}),
    });

    if (this.onMessageHandler) {
      this.onMessageHandler(message, mode);
    }

    if (this.waiter) {
      const waiter = this.waiter;
      this.waiter = null;
      waiter(true);
    }
  }

  pushImmediate(message: Message, mode: Mode): void {
    this.push(message, mode);
  }

  pushIsolateAndClear(
    message: Message,
    mode: Mode,
    opts?: EnqueueMessageOptions,
  ): void {
    if (this.closed) {
      throw new Error('Cannot push to closed queue');
    }

    const modeHash = this.modeHasher(mode);
    // Claimed Pending rows have left durable server custody; dropping them here would strand them
    // as `delivering`. They stay, oldest first, ahead of the isolated prompt, so they reach the
    // provider before the clear or compact, as they would have one at a time. Unclaimed local input
    // is still cleared.
    this.queue = this.queue.filter((item) => item.providerAcceptancePending);

    this.queue.push({
      message,
      mode,
      modeHash,
      isolate: true,
      userMessageSeq: normalizeUserMessageSeq(opts?.userMessageSeq),
      userMessageLocalIds: normalizeUserMessageLocalIds(opts),
      providerAcceptancePending: opts?.providerAcceptancePending === true,
      sentAtMs: normalizeSentAtMs(opts?.sentAtMs),
      ...(opts?.providerPromptMeta == null ? {} : { providerPromptMeta: opts.providerPromptMeta }),
      ...(opts?.pendingProviderAction ? { pendingProviderAction: opts.pendingProviderAction } : {}),
      ...(opts?.pendingRequestedAction ? { pendingRequestedAction: opts.pendingRequestedAction } : {}),
    });

    if (this.onMessageHandler) {
      this.onMessageHandler(message, mode);
    }

    if (this.waiter) {
      const waiter = this.waiter;
      this.waiter = null;
      waiter(true);
    }
  }

  /** Put a message at the very front, as a returned (already dequeued) batch must go. */
  unshift(
    message: Message,
    mode: Mode,
    opts?: EnqueueMessageOptions,
  ): void {
    this.insertAt(message, mode, opts, () => 0);
  }

  /**
   * Queue a freshly claimed Pending row ahead of local input but behind rows claimed before it:
   * claims arrive in the server's delivery order, and a batch keeps that order. A batch returned
   * after a failed dispatch uses `unshift` instead, so it stays ahead of later claims.
   */
  pushClaimed(
    message: Message,
    mode: Mode,
    opts?: EnqueueMessageOptions,
  ): void {
    this.insertAt(message, mode, opts, () => {
      const index = this.queue.findIndex((queued) => !isClaimedRow(queued));
      return index === -1 ? this.queue.length : index;
    });
  }

  private insertAt(
    message: Message,
    mode: Mode,
    opts: EnqueueMessageOptions | undefined,
    resolveIndex: () => number,
  ): void {
    if (this.closed) {
      throw new Error('Cannot unshift to closed queue');
    }

    const modeHash = this.modeHasher(mode);

    const item: QueueItem<Mode, Message> = {
      message,
      mode,
      modeHash,
      isolate: false,
      userMessageSeq: normalizeUserMessageSeq(opts?.userMessageSeq),
      userMessageLocalIds: normalizeUserMessageLocalIds(opts),
      providerAcceptancePending: opts?.providerAcceptancePending === true,
      sentAtMs: normalizeSentAtMs(opts?.sentAtMs),
      ...(opts?.providerPromptMeta == null ? {} : { providerPromptMeta: opts.providerPromptMeta }),
      ...(opts?.pendingProviderAction ? { pendingProviderAction: opts.pendingProviderAction } : {}),
      ...(opts?.pendingRequestedAction ? { pendingRequestedAction: opts.pendingRequestedAction } : {}),
    };
    this.queue.splice(resolveIndex(), 0, item);

    if (this.onMessageHandler) {
      this.onMessageHandler(message, mode);
    }

    if (this.waiter) {
      const waiter = this.waiter;
      this.waiter = null;
      waiter(true);
    }
  }

  reset(): void {
    this.queue = [];
    this.closed = false;

    if (this.waiter) {
      const waiter = this.waiter;
      this.waiter = null;
      waiter(false);
    }
  }

  close(): void {
    this.closed = true;

    if (this.waiter) {
      const waiter = this.waiter;
      this.waiter = null;
      waiter(false);
    }
  }

  isClosed(): boolean {
    return this.closed;
  }

  size(): number {
    return this.queue.length;
  }

  /**
   * Wait for messages and return all messages with the same mode as a single batch.
   *
   * NOTE: This historically returned a string (joined by newlines). The method name is kept for
   * backwards compatibility with string queues.
   */
  async waitForMessagesAndGetAsString(
    abortSignal?: AbortSignal,
    collectOpts?: CollectMessageQueueBatchOptions,
  ): Promise<MessageQueueBatch<Mode, Message> | null> {
    if (this.queue.length > 0) {
      return this.collectBatch(collectOpts);
    }

    if (this.closed || abortSignal?.aborted) {
      return null;
    }

    const hasMessages = await this.waitForMessages(abortSignal);
    if (!hasMessages) {
      return null;
    }

    return this.collectBatch(collectOpts);
  }

  async waitForMessagesSignal(abortSignal?: AbortSignal): Promise<boolean> {
    if (this.queue.length > 0) {
      return true;
    }
    if (this.closed || abortSignal?.aborted) {
      return false;
    }
    return await this.waitForMessages(abortSignal);
  }

  /**
   * A claimed Pending row that may share one provider input with its neighbours: an ordinary
   * queued send or conditional steer with exactly one localId, no slash command and no
   * structured input (attachments, mentions). Anything else is delivered alone.
   */
  private isBatchableClaimedRow(item: QueueItem<Mode, Message>): boolean {
    if (item.isolate || !item.providerAcceptancePending) return false;
    if (!item.pendingProviderAction || !BATCHABLE_PENDING_PROVIDER_ACTIONS.has(item.pendingProviderAction)) return false;
    if (!item.pendingRequestedAction || !BATCHABLE_PENDING_REQUESTED_ACTION_KINDS.has(item.pendingRequestedAction.kind)) return false;
    if (item.userMessageLocalIds.length !== 1) return false;
    if (hasStructuredInput(item.providerPromptMeta)) return false;
    return !this.messageText.read(item.message).trimStart().startsWith('/');
  }

  private toEnvelopeEntry(item: QueueItem<Mode, Message>): PendingQueueBatchEnvelopeEntry {
    return {
      text: this.messageText.read(item.message),
      localId: item.userMessageLocalIds[0],
      sentAtMs: item.sentAtMs,
      meta: item.providerPromptMeta,
    };
  }

  /**
   * Whether claiming one more Pending row could still join the batch the queue would deliver next:
   * the queue holds only one run of batchable claimed rows sharing a mode and provider action,
   * with fewer than `maxMessages` rows and rendered text under `maxTextBytes`. An empty queue, a
   * row that must go alone, or unclaimed local input answers false, so claiming stops and order
   * is kept.
   */
  claimedRowBatchHasRoom(limits: PendingQueueBatchLimits): boolean {
    if (this.queue.length === 0 || this.queue.length >= limits.maxMessages) return false;
    const first = this.queue[0];
    for (const item of this.queue) {
      if (
        !this.isBatchableClaimedRow(item)
        || item.modeHash !== first.modeHash
        || item.pendingProviderAction !== first.pendingProviderAction
      ) return false;
    }
    const text = renderPendingQueueBatchEnvelope(this.queue.map((item) => this.toEnvelopeEntry(item)), this.now());
    return measurePendingQueueBatchTextBytes(text) < limits.maxTextBytes;
  }

  /** The localIds of claimed rows waiting in this queue, oldest first. */
  claimedRowLocalIds(): string[] {
    return this.queue.filter(isClaimedRow).flatMap((item) => item.userMessageLocalIds);
  }

  /**
   * Take the leading run of claimed rows that share the first row's mode and provider action,
   * oldest first, while the count stays within `maxMessages` and the rendered batch text within
   * `maxTextBytes`. The first row is always taken, so a row over the byte cap goes alone.
   */
  private collectClaimedRowBatch(limits: PendingQueueBatchLimits): MessageQueueBatch<Mode, Message> {
    const carrier = this.queue[0];
    const members: Array<QueueItem<Mode, Message>> = [carrier];
    const entries: PendingQueueBatchEnvelopeEntry[] = [this.toEnvelopeEntry(carrier)];
    const deliveredAtMs = this.now();
    let renderedText = renderPendingQueueBatchEnvelope(entries, deliveredAtMs);
    for (let index = 1; index < this.queue.length && members.length < limits.maxMessages; index += 1) {
      const next = this.queue[index];
      if (
        next.modeHash !== carrier.modeHash
        || next.pendingProviderAction !== carrier.pendingProviderAction
        || !this.isBatchableClaimedRow(next)
      ) break;
      const candidateEntries = [...entries, this.toEnvelopeEntry(next)];
      const candidateText = renderPendingQueueBatchEnvelope(candidateEntries, deliveredAtMs);
      if (measurePendingQueueBatchTextBytes(candidateText) > limits.maxTextBytes) break;
      members.push(next);
      entries.push(candidateEntries[candidateEntries.length - 1]);
      renderedText = candidateText;
    }
    this.queue.splice(0, members.length);

    let maxUserMessageSeq: number | null = null;
    for (const member of members) {
      if (member.userMessageSeq !== null) {
        maxUserMessageSeq = Math.max(maxUserMessageSeq ?? -1, member.userMessageSeq);
      }
    }
    const isSingle = members.length === 1;
    const providerPromptMeta = isSingle ? carrier.providerPromptMeta : withoutSenderProvenance(carrier.providerPromptMeta);
    return {
      // A single on-time row keeps its own message object; anything else carries the rendered text.
      message: renderedText === this.messageText.read(carrier.message)
        ? carrier.message
        : this.messageText.replace(carrier.message, renderedText),
      mode: carrier.mode,
      hash: carrier.modeHash,
      isolate: false,
      maxUserMessageSeq,
      userMessageLocalIds: [...carrier.userMessageLocalIds],
      ...(isSingle ? {} : { riderLocalIds: members.slice(1).map((member) => member.userMessageLocalIds[0]) }),
      providerAcceptancePending: true,
      ...(providerPromptMeta == null ? {} : { providerPromptMeta }),
      ...(carrier.pendingProviderAction ? { pendingProviderAction: carrier.pendingProviderAction } : {}),
      ...(carrier.pendingRequestedAction ? { pendingRequestedAction: carrier.pendingRequestedAction } : {}),
    };
  }

  private collectBatch(collectOpts?: CollectMessageQueueBatchOptions): MessageQueueBatch<Mode, Message> | null {
    if (this.queue.length === 0) {
      return null;
    }

    const firstItem = this.queue[0];
    if (collectOpts?.claimedRowBatchLimits && this.isBatchableClaimedRow(firstItem)) {
      return this.collectClaimedRowBatch(collectOpts.claimedRowBatchLimits);
    }
    const sameModeMessages: Message[] = [];
    const mode = firstItem.mode;
    const isolate = firstItem.isolate;
    const targetModeHash = firstItem.modeHash;
    let maxUserMessageSeq: number | null = null;
    const userMessageLocalIdSet = new Set<string>();
    const userMessageLocalIds: string[] = [];
    let providerAcceptancePending = false;
    const pendingProviderAction = firstItem.pendingProviderAction;
    const consume = (item: QueueItem<Mode, Message>): void => {
      sameModeMessages.push(item.message);
      if (item.userMessageSeq !== null) {
        maxUserMessageSeq = Math.max(maxUserMessageSeq ?? -1, item.userMessageSeq);
      }
      for (const localId of item.userMessageLocalIds) {
        if (userMessageLocalIdSet.has(localId)) continue;
        userMessageLocalIdSet.add(localId);
        userMessageLocalIds.push(localId);
      }
      providerAcceptancePending = providerAcceptancePending || item.providerAcceptancePending;
    };

    if (firstItem.isolate || firstItem.pendingProviderAction || firstItem.providerAcceptancePending || firstItem.providerPromptMeta != null) {
      consume(this.queue.shift()!);
    } else {
      while (
        this.queue.length > 0
        && this.queue[0].modeHash === targetModeHash
        && !this.queue[0].isolate
        && !this.queue[0].providerAcceptancePending
        && this.queue[0].providerPromptMeta == null
        && this.queue[0].pendingProviderAction === pendingProviderAction
      ) {
        consume(this.queue.shift()!);
      }
    }

    const combinedMessage = this.batcher(sameModeMessages);

    return {
      message: combinedMessage,
      mode,
      hash: targetModeHash,
      isolate,
      maxUserMessageSeq,
      userMessageLocalIds,
      providerAcceptancePending,
      ...(firstItem.providerPromptMeta == null ? {} : { providerPromptMeta: firstItem.providerPromptMeta }),
      ...(pendingProviderAction ? { pendingProviderAction } : {}),
      ...(firstItem.pendingRequestedAction ? { pendingRequestedAction: firstItem.pendingRequestedAction } : {}),
    };
  }

  private waitForMessages(abortSignal?: AbortSignal): Promise<boolean> {
    return new Promise((resolve, reject) => {
      let abortHandler: (() => void) | null = null;

      const waiterFunc = (hasMessages: boolean) => {
        if (abortHandler && abortSignal) {
          abortSignal.removeEventListener('abort', abortHandler);
        }
        resolve(hasMessages);
      };

      if (abortSignal) {
        abortHandler = () => {
          const reason = (abortSignal as any)?.reason;
          if (reason !== 'sessionProviderInputConsumer') {
            const now = Date.now();
            if (now - this.lastAbortLogAt > 2000) {
              this.lastAbortLogAt = now;
              logger.debug('[MessageQueue2] Wait aborted');
            }
          }
          if (this.waiter === waiterFunc) {
            this.waiter = null;
          }
          resolve(false);
        };
        abortSignal.addEventListener('abort', abortHandler);
      }

      if (this.queue.length > 0) {
        if (abortHandler && abortSignal) {
          abortSignal.removeEventListener('abort', abortHandler);
        }
        resolve(true);
        return;
      }

      if (this.closed || abortSignal?.aborted) {
        if (abortHandler && abortSignal) {
          abortSignal.removeEventListener('abort', abortHandler);
        }
        resolve(false);
        return;
      }

      if (this.waiter) {
        if (abortHandler && abortSignal) {
          abortSignal.removeEventListener('abort', abortHandler);
        }
        reject(new Error('MessageQueue2 already has an active waiter'));
        return;
      }

      this.waiter = waiterFunc;
      {
        const now = Date.now();
        if (now - this.lastWaitLogAt > 2000) {
          this.lastWaitLogAt = now;
          logger.debug('[MessageQueue2] Waiting for messages...');
        }
      }
    });
  }
}
