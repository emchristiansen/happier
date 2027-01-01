import { PushableAsyncIterable } from '@/utils/PushableAsyncIterable';
import { createDeferred } from '@/testkit/async/deferred';
import { describe, expect, it, vi } from 'vitest';
import type { SDKUserMessage } from '@anthropic-ai/claude-agent-sdk';

import { createSessionProviderInputConsumer } from '@/agent/runtime/sessionInput/SessionProviderInputConsumer';
import { MessageQueue2 } from '@/agent/runtime/modeMessageQueue';
import { createSessionTurnLifecycle } from '@/agent/runtime/session/turn/lifecycle';
import type { SessionClientPort } from '@/api/session/sessionClientPort';
import { recordTurnLifecycleProviderActivity, type TurnLifecycleProviderActivityAdmission } from '@/daemon/connectedServices/recovery/providerActivityProofRecorder';
import { applyTrackedSessionTurnLifecycle } from '@/daemon/sessions/applyTrackedSessionTurnLifecycle';
import type { TrackedSession } from '@/daemon/types';

import type { EnhancedMode } from '../loop';
import { createClaudeSdkPendingInputControl } from '../createClaudePendingAwareInputConsumer';
import { Session } from '../session';
import { claudeRemoteAgentSdk } from './claudeRemoteAgentSdk';
import { makeMode } from './claudeRemoteAgentSdk.testkit';
import { surfaceClaudeAgentSdkResultFailure } from './surfaceClaudeAgentSdkResultFailure';

type CreateQuery = NonNullable<Parameters<typeof claudeRemoteAgentSdk>[0]['createQuery']>;
type LifecycleEvent = 'prompt_or_steer' | 'task_started' | 'assistant_message_end' | 'turn_cancelled';

/**
 * Real composed path: Agent SDK result -> claudeRemoteAgentSdk -> Session task markers ->
 * SessionTurnLifecycle -> daemon applyTrackedSessionTurnLifecycle -> provider-activity admission.
 * Only the session transport and the daemon's marker-file write are stubbed.
 */
function createComposedHarness() {
    const sessionId = 'happier-session';
    const terminals: Array<Readonly<{ turnId?: string; terminalStatus?: string }>> = [];
    const admissions: Array<Readonly<{ event: LifecycleEvent; terminalStatus?: string; turnId?: string; admission: TurnLifecycleProviderActivityAdmission }>> = [];
    const proofs: unknown[] = [];
    const tracked = { startedBy: 'daemon', happySessionId: sessionId, pid: 4242 } as TrackedSession;
    let daemonChain: Promise<void> = Promise.resolve();
    const lifecycle = createSessionTurnLifecycle({
        sessionId,
        enqueueSessionTurn: async () => {},
        onTurnLifecycleEvent: (event, terminalStatus, turnId) => {
            if (event === 'assistant_message_end') terminals.push({ turnId, terminalStatus });
            daemonChain = daemonChain.then(async () => {
                const turnLifecycle = await applyTrackedSessionTurnLifecycle({
                    trackedSessions: [tracked], sessionId, event,
                    ...(turnId ? { turnId } : {}),
                    updateSessionMarkerActiveTurn: async () => true,
                });
                const admission = await recordTurnLifecycleProviderActivity({
                    sessionId, event,
                    ...(terminalStatus ? { terminalStatus } : {}),
                    turnLifecycle,
                    resolveRecoveryIdentities: () => [],
                    record: async (input) => { proofs.push(input); },
                });
                admissions.push({ event, terminalStatus, turnId, admission });
            });
        },
    });
    const client = {
        sessionId,
        sessionTurnLifecycle: lifecycle,
        rpcHandlerManager: { registerHandler: vi.fn(), invokeLocal: vi.fn(async () => ({})) },
        sendSessionEvent: vi.fn(),
        sendClaudeSessionMessage: vi.fn(),
        // Same marker routing as ApiSessionClient.sendAgentMessage.
        sendAgentMessage: vi.fn((provider, body) => {
            void lifecycle.observeAcpLifecycleMarker({ provider, body }).pendingWrite;
        }),
        sendAgentMessageCommitted: vi.fn(async () => {}),
        keepAlive: vi.fn(),
        getMetadataSnapshot: () => null,
        waitForMetadataUpdate: vi.fn(async () => false),
        waitForProviderInputAdmission: async (signal: AbortSignal) => !signal.aborted,
        waitForPendingEligibilityUpdate: vi.fn(async () => false),
        popPendingMessage: vi.fn(async () => false),
        peekActionablePendingMessageQueueV2Count: vi.fn(async () => 0),
        discardPendingMessageQueueV2All: vi.fn(async () => 0),
        discardCommittedMessageLocalIds: vi.fn(async () => 0),
        updateMetadata: vi.fn(),
        updateAgentStateRequestSettlement: vi.fn(async () => {}),
        updateAgentState: vi.fn(),
        sendSessionDeath: vi.fn(),
        flush: vi.fn(async () => {}),
        close: vi.fn(async () => {}),
        on: vi.fn(),
        off: vi.fn(),
    } as unknown as SessionClientPort;
    const session = new Session({
        client, path: '/tmp', logPath: '/tmp/log', sessionId: null,
        messageQueue: new MessageQueue2<EnhancedMode>(() => 'mode'),
        onModeChange: () => {}, hookSettingsPath: '/tmp/hooks.json',
    });
    const onResultBoundCompletion = vi.fn();
    return {
        lifecycle, terminals, admissions, proofs, tracked, onResultBoundCompletion,
        settleDaemon: async () => { await daemonChain; },
        runnerCallbacks: {
            onThinkingChange: session.onThinkingChange,
            onResultBoundCompletion,
            onResultFailure: async (failure: string, kind?: 'provider_api_error' | 'execution_error') => {
                await surfaceClaudeAgentSdkResultFailure({ session: client as never, failure, kind });
            },
        },
    };
}

