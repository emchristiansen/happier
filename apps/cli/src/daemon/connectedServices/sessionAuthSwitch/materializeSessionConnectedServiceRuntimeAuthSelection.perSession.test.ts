import { mkdtemp, readdir } from 'node:fs/promises';
import type { Dirent } from 'node:fs';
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

import { CLAUDE_CODE_RECOMMENDED_OAUTH_SCOPE } from '@/backends/claude/connectedServices/nativeAuth/claudeCodeCredentialScopes';
import { resolveClaudeConnectedServiceStableConfigDir } from '@/backends/claude/connectedServices/resolveClaudeConnectedServiceStableAuthDir';
import { writeConnectedServiceStateSharingManifest } from '@/daemon/connectedServices/stateSharing/connectedServiceStateSharingManifest';
import { PerSessionAssignmentLedger, resolvePerSessionAssignmentLedgerPath } from '../accountGroups/perSession/PerSessionAssignmentLedger';
import { materializeSessionConnectedServiceRuntimeAuthSelection } from './materializeSessionConnectedServiceRuntimeAuthSelection';

const REVISION = 'csr_7123456789ABCDEFGHJKMNPQRS';

/**
 * A per-session pool switch goes through the real selection builder and the provider's own
 * runtime-auth materializer. The target member has been disabled in the pool since the switch drew
 * it, so the switch must be refused before the member's home is written.
 */
