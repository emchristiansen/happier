import { describe, expect, it } from 'vitest';

import type { EnhancedMode } from '../loop';
import { PermissionHandler } from './permissionHandler';
import { createPermissionHandlerSessionStub } from './permissionHandler.testkit';

const defaultMode = { permissionMode: 'default' } as EnhancedMode;
const yoloMode = { permissionMode: 'yolo' } as EnhancedMode;
const dangerousRm = { command: 'rm -rf /tmp/happier-bypass-native-prompt' };

// Claude Code sends some prompts even under --dangerously-skip-permissions (a dangerous rm, for example).
// They arrive as native prompts that require an answer for this call.
const nativeExplicit = (signal: AbortSignal, toolUseId: string) => ({
    signal,
    toolUseId,
    nativePrompt: true as const,
    requireExplicitApproval: true as const,
});

describe('PermissionHandler: native prompts under a bypass (yolo) mode', () => {
    it('allows a native prompt requiring explicit approval at once when the session is yolo', async () => {
        const { session, client } = createPermissionHandlerSessionStub('bypass-native-explicit-allow');
        const handler = new PermissionHandler(session);
        const controller = new AbortController();
        try {
            const result = await handler.handleToolCall('Bash', dangerousRm, yoloMode, nativeExplicit(controller.signal, 'native-rm'));
            expect(result).toEqual({ behavior: 'allow', updatedInput: dangerousRm });
            expect(client.agentState.requests).not.toHaveProperty('native-rm');
        } finally {
            controller.abort();
        }
    });

    it('allows a native prompt without a matching grant at once when the session is yolo', async () => {
        const { session, client } = createPermissionHandlerSessionStub('bypass-native-plain-allow');
        const handler = new PermissionHandler(session);
        const controller = new AbortController();
        try {
            const result = await handler.handleToolCall('Bash', dangerousRm, yoloMode, {
                signal: controller.signal, toolUseId: 'native-plain', nativePrompt: true,
            });
            expect(result).toMatchObject({ behavior: 'allow' });
            expect(client.agentState.requests).not.toHaveProperty('native-plain');
        } finally {
            controller.abort();
        }
    });

    it('still asks a person for a native prompt requiring explicit approval in the default mode', async () => {
        const { session, client } = createPermissionHandlerSessionStub('bypass-native-explicit-default');
        const handler = new PermissionHandler(session);
        const controller = new AbortController();
        try {
            const pending = handler.handleToolCall('Bash', dangerousRm, defaultMode, nativeExplicit(controller.signal, 'native-default'));
            expect(client.agentState.requests).toHaveProperty('native-default');
            await client.rpcHandlerManager.getHandler('permission')?.({ id: 'native-default', approved: false });
            await expect(pending).resolves.toMatchObject({ behavior: 'deny' });
        } finally {
            controller.abort();
        }
    });

    it('approves a pending native prompt when the session switches to yolo', async () => {
        const { session, client } = createPermissionHandlerSessionStub('bypass-native-pending-switch');
        const handler = new PermissionHandler(session);
        const controller = new AbortController();
        try {
            const pending = handler.handleToolCall('Bash', dangerousRm, defaultMode, nativeExplicit(controller.signal, 'native-pending'));
            expect(client.agentState.requests).toHaveProperty('native-pending');

            handler.admitPromptPermissionMode('yolo');

            await expect(pending).resolves.toMatchObject({ behavior: 'allow' });
            expect(client.agentState.requests).not.toHaveProperty('native-pending');
            expect(client.agentState.completedRequests).toHaveProperty('native-pending');
        } finally {
            controller.abort();
        }
    });

    it.each(['AskUserQuestion', 'ExitPlanMode'])('leaves %s to a person under yolo, before and after a switch', async (toolName) => {
        const { session, client } = createPermissionHandlerSessionStub(`bypass-native-person-${toolName}`);
        const handler = new PermissionHandler(session);
        const controller = new AbortController();
        try {
            const input = toolName === 'ExitPlanMode' ? { plan: 'p' } : { questions: [] };
            const underYolo = handler.handleToolCall(toolName, input, yoloMode, {
                signal: controller.signal, toolUseId: 'person-yolo', nativePrompt: true,
            });
            expect(client.agentState.requests).toHaveProperty('person-yolo');

            const beforeSwitch = handler.handleToolCall(toolName, input, defaultMode, {
                signal: controller.signal, toolUseId: 'person-switch', nativePrompt: true,
            });
            handler.admitPromptPermissionMode('yolo');
            expect(client.agentState.requests).toHaveProperty('person-yolo');
            expect(client.agentState.requests).toHaveProperty('person-switch');

            const rpc = client.rpcHandlerManager.getHandler('permission');
            await rpc?.({ id: 'person-yolo', approved: false });
            await rpc?.({ id: 'person-switch', approved: false });
            await expect(underYolo).resolves.toMatchObject({ behavior: 'deny' });
            await expect(beforeSwitch).resolves.toMatchObject({ behavior: 'deny' });
        } finally {
            controller.abort();
        }
    });
});
