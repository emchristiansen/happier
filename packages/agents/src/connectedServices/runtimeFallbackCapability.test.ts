import { describe, expect, it } from 'vitest';

import { AGENTS_CORE } from '../manifest.js';
import {
    isConnectedServiceAccountGroupConfigurationSupported,
    isConnectedServicePerSessionPoolSupported,
    isConnectedServiceRuntimeFallbackSupported,
    listConnectedServicePerSessionPoolServiceIds,
    resolveConnectedServiceRuntimeFallbackCapability,
    supportsAgentConnectedServiceSessionAuthSwitchTransition,
} from './runtimeFallbackCapability.js';

describe('runtime fallback capability', () => {
    it('respects service-scoped transition support for individual agents', () => {
        expect(supportsAgentConnectedServiceSessionAuthSwitchTransition({
            agentCore: AGENTS_CORE.codex,
            serviceId: 'openai-codex',
            transition: 'connected_to_connected',
        })).toBe(true);

        expect(supportsAgentConnectedServiceSessionAuthSwitchTransition({
            agentCore: AGENTS_CORE.codex,
            serviceId: 'openai',
            transition: 'connected_to_connected',
        })).toBe(false);
    });

    it('admits Gemini same-group runtime fallback through its explicit declaration', () => {
        const gemini = resolveConnectedServiceRuntimeFallbackCapability('gemini');

        expect(gemini.groupConfigurationSupported).toBe(true);
        expect(gemini.runtimeFallbackSupported).toBe(true);
        expect(gemini.groupConfigurationSupportingAgentIds).toEqual(['gemini']);
        expect(gemini.runtimeFallbackSupportingAgentIds).toEqual(['gemini']);
        expect(isConnectedServiceAccountGroupConfigurationSupported('gemini')).toBe(true);
        expect(isConnectedServiceRuntimeFallbackSupported('gemini')).toBe(true);
    });

    it('keeps same-group runtime fallback support distinct from broader group configuration support', () => {
        const codex = resolveConnectedServiceRuntimeFallbackCapability('openai-codex');

        expect(codex.groupConfigurationSupported).toBe(true);
        expect(codex.runtimeFallbackSupported).toBe(true);
        expect(codex.quotaResetSupported).toBe(true);
        expect(resolveConnectedServiceRuntimeFallbackCapability('anthropic').quotaResetSupported).toBe(false);
        expect(resolveConnectedServiceRuntimeFallbackCapability('openai').quotaResetSupported).toBe(false);
        expect(codex.runtimeFallbackSupportingAgentIds).toContain('codex');
        expect(codex.groupConfigurationSupportingAgentIds).toContain('codex');
    });

    it('permits quota reset policy only for Claude subscription accounts', () => {
        const subscription = resolveConnectedServiceRuntimeFallbackCapability('claude-subscription');
        expect(subscription.quotaResetSupported).toBe(true);
        expect(subscription.runtimeFallbackSupportingAgentIds).toEqual(['claude']);
        expect(resolveConnectedServiceRuntimeFallbackCapability('anthropic').quotaResetSupported).toBe(false);
    });

    it('fails closed for services with no runtime fallback implementation', () => {
        expect(isConnectedServiceRuntimeFallbackSupported('github')).toBe(false);
    });

    it('names the pool agents that take an automatic switch only when the turn ends', () => {
        expect(resolveConnectedServiceRuntimeFallbackCapability('antigravity').turnEndSwitchAgentIds).toEqual(['agy']);
        expect(resolveConnectedServiceRuntimeFallbackCapability('claude-subscription').turnEndSwitchAgentIds).toEqual([]);
        expect(resolveConnectedServiceRuntimeFallbackCapability('openai-codex').turnEndSwitchAgentIds).not.toContain('codex');
    });
});

describe('per-session pool capability', () => {
    it('is declared by each provider that runs its sessions on a per-session pool, antigravity included', () => {
        for (const serviceId of ['claude-subscription', 'openai-codex', 'antigravity'] as const) {
            expect(resolveConnectedServiceRuntimeFallbackCapability(serviceId).perSessionPoolSupported).toBe(true);
            expect(isConnectedServicePerSessionPoolSupported(serviceId)).toBe(true);
        }
        expect(resolveConnectedServiceRuntimeFallbackCapability('antigravity').perSessionPoolSupportingAgentIds).toEqual(['agy']);
    });

    it('is absent for services no agent declares it for', () => {
        for (const serviceId of ['anthropic', 'openai', 'gemini', 'github'] as const) {
            expect(isConnectedServicePerSessionPoolSupported(serviceId)).toBe(false);
        }
    });

    it('lists the per-session pool services once each, in manifest order', () => {
        expect(listConnectedServicePerSessionPoolServiceIds()).toEqual(['claude-subscription', 'openai-codex', 'antigravity']);
    });

    it('needs the agent that declares it to switch accounts inside one connected group', () => {
        for (const [agentId, agentCore] of Object.entries(AGENTS_CORE)) {
            for (const serviceId of agentCore.connectedServices?.perSessionPoolServiceIds ?? []) {
                expect({ agentId, serviceId, sameGroup: supportsAgentConnectedServiceSessionAuthSwitchTransition({
                    agentCore, serviceId, transition: 'same_connected_group',
                }) }).toEqual({ agentId, serviceId, sameGroup: true });
            }
        }
    });
});
