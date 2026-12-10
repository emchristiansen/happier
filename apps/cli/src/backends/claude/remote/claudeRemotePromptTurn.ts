import type { SessionTurnLifecycle } from '@/agent/runtime/session/turn/types';

type PromptTurnLifecycle = Pick<SessionTurnLifecycle, 'beginTurn' | 'failTurn' | 'hasActiveTurn'>;

/**
 * The remote Claude launcher opens the canonical turn when it hands a queued prompt to the
 * provider runner, before the runner has checked its runtime settings or written the prompt to
 * Claude. A prompt the runner then rejects before any provider effect (a runtime-settings or
 * effort-pin failure, a provider that cannot start) never reaches Claude, so no result, interrupt
 * or thinking release will ever end that turn. Left open, the session keeps reporting an active
 * foreground turn and the server defers every later queued message as
 * `waiting_for_foreground_turn`, forever.
 *
 * This owner remembers the turn the launcher opened for one prompt and fails exactly that turn
 * when that prompt is rejected before effect. A turn that was already active when the prompt
 * arrived (a steer, or a provider-started turn) is never settled here: its provider still owns it.
 */
export function createClaudeRemotePromptTurn(params: Readonly<{
    readLifecycle: () => PromptTurnLifecycle | undefined;
}>) {
    // The turn this owner opened for a prompt that has not reached the provider, with that
    // prompt's pending-input ids. Null once the prompt is accepted, rejected or superseded.
    let unsentPromptTurn: Readonly<{ localIds: ReadonlySet<string> }> | null = null;

    const matchesUnsentPrompt = (localIds: readonly string[]): boolean =>
        unsentPromptTurn !== null && localIds.some((localId) => unsentPromptTurn!.localIds.has(localId));

    return Object.freeze({
        /** Opens (or joins) the canonical turn for a prompt carrying these pending-input ids. */
        async begin(localIds: readonly string[]): Promise<void> {
            const lifecycle = params.readLifecycle();
            unsentPromptTurn = null;
            if (!lifecycle) return;
            // Recorded before the begin write settles: the turn is active locally even when that
            // write fails, and it still needs ending if the prompt never reaches the provider.
            if (!lifecycle.hasActiveTurn() && localIds.length > 0) {
                unsentPromptTurn = { localIds: new Set(localIds) };
            }
            await lifecycle.beginTurn({ provider: 'claude' });
        },

        /**
         * The prompt reached the provider (accepted, or written with an uncertain outcome): its turn
         * now ends through the provider's own result, interrupt or exit, never through this owner.
         */
        observeReachedProvider(localIds: readonly string[]): void {
            if (matchesUnsentPrompt(localIds)) unsentPromptTurn = null;
        },

        /** The prompt was rejected before any provider effect: fail the turn opened for it. */
        async settleRejectedBeforeEffect(localIds: readonly string[]): Promise<void> {
            if (!matchesUnsentPrompt(localIds)) return;
            unsentPromptTurn = null;
            const lifecycle = params.readLifecycle();
            if (!lifecycle?.hasActiveTurn()) return;
            await lifecycle.failTurn({ provider: 'claude' });
        },
    });
}

export type ClaudeRemotePromptTurn = ReturnType<typeof createClaudeRemotePromptTurn>;
