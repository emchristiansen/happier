import { ResolvedMentionContextTooLargeError } from './prompt/resolveProviderPromptForDispatch';

export class ProviderPromptSubmissionUnconfirmedError extends Error {
  constructor(cause?: unknown) {
    super('Provider prompt submission was unconfirmed', { cause });
    this.name = 'ProviderPromptSubmissionUnconfirmedError';
  }
}

export type ProviderPromptSubmissionRejectedBeforeEffectReason =
  | 'payload_too_large'
  | 'runtime_disposed_before_delivery'
  | 'provider_rejected_before_acceptance'
  | 'provider_unavailable_before_acceptance';

export class ProviderPromptSubmissionRejectedBeforeEffectError extends Error {
  readonly reason: ProviderPromptSubmissionRejectedBeforeEffectReason;
  override readonly cause: unknown;

  constructor(
    reason: ProviderPromptSubmissionRejectedBeforeEffectReason,
    cause: unknown,
  ) {
    super(cause instanceof Error ? cause.message : String(cause));
    this.name = 'ProviderPromptSubmissionRejectedBeforeEffectError';
    this.reason = reason;
    this.cause = cause;
  }
}

export function resolveProviderPromptFailureDeliveryReason(
  error: unknown,
  didAttemptProviderSend: boolean,
): 'ambiguous_terminal_delivery' | ProviderPromptSubmissionRejectedBeforeEffectReason {
  if (error instanceof ResolvedMentionContextTooLargeError) return 'payload_too_large';
  if (error instanceof ProviderPromptSubmissionRejectedBeforeEffectError) {
    return error.reason;
  }
  if (error instanceof ProviderPromptSubmissionUnconfirmedError) {
    return 'ambiguous_terminal_delivery';
  }
  return didAttemptProviderSend
    ? 'ambiguous_terminal_delivery'
    : 'runtime_disposed_before_delivery';
}

export type ProviderPromptSubmissionCallbacks =
  | Readonly<{
      onProviderPromptAccepted?: () => void;
      onProviderPromptHandedOff?: () => void;
      onProviderPromptSubmitted?: never;
    }>
  | Readonly<{
      onProviderPromptSubmitted: () => Promise<void>;
      onProviderPromptAccepted?: never;
      onProviderPromptHandedOff?: never;
    }>;

export type ProviderPromptWithMeta = Readonly<{
  text: string;
  localId?: string | null;
  meta?: Record<string, unknown>;
}> & ProviderPromptSubmissionCallbacks;

export type ProviderPromptTurnOwner = 'host' | 'provider';

/** Final output captured by the turn owner, independent of subsequent provider activity. */
export type ProviderTurnCompletionResult = Readonly<{
  assistantText: string | null;
}>;

/** A steer can return at transport custody. Capture the original observer before awaiting the RPC. */
export function steerSubmissionCallbacks(
  observe: import('@/api/session/sessionClient').SessionProviderInputOutcomeObserver | null,
  localIds: readonly string[],
  accepted?: (() => void) | null,
  rejected?: (() => void) | null,
) {
  const localId = localIds.length === 1 ? localIds[0] : null;
  return {
    onProviderPromptAccepted() {
      if (localId) observe?.({ kind: 'accepted', localId });
      accepted?.();
    },
    onProviderPromptRejected() {
      if (rejected) return rejected();
      if (localId) observe?.({ kind: 'rejected_before_effect', localId, reason: 'steering_unavailable' });
    },
    onProviderPromptUnconfirmed() {
      if (localId) observe?.({ kind: 'effect_may_have_occurred', localId });
    },
  };
}
