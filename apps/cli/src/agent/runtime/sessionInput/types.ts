import type { PendingInputCustody, PendingInputOwner } from './pendingInputCustody';
import type { MaterializeNextPendingResult } from '@/api/session/sessionClientPort';
import type { PendingForegroundSteerability } from '@/api/session/pendingForegroundSteerability';
import type { PendingQueueReconcileWhenEmpty } from '@/api/session/pendingQueueReadPolicy';
import type { SessionPendingQueueDeliveryTiming } from '@happier-dev/protocol';

export type MessageBatch<Mode, Message> = {
  custody?: readonly PendingInputCustody[];
  message: Message;
  mode: Mode;
  isolate: boolean;
  hash: string;
  /** Transcript/turn anchor only. Never provider-acceptance or settlement authority. */
  maxUserMessageSeq?: number | null;
  /** Opaque identities for consumed rows; provider outcomes require exactly one nonblank value. */
  userMessageLocalIds?: readonly string[];
  /** Claimed rows carried in this batch's text besides its carrier; their outcomes follow the carrier's. */
  riderLocalIds?: readonly string[];
  pendingIdleRecovery?: boolean;
  /** Exact current-vs-old custody marker; not a selectable materialization policy. */
  providerAcceptancePending?: boolean;
  providerPromptMeta?: unknown;
  pendingProviderAction?: import('@/agent/runtime/modeMessageQueue').PendingProviderAction;
  pendingRequestedAction?: import('@happier-dev/protocol').PendingRequestedActionV1;
};

export type PendingMaterializationReconcileWhenEmpty = PendingQueueReconcileWhenEmpty;
export type { PendingForegroundSteerability };

export type PendingMaterializationResult = MaterializeNextPendingResult;
export type PendingQueueDeliveryTiming = SessionPendingQueueDeliveryTiming;

export type DrainPendingStoppedReason =
  | 'aborted'
  | 'auth_failure'
  | 'deferred'
  | 'drain_disallowed'
  | 'error'
  | 'materialization_blocked'
  | 'max_pop_per_wake'
  | 'no_pending'
  | 'publisher_lost'
  | 'retry_exhausted';

export type DrainPendingOptions = {
  requestedLocalId?: string | undefined;
  reason?: string | undefined;
  abortSignal?: AbortSignal | undefined;
  shouldContinue?: (() => boolean) | undefined;
  logPrefix?: string | undefined;
  activeTurnSteerability?: PendingForegroundSteerability | undefined;
  resolveActiveTurnSteerability?: (() => PendingForegroundSteerability) | undefined;
  pendingQueueDeliveryTiming?: PendingQueueDeliveryTiming | undefined;
  resolvePendingQueueDeliveryTiming?: (() => PendingQueueDeliveryTiming | undefined) | undefined;
};

export type DrainPendingResult = { materialized: number } & (
  | { stoppedReason: DrainPendingStoppedReason }
  | { stoppedReason: 'retryable_transport'; retryAfterMs?: number }
);

export type ActiveTurnPendingPumpOptions = Omit<DrainPendingOptions, 'abortSignal'> & {
  abortSignal: AbortSignal;
};

/** Restricts an input wait for the lifetime of a provider admission state. */
export type PendingInputSelection = Readonly<{
  signal: AbortSignal;
  /** Re-evaluate conditional Pending sends against the live streaming turn at dequeue. */
  steerConditionalSends?: boolean;
  accepts: (action: import('@/agent/runtime/modeMessageQueue').PendingProviderAction | undefined) => boolean;
}>;

export interface SessionProviderInputConsumer<Mode, Message> {
  waitForNextInput(opts: {
    owner?: PendingInputOwner;
    abortSignal: AbortSignal;
    selection?: PendingInputSelection;
    /** A supplied wait callback overrides the construction callback; null disables it for this wait. */
    onMetadataUpdate?: ((abortSignal: AbortSignal) => void | Promise<void>) | null | undefined;
  }): Promise<MessageBatch<Mode, Message> | null>;
  runProviderInputDispatch<Value>(opts: Readonly<{
    abortSignal: AbortSignal;
    dispatch: () => Promise<Value>;
  }>): Promise<Readonly<{ status: 'dispatched'; value: Value }> | Readonly<{ status: 'cancelled' }>>;
  closeProviderInputAdmissionAndWaitForDispatches(): Promise<void>;
  drainPending(opts?: DrainPendingOptions): Promise<DrainPendingResult>;
  pumpPendingWhileActive(opts: ActiveTurnPendingPumpOptions): Promise<void>;
}

/**
 * Claimed steers into an active turn, held so that one claim pass delivers everything waiting as
 * one steer. While a pass is open, every claimed steer is held; the pass keeps claiming while the
 * held steers still form one batch with room; held steers are sent, in as few batches as the batch
 * rule allows, whenever no pass is open.
 */
export type PendingSteerClaimPass = Readonly<{
  /** Open a claim pass: claimed steers delivered during it are held, not sent. */
  begin: () => void;
  /** Close the pass; once no pass is open, the held steers are sent. */
  end: () => void;
  /** Whether one more claimed steer could still join the batch the held steers would form. */
  hasRoom: (limits: import('./pendingQueueBatchConstants').PendingQueueBatchLimits) => boolean;
  /** Stop holding a claimed steer whose disposition the caller owns; true when it was held. */
  release: (localId: string) => boolean;
}>;
