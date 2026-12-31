import { ProviderPromptSubmissionRejectedBeforeEffectError, ProviderPromptSubmissionUnconfirmedError } from '@/agent/runtime/providerPromptSubmission';
import { PendingInputOwner } from '@/agent/runtime/sessionInput/pendingInputCustody';
import { admitPendingBatch } from '@/agent/runtime/sessionInput/admitPendingBatch';
import { ResolvedMentionContextTooLargeError } from '@/agent/runtime/prompt/resolveProviderPromptForDispatch';
import type { AgentState, Metadata, PermissionMode, UserMessage } from '@/api/types';

import { pushMessageToQueueWithSpecialCommands, type SpecialCommandQueue } from '@/agent/runtime/queueSpecialCommands';
import { resolveAppendSystemPromptModeOverride } from '@/agent/runtime/permission/appendSystemPromptField';
import { resolveProviderPromptForDispatch } from '@/agent/runtime/prompt/resolveProviderPromptForDispatch';
import type { StructuredInputCatalogReaders } from '@/agent/runtime/prompt/resolveStructuredInputProviderContext';
import { createProviderPromptAcceptanceSettlement } from '@/agent/runtime/prompt/createProviderPromptAcceptanceSettlement';
import { isNonSteerablePromptPayload } from '@/cli/parsers/specialCommands';

import { resolvePermissionModeUpdatedAtFromMessage } from './permissionModeCanonical';
import { resolvePermissionModeForQueueingUserMessage } from './permissionModeFromUserMessage';
import { updateAgentStateBestEffort, updateMetadataBestEffort } from '@/api/session/sessionWritesBestEffort';
import type { PermissionModeQueuedPrompt } from '@/agent/runtime/permission/permissionModeQueuedPrompt';
import type { PendingProviderAction } from '@/agent/runtime/modeMessageQueue';
import { readNonBlankOpaqueIdentifier } from '@/utils/opaqueIdentifiers';
import type { SessionUserMessageDeliveryInfo } from '@/api/session/sessionClientPort';
import type { PendingQueueDeliveryBlockedReason } from '@/api/session/pendingQueueV2Transport';
import { logger } from '@/ui/logger';
import { isConditionalPendingSteerClaim } from '@happier-dev/protocol';
import { MessageQueue2 } from '@/agent/runtime/modeMessageQueue';
import { hashObject } from '@/utils/deterministicJson';
import { PENDING_QUEUE_BATCH_LIMITS } from '@/agent/runtime/sessionInput/pendingQueueBatchConstants';
import type { PendingSteerClaimPass } from '@/agent/runtime/sessionInput/types';

/**
 * Config change carried by a steered message that the backend must own BEFORE the text joins the
 * active turn (lane Q). Today this is the permission mode only; new members must stay optional so
 * existing capability implementations keep compiling.
 */
export type SteerConfigDelta = Readonly<{
  permissionMode: PermissionMode;
}>;

/**
 * Outcome of an in-flight config-delta application (lane Q):
 * - `applied`: the backend verified the config is effective for the running turn.
 * - `scheduled_in_turn`: the backend owns the delta and will apply it at the next safe point
 *   DURING the current turn (still before/independent of the steered text's effect window).
 * - `unsupported` / `failed`: the backend cannot own the delta mid-turn — the message must take
 *   the legacy queue path (config applies when the queue drains at turn end).
 */
export type InFlightConfigApplyOutcome = Readonly<
  | { status: 'applied' }
  | { status: 'scheduled_in_turn' }
  | { status: 'unsupported'; reason?: string | undefined }
  | { status: 'failed'; reason?: string | undefined }
>;

