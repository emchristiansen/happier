import { describe, expect, it, vi } from 'vitest';

import {
  ConnectedServiceAuthGroupPolicyV1Schema,
  type ConnectedServiceAuthGroupV1,
  type ConnectedServiceCredentialRevisionV1,
} from '@happier-dev/protocol';

import type { ApiClient } from '@/api/api';
import type { Credentials } from '@/persistence';

const revisionsByProfileId = new Map<string, ConnectedServiceCredentialRevisionV1>();

// The credential read is the server boundary: it answers each profile's current revision.
vi.mock('@/cloud/connectedServices/resolveConnectedServiceCredentials', () => ({
  resolveConnectedServiceCredentialsWithRevisions: async (params: Readonly<{
    bindings: ReadonlyArray<{ serviceId: string; profileId: string }>;
  }>) => new Map(params.bindings.flatMap((binding) => {
    const credentialRevision = revisionsByProfileId.get(binding.profileId);
    return credentialRevision === undefined ? [] : [[binding.serviceId, { credentialRevision, record: {} }]];
  })),
}));

const { createConnectedServiceGroupMutationCurrentnessValidator, readPerSessionSwitchTargetCurrentness } = await import('./createConnectedServiceGroupMutationCurrentnessValidator');

const REVISION_A = 'csr_aaaaaaaaaaaaaaaaaaaaaaaaaa' as ConnectedServiceCredentialRevisionV1;
const REVISION_B = 'csr_bbbbbbbbbbbbbbbbbbbbbbbbbb' as ConnectedServiceCredentialRevisionV1;
const REVISION_B_REFRESHED = 'csr_bbbbbbbbbbbbbbbbbbbbbbbbbc' as ConnectedServiceCredentialRevisionV1;

function pool(strategy: string, members: ReadonlyArray<Readonly<{ profileId: string; enabled: boolean }>>): ConnectedServiceAuthGroupV1 {
  return {
    v: 1, serviceId: 'openai-codex', groupId: 'codex-all', displayName: null,
    // The shared pointer names a member that is on hold; per-session sessions never run on it.
    activeProfileId: 'held-shared', generation: 3, runtimeStateRevision: 0,
    policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ v: 1, strategy, autoSwitch: true }),
    state: { v: 1 },
    members: members.map((member, index) => ({
      v: 1 as const, serviceId: 'openai-codex' as const, groupId: 'codex-all', profileId: member.profileId,
      enabled: member.enabled, priority: index, state: { v: 1 as const }, createdAt: 1, updatedAt: 1,
    })),
    createdAt: 1, updatedAt: 1,
  };
}

function validatorFor(group: ConnectedServiceAuthGroupV1) {
  const api = { getConnectedServiceAuthGroup: async () => group } as unknown as ApiClient;
  return createConnectedServiceGroupMutationCurrentnessValidator({ api, credentials: {} as Credentials });
}

describe('createConnectedServiceGroupMutationCurrentnessValidator', () => {
  revisionsByProfileId.set('held-shared', REVISION_A);
  revisionsByProfileId.set('member-b', REVISION_B);

  it('holds a per-session target current against the session\'s own member, not the held shared member', async () => {
    const validate = validatorFor(pool('per_session_uniform', [
      { profileId: 'held-shared', enabled: true }, { profileId: 'member-b', enabled: true },
    ]));
    await expect(validate({
      serviceId: 'openai-codex', groupId: 'codex-all', profileId: 'member-b', generation: 3, credentialRevision: REVISION_B,
    })).resolves.toEqual({ current: true });
  });

  it('refuses a per-session target whose member left the pool or was disabled', async () => {
    const disabled = validatorFor(pool('per_session_uniform', [
      { profileId: 'held-shared', enabled: true }, { profileId: 'member-b', enabled: false },
    ]));
    await expect(disabled({
      serviceId: 'openai-codex', groupId: 'codex-all', profileId: 'member-b', generation: 3, credentialRevision: REVISION_B,
    })).resolves.toEqual({ current: false });
  });

  it('names the same member at its newer revision when a per-session target\'s credential moved', async () => {
    const validate = validatorFor(pool('per_session_uniform', [
      { profileId: 'held-shared', enabled: true }, { profileId: 'member-b', enabled: true },
    ]));
    revisionsByProfileId.set('member-b', REVISION_B_REFRESHED);
    try {
      await expect(validate({
        serviceId: 'openai-codex', groupId: 'codex-all', profileId: 'member-b', generation: 3, credentialRevision: REVISION_B,
      })).resolves.toEqual({
        current: false,
        authoritativeTarget: { profileId: 'member-b', generation: 3, credentialRevision: REVISION_B_REFRESHED },
      });
    } finally {
      revisionsByProfileId.set('member-b', REVISION_B);
    }
  });

  it('keeps the shared pointer authoritative for a shared-strategy pool', async () => {
    const validate = validatorFor(pool('priority', [
      { profileId: 'held-shared', enabled: true }, { profileId: 'member-b', enabled: true },
    ]));
    await expect(validate({
      serviceId: 'openai-codex', groupId: 'codex-all', profileId: 'member-b', generation: 3, credentialRevision: REVISION_B,
    })).resolves.toEqual({
      current: false,
      authoritativeTarget: { profileId: 'held-shared', generation: 3, credentialRevision: REVISION_A },
    });
    await expect(validate({
      serviceId: 'openai-codex', groupId: 'codex-all', profileId: 'held-shared', generation: 3, credentialRevision: REVISION_A,
    })).resolves.toEqual({ current: true });
  });
  it('refuses a session\'s write once its own target is another member, and a revision nobody can name', async () => {
    const validate = validatorFor(pool('per_session_uniform', [
      { profileId: 'held-shared', enabled: true }, { profileId: 'member-b', enabled: true },
    ]));
    const target = { serviceId: 'openai-codex' as const, groupId: 'codex-all', generation: 3, profileId: 'member-b' };
    await expect(readPerSessionSwitchTargetCurrentness({
      validate, ...target, credentialRevision: REVISION_B, readAssignedProfileId: () => 'member-b',
    }).then((result) => result.current)).resolves.toBe(true);
    // The session has since moved to another member: a stale write for member-b is not current.
    await expect(readPerSessionSwitchTargetCurrentness({
      validate, ...target, credentialRevision: REVISION_B, readAssignedProfileId: () => 'held-shared',
    }).then((result) => result.current)).resolves.toBe(false);
    await expect(readPerSessionSwitchTargetCurrentness({
      validate, ...target, credentialRevision: null, readAssignedProfileId: () => 'member-b',
    }).then((result) => result.current)).resolves.toBe(false);
  });
});