function startRunner(params: Readonly<{
    harness: ReturnType<typeof createComposedHarness>;
    createQuery: CreateQuery;
    prompts: readonly string[];
    inputFinished: Promise<void>;
}>) {
    const prompts = [...params.prompts];
    const allowNext: Array<() => void> = [];
    const gates = prompts.map((_, index) => index === 0 ? Promise.resolve() : new Promise<void>((resolve) => { allowNext.push(resolve); }));
    let index = 0;
    const runner = claudeRemoteAgentSdk({
        sessionId: null, transcriptPath: null, path: '/tmp', claudeArgs: [], claudeExecutablePath: '/tmp/claude',
        canCallTool: async () => ({ behavior: 'allow', updatedInput: {} }), isAborted: () => false,
        nextMessage: async () => {
            const current = index++;
            const prompt = prompts[current];
            if (prompt === undefined) {
                await params.inputFinished;
                return null;
            }
            await Promise.race([gates[current], params.inputFinished]);
            return { message: prompt, mode: makeMode({ claudeRemoteAgentSdkEnabled: true }) };
        },
        onReady: () => {}, onSessionFound: () => {}, onMessage: () => {},
        createQuery: params.createQuery,
        ...params.harness.runnerCallbacks,
    } as Parameters<typeof claudeRemoteAgentSdk>[0]);
    return { runner, releaseNextPrompt: () => allowNext.shift()?.() };
}

const apiError429 = {
    type: 'result', subtype: 'success', is_error: true, api_error_status: 429,
    session_id: 'owned-session', result: "You've hit your limit", num_turns: 1,
} as const;

