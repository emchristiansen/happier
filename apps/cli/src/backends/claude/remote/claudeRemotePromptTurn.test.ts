import { describe, expect, it } from 'vitest';

import type { SessionTurnMutationV1 } from '@/api/session/mutations/sessionMutationTypes';
import { createSessionTurnLifecycle } from '@/agent/runtime/session/turn/lifecycle';

import { createClaudeRemotePromptTurn } from './claudeRemotePromptTurn';

function createHarness() {
    const mutations: SessionTurnMutationV1[] = [];
    let sequence = 0;
    const lifecycle = createSessionTurnLifecycle({
        sessionId: 'prompt-turn',
        createId: () => String(++sequence),
        enqueueSessionTurn: async (mutation) => { mutations.push(mutation); },
        turnStallWarnMs: 0,
    });
    const promptTurn = createClaudeRemotePromptTurn({ readLifecycle: () => lifecycle });
    const actions = () => mutations.map((mutation) => mutation.action);
    return { lifecycle, promptTurn, actions };
}

describe('createClaudeRemotePromptTurn', () => {
    it('fails the turn opened for a prompt rejected before it reached the provider', async () => {
        const { lifecycle, promptTurn, actions } = createHarness();

        await promptTurn.begin(['local-1']);
        expect(lifecycle.hasActiveTurn()).toBe(true);

        await promptTurn.settleRejectedBeforeEffect(['local-1']);

        expect(lifecycle.hasActiveTurn()).toBe(false);
        expect(actions()).toEqual(['begin', 'fail']);
        lifecycle.dispose();
    });

    it('leaves the turn to the provider once the prompt reached it', async () => {
        const { lifecycle, promptTurn, actions } = createHarness();

        await promptTurn.begin(['local-1']);
        promptTurn.observeReachedProvider(['local-1']);
        await promptTurn.settleRejectedBeforeEffect(['local-1']);

        expect(lifecycle.hasActiveTurn()).toBe(true);
        expect(actions()).toEqual(['begin']);
        lifecycle.dispose();
    });

    it('never settles a turn that was already active when the prompt arrived', async () => {
        const { lifecycle, promptTurn, actions } = createHarness();

        await lifecycle.beginTurn({ provider: 'claude' });
        await promptTurn.begin(['local-steer']);
        await promptTurn.settleRejectedBeforeEffect(['local-steer']);

        expect(lifecycle.hasActiveTurn()).toBe(true);
        expect(actions()).toEqual(['begin', 'begin']);
        lifecycle.dispose();
    });

    it('settles only the prompt whose turn it opened', async () => {
        const { lifecycle, promptTurn, actions } = createHarness();

        await promptTurn.begin(['local-1']);
        await promptTurn.settleRejectedBeforeEffect(['other-local']);
        expect(lifecycle.hasActiveTurn()).toBe(true);

        await promptTurn.settleRejectedBeforeEffect(['local-1']);
        await promptTurn.settleRejectedBeforeEffect(['local-1']);

        expect(lifecycle.hasActiveTurn()).toBe(false);
        expect(actions()).toEqual(['begin', 'fail']);
        lifecycle.dispose();
    });

    it('opens a fresh turn for the next prompt after a rejected one', async () => {
        const { lifecycle, promptTurn, actions } = createHarness();

        await promptTurn.begin(['local-1']);
        await promptTurn.settleRejectedBeforeEffect(['local-1']);
        await promptTurn.begin(['local-2']);

        expect(lifecycle.hasActiveTurn()).toBe(true);
        expect(actions()).toEqual(['begin', 'fail', 'begin']);
        lifecycle.dispose();
    });
});
