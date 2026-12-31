import type { PendingInputCustody } from '@/agent/runtime/sessionInput/pendingInputCustody';
import type { SessionProviderInputRejectedBeforeEffectReason } from '@/api/session/sessionClient';
import type { EnhancedMode } from '../loop';
import { hasClaudeQueuedUserTurns, readClaudeResultUserMessageUuids } from './resultTurnBoundary';
import { isReplaySdkMessage } from './runtimeActivityEvidence';
import { randomUUID } from 'node:crypto';
import { readPendingLocalId } from '@happier-dev/protocol';
import type { PendingProviderAction } from '@/agent/runtime/modeMessageQueue';

export type ClaudeRemoteProviderPromptAcceptance = Readonly<{
    custody?: readonly PendingInputCustody[] | undefined;
    maxUserMessageSeq: number | null;
    userMessageLocalIds: readonly string[];
    appliedModelId?: string;
}>;

export type ClaudeRemoteProviderAcceptedPrompt<Mode = EnhancedMode> = Readonly<{
    custody?: readonly PendingInputCustody[] | undefined;
    message: string;
    mode: Mode;
    maxUserMessageSeq?: number | null;
    userMessageLocalIds?: readonly string[] | null;
    providerAcceptancePending?: boolean;
    /** Recheck the exact batch after asynchronous provider qualification. */
    canSubmit?: () => boolean;
    onSubmitted?: () => void;
    pendingProviderAction?: PendingProviderAction;
    pendingRequestedAction?: import('@happier-dev/protocol').PendingRequestedActionV1;
}>;

export type ClaudeRemoteProviderPromptAttribution = Readonly<{
    custody?: readonly PendingInputCustody[] | undefined;
    maxUserMessageSeq: number | null;
    userMessageLocalIds: readonly string[];
    providerAcceptancePending: boolean;
    pendingProviderAction?: PendingProviderAction;
    pendingRequestedAction?: import('@happier-dev/protocol').PendingRequestedActionV1;
}>;

export function readClaudeRemoteProviderPromptAttribution(
    prompt: ClaudeRemoteProviderAcceptedPrompt,
): ClaudeRemoteProviderPromptAttribution {
    return {
        ...readClaudeRemoteProviderPromptAcceptance(prompt),
        providerAcceptancePending: prompt.providerAcceptancePending === true,
        ...(prompt.pendingProviderAction ? { pendingProviderAction: prompt.pendingProviderAction } : {}),
        ...(prompt.pendingRequestedAction ? { pendingRequestedAction: prompt.pendingRequestedAction } : {}),
    };
}

export type ClaudeRemoteProviderPromptAcceptedHandler =
    (accepted: ClaudeRemoteProviderPromptAcceptance) => void | Promise<void>;

export type ClaudeRemoteProviderPromptTransportFailure =
    ClaudeRemoteProviderPromptAcceptance & (
        | Readonly<{ kind: 'rejected_before_effect'; reason?: SessionProviderInputRejectedBeforeEffectReason }>
        | Readonly<{ kind: 'effect_may_have_occurred' }>
    );

export type ClaudeRemoteProviderPromptTransportFailureHandler =
    (failure: ClaudeRemoteProviderPromptTransportFailure) => void | Promise<void>;

export function readClaudeRemoteProviderPromptAcceptance(
    prompt: ClaudeRemoteProviderAcceptedPrompt,
): ClaudeRemoteProviderPromptAcceptance {
    const localIds: string[] = [];
    const seenLocalIds = new Set<string>();
    for (const value of prompt.userMessageLocalIds ?? []) {
        const localId = readPendingLocalId(value) ?? '';
        if (!localId || seenLocalIds.has(localId)) continue;
        seenLocalIds.add(localId);
        localIds.push(localId);
    }
    return {
        maxUserMessageSeq: typeof prompt.maxUserMessageSeq === 'number' && Number.isInteger(prompt.maxUserMessageSeq)
            ? prompt.maxUserMessageSeq
            : null,
        userMessageLocalIds: localIds,
        ...(prompt.custody ? { custody: prompt.custody } : {}),
    };
}