describe('claudeRemoteAgentSdk result turn ownership (composed through daemon admission)', () => {
    it('leaves a newer turn untouched by stale results of an earlier turn and admits only its own genuine result', async () => {
        const harness = createComposedHarness();
        let finishInput!: () => void;
        const inputFinished = new Promise<void>((resolve) => { finishInput = resolve; });
        let releaseStale!: () => void;
        const staleReady = new Promise<void>((resolve) => { releaseStale = resolve; });
        let releaseGenuine!: () => void;
        const genuineReady = new Promise<void>((resolve) => { releaseGenuine = resolve; });
        let reachedSecondPrompt = false;
        let reachedStaleEnd = false;
        const createQuery = (({ prompt }: Parameters<CreateQuery>[0]) => ({
            async *[Symbol.asyncIterator]() {
                const input = (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]();
                const first = await input.next();
                if (first.done) throw new Error('Expected first prompt');
                yield { type: 'system', subtype: 'init', session_id: 'owned-session' };
                yield { type: 'result', subtype: 'success', session_id: 'owned-session', result: 'A done', user_message_uuid: first.value.uuid };
                const second = await Promise.race([input.next(), inputFinished.then(() => null)]);
                if (!second || second.done) return;
                reachedSecondPrompt = true;
                await staleReady;
                // Resume replay of A's API-error result, and a late result attributed to A.
                yield { ...apiError429, isReplay: true };
                // A replayed SUCCESS naming B's prompt is still a replay: not B's own result.
                yield { type: 'result', subtype: 'success', session_id: 'owned-session', result: 'replayed', isReplay: true, user_message_uuid: second.value.uuid };
                yield { ...apiError429, user_message_uuid: first.value.uuid };
                yield { type: 'result', subtype: 'success', session_id: 'owned-session', result: 'late A', user_message_uuid: first.value.uuid };
                reachedStaleEnd = true;
                await genuineReady;
                yield { type: 'result', subtype: 'success', session_id: 'owned-session', result: 'B done', user_message_uuid: second.value.uuid };
                await inputFinished;
            },
            close() { finishInput(); },
        })) as unknown as CreateQuery;
        const { runner, releaseNextPrompt } = startRunner({ harness, createQuery, prompts: ['A', 'B'], inputFinished });
        void runner.catch(() => {});
        try {
            await vi.waitFor(async () => {
                await harness.settleDaemon();
                expect(harness.terminals).toHaveLength(1);
            });
            const turnA = harness.terminals[0]!;
            expect(turnA.terminalStatus).toBe('completed');
            expect(harness.onResultBoundCompletion).toHaveBeenCalledTimes(1);
            releaseNextPrompt();
            await vi.waitFor(() => { expect(reachedSecondPrompt).toBe(true); expect(harness.lifecycle.hasActiveTurn()).toBe(true); });
            const turnB = harness.lifecycle.getActiveTurnId();
            expect(turnB).not.toBe(turnA.turnId);
            const proofsBeforeStale = harness.proofs.length;

            releaseStale();
            await vi.waitFor(() => { expect(reachedStaleEnd).toBe(true); });
            await new Promise((resolve) => setTimeout(resolve, 20));
            await harness.settleDaemon();
            // (a) A's stale results neither complete nor fail B, and prove nothing.
            expect(harness.lifecycle.getActiveTurnId()).toBe(turnB);
            expect(harness.terminals).toHaveLength(1);
            expect(harness.proofs).toHaveLength(proofsBeforeStale);
            // Replayed and older-prompt results never mark a result-bound completion.
            expect(harness.onResultBoundCompletion).toHaveBeenCalledTimes(1);

            releaseGenuine();
            await vi.waitFor(async () => {
                await harness.settleDaemon();
                expect(harness.terminals).toHaveLength(2);
            });
            // (b) B's own genuine result completes B and is admitted as exact-turn provider activity.
            expect(harness.terminals[1]).toEqual({ turnId: turnB, terminalStatus: 'completed' });
            expect(harness.admissions.at(-1)?.admission).toEqual({ admitted: true, turnOwnership: 'exact_turn' });
            expect(harness.proofs).toHaveLength(proofsBeforeStale + 1);
            expect(harness.onResultBoundCompletion).toHaveBeenCalledTimes(2);
        } finally {
            releaseNextPrompt(); releaseStale(); releaseGenuine(); finishInput();
            await runner.catch(() => {});
        }
    });

    it('fails the active turn for its own API-error result without admitting provider activity', async () => {
        const harness = createComposedHarness();
        let finishInput!: () => void;
        const inputFinished = new Promise<void>((resolve) => { finishInput = resolve; });
        const createQuery = (({ prompt }: Parameters<CreateQuery>[0]) => ({
            async *[Symbol.asyncIterator]() {
                const first = await (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]().next();
                if (first.done) throw new Error('Expected prompt');
                yield { type: 'system', subtype: 'init', session_id: 'owned-session' };
                yield { ...apiError429, user_message_uuid: first.value.uuid };
                await inputFinished;
            },
            close() { finishInput(); },
        })) as unknown as CreateQuery;
        const { runner } = startRunner({ harness, createQuery, prompts: ['A'], inputFinished });
        void runner.catch(() => {});
        try {
            await vi.waitFor(async () => {
                await harness.settleDaemon();
                expect(harness.terminals).toHaveLength(1);
            });
            // (c)
            expect(harness.terminals[0]?.terminalStatus).toBe('failed');
            expect(harness.lifecycle.hasActiveTurn()).toBe(false);
            expect(harness.proofs).toHaveLength(0);
            expect(harness.onResultBoundCompletion).not.toHaveBeenCalled();
        } finally {
            finishInput();
            await runner.catch(() => {});
        }
    });

    it.each(['error_max_turns', 'error_during_execution'] as const)('never publishes a completed terminal before a %s failure', async (subtype) => {
        const harness = createComposedHarness();
        let finishInput!: () => void;
        const inputFinished = new Promise<void>((resolve) => { finishInput = resolve; });
        const createQuery = (({ prompt }: Parameters<CreateQuery>[0]) => ({
            async *[Symbol.asyncIterator]() {
                const first = await (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]().next();
                if (first.done) throw new Error('Expected prompt');
                yield { type: 'system', subtype: 'init', session_id: 'owned-session' };
                yield {
                    type: 'result', subtype, is_error: true, session_id: 'owned-session',
                    errors: ['provider failed'], user_message_uuid: first.value.uuid,
                };
                await inputFinished;
            },
            close() { finishInput(); },
        })) as unknown as CreateQuery;
        const { runner } = startRunner({ harness, createQuery, prompts: ['A'], inputFinished });
        await expect(runner).rejects.toThrow(subtype);
        await harness.settleDaemon();
        // (d)
        expect(harness.terminals.map((terminal) => terminal.terminalStatus)).toEqual(['failed']);
        expect(harness.proofs).toHaveLength(0);
        expect(harness.onResultBoundCompletion).not.toHaveBeenCalled();
        finishInput();
    });

    it('completes on an unattributed (older-producer) result without marking it result-bound', async () => {
        const harness = createComposedHarness();
        let finishInput!: () => void;
        const inputFinished = new Promise<void>((resolve) => { finishInput = resolve; });
        const createQuery = (({ prompt }: Parameters<CreateQuery>[0]) => ({
            async *[Symbol.asyncIterator]() {
                const first = await (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]().next();
                if (first.done) throw new Error('Expected prompt');
                yield { type: 'system', subtype: 'init', session_id: 'owned-session' };
                yield { type: 'result', subtype: 'success', session_id: 'owned-session', result: 'no attribution' };
                await inputFinished;
            },
            close() { finishInput(); },
        })) as unknown as CreateQuery;
        const { runner } = startRunner({ harness, createQuery, prompts: ['A'], inputFinished });
        void runner.catch(() => {});
        try {
            await vi.waitFor(async () => {
                await harness.settleDaemon();
                expect(harness.terminals).toHaveLength(1);
            });
            // Disclosed fallback: the turn still completes, but it is never qualified as result-bound work.
            expect(harness.terminals[0]?.terminalStatus).toBe('completed');
            expect(harness.onResultBoundCompletion).not.toHaveBeenCalled();
        } finally {
            finishInput();
            await runner.catch(() => {});
        }
    });
});