export type InFlightSteerController = StructuredInputCatalogReaders & Readonly<{
  /**
   * Whether the runtime is currently processing a turn (i.e. can accept steer input).
   */
  isTurnInFlight: () => boolean;
  /**
   * Whether the runtime/backend combination supports steering input into an active turn.
   */
  supportsInFlightSteer: () => boolean;
  /** Runtime-owned eligibility, including any provider permission or control boundary. */
  canSteerPrompt?: () => boolean | undefined;
  isProviderNativeCommand?: (text: string) => boolean | Promise<boolean>;
  /** Text the prompt loop answers itself (e.g. the agent's own sign-in commands); it is never steered. */
  isLocallyAnsweredCommand?: (text: string) => boolean;
  /**
   * Send additional user text to the in-flight turn.
   *
   * This should NOT abort the current turn.
   */
  steerText: (
    text: string,
    options?: InFlightSteerPromptOptions,
    callbacks?: Readonly<{ onProviderPromptAccepted?: () => void; onProviderPromptRejected?: () => void }>,
  ) => Promise<void>;
  /** Cancel the active provider turn before executing an `interrupt_and_send` Pending action. */
  cancelActiveTurn?: (() => Promise<void>) | undefined;
  /**
   * OPTIONAL capability (lane Q): apply a config delta to the RUNNING turn so a config-carrying
   * message can still steer. Backends that cannot own mid-turn config changes (e.g. Codex —
   * turn-boundary protocol) simply do not implement this; their messages keep the queue path.
   */
  applyConfigDeltaInFlight?: ((delta: SteerConfigDelta) => Promise<InFlightConfigApplyOutcome>) | undefined;
}>;

export type InFlightSteerDeliveryIdentity = Readonly<{
  localId?: string | null;
  localIds?: readonly string[];
  userMessageSeq?: number | null;
  userMessageSeqs?: readonly number[];
}>;

export type InFlightSteerPromptOptions = InFlightSteerDeliveryIdentity & Readonly<{
  metadata?: unknown;
}>;

