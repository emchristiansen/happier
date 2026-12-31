import type { SessionClientPort } from '@/api/session/sessionClientPort';
import type {
  SessionProviderInputRejectedBeforeEffectReason,
  SessionProviderInputOutcomeObserver,
  SessionProviderInputOutcomeProducer,
  SessionTranscriptCommitOrder,
} from '@/api/session/sessionClient';
import { readNonBlankOpaqueIdentifier } from '@/utils/opaqueIdentifiers';
import { readPendingLocalId } from '@happier-dev/protocol';
import { readClaudeActiveUnifiedTerminalHost } from '../utils/readClaudeActiveTerminalMode';

export function resolveClaudePromptDeliveryState(
  client: SessionClientPort,
  batch: Pick<import('./_types').ClaudeUnifiedPromptBatch, 'userMessageLocalIds' | 'providerAcceptancePending' | 'custody'>,
): 'accepted' | 'pending' | 'retired' {
  const ids = batch.userMessageLocalIds;
  const id = ids?.length === 1 ? ids[0] : undefined;
  if (!id) return 'pending';
  if (batch.custody?.some(claim => claim.canonical && client.pendingInputCustody?.(claim.localId) !== claim)) return 'retired';
  if (client.hasPendingProviderInputAcceptance?.(id)) return 'accepted';
  return client.canDispatchPendingProviderInput?.(id, batch.providerAcceptancePending === true) === false
    || client.hasCanonicalPendingProviderInputDelivery?.(id) === false ? 'retired' : 'pending';
}

function createClaudeUnifiedProviderInputProducer(
  isCurrentRuntimeMode?: (() => boolean) | undefined,
): SessionProviderInputOutcomeProducer {
  return Object.freeze({
    providerId: 'claude',
    mode: 'unifiedTerminal',
    matchesCurrentSession: ({ metadata }) => {
      const flavor = metadata && typeof metadata === 'object'
        ? readNonBlankOpaqueIdentifier((metadata as Record<string, unknown>).flavor)
        : null;
      return (flavor === null || flavor === 'claude')
        && (isCurrentRuntimeMode?.() ?? readClaudeActiveUnifiedTerminalHost({ metadata }) !== null);
    },
  });
}

type ProviderOutcomeBindingClient = Readonly<{
  bindProviderInputOutcomeProducer?: (
    producer: SessionProviderInputOutcomeProducer,
  ) => SessionProviderInputOutcomeObserver;
}>;

type ClaudeUnifiedProviderInputIdentity = Readonly<{
  userMessageLocalIds: readonly string[];
  appliedModelId?: string | null;
}>;

export type ClaudeUnifiedProviderInputOutcomeBridge = Readonly<{
  observeCustody: (localIds: readonly string[]) => boolean;
  observeAccepted: (input: ClaudeUnifiedProviderInputIdentity) => boolean;
  observeEffectMayHaveOccurred: (input: ClaudeUnifiedProviderInputIdentity) => boolean;
  observeRejectedBeforeEffect: (
    input: ClaudeUnifiedProviderInputIdentity & Readonly<{ reason: SessionProviderInputRejectedBeforeEffectReason }>,
  ) => boolean;
}>;

function readExactIdentity(input: ClaudeUnifiedProviderInputIdentity): Readonly<{ localId: string }> | null {
  if (input.userMessageLocalIds.length !== 1) return null;
  const localId = readPendingLocalId(input.userMessageLocalIds[0]);
  if (localId === null) return null;
  return { localId };
}

export function createClaudeUnifiedProviderInputOutcomeBridge(
  client: object,
  options?: Readonly<{
    isCurrentRuntimeMode?: (() => boolean) | undefined;
    transcriptCommitOrder?: SessionTranscriptCommitOrder;
  }>,
): ClaudeUnifiedProviderInputOutcomeBridge {
  const bindingClient = client as ProviderOutcomeBindingClient;
  const producer: SessionProviderInputOutcomeProducer = {
    providerId: 'claude',
    mode: 'unifiedTerminal',
    ...(options?.transcriptCommitOrder ? { transcriptCommitOrder: options.transcriptCommitOrder } : {}),
    matchesCurrentSession: ({ metadata }) => {
      const flavor = metadata && typeof metadata === 'object'
        ? readNonBlankOpaqueIdentifier((metadata as Record<string, unknown>).flavor)
        : null;
      return (flavor === null || flavor === 'claude')
        && (options?.isCurrentRuntimeMode?.() ?? readClaudeActiveUnifiedTerminalHost({ metadata }) !== null);
    },
  };
  const observe = bindingClient.bindProviderInputOutcomeProducer?.(Object.freeze(producer)) ?? null;
  const observeExact = (
    input: ClaudeUnifiedProviderInputIdentity,
    emit: (observer: SessionProviderInputOutcomeObserver, identity: NonNullable<ReturnType<typeof readExactIdentity>>) => void,
  ): boolean => {
    if (!observe) return false;
    const identity = readExactIdentity(input);
    if (!identity) return false;
    emit(observe, identity);
    return true;
  };

  return Object.freeze({
    observeCustody: (userMessageLocalIds) => observeExact({ userMessageLocalIds }, (observer, identity) => {
      observer({ kind: 'custody_observed', ...identity });
    }),
    observeAccepted: (input) => observeExact(input, (observer, identity) => {
      const appliedModelId = readNonBlankOpaqueIdentifier(input.appliedModelId);
      observer({
        kind: 'accepted',
        ...identity,
        ...(appliedModelId ? { appliedModelId } : {}),
      });
    }),
    observeEffectMayHaveOccurred: (input) => observeExact(input, (observer, identity) => {
      observer({ kind: 'effect_may_have_occurred', ...identity });
    }),
    observeRejectedBeforeEffect: (input) => observeExact(input, (observer, identity) => {
      observer({ kind: 'rejected_before_effect', ...identity, reason: input.reason });
    }),
  });
}
