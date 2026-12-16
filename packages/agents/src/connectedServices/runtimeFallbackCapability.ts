import type { AgentCore, AgentId, AgentSessionAuthSwitchTransition, ConnectedServiceId } from '../types.js';
import { AGENTS_CORE } from '../manifest.js';

export type ConnectedServiceRuntimeFallbackCapability = Readonly<{
    groupConfigurationSupported: boolean;
    runtimeFallbackSupported: boolean;
    quotaResetSupported: boolean;
    /** Some agent declares per-session pools for this service (`perSessionPoolServiceIds`). */
    perSessionPoolSupported: boolean;
    groupConfigurationSupportingAgentIds: ReadonlyArray<AgentId>;
    runtimeFallbackSupportingAgentIds: ReadonlyArray<AgentId>;
    perSessionPoolSupportingAgentIds: ReadonlyArray<AgentId>;
    /** Pool agents whose sessions take an automatic switch only when the current turn ends. */
    turnEndSwitchAgentIds: ReadonlyArray<AgentId>;
}>;

export function supportsAgentConnectedServiceSessionAuthSwitchTransition(input: Readonly<{
    agentCore: AgentCore;
    serviceId: ConnectedServiceId;
    transition: AgentSessionAuthSwitchTransition;
}>): boolean {
    const switchCapability = input.agentCore.connectedServices?.sessionAuthSwitch;
    if (!switchCapability?.continuityMode) {
        return false;
    }
    const supportedTransitions = switchCapability.supportedTransitions;
    if (!supportedTransitions || supportedTransitions.includes(input.transition)) {
        return true;
    }

    const stateSharingRequired = switchCapability.providerStateSharingRequired;
    if (!stateSharingRequired?.supportedTransitions.includes(input.transition)) {
        return false;
    }
    const serviceIds = stateSharingRequired.serviceIds;
    return !serviceIds || serviceIds.includes(input.serviceId);
}

export function resolveConnectedServiceRuntimeFallbackCapability(
    serviceId: ConnectedServiceId,
): ConnectedServiceRuntimeFallbackCapability {
    const groupConfigurationSupportingAgentIds = new Set<AgentId>();
    const runtimeFallbackSupportingAgentIds = new Set<AgentId>();
    const perSessionPoolSupportingAgentIds = new Set<AgentId>();
    const turnEndSwitchAgentIds = new Set<AgentId>();
    let quotaResetSupported = false;

    for (const [agentId, agentCore] of Object.entries(AGENTS_CORE) as Array<[AgentId, AgentCore]>) {
        const supportedServiceIds = agentCore.connectedServices?.supportedServiceIds;
        if (!supportedServiceIds?.some((supportedServiceId) => supportedServiceId === serviceId)) {
            continue;
        }

        const sameConnectedGroupSupported = supportsAgentConnectedServiceSessionAuthSwitchTransition({
            agentCore,
            serviceId,
            transition: 'same_connected_group',
        });
        const connectedToConnectedSupported = supportsAgentConnectedServiceSessionAuthSwitchTransition({
            agentCore,
            serviceId,
            transition: 'connected_to_connected',
        });

        if (sameConnectedGroupSupported || connectedToConnectedSupported) {
            groupConfigurationSupportingAgentIds.add(agentId);
        }
        if (sameConnectedGroupSupported) {
            runtimeFallbackSupportingAgentIds.add(agentId);
            if (agentCore.connectedServices?.sessionAuthSwitch?.accountSwitchTiming !== 'mid_turn') {
                turnEndSwitchAgentIds.add(agentId);
            }
            quotaResetSupported ||= agentCore.connectedServices?.quotaResetServiceIds?.includes(serviceId) === true;
        }
        if (agentCore.connectedServices?.perSessionPoolServiceIds?.includes(serviceId) === true) {
            perSessionPoolSupportingAgentIds.add(agentId);
        }
    }

    return {
        groupConfigurationSupported: groupConfigurationSupportingAgentIds.size > 0,
        runtimeFallbackSupported: runtimeFallbackSupportingAgentIds.size > 0,
        quotaResetSupported,
        perSessionPoolSupported: perSessionPoolSupportingAgentIds.size > 0,
        groupConfigurationSupportingAgentIds: Array.from(groupConfigurationSupportingAgentIds),
        runtimeFallbackSupportingAgentIds: Array.from(runtimeFallbackSupportingAgentIds),
        perSessionPoolSupportingAgentIds: Array.from(perSessionPoolSupportingAgentIds),
        turnEndSwitchAgentIds: Array.from(turnEndSwitchAgentIds),
    };
}

export function isConnectedServiceAccountGroupConfigurationSupported(serviceId: ConnectedServiceId): boolean {
    return resolveConnectedServiceRuntimeFallbackCapability(serviceId).groupConfigurationSupported;
}

export function isConnectedServiceRuntimeFallbackSupported(serviceId: ConnectedServiceId): boolean {
    return resolveConnectedServiceRuntimeFallbackCapability(serviceId).runtimeFallbackSupported;
}

/** Whether a pool of this service may use a per-session strategy (per_session_softmax, per_session_uniform). */
export function isConnectedServicePerSessionPoolSupported(serviceId: ConnectedServiceId): boolean {
    return resolveConnectedServiceRuntimeFallbackCapability(serviceId).perSessionPoolSupported;
}

/** Every service some agent declares per-session pools for, once each, in manifest order. */
export function listConnectedServicePerSessionPoolServiceIds(): ReadonlyArray<ConnectedServiceId> {
    const serviceIds: ConnectedServiceId[] = [];
    for (const agentCore of Object.values(AGENTS_CORE) as AgentCore[]) {
        for (const serviceId of agentCore.connectedServices?.perSessionPoolServiceIds ?? []) {
            if (!serviceIds.includes(serviceId)) serviceIds.push(serviceId);
        }
    }
    return serviceIds;
}