export function registerPermissionModeMessageQueueBinding(opts: {
  session: PermissionModeQueueSessionBinding;
  queue: SpecialCommandQueue<{ permissionMode: PermissionMode; appendSystemPrompt?: string | null }, PermissionModeQueuedPrompt>;
  getCurrentPermissionMode: () => PermissionMode | undefined;
  setCurrentPermissionMode: (mode: PermissionMode | undefined) => void;
  acceptPermissionMode?: (mode: PermissionMode) => boolean;
  inFlightSteer?: InFlightSteerController | null;
}): {
  bindSession: (session: PermissionModeQueueSessionBinding) => void;
  /** Claimed steers held while the input consumer's drain pass is open; see `PendingSteerClaimPass`. */
  steerClaimPass: PendingSteerClaimPass;
} {
  let steerSequence: Promise<void> = Promise.resolve();
  const steerReplaySeedRetirement = createProviderPromptAcceptanceSettlement();
  let didReplaySeedBootstrapForSteer = false;
  let currentSession = opts.session;
  let bindingGeneration = 0;
  let bindingOwner = new PendingInputOwner();

  const isCurrentBinding = (session: PermissionModeQueueSessionBinding, generation: number): boolean =>
    currentSession === session && bindingGeneration === generation;


  // Claimed steers wait here while a claim pass is open, then go out in as few steers as the
  // batch rule allows (`MessageQueue2`'s claimed-row batching, shared with new-turn delivery).
  // A permission-mode change opens a new epoch, so a row that changes the mode never rides in a
  // batch formed under the previous mode; it carries its own batch and applies the change once.
  const heldSteers = new MessageQueue2<HeldSteerMode, HeldSteer>(
    (mode) => hashObject(mode),
    {
      batcher: (held) => held[0]!,
      messageText: {
        read: (held) => held.text,
        replace: (held, text) => ({ ...held, text }),
      },
    },
  );
  // Keyed by binding generation and localId: a batch dequeued for one Session never picks up
  // another Session's row, even under a reused localId.
  const heldSteerMembers = new Map<string, SteerMember>();
  const heldSteerMemberKey = (generation: number, localId: string): string => `${generation}:${localId}`;
  let openSteerClaimPasses = 0;
  // A pass that delivered a row it does not hold (a send, an interrupt, a refusal) claims no further.
  let passDeliveredUnheldRow = false;
  let steerModeEpoch = 0;
  let heldPermissionMode: PermissionMode | undefined;

  const canBindRiders = (): boolean => typeof currentSession.bindPendingBatchRiders === 'function';

  /**
   * Send one steer for the batch `members` form: the carrier's identity, the batch's rendered
   * text and metadata. A batch that cannot reach the running turn before any provider effect is
   * unbound and each of its rows takes its own fallback; a batch refused after that point is
   * blocked through its carrier, which the session client applies to every rider.
   */
  const sendSteer = async (
    members: readonly SteerMember[],
    batchText: string,
    batchMeta: unknown,
  ): Promise<void> => {
    const carrier = members[0];
    if (!carrier) return;
    const { session, generation } = carrier;
    const steer = opts.inFlightSteer;
    const custody = members.flatMap(member => member.custody ? [member.custody] : []);
    const release = () => { for (const claim of custody) claim.dispose(); };
    if (!steer || !isCurrentBinding(session, generation)) return release();
    if (carrier.isClaimedSteer && session.pendingInputCustody && custody.length !== members.length) return release();
    const riderLocalIds = members.slice(1).map((member) => member.localId).filter(
      (localId): localId is string => localId !== null,
    );
    const batch = {
      custody,
      providerAcceptancePending: carrier.isClaimedSteer,
      userMessageLocalIds: carrier.localId ? [carrier.localId] : [],
      riderLocalIds,
    };
    if (!admitPendingBatch(session, batch)) return;
    if (carrier.localId !== null && riderLocalIds.length > 0) {
      session.bindPendingBatchRiders?.({ carrierLocalId: carrier.localId, riderLocalIds });
    }
    const fallBackEachBeforeEffect = async (): Promise<void> => {
      if (!admitPendingBatch(session, batch)) return;
      if (carrier.localId !== null && riderLocalIds.length > 0) {
        session.bindPendingBatchRiders?.({ carrierLocalId: carrier.localId, riderLocalIds: [] });
      }
      for (const member of members) {
        if (!isCurrentBinding(member.session, member.generation)) return release();
        await member.queueUnavailableSteer();
      }
    };
    if (!carrier.canSteerNow()) {
      await fallBackEachBeforeEffect();
      return;
    }
    const applyConfigDelta = carrier.didChangePermissionMode ? steer.applyConfigDeltaInFlight : undefined;
    if (applyConfigDelta) {
      let configOutcome: InFlightConfigApplyOutcome;
      try {
        if (!isCurrentBinding(session, generation)) return release();
        configOutcome = await applyConfigDelta({ permissionMode: carrier.queuePermissionMode });
      } catch {
        configOutcome = { status: 'failed', reason: 'config_apply_threw' };
      }
      if (!isCurrentBinding(session, generation)) return release();
      if (configOutcome.status !== 'applied' && configOutcome.status !== 'scheduled_in_turn') {
        // The backend cannot own the config mid-turn: legacy queue path (the mode applies when
        // the queue drains). Not a bounce — the steer was never accepted — so no corrective
        // unsafe_window publish (the UI already routes known-refused payloads honestly).
        await fallBackEachBeforeEffect();
        return;
      }
      carrier.commitConditionalMode();
    }
    let dispatchStarted = false;
    try {
      if (!isCurrentBinding(session, generation)) return release();
      await steerReplaySeedRetirement.drain();
      if (!isCurrentBinding(session, generation)) return release();
      let providerText = batchText;
      let providerMetadata: unknown = batchMeta;
      let settleReplaySeedOnProviderAcceptance: (() => Promise<unknown>) | null = null;
      if (typeof session.getMetadataSnapshot === 'function') {
        if (!isCurrentBinding(session, generation)) return release();
        const providerNativeCommand = await steer.isProviderNativeCommand?.(batchText) === true;
        if (!isCurrentBinding(session, generation)) return release();
        // Send and steer share finalization and live catalog resolution. Provider
        // adapters project the resolved metadata according to their native contract.
        const seedResolution = await resolveProviderPromptForDispatch({
          session: {
            getMetadataSnapshot: () =>
              isCurrentBinding(session, generation) ? session.getMetadataSnapshot?.() : {},
            // Resolution is generation-guarded above and below. This writer is retained
            // only by the exact provider-acceptance settlement, which must still retire
            // the seed on its original Session after the queue binding moves elsewhere.
            updateMetadata: (updater) => session.updateMetadata(updater),
            ...(typeof session.refreshSessionSnapshotFromServerBestEffort === 'function'
              ? {
                  refreshSessionSnapshotFromServerBestEffort: (refreshOpts?: {
                    reason: 'connect' | 'waitForMetadataUpdate';
                  }) => {
                    if (!isCurrentBinding(session, generation)) return Promise.resolve();
                    return session.refreshSessionSnapshotFromServerBestEffort?.(refreshOpts) ?? Promise.resolve();
                  },
                }
              : {}),
          },
          userText: batchText,
          allowSeed: !providerNativeCommand,
          localId: carrier.localId,
          nowMs: Date.now(),
          refreshMetadataBeforeRead: !didReplaySeedBootstrapForSteer,
          ...(batchMeta ? { meta: batchMeta as NonNullable<UserMessage['meta']> } : {}),
          catalogs: steer,
        });
        if (!isCurrentBinding(session, generation)) return release();
        didReplaySeedBootstrapForSteer = true;
        providerText = seedResolution.providerPrompt;
        providerMetadata = seedResolution.meta;
        if (seedResolution.seedApplied) {
          settleReplaySeedOnProviderAcceptance = seedResolution.settleReplaySeedOnProviderAcceptance;
        }
      }

      if (!isCurrentBinding(session, generation)) return release();
      if (!carrier.canSteerNow()) {
        await fallBackEachBeforeEffect();
        return;
      }
      if (!admitPendingBatch(session, batch)) return;
      steerReplaySeedRetirement.register(
        carrier.localId,
        settleReplaySeedOnProviderAcceptance,
      );
      const acceptedLocalId = carrier.localId;
      const onProviderPromptAccepted = settleReplaySeedOnProviderAcceptance
        ? acceptedLocalId
          ? () => steerReplaySeedRetirement.confirmProviderAccepted([acceptedLocalId])
          : steerReplaySeedRetirement.createPromptLocalAcceptanceCallback(
              settleReplaySeedOnProviderAcceptance,
            )
        : null;
      const steerOptions = providerMetadata && typeof providerMetadata === 'object'
        && Object.keys(providerMetadata).length > 0
        ? { ...carrier.steerOptions, metadata: providerMetadata }
        : carrier.steerOptions;
      const onProviderPromptRejected = carrier.isClaimedSteer ? null : () => {
        if (isCurrentBinding(session, generation)) carrier.pushToQueueBestEffort();
      };
      dispatchStarted = true;
      if (onProviderPromptAccepted || onProviderPromptRejected) {
        await steer.steerText(providerText, steerOptions, {
          ...(onProviderPromptAccepted ? { onProviderPromptAccepted } : {}),
          ...(onProviderPromptRejected ? { onProviderPromptRejected } : {}),
        });
      } else if (steerOptions === undefined) {
        await steer.steerText(providerText);
      } else {
        await steer.steerText(providerText, steerOptions);
      }
      // Exact runtimes confirm before returning and are drained here. A runtime that returns
      // at transport custody confirms later. Each callback closes over its own settler so a
      // late ACK cannot retire context for a newer steer; the next serialized steer drains any
      // settlement that has begun before it reads replaySeedV1 again.
      if (onProviderPromptAccepted) {
        await steerReplaySeedRetirement.drain();
      }
      return;
    } catch (error) {
      if (!isCurrentBinding(session, generation)) return release();
      if ((!dispatchStarted && !(error instanceof ResolvedMentionContextTooLargeError))
          || error instanceof ProviderPromptSubmissionRejectedBeforeEffectError) {
        await fallBackEachBeforeEffect();
        return;
      }
      if (error instanceof ProviderPromptSubmissionUnconfirmedError) {
        await carrier.blockPendingDelivery('delivery_outcome_uncertain');
        return release();
      }
      if (carrier.isClaimedSteer) {
        if (!admitPendingBatch(session, batch)) return;
        // Blocking the carrier blocks every rider bound to it, so the whole batch returns to the
        // Pending queue.
        logger.infoFile('[permissionMode] In-flight provider input was rejected', {
          error, localId: carrier.localId, riderLocalIds,
        });
        if (error instanceof ResolvedMentionContextTooLargeError) {
          await carrier.blockPendingDelivery('payload_too_large', 'none');
          return release();
        }
        await carrier.blockPendingDelivery('steering_unavailable');
        release();
        if (!isCurrentBinding(session, generation)) return release();
        publishSteerBounceUnavailable(session);
        return;
      }
      logger.infoFile('[permissionMode] In-flight provider input returned to the queue', { error, localId: carrier.localId });
      carrier.pushToQueueBestEffort();
      if (!isCurrentBinding(session, generation)) return release();
      // Lane P (O-design Seam A corrective): a steer the runner accepted just BOUNCED to the
      // queue — tell the UI the window is unsafe so the demotion is not silent.
      publishSteerBounceUnavailable(session);
    }
  };

  /**
   * Send the held steers, oldest first, while no claim pass is open; with `evenDuringPass`, send
   * them now, as input that must not overtake them (an interrupt) requires.
   */
  const sendHeldSteers = async (evenDuringPass = false): Promise<void> => {
    while ((evenDuringPass || openSteerClaimPasses === 0) && heldSteers.size() > 0) {
      const batch = await heldSteers.waitForMessagesAndGetAsString(
        undefined,
        canBindRiders() ? { claimedRowBatchLimits: PENDING_QUEUE_BATCH_LIMITS } : undefined,
      );
      if (!batch) return;
      const localIds = [...batch.userMessageLocalIds, ...(batch.riderLocalIds ?? [])];
      const members: SteerMember[] = [];
      for (const localId of localIds) {
        const key = heldSteerMemberKey(batch.mode.generation, localId);
        const member = heldSteerMembers.get(key);
        heldSteerMembers.delete(key);
        if (member) members.push(member);
      }
      try {
        await sendSteer(members, batch.message.text, batch.providerPromptMeta);
      } catch (error) {
        for (const member of members) {
          member.custody?.dispose();
        }
        logger.infoFile('[permissionMode] Held steer batch failed before a fallback', { error, localIds });
      }
    }
  };

  const scheduleHeldSteers = (): Promise<void> => {
    steerSequence = steerSequence.then(() => sendHeldSteers());
    return steerSequence;
  };

  const steerClaimPass: PendingSteerClaimPass = {
    begin: () => {
      openSteerClaimPasses += 1;
      passDeliveredUnheldRow = false;
    },
    end: () => {
      openSteerClaimPasses = Math.max(0, openSteerClaimPasses - 1);
      if (openSteerClaimPasses === 0 && heldSteers.size() > 0) void scheduleHeldSteers();
    },
    hasRoom: (limits) => !passDeliveredUnheldRow && canBindRiders() && heldSteers.claimedRowBatchHasRoom(limits),
    release: (localId) => {
      heldSteerMembers.delete(heldSteerMemberKey(bindingGeneration, localId));
      return heldSteers.removeClaimedRows([localId]) > 0;
    },
  };

  const handleMessage = (
    session: PermissionModeQueueSessionBinding,
    message: UserMessage,
    deliveryInfo?: SessionUserMessageDeliveryInfo,
  ): void | Promise<void> => {
    const messageBindingGeneration = bindingGeneration;
    if (!isCurrentBinding(session, messageBindingGeneration)) {
      return;
    }

    const claimedProviderAction = deliveryInfo?.pendingProviderAction;
    const conditionalSteer = isConditionalPendingSteerClaim({
      requestedAction: deliveryInfo?.pendingRequestedAction,
      providerAction: claimedProviderAction,
    });
    const updatePermissionModeMetadata = (updater: (current: Metadata) => Metadata) => {
      if (!isCurrentBinding(session, messageBindingGeneration)) return;
      updateMetadataBestEffort(
        session,
        (current) => (isCurrentBinding(session, messageBindingGeneration) ? updater(current) : current),
        '[permissionMode]',
        'permission_mode_from_user_message',
      );
    };
    let deferredModeUpdate: ((current: Metadata) => Metadata) | undefined;
    const previousPermissionMode = opts.getCurrentPermissionMode();
    const resolvedMode = resolvePermissionModeForQueueingUserMessage({
      currentPermissionMode: previousPermissionMode,
      messagePermissionModeRaw: message.meta?.permissionMode,
      acceptPermissionMode: opts.acceptPermissionMode,
      updateMetadata: conditionalSteer ? (updater) => { deferredModeUpdate = updater; } : updatePermissionModeMetadata,
      nowMs: () => resolvePermissionModeUpdatedAtFromMessage(message),
    });

    if (!conditionalSteer) opts.setCurrentPermissionMode(resolvedMode.currentPermissionMode);

    const text = message.content.text;
    const didChangePermissionMode = previousPermissionMode !== resolvedMode.currentPermissionMode;
    const deliveryIdentity = resolveInFlightSteerDeliveryIdentity(session, message, deliveryInfo);
    const custody = deliveryIdentity.localId ? session.pendingInputCustody?.(deliveryIdentity.localId) : undefined;
    custody?.bindUntilTransfer(bindingOwner);
    const ownsAttempt = () => {
      if (!isCurrentBinding(session, messageBindingGeneration)) return false;
      if (!custody) return !deliveryInfo?.providerAcceptancePending || !session.pendingInputCustody;
      if (!custody.outcome && session.pendingInputCustody?.(custody.localId) === custody) return true;
      custody.dispose();
      return false;
    };
    const queueMode = {
      permissionMode: resolvedMode.queuePermissionMode,
      ...resolveAppendSystemPromptModeOverride(message.meta),
    };

    // In-flight steer is only valid when:
    // - the runtime is currently processing a turn,
    // - steering is supported,
    // - the message is not a control command like /clear or /compact,
    // - and the message either does NOT alter permission mode, or the backend exposes the
    //   `applyConfigDeltaInFlight` capability (lane Q) so it can own the mode change mid-turn.
    //   Without the capability, mode changes keep the queue path (handled by the main loop).
    const steer = opts.inFlightSteer;
    const pushToQueue = (pendingProviderAction?: PendingProviderAction) => {
      if (!ownsAttempt()) return;
      pushMessageToQueueWithSpecialCommands({
        queue: opts.queue,
        message: { text, localId: deliveryIdentity.localId },
        providerPromptMeta: message.meta,
        ...(message.createdAt === undefined ? {} : { sentAtMs: message.createdAt }),
        text,
        mode: queueMode,
        ...deliveryIdentity.queueOptions,
        ...(pendingProviderAction ? { pendingProviderAction } : {}),
      });
    };
    const pushToQueueBestEffort = (pendingProviderAction?: PendingProviderAction) => {
      try {
        pushToQueue(pendingProviderAction);
      } catch (error) {
        if (deliveryInfo?.providerAcceptancePending) {
          void blockPendingDelivery('runtime_disposed_before_delivery', 'none');
        }
        logger.infoFile('[permissionMode] Failed to queue non-interrupting provider input', {
          error, localId: deliveryIdentity.localId,
        });
      }
    };
    const blockPendingDelivery = async (
      reason: PendingQueueDeliveryBlockedReason,
      providerEffect?: 'none',
    ) => {
      if (!ownsAttempt()) return;
      await session.blockPendingMessageDelivery?.({
        localIds: deliveryIdentity.queueOptions.userMessageLocalIds,
        reason,
        ...(providerEffect ? { providerEffect } : {}),
      });
    };
    // Only a held steer lets an open claim pass keep claiming; this message is held below or not at all.
    const passWasExtendable = !passDeliveredUnheldRow;
    if (openSteerClaimPasses > 0) passDeliveredUnheldRow = true;

    if (claimedProviderAction === 'send') {
      pushToQueueBestEffort('send');
      return;
    }

    if (claimedProviderAction === 'interrupt_and_send') {
      // Steers held before the interrupt reach the turn before it is cancelled.
      steerSequence = steerSequence.then(() => sendHeldSteers(true)).then(async () => {
        if (!ownsAttempt()) return;
        try {
          if (!steer?.cancelActiveTurn) {
            throw new Error('active-turn cancellation is unavailable');
          }
          await steer.cancelActiveTurn();
          if (!isCurrentBinding(session, messageBindingGeneration)) return;
          pushToQueueBestEffort('send');
        } catch {
          if (!isCurrentBinding(session, messageBindingGeneration)) return;
          await blockPendingDelivery('provider_rejected_before_acceptance');
        }
      });
      return steerSequence;
    }

    const isClaimedSteer = claimedProviderAction === 'steer';
    const queueUnavailableSteer = async () => {
      if (conditionalSteer) {
        await blockPendingDelivery('steering_unavailable', 'none');
      } else {
        pushToQueueBestEffort(isClaimedSteer ? 'send' : undefined);
      }
    };
    const canSteerNow = () => Boolean(
      steer
      && (steer.canSteerPrompt?.() ?? (steer.supportsInFlightSteer() && steer.isTurnInFlight()))
      && !isNonSteerablePromptPayload(text)
      && steer.isLocallyAnsweredCommand?.(text) !== true
      && (!didChangePermissionMode || typeof steer.applyConfigDeltaInFlight === 'function'),
    );

    if (isClaimedSteer && !canSteerNow()) {
      steerSequence = steerSequence.then(queueUnavailableSteer);
      return steerSequence;
    }
    if (!steer || !canSteerNow()) {
      if (!isCurrentBinding(session, messageBindingGeneration)) return;
      pushToQueue();
      return;
    }

    const member: SteerMember = {
      custody,
      session,
      generation: messageBindingGeneration,
      localId: deliveryIdentity.localId,
      didChangePermissionMode,
      queuePermissionMode: resolvedMode.queuePermissionMode,
      steerOptions: deliveryIdentity.steerOptions,
      isClaimedSteer,
      commitConditionalMode: () => {
        if (!conditionalSteer) return;
        if (deferredModeUpdate) updatePermissionModeMetadata(deferredModeUpdate);
        opts.setCurrentPermissionMode(resolvedMode.currentPermissionMode);
      },
      canSteerNow,
      queueUnavailableSteer,
      pushToQueueBestEffort,
      blockPendingDelivery,
    };
    const localId = deliveryIdentity.localId;
    if (!isClaimedSteer || localId === null) {
      // Input that is not a claimed Pending row has no batch identity; it steers on its own.
      steerSequence = steerSequence.then(() => sendSteer([member], text, message.meta));
      return steerSequence;
    }

    // Every claimed steer is held. During a claim pass it waits for the pass to end, so one steer
    // carries everything the pass claimed; outside a pass it is sent at once.
    // A conditional mode is committed only at dispatch. Group subsequent claims against
    // the last held mode while that dispatch is pending.
    if (heldSteers.size() === 0 || heldPermissionMode !== resolvedMode.queuePermissionMode) steerModeEpoch += 1;
    heldPermissionMode = resolvedMode.queuePermissionMode;
    heldSteers.push(
      { text },
      { ...queueMode, modeEpoch: steerModeEpoch, generation: messageBindingGeneration },
      {
        userMessageLocalId: localId,
        providerAcceptancePending: true,
        pendingProviderAction: 'steer',
        ...(deliveryInfo?.pendingRequestedAction ? { pendingRequestedAction: deliveryInfo.pendingRequestedAction } : {}),
        ...(message.meta == null ? {} : { providerPromptMeta: message.meta }),
        ...(message.createdAt === undefined ? {} : { sentAtMs: message.createdAt }),
      },
    );
    heldSteerMembers.set(heldSteerMemberKey(messageBindingGeneration, localId), member);
    if (openSteerClaimPasses > 0) {
      passDeliveredUnheldRow = !passWasExtendable;
      return;
    }
    return scheduleHeldSteers();
  };


  const bindSession = (session: PermissionModeQueueSessionBinding) => {
    bindingGeneration += 1;
    currentSession = session;
    // Includes the batch already dequeued for asynchronous configuration or transport.
    bindingOwner[Symbol.dispose]();
    bindingOwner = new PendingInputOwner();
    heldSteers.reset();
    heldSteerMembers.clear();
    session.onUserMessage((message, deliveryInfo) => handleMessage(session, message, deliveryInfo));
  };

  bindSession(opts.session);

  return { bindSession, steerClaimPass };
}