export function confirmClaudeRemoteProviderPromptAccepted(
    handler: ClaudeRemoteProviderPromptAcceptedHandler | null | undefined,
    prompt: ClaudeRemoteProviderAcceptedPrompt,
): void {
    if (!handler) return;
    void Promise.resolve(handler(readClaudeRemoteProviderPromptAcceptance(prompt))).catch(() => {});
}

export function reportClaudeRemoteProviderPromptTransportFailure(
    handler: ClaudeRemoteProviderPromptTransportFailureHandler | null | undefined,
    prompt: ClaudeRemoteProviderAcceptedPrompt,
    kind: ClaudeRemoteProviderPromptTransportFailure['kind'],
    reason?: SessionProviderInputRejectedBeforeEffectReason,
): void {
    if (!handler) return;
    const acceptance = readClaudeRemoteProviderPromptAcceptance(prompt);
    const failure: ClaudeRemoteProviderPromptTransportFailure = kind === 'rejected_before_effect'
        ? { ...acceptance, kind, ...(reason ? { reason } : {}) }
        : { ...acceptance, kind };
    void Promise.resolve(handler(failure)).catch(() => {});
}

/** Earlier submissions remembered to recognize a late result for them (native attribution keeps 64). */
const SUBMITTED_PROMPT_UUID_MEMORY = 64;

/**
 * The ordered result consumer's single ownership decision for one inbound `result` frame.
 * `ownsForeground` is false for a replayed result, a result while a submitted prompt still awaits
 * its own result (retainForeground), and a result whose native attribution names only prompts this
 * runner submitted earlier (not the latest). Unattributed (older native producer) results and
 * results naming prompts never submitted here (provider-injected turns) keep their existing
 * queue boundary.
 */
export type ClaudeRemoteResultAdmission = Readonly<{
    replayed: boolean;
    forLatestPrompt: boolean;
    retainForeground: boolean;
    ownsForeground: boolean;
}>;

/**
 * Owns settlement for prompts claimed from Happier's durable pending queue.
 *
 * Both remote runtimes request Claude's supported --replay-user-messages acknowledgment.
 * Enqueuing input locally, reading the iterable and writing stdin cannot prove that
 * Claude accepted it. An exact main-chain user echo or an attributed result answering
 * that UUID settles Pending and permits replay-seed retirement. Result custody remains
 * separate: a delivery echo does not complete a turn. Unified TUI injection has its own
 * provider-evidence owner and deliberately does not use this tracker.
 */
