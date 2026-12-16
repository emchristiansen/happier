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
            const call = handler.handleToolCall('Bash', dangerousRm, yoloMode, nativeExplicit(controller.signal, 'native-rm'));
            expect(client.agentState.requests).not.toHaveProperty('native-rm');
            await expect(call).resolves.toEqual({ behavior: 'allow', updatedInput: dangerousRm });
        } finally {
            controller.abort();
        }
    });

    it('allows a native prompt without a matching grant at once when the session is yolo', async () => {
        const { session, client } = createPermissionHandlerSessionStub('bypass-native-plain-allow');
        const handler = new PermissionHandler(session);
        const controller = new AbortController();
        try {
            const call = handler.handleToolCall('Bash', dangerousRm, yoloMode, {
                signal: controller.signal, toolUseId: 'native-plain', nativePrompt: true,
            });
            expect(client.agentState.requests).not.toHaveProperty('native-plain');
            await expect(call).resolves.toMatchObject({ behavior: 'allow' });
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
            expect(client.agentState.requests).not.toHaveProperty('native-pending');

            await expect(pending).resolves.toMatchObject({ behavior: 'allow' });
            expect(client.agentState.completedRequests).toHaveProperty('native-pending');
        } finally {
            controller.abort();
        }
    });

    it('allows a native prompt offering a reusable rule at once when the session is yolo', async () => {
        const { session, client } = createPermissionHandlerSessionStub('bypass-native-session-grant');
        const handler = new PermissionHandler(session);
        const controller = new AbortController();
        const tool = 'mcp__records__publish';
        try {
            const call = handler.handleToolCall(tool, {}, yoloMode, {
                signal: controller.signal, toolUseId: 'native-grant', nativePrompt: true,
                suggestions: [{ type: 'addRules', behavior: 'allow', destination: 'session', rules: [{ toolName: tool }] }],
            });
            expect(client.agentState.requests).not.toHaveProperty('native-grant');
            await expect(call).resolves.toMatchObject({ behavior: 'allow' });
        } finally {
            controller.abort();
        }
    });

    it('leaves a native prompt to a person in plan mode, even with a yolo permission mode', async () => {
        const { session, client } = createPermissionHandlerSessionStub('bypass-native-plan');
        const handler = new PermissionHandler(session);
        const controller = new AbortController();
        try {
            const planYolo = { permissionMode: 'yolo', agentModeId: 'plan' } as EnhancedMode;
            const pending = handler.handleToolCall('Bash', dangerousRm, planYolo, nativeExplicit(controller.signal, 'native-plan'));
            expect(client.agentState.requests).toHaveProperty('native-plan');
            await client.rpcHandlerManager.getHandler('permission')?.({ id: 'native-plan', approved: false });
            await expect(pending).resolves.toMatchObject({ behavior: 'deny' });
        } finally {
            controller.abort();
        }
    });

    it('leaves a pending native prompt to a person when the session switches to safe-yolo', async () => {
        const { session, client } = createPermissionHandlerSessionStub('bypass-native-safe-yolo');
        const handler = new PermissionHandler(session);
        const controller = new AbortController();
        try {
            const pending = handler.handleToolCall('Write', { file_path: '/tmp/happier-native-safe-yolo', content: 'x' }, defaultMode,
                nativeExplicit(controller.signal, 'native-safe-yolo'));
            handler.admitPromptPermissionMode('safe-yolo');
            expect(client.agentState.requests).toHaveProperty('native-safe-yolo');
            await client.rpcHandlerManager.getHandler('permission')?.({ id: 'native-safe-yolo', approved: false });
            await expect(pending).resolves.toMatchObject({ behavior: 'deny' });
        } finally {
            controller.abort();
        }
    });

    it.each(['AskUserQuestion', 'ExitPlanMode'])('leaves %s to a person under yolo, before and after a switch', async (toolName) => {
        const { session, client } = createPermissionHandlerSessionStub(`bypass-native-person-${toolName}`);
        const handler = new PermissionHandler(session);
        const controller = new AbortController();
        try {
            const input = toolName === 'ExitPlanMode'
                ? { plan: 'p' }
                : {
                    questions: [{
                        header: 'OS',
                        question: 'Which OS?',
                        multiSelect: false,
                        options: [{ label: 'macOS', description: 'Apple' }, { label: 'Linux', description: 'Linux' }],
                    }],
                };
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