function publishSteerBounceUnavailable(session: PermissionModeQueueSessionBinding): void {
  const updateAgentState = session.updateAgentState;
  if (typeof updateAgentState !== 'function') return;
  updateAgentStateBestEffort(
    { updateAgentState: updateAgentState.bind(session) },
    (current) => ({
      ...current,
      capabilities: {
        ...(current.capabilities && typeof current.capabilities === 'object' ? current.capabilities : {}),
        inFlightSteerAvailable: false,
        inFlightSteerUnavailableReason: 'unsafe_window',
        inFlightSteerStateAt: Date.now(),
      },
    }),
    '[permissionMode]',
    'in_flight_steer_bounce',
  );
}

type PermissionModeQueueSessionBinding = {
  pendingInputCustody?: import('@/api/session/sessionClientPort').SessionClientPort['pendingInputCustody'];
  canDispatchPendingProviderInput?: (localId: string, requireCustody?: boolean) => boolean;
  onUserMessage: (handler: (message: UserMessage, info?: SessionUserMessageDeliveryInfo) => void | Promise<void>) => void;
  updateMetadata: (updater: (current: Metadata) => Metadata) => Promise<void> | void;
  updateAgentState?: (updater: (current: AgentState) => AgentState) => Promise<void> | void;
  getCommittedUserMessageSeq?: (localId: string) => number | null;
  getMetadataSnapshot?: () => unknown;
  refreshSessionSnapshotFromServerBestEffort?: (opts?: { reason: 'connect' | 'waitForMetadataUpdate' }) => Promise<void>;
  blockPendingMessageDelivery?: (params: Readonly<{
    localIds: readonly string[] | null | undefined;
    reason: PendingQueueDeliveryBlockedReason;
    providerEffect?: 'none';
  }>) => Promise<boolean>;
  /** Every outcome or block of the carrier applies to its riders; an empty list unbinds them. */
  bindPendingBatchRiders?: (params: Readonly<{
    carrierLocalId: string;
    riderLocalIds: readonly string[];
  }>) => void;
};