function createInputQueue(bindPendingBatchRiders?: () => void) {
    const queue = new MessageQueue2<EnhancedMode>(() => 'mode');
    const consumer = createSessionProviderInputConsumer({
        messageQueue: queue,
        session: {
            ...(bindPendingBatchRiders ? { bindPendingBatchRiders } : {}),
            waitForProviderInputAdmission: async signal => !signal.aborted,
            waitForPendingEligibilityUpdate: signal => new Promise<boolean>(resolve => {
                signal?.addEventListener('abort', () => resolve(false), { once: true });
            }),
            materializeNextPendingMessageSafely: async () => ({ type: 'no_pending' }),
        },
    });
    return { queue, consumer };
}

const readResult = { type: 'user', session_id: 'native', parent_tool_use_id: null,
    message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'read', content: 'ok' }] } };

// Keep consuming SDK input while the provider emits results. In particular, a duplicate
// submitted by the next idle selector must be visible even after the expected echoes.
function watchPrompts(input: AsyncIterator<SDKUserMessage>, stop: Promise<void>, received: unknown[]) {
    const pending = new PushableAsyncIterable<SDKUserMessage>();
    void (async () => {
        for (;;) {
            const step = await Promise.race([input.next(), stop]);
            if (!step || step.done) break;
            received.push(step.value.message.content);
            pending.push(step.value);
        }
        pending.end();
    })().catch(error => pending.setError(error));
    return async () => {
        const step = await pending.next();
        return step.done ? null : step.value;
    };
}

describe('queued input after the main Claude result', () => {
    it.each(['tool turn', 'delayed earlier result', 'background agent', 'folded steer'])('releases ordinary input after %s', async (scenario) => {
        const harness = createComposedHarness();
        const session_id = 'native';
        const root = { session_id, parent_tool_use_id: null };
        const start = { ...root, type: 'stream_event', event: { type: 'message_start', message: { role: 'assistant', content: [] } } };
        const result = { ...root, type: 'result', subtype: 'success', stop_reason: 'end_turn', queued_turn_count: 0 };
        const controller = new AbortController();
        const ready = vi.fn();
        const delivered: unknown[] = [];
        const accepted: string[] = [];
        const boundary = createDeferred<void>();
        const resume = createDeferred<void>();
        let reads = 0;
        const { queue, consumer } = createInputQueue();
        const stop = createDeferred<void>();
        // Only the SDK transport is scripted. Keep the query open so teardown cannot release the turn.
        const createQuery = (({ prompt }: Parameters<CreateQuery>[0]) => ({
            async *[Symbol.asyncIterator]() {
                const input = (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]();
                const first = await input.next();
                yield { type: 'system', subtype: 'init', session_id };
                if (scenario === 'background agent') yield { type: 'system', subtype: 'task_started', task_id: 'child', session_id };
                const latest = scenario === 'background agent' ? first : await input.next();
                if (first.done || latest.done) throw new Error('missing prompt');
                const read = watchPrompts(input, stop.promise, delivered);
                if (scenario === 'folded steer') {
                    yield first.value;
                    yield latest.value;
                    yield result;
                } else if (scenario !== 'background agent') {
                    // An unattributed boundary reaches the ordered loop after a steer was submitted.
                    yield result;
                    yield { type: 'system', subtype: 'status', session_id, status: null };
                    await resume.promise;
                    yield start;
                    if (scenario === 'tool turn') {
                        yield readTool;
                        yield readResult;
                    }
                }
                if (scenario !== 'folded steer') yield { ...result, user_message_uuid: latest.value.uuid };
                if (scenario === 'background agent') {
                    yield { ...start, parent_tool_use_id: 'child' };
                    yield { ...start, isSidechain: true };
                    yield { ...root, isSidechain: true, type: 'assistant', message: { role: 'assistant', content: [{ type: 'tool_use', id: 'child-tool', name: 'Read', input: {} }] } };
                }
                const next = await read();
                if (!next) return;
                yield next;
                yield { ...result, user_message_uuid: next.uuid };
                await stop.promise;
            },
            close() {},
        })) as unknown as CreateQuery;
        const runner = claudeRemoteAgentSdk({
            sessionId: null, transcriptPath: null, path: '/tmp', claudeExecutablePath: '/tmp/claude',
            signal: controller.signal, createQuery, ...harness.runnerCallbacks,
            canCallTool: async () => ({ behavior: 'allow', updatedInput: {} }), isAborted: () => false,
            onSessionFound() {}, onReady: ready,
            onPromptAcceptedByProvider: prompt => { accepted.push(...prompt.userMessageLocalIds); },
            onMessage(message) {
                if (message.type === 'system' && String(message.subtype) === 'status') {
                    boundary.resolve();
                }
            },
            nextMessage: async (selection) => {
                if (++reads === 1) return { message: 'initial', mode: makeMode(), userMessageLocalIds: ['A'] };
                if (reads === 2 && scenario !== 'background agent') return { message: 'follow-up', mode: makeMode(), userMessageLocalIds: ['B'], pendingProviderAction: 'steer' };
                if (reads === (scenario === 'background agent' ? 2 : 3)) {
                    queue.pushClaimed('ordinary', makeMode(), {
                        userMessageLocalId: 'ordinary', providerAcceptancePending: true, pendingProviderAction: 'send',
                        pendingRequestedAction: { v: 1, kind: 'enqueue' },
                    });
                }
                return consumer.waitForNextInput({ abortSignal: controller.signal, ...(selection ? { selection } : {}) });
            },
        });
        try {
            if (scenario !== 'background agent' && scenario !== 'folded steer') {
                await boundary.promise;
                expect(ready).not.toHaveBeenCalled();
                expect(queue.claimedRowLocalIds()).toEqual(['ordinary']);
                resume.resolve();
            }
            await vi.waitFor(() => expect(ready).toHaveBeenCalledTimes(2));
            expect(delivered).toEqual([[{ type: 'text', text: 'ordinary' }]]);
            expect(accepted).toEqual(scenario === 'folded steer' ? ['A', 'B', 'ordinary']
                : scenario === 'background agent' ? ['A', 'ordinary'] : ['B', 'ordinary']);
        } finally {
            resume.resolve();
            controller.abort();
            stop.resolve();
            await runner;
        }
    });
});