export function createClaudeRemotePromptSettlementTracker(options: Readonly<{
    onAccepted?: ClaudeRemoteProviderPromptAcceptedHandler | null;
    onHostPromptSubmitted?: ((uuid: string) => void) | null;
    onTransportFailure?: ClaudeRemoteProviderPromptTransportFailureHandler | null;
}>) {
    const unresolved = new Map<ClaudeRemoteProviderAcceptedPrompt, string | null>();
    const awaitingResultUuids = new Set<string>();
    // Ingress can acknowledge later steers while the ordered consumer is still
    // flushing an earlier result. Only echoes preceding that boundary count.
    const legacyCoverage = new WeakMap<object, ReadonlyMap<string, boolean>>();
    const snapshotCoverage = () => {
        const unresolvedUuids = new Set(unresolved.values());
        return new Map([...awaitingResultUuids].map(uuid => [uuid, !unresolvedUuids.has(uuid)] as const));
    };
    let latestSubmittedUuid: string | null = null;
    // Prompts this runner submitted, most recent last (bounded like native result attribution). A
    // result naming only earlier ones answers earlier work; one naming an id never submitted here
    // (e.g. a provider-injected task-notification turn) is not evidence of a foreign result.
    const submittedUuids: string[] = [];

    const isResultForLatestSubmittedPrompt = (message: unknown): boolean =>
        latestSubmittedUuid !== null && readClaudeResultUserMessageUuids(message).includes(latestSubmittedUuid);

    const shouldRetainForegroundForResult = (message: unknown): boolean => {
        const hasQueuedUserTurns = hasClaudeQueuedUserTurns(message);
        const answeredUuids = readClaudeResultUserMessageUuids(message);
        if (answeredUuids.length === 0) {
            // The oldest outstanding submission has a legacy boundary. At a
            // drained queue, include folded prompts already echoed by Claude.
            // Never infer delivery or consume a steer submitted after the frame.
            const snapshot = message && typeof message === 'object' ? legacyCoverage.get(message) : undefined;
            const oldest = awaitingResultUuids.values().next().value;
            for (const [uuid, echoed] of snapshot ?? snapshotCoverage()) {
                const closesOldest = uuid === oldest && (!hasQueuedUserTurns || awaitingResultUuids.size > 1);
                if (closesOldest || (echoed && !hasQueuedUserTurns)) awaitingResultUuids.delete(uuid);
            }
            return hasQueuedUserTurns || awaitingResultUuids.size > 0;
        }
        if (awaitingResultUuids.size === 0) return hasQueuedUserTurns;
        for (const uuid of answeredUuids) awaitingResultUuids.delete(uuid);
        if (!hasQueuedUserTurns && latestSubmittedUuid !== null && !awaitingResultUuids.has(latestSubmittedUuid)) {
            // The latest send has its own result. Keep the existing empty-queue closeout for
            // older IDs omitted by native attribution's 64-entry limit; this is not delivery proof.
            awaitingResultUuids.clear();
        }
        return awaitingResultUuids.size > 0;
    };

    const remove = (prompt: ClaudeRemoteProviderAcceptedPrompt): boolean => unresolved.delete(prompt);
    const rejectBeforeEffect = (
        prompt: ClaudeRemoteProviderAcceptedPrompt,
        reason?: SessionProviderInputRejectedBeforeEffectReason,
    ): void => {
        if (!remove(prompt)) return;
        reportClaudeRemoteProviderPromptTransportFailure(
            options.onTransportFailure,
            prompt,
            'rejected_before_effect',
            reason,
        );
    };

    function observeProviderMessage(message: unknown): boolean;
    function observeProviderMessage(message: unknown, beforeAccept: (() => Promise<unknown>) | undefined): boolean | Promise<boolean>;
    function observeProviderMessage(message: unknown, beforeAccept?: () => Promise<unknown>): boolean | Promise<boolean> {
        if (!message || typeof message !== 'object') return false;
        const record = message as Record<string, unknown>;
        if ((record.type !== 'user' && record.type !== 'result') || record.isSynthetic === true || record.parent_tool_use_id != null) return false;
        const acknowledgedUuids = record.type === 'user' && typeof record.uuid === 'string'
            ? [record.uuid]
            : readClaudeResultUserMessageUuids(message);
        if (acknowledgedUuids.length === 0) {
            if (record.type === 'result') legacyCoverage.set(record, snapshotCoverage());
            return false;
        }
        const accepted: ClaudeRemoteProviderAcceptedPrompt[] = [];
        for (const [prompt, uuid] of unresolved) {
            if (uuid === null || !acknowledgedUuids.includes(uuid)) continue;
            unresolved.delete(prompt);
            accepted.push(prompt);
        }
        if (accepted.length === 0) return false;
        const publishAcceptance = () => {
            for (const prompt of accepted) confirmClaudeRemoteProviderPromptAccepted(options.onAccepted, prompt);
            // Callers suppress acknowledged user echoes, but still publish result output.
            return record.type === 'user';
        };
        return beforeAccept ? beforeAccept().then(publishAcceptance) : publishAcceptance();
    }

    return {
        track(prompt: ClaudeRemoteProviderAcceptedPrompt): void {
            unresolved.set(prompt, null);
        },
        replaceUnsubmitted(prompt: ClaudeRemoteProviderAcceptedPrompt, next: ClaudeRemoteProviderAcceptedPrompt | null): void {
            if (next === prompt) return;
            if (remove(prompt) && next) unresolved.set(next, null);
        },
        submit(prompt: ClaudeRemoteProviderAcceptedPrompt): string | null {
            if (!unresolved.has(prompt)) throw new Error('Cannot submit an untracked Claude prompt');
            if (prompt.canSubmit?.() === false) {
                // The owner has already retired or released this input. Teardown must
                // not manufacture a second transport outcome for it.
                remove(prompt);
                return null;
            }
            const uuid = randomUUID();
            if (options.onHostPromptSubmitted && readClaudeRemoteProviderPromptAcceptance(prompt).userMessageLocalIds.length > 0) {
                options.onHostPromptSubmitted(uuid);
            }
            unresolved.set(prompt, uuid);
            prompt.onSubmitted?.();
            awaitingResultUuids.add(uuid);
            latestSubmittedUuid = uuid;
            submittedUuids.push(uuid);
            if (submittedUuids.length > SUBMITTED_PROMPT_UUID_MEMORY) submittedUuids.shift();
            return uuid;
        },
        observeProviderMessage,
        /**
         * Whether the result names (in its native attribution) the latest prompt this tracker
         * submitted: the only proof that it is that prompt's own result rather than an older or
         * unattributed one. Read-only; call before shouldRetainForegroundForResult.
         */
        isResultForLatestSubmittedPrompt,
        /** Called once by the ordered result consumer, separately from raw delivery observation. */
        shouldRetainForegroundForResult,
        /**
         * Called exactly once per inbound `result` frame by the ordered consumer, BEFORE any
         * failure/recovery effect (usage, auth, result failure, completion) may act on it. A replayed
         * result is decided without touching settlement state; otherwise the retain decision is
         * taken here, once, and the caller must reuse this admission rather than ask again.
         */
        /** The prompt a request issued now (an interrupt) targets: the latest submission, if any. */
        latestSubmittedPromptUuid(): string | null {
            return latestSubmittedUuid;
        },
        /**
         * How a result relates to one submitted prompt. `earlier` only when every prompt it answers
         * was submitted here before that prompt; `later` when it answers a prompt submitted after it
         * (or the prompt has left the bounded memory); otherwise `answers`, which includes the prompt
         * itself, unattributed results and ids never submitted here (provider-injected turns).
         */
        relateResultToPrompt(message: unknown, promptUuid: string | null): 'answers' | 'earlier' | 'later' {
            const answeredUuids = readClaudeResultUserMessageUuids(message);
            if (promptUuid === null || answeredUuids.length === 0 || answeredUuids.includes(promptUuid)) return 'answers';
            if (answeredUuids.some((uuid) => !submittedUuids.includes(uuid))) return 'answers';
            const promptIndex = submittedUuids.indexOf(promptUuid);
            if (promptIndex < 0) return 'later';
            return answeredUuids.some((uuid) => submittedUuids.indexOf(uuid) > promptIndex) ? 'later' : 'earlier';
        },
        admitResult(message: unknown): ClaudeRemoteResultAdmission {
            if (isReplaySdkMessage(message)) {
                return { replayed: true, forLatestPrompt: false, retainForeground: false, ownsForeground: false };
            }
            const forLatestPrompt = isResultForLatestSubmittedPrompt(message);
            const answeredUuids = readClaudeResultUserMessageUuids(message);
            // Earlier work: every prompt it answers was submitted here before, none is the latest.
            const answersOnlyEarlierSubmissions = answeredUuids.length > 0
                && !forLatestPrompt
                && answeredUuids.every((uuid) => submittedUuids.includes(uuid));
            const retainForeground = shouldRetainForegroundForResult(message);
            return {
                replayed: false,
                forLatestPrompt,
                retainForeground,
                ownsForeground: !retainForeground && !answersOnlyEarlierSubmissions,
            };
        },
        /** Commands handled locally have no provider transport to acknowledge. */
        accept(prompt: ClaudeRemoteProviderAcceptedPrompt): void {
            if (!remove(prompt)) return;
            confirmClaudeRemoteProviderPromptAccepted(options.onAccepted, prompt);
        },
        rejectBeforeEffect,
        settleUnresolved(): void {
            for (const [prompt, uuid] of unresolved) {
                unresolved.delete(prompt);
                reportClaudeRemoteProviderPromptTransportFailure(
                    options.onTransportFailure,
                    prompt,
                    uuid === null ? 'rejected_before_effect' : 'effect_may_have_occurred',
                );
            }
        },
    };
}
export type ClaudeRemoteProviderInput = ClaudeRemoteProviderAcceptedPrompt & Readonly<{
    /** A promoted idle send can wake the pump but cannot interrupt subsequent work. */
    pendingIdleRecovery?: boolean;
    prepareForProvider?: (signal: AbortSignal) => Promise<() => Promise<ClaudeRemoteProviderAcceptedPrompt | null>>;
}>;
