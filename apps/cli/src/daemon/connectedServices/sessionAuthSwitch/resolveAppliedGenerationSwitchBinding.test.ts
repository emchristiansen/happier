import { describe, expect, it } from 'vitest';

import { resolveTrackedConnectedServiceBindingsRaw } from '../trackedSessionConnectedServiceBindings';
import { resolveAppliedGenerationSwitchBinding } from './resolveAppliedGenerationSwitchBinding';

const perSessionPoolBinding = {
  source: 'connected' as const, selection: 'group' as const, groupId: 'claude-all',
  member: { assignment: 'per_session' as const, profileId: 'emchristiansen-holdmod', decisionId: 'spawn-1', reason: 'initial_sampled' as const, appliedAtMs: 1 },
};

describe('resolveAppliedGenerationSwitchBinding', () => {
  it('rematerializes a per-session session\'s own pool binding for a credential update of its member (no pool named), never a single-account binding', () => {
    expect(resolveAppliedGenerationSwitchBinding({
      serviceId: 'claude-subscription', groupId: null, activeProfileId: 'emchristiansen-holdmod', perSessionBinding: null,
      currentBindingsRaw: { v: 1, bindingsByServiceId: { 'claude-subscription': perSessionPoolBinding } },
    })).toEqual({ kind: 'binding', binding: perSessionPoolBinding });
  });

  it('refuses when the session\'s current binding is not a pool', () => {
    expect(resolveAppliedGenerationSwitchBinding({
      serviceId: 'claude-subscription', groupId: null, activeProfileId: 'work', perSessionBinding: null,
      currentBindingsRaw: { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'profile', profileId: 'work' } } },
    })).toEqual({ kind: 'refused', errorCode: 'single_account_binding_refused' });
  });

  it('targets the named pool for a pool generation, and passes a per-session recovery binding through', () => {
    expect(resolveAppliedGenerationSwitchBinding({
      serviceId: 'openai-codex', groupId: 'codex-all', activeProfileId: 'm1', perSessionBinding: null, currentBindingsRaw: null,
    })).toEqual({ kind: 'binding', binding: { source: 'connected', selection: 'group', groupId: 'codex-all', profileId: 'm1' } });
    const recovery = { ...perSessionPoolBinding, materializedAssignment: { profileId: 'm2', decisionId: 'recovery-1', reason: 'failover' as const, materializedAtMs: 2 } };
    expect(resolveAppliedGenerationSwitchBinding({
      serviceId: 'claude-subscription', groupId: 'claude-all', activeProfileId: 'm2', perSessionBinding: recovery, currentBindingsRaw: null,
    })).toEqual({ kind: 'binding', binding: recovery });
  });
});

describe('a pool-bound session the daemon holds no spawn options for (#151 repaired it through its metadata)', () => {
  it('re-applies the pool binding its metadata holds, read through the daemon\'s tracked-binding reader', () => {
    const roleSession = {
      happySessionMetadataFromLocalWebhook: { connectedServices: { v: 1, bindingsByServiceId: { 'claude-subscription': perSessionPoolBinding } } },
    } as unknown as Parameters<typeof resolveTrackedConnectedServiceBindingsRaw>[0];
    expect(resolveAppliedGenerationSwitchBinding({
      serviceId: 'claude-subscription', groupId: null, activeProfileId: 'emchristiansen-holdmod', perSessionBinding: null,
      currentBindingsRaw: resolveTrackedConnectedServiceBindingsRaw(roleSession),
    })).toEqual({ kind: 'binding', binding: perSessionPoolBinding });
  });
});