function perSessionSwitch(input: Readonly<{ agentId: CatalogAgentId; serviceId: ConnectedServiceId; targetEnabled: boolean }>) {
  const record = input.serviceId === 'antigravity'
    ? buildConnectedServiceCredentialRecord({
        now: 1_000, serviceId: input.serviceId, profileId: 'target', kind: 'oauth', expiresAt: 2_000,
        oauth: { accessToken: 'access', refreshToken: 'refresh', idToken: null, scope: null, tokenType: 'Bearer', providerAccountId: null, providerEmail: null },
      })
    : buildConnectedServiceCredentialRecord({
        now: 1_000, serviceId: input.serviceId, profileId: 'target', kind: 'oauth', expiresAt: 2_000,
        oauth: { accessToken: 'access', refreshToken: 'refresh', idToken: null, scope: CLAUDE_CODE_RECOMMENDED_OAUTH_SCOPE, tokenType: 'Bearer', providerAccountId: 'acct', providerEmail: null },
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
      state: { v: 1 }, members: [member('shared', true), member('target', input.targetEnabled)], createdAt: 1, updatedAt: 1,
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

/**
 * In production the target member's home was produced (its admitted native source recorded) when a
 * session first spawned on it; the fixture records that source so the switch reaches its write.
 */
async function recordAdmittedSourceOfTargetHome(activeServerDir: string, serviceId: ConnectedServiceId): Promise<void> {
  const nativeHome = await mkdtemp(join(tmpdir(), 'per-session-switch-native-'));
  const home = serviceId === 'openai-codex'
    ? join(activeServerDir, 'daemon', 'connected-services', 'homes', 'openai-codex', 'target', 'codex', 'codex-home')
    : serviceId === 'claude-subscription'
      ? resolveClaudeConnectedServiceStableConfigDir({ activeServerDir, serviceId, fallbackProfileId: 'target', selection: { kind: 'profile', profileId: 'target' } })
      : null;
  if (!home) return;
  await writeConnectedServiceStateSharingManifest(home, {
    v: 1, requestedStateMode: 'isolated', effectiveStateMode: 'isolated', lastSyncAtMs: 0,
    configEntries: [], stateEntries: [], sessionFileMappings: [], diagnostics: [],
    nativeSourceEnv: serviceId === 'openai-codex' ? { CODEX_HOME: nativeHome, CODEX_SQLITE_HOME: nativeHome } : { HOME: nativeHome },
  });
}

/** Every credentials file written under the daemon's connected-service homes. */
async function writtenCredentialFiles(activeServerDir: string): Promise<ReadonlyArray<string>> {
  const root = join(activeServerDir, 'daemon', 'connected-services', 'homes');
  const entries: Dirent[] = await readdir(root, { recursive: true, withFileTypes: true }).catch(() => []);
  return entries.filter((entry) => entry.isFile() && (entry.name === 'auth.json' || entry.name === '.credentials.json' || entry.name === 'oauth_creds.json'))
    .map((entry) => entry.name);
}

async function run(input: Readonly<{
  agentId: CatalogAgentId;
  serviceId: ConnectedServiceId;
  targetEnabled: boolean;
  /** The account the session's committed decision chose, as the decision ledger records it. */
  committedProfileId: string;
}>) {
  const activeServerDir = await mkdtemp(join(tmpdir(), 'per-session-switch-'));
  const ledger = new PerSessionAssignmentLedger(resolvePerSessionAssignmentLedgerPath(activeServerDir));
  await ledger.recordProposal({
    decisionId: 'recovery-1', sessionId: 'sess_1', serviceId: input.serviceId, groupId: 'pool', origin: 'recovery',
    proposal: {
      decisionId: 'recovery-1', proposalRevision: 1, profileId: input.committedProfileId, reason: 'failover', fromProfileId: 'shared',
      temperature: Number.NaN, offsetPercent: Number.NaN, probability: null, decidedAtMs: 1, custody: 'local_degraded',
      observedReservationRevision: null,
    },
    nowMs: 1,
  });
  await recordAdmittedSourceOfTargetHome(activeServerDir, input.serviceId);
  const fixture = perSessionSwitch(input);
  const result = await materializeSessionConnectedServiceRuntimeAuthSelection({
    credentials: fixture.credentials,
    api: fixture.api as unknown as ApiClient,
    activeServerDir,
    input: {
      mode: 'apply',
      // Codex reaches the live session over the server once it has materialized; no server here.
      tracked: input.agentId === 'codex' ? null : fixture.tracked,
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
  return { result, credentialFiles: await writtenCredentialFiles(activeServerDir) };
}

describe('a per-session pool switch through the real selection builder', () => {
  const refused = (code: string) => ({
    materializationDiagnostics: expect.arrayContaining([expect.objectContaining({ code, severity: 'blocking' })]),
  });

  it.each([
    { agentId: 'codex' as const, serviceId: 'openai-codex' as const, code: 'codex_connected_service_generation_superseded' },
    { agentId: 'claude' as const, serviceId: 'claude-subscription' as const, code: 'claude_connected_service_generation_superseded' },
  ])('$agentId: refuses a target that is no longer an enabled member, writing no credentials', async ({ agentId, serviceId, code }) => {
    const { result, credentialFiles } = await run({ agentId, serviceId, targetEnabled: false, committedProfileId: 'target' });
    expect(result).toMatchObject(refused(code));
    expect(credentialFiles).toEqual([]);
  });

  it.each([
    { agentId: 'codex' as const, serviceId: 'openai-codex' as const, code: 'codex_connected_service_generation_superseded' },
    { agentId: 'claude' as const, serviceId: 'claude-subscription' as const, code: 'claude_connected_service_generation_superseded' },
  ])('$agentId: refuses a target the session\'s committed decision did not choose, writing no credentials', async ({ agentId, serviceId, code }) => {
    const { result, credentialFiles } = await run({ agentId, serviceId, targetEnabled: true, committedProfileId: 'shared' });
    expect(result).toMatchObject(refused(code));
    expect(credentialFiles).toEqual([]);
  });

  it.each([
    { agentId: 'codex' as const, serviceId: 'openai-codex' as const, file: 'auth.json' },
    { agentId: 'claude' as const, serviceId: 'claude-subscription' as const, file: '.credentials.json' },
  ])('$agentId: writes the credentials of a target that is an enabled member and the session\'s committed choice', async ({ agentId, serviceId, file }) => {
    const { result, credentialFiles } = await run({ agentId, serviceId, targetEnabled: true, committedProfileId: 'target' });
    expect((result as { materializationDiagnostics?: ReadonlyArray<{ severity?: string }> }).materializationDiagnostics ?? [])
      .not.toContainEqual(expect.objectContaining({ severity: 'blocking' }));
    expect(credentialFiles).toContain(file);
  });

  // Upstream 3a7338c3 prepares the selected Antigravity member home before the switch checks the conversation.
  it('Antigravity: the switch prepares the target member home before the restart\'s spawn', async () => {
    const { result, credentialFiles } = await run({ agentId: 'agy', serviceId: 'antigravity', targetEnabled: false, committedProfileId: 'target' });
    expect(result).toMatchObject({ serviceId: 'antigravity', profileId: 'target' });
    expect((result as { targetMaterializedRoot?: string }).targetMaterializedRoot).toMatch(/homes\/antigravity\/target\/agy$/);
    expect(credentialFiles).toEqual([]);
  });
});