it('feeds both conditional sends claimed at idle into a live SDK turn before its result', async () => {
    const { queue, consumer } = createInputQueue();
    const controller = new AbortController();
    const stop = createDeferred<void>();
    const accepted: string[] = [];
    const received: unknown[] = [];
    const complete = createDeferred<void>();
    const ready = vi.fn();
    const mode = makeMode();
    let initial = true;
    // A new root turn won the race with the claim response. Only the external SDK is scripted.
    const createQuery = (({ prompt }: Parameters<CreateQuery>[0]) => ({
        async *[Symbol.asyncIterator]() {
            const input = (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]();
            await input.next();
            for (const id of ['first', 'second']) {
                queue.pushClaimed(id, mode, {
                    userMessageLocalId: id, providerAcceptancePending: true, pendingProviderAction: 'send',
                    pendingRequestedAction: { v: 1, kind: 'steer_if_active' },
                });
            }
            const read = watchPrompts(input, stop.promise, received);
            const ids: string[] = [];
            for (let i = 0; i < 2; i++) {
                const step = await read();
                if (!step) return;
                if (!step.uuid) throw new Error('missing submitted prompt UUID');
                ids.push(step.uuid);
                yield step;
            }
            await complete.promise;
            yield { ...terminal, user_message_uuids: ids };
            await stop.promise;
        },
        close() {},
    })) as unknown as CreateQuery;
    const runner = claudeRemoteAgentSdk({
        sessionId: null, transcriptPath: null, path: '/tmp', claudeExecutablePath: '/tmp/claude',
        signal: controller.signal, createQuery, onReady: ready, onMessage() {}, onSessionFound() {},
        canCallTool: async () => ({ behavior: 'allow', updatedInput: {} }), isAborted: () => false,
        onPromptAcceptedByProvider: prompt => { accepted.push(...prompt.userMessageLocalIds); },
        nextMessage: async selection => {
            if (initial) { initial = false; return { message: 'initial', mode }; }
            return consumer.waitForNextInput({ abortSignal: controller.signal, ...(selection ? { selection } : {}) });
        },
    });
    try {
        await vi.waitFor(() => expect(accepted).toEqual(['first', 'second']));
        expect(received).toEqual(['first', 'second'].map(text => [{ type: 'text', text }]));
        expect(ready).not.toHaveBeenCalled();
        complete.resolve();
        const previous = ready.mock.calls.length;
        await vi.waitFor(() => expect(ready).toHaveBeenCalledTimes(previous + 1));
        expect(accepted).toEqual(['first', 'second']);
        expect(received).toEqual(['first', 'second'].map(text => [{ type: 'text', text }]));
        expect(queue.size()).toBe(0);
    } finally {
        complete.resolve();
        controller.abort();
        stop.resolve();
        await runner;
    }
});

const root = { session_id: 'native', parent_tool_use_id: null };
const terminal = { ...root, type: 'result', subtype: 'success', stop_reason: 'end_turn', queued_turn_count: 0 };
const readTool = { ...root, type: 'assistant', message: { role: 'assistant', content: [{ type: 'tool_use', id: 'read', name: 'Read', input: {} }] } };

