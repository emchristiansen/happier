import { mkdtemp, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it, vi } from 'vitest';
import {
  buildConnectedServiceCredentialRecord,
  ConnectedServiceAuthGroupPolicyV1Schema,
  type ConnectedServiceBindingsV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';

import type { ApiClient } from '@/api/api';
import type { CatalogAgentId } from '@/backends/types';
import type { TrackedSession } from '@/daemon/types';
import type { Credentials } from '@/persistence';

import { materializeSessionConnectedServiceRuntimeAuthSelection } from './materializeSessionConnectedServiceRuntimeAuthSelection';

const REVISION = 'csr_7123456789ABCDEFGHJKMNPQRS';

/**
 * A per-session pool switch goes through the real selection builder and the provider's own
 * runtime-auth materializer. The target member has been disabled in the pool since the switch drew
 * it, so the switch must be refused before the member's home is written.
 */
function perSessionSwitch(input: Readonly<{ agentId: CatalogAgentId; serviceId: ConnectedServiceId }>) {
  const record = input.serviceId === 'antigravity'
    ? buildConnectedServiceCredentialRecord({
        now: 1_000, serviceId: input.serviceId, profileId: 'target', kind: 'oauth', expiresAt: 2_000,
        oauth: { accessToken: 'access', refreshToken: 'refresh', idToken: null, scope: null, tokenType: 'Bearer', providerAccountId: null, providerEmail: null },
      })
    : buildConnectedServiceCredentialRecord({
        now: 1_000, serviceId: input.serviceId, profileId: 'target', kind: 'oauth', expiresAt: 2_000,
        oauth: { accessToken: 'access', refreshToken: 'refresh', idToken: null, scope: 'user:inference', tokenType: 'Bearer', providerAccountId: 'acct', providerEmail: null },
      });
  const member = (profileId: string, enabled: boolean) => ({
    v: 1 as const, serviceId: input.serviceId, groupId: 'pool', profileId, enabled, priority: 1,
    state: { v: 1 as const }, createdAt: 1, updatedAt: 1,
  });
  const api = {
    getAccountEncryptionMode: vi.fn(async () => 'plain' as const),
    getConnectedServiceCredentialPlain: vi.fn(async () => ({
      content: { t: 'plain' as const, v: record }, revisionSemantics: 'revisioned' as const, credentialRevision: REVISION,
    })),
    getConnectedServiceCredentialSealed: vi.fn(async () => null),
    getConnectedServiceAuthGroup: vi.fn(async () => ({
      v: 1, serviceId: input.serviceId, groupId: 'pool', displayName: null,
      activeProfileId: 'shared', generation: 3, runtimeStateRevision: 0,
      policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ v: 1, strategy: 'per_session_uniform', autoSwitch: true }),
      state: { v: 1 }, members: [member('shared', true), member('target', false)], createdAt: 1, updatedAt: 1,
    })),
  };
  const credentials: Credentials = { token: 'token', encryption: { type: 'legacy', secret: new Uint8Array(32).fill(1) } };
  const previousBindings: ConnectedServiceBindingsV1 = {
    v: 1,
    bindingsByServiceId: {
      [input.serviceId]: {
        source: 'connected', selection: 'group', groupId: 'pool',
        member: { assignment: 'per_session', profileId: 'shared', decisionId: 'spawn-1', reason: 'initial_sampled', appliedAtMs: 1 },
      },
    },
  };
  const normalizedBindings: ConnectedServiceBindingsV1 = {
    v: 1,
    bindingsByServiceId: {
      [input.serviceId]: {
        source: 'connected', selection: 'group', groupId: 'pool', profileId: 'target',
        member: { assignment: 'per_session', profileId: 'shared', decisionId: 'spawn-1', reason: 'initial_sampled', appliedAtMs: 1 },
        materializedAssignment: { profileId: 'target', decisionId: 'recovery-1', reason: 'failover', fromProfileId: 'shared', materializedAtMs: 2 },
      },
    },
  };
  const tracked: TrackedSession = {
    startedBy: 'daemon', happySessionId: 'sess_1', pid: 123,
    spawnOptions: {
      directory: '/tmp/project',
      backendTarget: { kind: 'builtInAgent', agentId: input.agentId },
      connectedServices: previousBindings,
      environmentVariables: {},
    },
  };
  return { api, credentials, tracked, previousBindings, normalizedBindings };
}

async function run(input: Readonly<{ agentId: CatalogAgentId; serviceId: ConnectedServiceId }>) {
  const activeServerDir = await mkdtemp(join(tmpdir(), 'per-session-switch-'));
  const fixture = perSessionSwitch(input);
  const result = await materializeSessionConnectedServiceRuntimeAuthSelection({
    credentials: fixture.credentials,
    api: fixture.api as unknown as ApiClient,
    activeServerDir,
    input: {
      mode: 'apply',
      tracked: fixture.tracked,
      sessionId: 'sess_1',
      agentId: input.agentId,
      serviceId: input.serviceId,
      previous: { source: 'connected', selection: 'group', serviceId: input.serviceId, profileId: 'shared', groupId: 'pool' },
      next: { source: 'connected', selection: 'group', serviceId: input.serviceId, profileId: 'target', groupId: 'pool' },
      previousBindings: fixture.previousBindings,
      normalizedBindings: fixture.normalizedBindings,
      groupMetadata: { groupId: 'pool', activeProfileId: 'target', fallbackProfileId: 'target', generation: 3 },
    },
  });
  // Nothing was materialized under the daemon's connected-service homes.
  const homes = await readdir(join(activeServerDir, 'daemon', 'connected-services', 'homes')).catch(() => []);
  return { result, homes };
}

describe('a per-session pool switch through the real selection builder', () => {
  it('Codex: refuses a target no longer an enabled member before its home is written', async () => {
    const { result, homes } = await run({ agentId: 'codex', serviceId: 'openai-codex' });
    expect(result).toMatchObject({
      materializationDiagnostics: [expect.objectContaining({ code: 'codex_connected_service_per_session_target_superseded', severity: 'blocking' })],
    });
    expect(homes).toEqual([]);
  });

  it('Claude: refuses a target no longer an enabled member before its home is written', async () => {
    const { result, homes } = await run({ agentId: 'claude', serviceId: 'claude-subscription' });
    expect(result).toMatchObject({
      materializationDiagnostics: [expect.objectContaining({ code: 'claude_connected_service_per_session_target_superseded', severity: 'blocking' })],
    });
    expect(homes).toEqual([]);
  });

  it('Antigravity: the switch materializes no home (no runtime-auth materializer); the target is written at the restart\'s spawn', async () => {
    const { result, homes } = await run({ agentId: 'agy', serviceId: 'antigravity' });
    expect(result).toMatchObject({ serviceId: 'antigravity', profileId: 'target' });
    expect(result).not.toHaveProperty('targetMaterializedRoot');
    expect(homes).toEqual([]);
  });
});
