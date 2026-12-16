import type { Query, SDKUserMessage } from '@anthropic-ai/claude-agent-sdk';
import { describe, expect, it, vi } from 'vitest';

import { createDeferred } from '@/testkit/async/deferred';
import { claudeRemoteAgentSdk } from './claudeRemoteAgentSdk';
import { makeMode } from './claudeRemoteAgentSdk.testkit';

describe('Claude Agent SDK prompt acceptance at ingress', () => {
    // The re-offer loop of 2026-12-10: the ordered loop awaited a slow durable transcript flush at
    // a tool-call boundary, so the acknowledgment behind it was read minutes late, Pending's
    // 120 s custody timer reported the prompt uncertain, and the server re-offered every copy.
    it('settles a prompt from its acknowledgment while an earlier transcript flush is still pending', async () => {
        const flushAtToolBoundary = createDeferred<void>();
        const finishInput = createDeferred<void>();
        const resultGate = createDeferred<void>();
        const onPromptAcceptedByProvider = vi.fn();
        const onMessage = vi.fn();
        const streamedTranscriptWriter = {
            appendAssistantDelta: vi.fn(),
            appendThinkingDelta: vi.fn(),
            overrideAssistantText: vi.fn(),
            overrideThinkingText: vi.fn(),
            flushAll: vi.fn(async ({ reason }: { reason: string }) => {
                if (reason === 'tool-call-boundary') await flushAtToolBoundary.promise;
                return null;
            }),
        };
        let sent = false;
        const run = claudeRemoteAgentSdk({
            sessionId: null, transcriptPath: null, path: '/tmp', claudeExecutablePath: '/tmp/claude',
            canCallTool: async () => ({ behavior: 'allow', updatedInput: {} }), isAborted: () => false,
            nextMessage: async () => {
                if (sent) { await finishInput.promise; return null; }
                sent = true;
                return {
                    message: 'carrier text',
                    mode: makeMode({ claudeRemoteAgentSdkEnabled: true }),
                    userMessageLocalIds: ['carrier-local-id'],
                    providerAcceptancePending: true,
                };
            },
            onReady: () => { finishInput.resolve(); }, onSessionFound() {}, onMessage,
            onPromptAcceptedByProvider,
            streamedTranscriptWriter: streamedTranscriptWriter as never,
            // The external SDK/process is the boundary; correlation and the ordered loop stay real.
            createQuery: ({ prompt }) => ({
                async *[Symbol.asyncIterator]() {
                    const submitted = await (prompt as AsyncIterable<SDKUserMessage>)[Symbol.asyncIterator]().next();
                    const uuid = (submitted.value as SDKUserMessage).uuid;
                    yield {
                        type: 'stream_event', uuid: 'evt-tool', session_id: 'sess', parent_tool_use_id: null,
                        event: { type: 'content_block_start', index: 0, content_block: { type: 'tool_use', id: 'toolu_1', name: 'Bash', input: {} } },
                    };
                    yield {
                        type: 'user', uuid, session_id: 'sess', parent_tool_use_id: null,
                        message: { role: 'user', content: [{ type: 'text', text: 'carrier text' }] },
                    };
                    await resultGate.promise;
                    yield { type: 'result', subtype: 'success', session_id: 'sess', result: 'done' };
                },
                close() {},
                setPermissionMode: vi.fn(),
                setModel: vi.fn(),
                setMaxThinkingTokens: vi.fn(),
                supportedCommands: vi.fn(async () => []),
                supportedModels: vi.fn(async () => []),
            } as unknown as Query),
        });
        try {
            await vi.waitFor(() => {
                expect(streamedTranscriptWriter.flushAll).toHaveBeenCalledWith({ reason: 'tool-call-boundary' });
            });
            // The flush is still pending: the ordered loop has not reached the acknowledgment.
            await vi.waitFor(() => {
                expect(onPromptAcceptedByProvider).toHaveBeenCalledExactlyOnceWith({
                    maxUserMessageSeq: null, userMessageLocalIds: ['carrier-local-id'],
                });
            });
        } finally {
            flushAtToolBoundary.resolve();
            resultGate.resolve();
            await run;
        }
        // The acknowledgment is still recognized in order, so it never becomes a visible message.
        expect(onMessage.mock.calls.some(([message]) => (message as { type?: unknown })?.type === 'user')).toBe(false);
    });
});