it('releases interrupt_and_send and the following input after Claude replaces a streamed tool ID', async () => {
    const harness = createComposedHarness();
    const { queue, consumer } = createInputQueue();
    const controller = new AbortController();
    const stop = createDeferred<void>();
    const interrupted = createDeferred<void>();
    const ready = vi.fn();
    const accepted: string[] = [];
    const received: unknown[] = [];
    const mode = makeMode();
    const createQuery = (({ prompt }: Parameters<CreateQuery>[0]) => ({
        async *[Symbol.asyncIterator]() {
            const input = (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]();
            const first = await input.next();
            yield { type: 'system', subtype: 'init', session_id: root.session_id };
            const steer = await input.next();
            if (first.done || steer.done) throw new Error('Expected prompt and steer');
            const read = watchPrompts(input, stop.promise, received);
            await interrupted.promise;
            yield { ...terminal, subtype: 'error_during_execution', user_message_uuid: first.value.uuid, queued_turn_count: 1 };
            yield steer.value;
            // Only the assembled call runs. The earlier streamed ID never gets a tool_result.
            yield { ...root, type: 'stream_event', event: {
                type: 'content_block_start', index: 0, content_block: { ...readTool.message.content[0], id: 'preview' },
            } };
            yield { ...root, type: 'stream_event', event: { type: 'content_block_stop', index: 0 } };
            yield readTool;
            yield readResult;
            yield { ...terminal, user_message_uuid: steer.value.uuid };
            for (let i = 0; i < 2; i++) {
                const next = await read();
                if (!next) return;
                yield next;
                yield { ...terminal, user_message_uuid: next.uuid };
            }
            await stop.promise;
        },
        async interrupt() { interrupted.resolve(); },
        close() {},
    })) as unknown as CreateQuery;
    let reads = 0;
    const runner = claudeRemoteAgentSdk({
        sessionId: null, transcriptPath: null, path: '/tmp', claudeExecutablePath: '/tmp/claude',
        signal: controller.signal, createQuery, ...harness.runnerCallbacks, onReady: ready, onSessionFound() {}, onMessage() {},
        canCallTool: async () => ({ behavior: 'allow', updatedInput: {} }), isAborted: () => false,
        onPromptAcceptedByProvider: prompt => { accepted.push(...prompt.userMessageLocalIds); },
        nextMessage: async selection => {
            if (++reads === 1) return { message: 'initial', mode, userMessageLocalIds: ['initial'] };
            if (reads === 2) return { message: 'steer', mode, userMessageLocalIds: ['steer'], pendingProviderAction: 'steer' };
            if (reads === 3) {
                for (const action of ['interrupt_and_send', 'send'] as const) {
                    queue.pushClaimed(action, mode, {
                        userMessageLocalId: action, providerAcceptancePending: true, pendingProviderAction: action,
                    });
                }
            }
            return consumer.waitForNextInput({ abortSignal: controller.signal, ...(selection ? { selection } : {}) });
        },
    });
    try {
        await vi.waitFor(() => expect(ready).toHaveBeenCalledTimes(3));
        await harness.settleDaemon();
        expect(harness.lifecycle.hasActiveTurn()).toBe(false);
        expect(harness.terminals.map(turn => turn.terminalStatus)).toEqual(['completed', 'completed', 'completed']);
        expect(accepted).toEqual(['initial', 'steer', 'interrupt_and_send', 'send']);
        expect(received).toEqual(['interrupt_and_send', 'send'].map(text => [{ type: 'text', text }]));
        expect(queue.size()).toBe(0);
    } finally {
        controller.abort();
        interrupted.resolve();
        stop.resolve();
        await runner;
    }
});

it.each(['steer_if_active', 'enqueue'] as const)('reselects claimed sends when a root turn cancels metadata reconciliation with a %s rider', async kind => {
    const bind = vi.fn();
    const { queue, consumer } = createInputQueue(bind);
    const controller = new AbortController();
    const reconciling = createDeferred<void>();
    const finishTool = createDeferred<void>();
    const stop = createDeferred<void>();
    const accepted: string[] = [];
    const received: unknown[] = [];
    const complete = createDeferred<void>();
    const mode = makeMode();
    const createQuery = (({ prompt }: Parameters<CreateQuery>[0]) => ({
        async *[Symbol.asyncIterator]() {
            const input = (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]();
            await input.next();
            yield { type: 'system', subtype: 'init', session_id: root.session_id };
            yield terminal;
            await Promise.race([reconciling.promise, stop.promise]);
            yield readTool;
            const read = watchPrompts(input, stop.promise, received);
            const ids: string[] = [];
            for (let i = 0; i < 2; i++) {
                if (i === 1 && kind === 'enqueue') {
                    await finishTool.promise;
                    yield readResult;
                    yield { ...terminal, user_message_uuids: [...ids] };
                }
                const step = await read();
                if (!step) return;
                if (!step.uuid) throw new Error('missing submitted prompt UUID');
                ids.push(step.uuid);
                yield step;
            }
            await complete.promise;
            if (kind !== 'enqueue') yield readResult;
            yield { ...terminal, user_message_uuids: ids };
            await stop.promise;
        },
        close() {},
    })) as unknown as CreateQuery;
    let initial = true;
    const ready = vi.fn();
    const runner = claudeRemoteAgentSdk({
        sessionId: null, transcriptPath: null, path: '/tmp', claudeExecutablePath: '/tmp/claude',
        signal: controller.signal, createQuery, onReady: ready, onMessage() {}, onSessionFound() {},
        canCallTool: async () => ({ behavior: 'allow', updatedInput: {} }), isAborted: () => false,
        onPromptAcceptedByProvider: prompt => { accepted.push(...prompt.userMessageLocalIds); },
        nextMessage: async selection => {
            if (initial) { initial = false; return { message: 'initial', mode }; }
            const idle = selection?.accepts('send') && ready.mock.calls.length === 1;
            if (idle) {
                for (const id of ['first', 'second']) {
                    queue.pushClaimed(id, mode, {
                        userMessageLocalId: id, providerAcceptancePending: true, pendingProviderAction: 'send',
                        pendingRequestedAction: { v: 1, kind: id === 'first' ? 'steer_if_active' : kind },
                    });
                }
            }
            return consumer.waitForNextInput({
                abortSignal: controller.signal, ...(selection ? { selection } : {}),
                onMetadataUpdate: idle ? () => { reconciling.resolve(); return stop.promise; } : null,
            });
        },
    });
    try {
        if (kind === 'enqueue') {
            await vi.waitFor(() => expect(accepted).toEqual(['first']));
            expect(queue.claimedRowLocalIds()).toEqual(['second']);
            finishTool.resolve();
        }
        await vi.waitFor(() => expect(accepted).toEqual(['first', 'second']));
        expect(ready).toHaveBeenCalledTimes(kind === 'enqueue' ? 2 : 1);
        expect(received).toEqual(['first', 'second'].map(text => [{ type: 'text', text }]));
        expect(bind).not.toHaveBeenCalled();
        complete.resolve();
        const previous = ready.mock.calls.length;
        await vi.waitFor(() => expect(ready).toHaveBeenCalledTimes(previous + 1));
        expect(accepted).toEqual(['first', 'second']);
        expect(received).toEqual(['first', 'second'].map(text => [{ type: 'text', text }]));
        expect(queue.size()).toBe(0);
    } finally {
        complete.resolve();
        controller.abort();
        finishTool.resolve();
        stop.resolve();
        await runner;
    }
});