/** A held steer's queue mode: its permission mode, its appended system prompt and its mode epoch. */
type HeldSteerMode = Readonly<{
  permissionMode: PermissionMode;
  appendSystemPrompt?: string | null;
  modeEpoch: number;
  /** The binding generation that held it; rows of different generations never share a batch. */
  generation: number;
}>;

/** A held steer's provider text; a batch replaces it with the rendered batch text. */
type HeldSteer = Readonly<{ text: string }>;

/** One claimed or live message on its way into the running turn, with its own fallbacks. */
type SteerMember = Readonly<{
  custody: import('@/agent/runtime/sessionInput/pendingInputCustody').PendingInputCustody | undefined;
  session: PermissionModeQueueSessionBinding;
  generation: number;
  localId: string | null;
  didChangePermissionMode: boolean;
  queuePermissionMode: PermissionMode;
  steerOptions: InFlightSteerDeliveryIdentity | undefined;
  isClaimedSteer: boolean;
  commitConditionalMode: () => void;
  canSteerNow: () => boolean;
  /** Before any provider effect: a conditional steer is blocked back to Pending, others are queued. */
  queueUnavailableSteer: () => Promise<void>;
  pushToQueueBestEffort: (pendingProviderAction?: PendingProviderAction) => void;
  blockPendingDelivery: (reason: PendingQueueDeliveryBlockedReason, providerEffect?: 'none') => Promise<void>;
}>;

