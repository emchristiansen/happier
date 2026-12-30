import type { ApiSessionClient } from '@/api/session/sessionClient';
import type { MessageQueue2 } from '@/agent/runtime/modeMessageQueue';
import { createSessionProviderInputConsumer } from '@/agent/runtime/sessionInput/SessionProviderInputConsumer';
import type {
  SessionProviderInputConsumerOptions,
  SessionProviderInputConsumerSession,
} from '@/agent/runtime/sessionInput/SessionProviderInputConsumer';
import type { MessageBatch, SessionProviderInputConsumer } from '@/agent/runtime/sessionInput/types';

export async function waitForNextPermissionModeMessage<Mode, Message>(opts: {
  owner?: import('./sessionInput/pendingInputCustody').PendingInputOwner;
  messageQueue: MessageQueue2<Mode, Message>;
  abortSignal: AbortSignal;
  session: ApiSessionClient;
  inputConsumer?: SessionProviderInputConsumer<Mode, Message>;
  onMetadataUpdate?: (() => void | Promise<void>) | null;
}): Promise<MessageBatch<Mode, Message> | null> {
  const session: SessionProviderInputConsumerSession = {
    pendingInputCustody: id => opts.session.pendingInputCustody?.(id),
    blockPendingMessageDelivery: params => opts.session.blockPendingMessageDelivery?.(params) ?? Promise.resolve(false),
    waitForProviderInputAdmission: (signal) => opts.session.waitForProviderInputAdmission(signal),
    materializeNextPendingMessageSafely: (materializeOpts) =>
      opts.session.materializeNextPendingMessageSafely(materializeOpts),
    shouldAttemptPendingMaterialization: () => opts.session.shouldAttemptPendingMaterialization?.() ?? true,
    reconcilePendingQueueState: async (reconcileOpts) => {
      await opts.session.reconcilePendingQueueState?.(reconcileOpts);
    },
    ...(typeof opts.session.bindPendingBatchRiders === 'function'
      ? { bindPendingBatchRiders: opts.session.bindPendingBatchRiders.bind(opts.session) }
      : {}),
    waitForPendingEligibilityUpdate: (signal) => opts.session.waitForPendingEligibilityUpdate(signal),
    ...(typeof opts.session.waitForMetadataUpdate === 'function'
      ? { waitForMetadataUpdate: (signal?: AbortSignal) => opts.session.waitForMetadataUpdate(signal) }
      : {}),
  };

  const consumerOptions: SessionProviderInputConsumerOptions<Mode, Message> = {
    messageQueue: opts.messageQueue,
    session,
    reconcileWhenEmpty: 'skip',
  };
  if (opts.onMetadataUpdate !== undefined) {
    consumerOptions.onMetadataUpdate = opts.onMetadataUpdate;
  }

  const inputConsumer = opts.inputConsumer ?? createSessionProviderInputConsumer(consumerOptions);

  return await inputConsumer.waitForNextInput({
    owner: opts.owner,
    abortSignal: opts.abortSignal,
    onMetadataUpdate: opts.onMetadataUpdate,
  });
}