it.each(['before admission', 'with ingress ahead', 'before terminal', 'before dequeue', 'during preparation'])('protects a Read starting %s from SDK pending recovery', async timing => {
    const { queue, consumer } = createInputQueue();
    const controller = new AbortController();
    const stop = createDeferred<void>();
    const prepare = createDeferred<void>();
    const toolStarted = createDeferred<void>();
    const finishTool = createDeferred<void>();
    const interrupt = vi.fn(async () => {});
    const accepted: string[] = [];
    const mode = makeMode();
    const ahead = timing === 'with ingress ahead';
    const earlyResult = timing === 'before terminal' || ahead;
    const drained = createDeferred<void>();
    const events: string[] = [];
    const ready = vi.fn(() => { events.push('ready'); });
    const received: unknown[] = [];
    const recoverFirst = timing === 'during preparation' || timing === 'before dequeue';
    const checkedTerminal = createDeferred<void>();
    let available = false;
    const control = createClaudeSdkPendingInputControl({
        queue, sessionId: 'session', isAvailable: () => available, publish() {}, readPublishedStateAt: () => 42,
    });
    const request = { sessionId: 'session', localId: 'waiting', expectedStateAtMs: 42 };
    const admit = () => control.interruptPendingInputAndRun(request);
    const enqueue = () => queue.pushClaimed('waiting', mode, {
        userMessageLocalId: 'waiting', providerAcceptancePending: true, pendingProviderAction: 'send',
    });
    const createQuery = (({ prompt }: Parameters<CreateQuery>[0]) => ({
        async *[Symbol.asyncIterator]() {
            const input = (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]();
            await input.next();
            yield { type: 'system', subtype: 'init', session_id: root.session_id };
            const read = watchPrompts(input, stop.promise, received);
            if (earlyResult) {
                enqueue();
                yield { ...root, type: 'stream_event', event: {
                    type: 'content_block_start', index: 0, content_block: readTool.message.content[0],
                } };
                yield readTool;
            }
            yield terminal;
            yield { ...root, type: 'system', subtype: 'status', status: null };
            if (timing === 'before admission') await checkedTerminal.promise;
            if (recoverFirst) await Promise.race([prepare.promise, stop.promise]);
            if (!earlyResult) yield readTool;
            if (!ahead) await finishTool.promise;
            yield readResult;
            drained.resolve();
            if (!earlyResult) yield terminal;
            const step = await read();
            if (!step) return;
            yield step;
            yield { ...terminal, user_message_uuid: step.uuid };
            await stop.promise;
        },
        interrupt, close() {},
    })) as unknown as CreateQuery;
    let initial = true;
    let admitted = false;
    const runner = claudeRemoteAgentSdk({
        sessionId: null, transcriptPath: null, path: '/tmp', claudeExecutablePath: '/tmp/claude',
        signal: controller.signal, createQuery, onReady: ready, onSessionFound() {},
        ...(ahead ? { streamedTranscriptWriter: {
            flushAll: async ({ reason }: { reason: string }) => {
                if (reason === 'tool-call-boundary') await drained.promise;
                return null;
            },
        } as never } : {}),
        onMessage(message) {
            if (message.type === 'user') events.push('tool result');
            if (message.type === 'assistant') toolStarted.resolve();
            if (message.type === 'system' && String(message.subtype) === 'status') checkedTerminal.resolve();
        },
        onPendingInputRecoveryAvailabilityChange(value: boolean) { available = value; },
        canCallTool: async () => ({ behavior: 'allow', updatedInput: {} }), isAborted: () => false,
        onPromptAcceptedByProvider: prompt => { accepted.push(...prompt.userMessageLocalIds); },
        nextMessage: async selection => {
            if (initial) { initial = false; return { message: 'initial', mode }; }
            if (recoverFirst && selection?.accepts('send') && !admitted) {
                enqueue();
                admitted = admit().ok;
                if (timing === 'before dequeue') {
                    prepare.resolve();
                    await toolStarted.promise;
                }
            }
            const batch = await consumer.waitForNextInput({ abortSignal: controller.signal, ...(selection ? { selection } : {}) });
            if (!batch || earlyResult) return batch;
            return { ...batch, prepareForProvider: async () => {
                prepare.resolve();
                await toolStarted.promise;
                return async () => batch;
            } };
        },
    });
    try {
        await checkedTerminal.promise;
        if (recoverFirst) await vi.waitFor(() => expect(admitted).toBe(true));
        await toolStarted.promise;
        if (!recoverFirst && !ahead) {
            if (!earlyResult) enqueue();
            expect(admit()).toMatchObject({ ok: false, status: 'not_safe' });
        }
        if (earlyResult && !ahead) {
            expect.soft(ready).not.toHaveBeenCalled();
            expect(received).toEqual([]);
        }
        if (!ahead) {
            expect(available).toBe(false);
            expect(accepted).toEqual([]);
        }
        finishTool.resolve();
        await vi.waitFor(() => expect(ready).toHaveBeenCalledTimes(earlyResult ? 2 : 3));
        if (earlyResult) expect(events).toEqual(['tool result', 'ready', 'ready']);
        expect(accepted).toEqual(['waiting']);
        expect(received).toEqual([[{ type: 'text', text: 'waiting' }]]);
        expect(interrupt).not.toHaveBeenCalled();
        expect(queue.size()).toBe(0);
    } finally {
        drained.resolve();
        controller.abort();
        toolStarted.resolve();
        finishTool.resolve();
        stop.resolve();
        await runner;
    }
});