function resolveInFlightSteerDeliveryIdentity(
  session: PermissionModeQueueSessionBinding,
  message: UserMessage,
  deliveryInfo?: SessionUserMessageDeliveryInfo,
): Readonly<{
  localId: string | null;
  userMessageSeq: number | null;
  queueOptions: {
    userMessageSeq: number | null;
    userMessageLocalId: string | null;
    userMessageLocalIds: readonly string[] | null;
    providerAcceptancePending?: boolean;
    pendingProviderAction?: PendingProviderAction;
    pendingRequestedAction?: import('@happier-dev/protocol').PendingRequestedActionV1;
  };
  steerOptions: InFlightSteerDeliveryIdentity | undefined;
}> {
  const localId = normalizeDeliveryLocalId(message.localId);
  const localIds = localId === null ? [] : [localId];
  const userMessageSeq = localId === null || typeof session.getCommittedUserMessageSeq !== 'function'
    ? null
    : normalizeDeliverySeq(session.getCommittedUserMessageSeq(localId));
  const userMessageSeqs = userMessageSeq === null ? [] : [userMessageSeq];
  const hasSteerIdentity = localIds.length > 0 || userMessageSeqs.length > 0;

  return {
    localId,
    userMessageSeq,
    queueOptions: {
      userMessageSeq,
      userMessageLocalId: localId,
      userMessageLocalIds: localIds.length === 0 ? null : localIds,
      ...(deliveryInfo?.providerAcceptancePending === true ? { providerAcceptancePending: true } : {}),
      ...(deliveryInfo?.pendingProviderAction ? { pendingProviderAction: deliveryInfo.pendingProviderAction } : {}),
      ...(deliveryInfo?.pendingRequestedAction ? { pendingRequestedAction: deliveryInfo.pendingRequestedAction } : {}),
    },
    steerOptions: hasSteerIdentity
      ? {
          ...(localId === null ? {} : { localId, localIds }),
          ...(userMessageSeq === null ? {} : { userMessageSeq, userMessageSeqs }),
        }
      : undefined,
  };
}

function normalizeDeliveryLocalId(value: unknown): string | null {
  return readNonBlankOpaqueIdentifier(value);
}

function normalizeDeliverySeq(value: unknown): number | null {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : null;
}