it.each(['autonomous turn during flush', 'interrupted tool without result'])('delivers queued input once after a Read in an %s', async scenario => {
    const interrupted = scenario === 'interrupted tool without result';
    const { queue, consumer } = createInputQueue();
    const controller = new AbortController();
    const stop = createDeferred<void>();
    const flushing = createDeferred<void>();
    const resumeFlush = createDeferred<void>();
    const afterRead = createDeferred<void>();
    const finish = createDeferred<void>();
    const ready = vi.fn();
    const received: unknown[] = [];
    const accepted: string[] = [];
    const mode = makeMode();
    let interruptTurn: (() => Promise<void>) | null = null;
    let available = false;
    const createQuery = (({ prompt }: Parameters<CreateQuery>[0]) => ({
        async *[Symbol.asyncIterator]() {
            const input = (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]();
            const first = await input.next();
            yield { type: 'system', subtype: 'init', session_id: root.session_id };
            const read = watchPrompts(input, stop.promise, received);
            queue.pushClaimed('C', mode, {
                userMessageLocalId: 'C', providerAcceptancePending: true, pendingProviderAction: 'send',
            });
            if (!interrupted) {
                yield terminal;
                await flushing.promise;
                yield { ...root, type: 'stream_event', event: {
                    type: 'message_start', message: { role: 'assistant', content: [] },
                } };
            }
            yield readTool;
            resumeFlush.resolve();
            if (!interrupted) yield readResult;
            yield { ...root, type: 'system', subtype: 'status', status: null };
            await finish.promise;
            yield interrupted
                ? { ...root, type: 'result', subtype: 'error_during_execution', errors: ['interrupted'], user_message_uuid: first.value.uuid }
                : { ...terminal };
            const step = await read();
            if (!step) return;
            yield step;
            yield { ...terminal, user_message_uuid: step.uuid };
            await stop.promise;
        },
        interrupt: async () => {}, close() {},
    })) as unknown as CreateQuery;
    let initial = true;
    const runner = claudeRemoteAgentSdk({
        sessionId: null, transcriptPath: null, path: '/tmp', claudeExecutablePath: '/tmp/claude',
        signal: controller.signal, createQuery, onReady: ready, onSessionFound() {},
        setTurnInterrupt(handler) { interruptTurn = handler; },
        streamedTranscriptWriter: {
            flushAll: async ({ reason }: { reason: string }) => {
                if (reason === 'turn-end') {
                    flushing.resolve();
                    await resumeFlush.promise;
                }
                return null;
            },
        } as never,
        onMessage(message) {
            if (message.type === 'system' && String(message.subtype) === 'status') afterRead.resolve();
        },
        onPendingInputRecoveryAvailabilityChange(value) { available = value; },
        canCallTool: async () => ({ behavior: 'allow', updatedInput: {} }), isAborted: () => false,
        onPromptAcceptedByProvider: prompt => { accepted.push(...prompt.userMessageLocalIds); },
        nextMessage: async selection => {
            if (initial) { initial = false; return { message: 'A', mode }; }
            return consumer.waitForNextInput({ abortSignal: controller.signal, ...(selection ? { selection } : {}) });
        },
    });
    try {
        await afterRead.promise;
        if (interrupted) await interruptTurn!();
        // Let a wrongly awakened input pump reach the independent reader.
        await new Promise<void>(resolve => setImmediate(resolve));
        expect.soft(ready).not.toHaveBeenCalled();
        expect.soft(available).toBe(false);
        expect.soft(received).toEqual([]);
        finish.resolve();
        await vi.waitFor(() => expect(received).toEqual([[{ type: 'text', text: 'C' }]]));
        await vi.waitFor(() => expect(ready).toHaveBeenCalledTimes(2));
        if (interrupted) expect(ready).toHaveBeenNthCalledWith(1, 'interrupted');
        expect(accepted).toEqual(['C']);
        expect(received).toHaveLength(1);
    } finally {
        controller.abort();
        flushing.resolve();
        resumeFlush.resolve();
        finish.resolve();
        stop.resolve();
        await runner;
    }
});
