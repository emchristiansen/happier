import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it, vi } from 'vitest';

import {
  buildConnectedServiceCredentialRecord,
  ConnectedServiceAuthGroupPolicyV1Schema,
  type AccountSettings,
  type ConnectedServiceAuthGroupV1,
  type ConnectedServiceBindingsV1,
  type ConnectedServiceCredentialRecordV1,
} from '@happier-dev/protocol';

import type { ApiClient } from '@/api/api';
import type { Credentials } from '@/persistence';
import type { ExistingSessionAttachContext } from '@/daemon/sessionEncryption/resolveExistingSessionAttachContext';
import { verifyResumeReachableAgy } from '@/backends/agy/connectedServices/verifyResumeReachableAgy';
import { AGY_NATIVE_TOKEN_FILE_SEGMENTS } from '@/backends/agy/cloud/nativeCredentials';
import { ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore } from './accountGroups/quotas/ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore';
import { PerSessionAssignmentLedger, resolvePerSessionAssignmentLedgerPath } from './accountGroups/perSession/PerSessionAssignmentLedger';
import { PerSessionAssignmentRuntime } from './accountGroups/perSession/PerSessionAssignmentRuntime';
import { NEW_CALLER_SPAWN_NATIVE_SOURCE, resolveExistingSessionSpawnNativeSource } from './connectedServiceSpawnNativeSource';
import { resolveConnectedServiceHomeDir } from './homes/resolveConnectedServiceHomeDir';
import { createConnectedServiceMaterializationIdentity } from './materialize/createConnectedServiceMaterializationIdentity';
import { resolveConnectedServiceAuthForSpawnOfExactBindings } from './resolveConnectedServiceAuthForSpawn';

/**
 * An antigravity pool runs its sessions per session, as the claude-subscription and openai-codex
 * pools do (Eric, 2026-12-08: one pool per provider, every session in it, automatic failover). The
 * pool's members are the live pool's shape: one member that has run sessions and two whose homes
 * have never been produced. Real spawn resolver, per-session draw and Antigravity materializer;
 * the server and the provider are synthetic, and every home is under a temporary directory.
 */
const NOW = 2_000_000_000_000;
const SERVICE_ID = 'antigravity';
const GROUP_ID = 'all';
const USED_MEMBER = 'agy-main';
const NEVER_USED_MEMBERS = ['ericmchris', 'emchristiansen'] as const;
const MEMBERS = [USED_MEMBER, ...NEVER_USED_MEMBERS] as const;
const REVISION = `csr_${'a'.repeat(22)}`;

const credentials = {
  token: 'synthetic',
  encryption: { type: 'legacy', secret: new Uint8Array(32).fill(5) },
} satisfies Credentials;

const sharedStateSettings = {
  connectedServicesProviderStateSharingSettingsV1: {
    v: 1,
    defaults: { configMode: 'linked', stateMode: 'shared' },
    byAgentId: {},
  },
} as unknown as AccountSettings;

function record(profileId: string): ConnectedServiceCredentialRecordV1 {
  return buildConnectedServiceCredentialRecord({
    now: NOW,
    serviceId: SERVICE_ID,
    profileId,
    kind: 'oauth',
    expiresAt: NOW + 3_600_000,
    oauth: {
      accessToken: `${profileId}-access`,
      refreshToken: `${profileId}-refresh`,
      idToken: null,
      scope: null,
      tokenType: 'Bearer',
      providerAccountId: `${profileId}-acct`,
      providerEmail: null,
      raw: { project_id: `${profileId}-project` },
    },
  });
}

function uniformPool(): ConnectedServiceAuthGroupV1 {
  return {
    v: 1, serviceId: SERVICE_ID, groupId: GROUP_ID, displayName: null,
    activeProfileId: USED_MEMBER, generation: 7, runtimeStateRevision: 0,
    policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ v: 1, strategy: 'per_session_uniform', autoSwitch: true }),
    state: { v: 1 },
    members: MEMBERS.map((profileId, priority) => ({
      v: 1 as const, serviceId: SERVICE_ID, groupId: GROUP_ID, profileId,
      enabled: true, priority, state: { v: 1 as const }, createdAt: priority, updatedAt: priority,
    })),
    createdAt: 1, updatedAt: 1,
  };
}

function recordRemaining(store: ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore, remainingByProfileId: Record<string, number>) {
  for (const [profileId, remaining] of Object.entries(remainingByProfileId)) {
    store.recordSnapshot({
      serviceId: SERVICE_ID, groupId: GROUP_ID, profileId,
      snapshot: {
        v: 1, serviceId: SERVICE_ID, profileId, fetchedAt: NOW - 1, staleAfterMs: 300_000,
        planLabel: null, accountLabel: `${profileId}@example.test`,
        meters: [{
          meterId: 'weekly', label: 'Weekly', used: null, limit: null, unit: 'unknown',
          utilizationPct: 100 - remaining, remainingPct: remaining, resetsAt: NOW + 600_000, status: 'ok', details: {},
        }],
      },
    });
  }
}

/** What `resolveExistingSessionAttachContext` returns for a session whose metadata is `metadata`. */
function attachContext(metadata: Record<string, unknown>): ExistingSessionAttachContext {
  return { ok: true, attachPayload: {} as ExistingSessionAttachContext['attachPayload'], vendorResumeId: null, sessionPath: null, metadata };
}

async function fixture() {
  const root = await mkdtemp(join(tmpdir(), 'happier-agy-pool-'));
  const activeServerDir = join(root, 'server');
  const baseDir = join(root, 'materialized');
  const daemonHome = join(root, 'daemon-home');
  const sessionDirectory = join(root, 'work');
  await mkdir(sessionDirectory, { recursive: true });
  // The daemon's own environment: no provider home variable of any live account leaks in.
  const daemonEnv: NodeJS.ProcessEnv = { HOME: daemonHome, USER: 'happier-test-user' };
  const updateConnectedServiceAuthGroupActiveProfile = vi.fn(async () => {
    throw new Error('a per-session spawn never moves the shared pointer');
  });
  const api = {
    getAccountEncryptionMode: async () => 'plain',
    getConnectedServiceCredentialPlain: async (input: { serviceId: string; profileId: string }) =>
      input.serviceId === SERVICE_ID && (MEMBERS as readonly string[]).includes(input.profileId)
        ? { revisionSemantics: 'revisioned' as const, credentialRevision: REVISION, content: { t: 'plain', v: record(input.profileId) } }
        : null,
    getConnectedServiceCredentialSealed: async () => null,
    readConnectedServiceCredentialHealth: async () => ({ kind: 'found' as const, status: 'connected' as const, health: null }),
    updateConnectedServiceCredentialHealth: vi.fn(async () => {}),
    getConnectedServiceAuthGroup: async () => uniformPool(),
    listConnectedServiceProfiles: async () => ({ profiles: MEMBERS.map((profileId) => ({ profileId, status: 'connected' })) }),
    updateConnectedServiceAuthGroupActiveProfile,
  } as unknown as ApiClient;
  const runtimeQuotaSnapshots = new ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore();
  const ledger = new PerSessionAssignmentLedger(resolvePerSessionAssignmentLedgerPath(activeServerDir));
  const runtime = new PerSessionAssignmentRuntime({
    ledger, ownerMachineId: 'machine-1', reservationApi: null, nowMs: () => NOW,
    listLiveDecisions: () => [], listLiveSubjectIds: () => new Set(), probeRunnerPresence: async () => 'present',
  });
  const memberHome = (profileId: string) => resolveConnectedServiceHomeDir({ activeServerDir, serviceId: SERVICE_ID, profileId, agentId: 'agy' });
  return {
    activeServerDir, baseDir, daemonHome, daemonEnv, sessionDirectory, api, runtimeQuotaSnapshots, ledger,
    perSessionAssignment: (uniformSample: () => number) => ({ ...runtime.spawnDeps, uniformSample }),
    memberHome, updateConnectedServiceAuthGroupActiveProfile,
  };
}

const poolBinding = (extra: Record<string, unknown> = {}): ConnectedServiceBindingsV1 => ({
  v: 1, bindingsByServiceId: { [SERVICE_ID]: { source: 'connected', selection: 'group', groupId: GROUP_ID, ...extra } },
});

describe('resolveConnectedServiceAuthForSpawn on an antigravity per-session pool', () => {
  it('draws the session onto a member with room and produces that member\'s never-used home', async () => {
    for (const sample of [0.0001, 0.9999]) {
      const f = await fixture();
      recordRemaining(f.runtimeQuotaSnapshots, { [USED_MEMBER]: 0, ericmchris: 90, emchristiansen: 90 });
      const result = await resolveConnectedServiceAuthForSpawnOfExactBindings({
        nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
        agentId: 'agy',
        sessionDirectory: f.sessionDirectory,
        connectedServicesBindingsRaw: poolBinding(),
        materializationKey: 'session-draw',
        activeServerDir: f.activeServerDir,
        baseDir: f.baseDir,
        credentials,
        api: f.api,
        processEnv: f.daemonEnv,
        accountSettings: sharedStateSettings,
        runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
        quotaFreshnessMs: 300_000,
        nowMs: () => NOW,
        sessionId: 'session-draw',
        perSessionAssignment: f.perSessionAssignment(() => sample),
      });

      const binding = result!.connectedServicesBindings.bindingsByServiceId[SERVICE_ID] as Record<string, any>;
      const drawn = binding.materializedAssignment.profileId as string;
      expect(NEVER_USED_MEMBERS as readonly string[]).toContain(drawn);
      expect(binding).toMatchObject({ source: 'connected', selection: 'group', groupId: GROUP_ID });
      expect(f.updateConnectedServiceAuthGroupActiveProfile).not.toHaveBeenCalled();
      const geminiHome = result!.env.GEMINI_HOME!;
      expect(geminiHome.startsWith(f.memberHome(drawn))).toBe(true);
      // Upstream 54274160 (#958) runs agy on its CLI: the home holds the CLI's OAuth token file.
      const token = JSON.parse(await readFile(join(geminiHome, ...AGY_NATIVE_TOKEN_FILE_SEGMENTS), 'utf8'));
      expect(token).toMatchObject({ token: { refresh_token: `${drawn}-refresh` } });
      expect(f.ledger.list()).toEqual([expect.objectContaining({ sessionId: 'session-draw', state: 'pending', proposal: expect.objectContaining({ profileId: drawn }) })]);
    }
  });

  it('restarts a session onto a never-used member home under its recorded source, and its conversation stays reachable', async () => {
    const f = await fixture();
    recordRemaining(f.runtimeQuotaSnapshots, { [USED_MEMBER]: 0, ericmchris: 90, emchristiansen: 90 });
    // The conversation the session had on its spent member, in the native state the daemon shares.
    const vendorResumeId = 'agy-conversation-1';
    const nativeState = join(f.daemonHome, '.gemini', 'antigravity-cli');
    await mkdir(join(nativeState, 'conversations'), { recursive: true });
    await mkdir(join(nativeState, 'brain', vendorResumeId), { recursive: true });
    await writeFile(join(nativeState, 'conversations', `${vendorResumeId}.db`), 'conversation');
    await writeFile(join(nativeState, 'conversations', `${vendorResumeId}.meta`), JSON.stringify({ id: vendorResumeId }));
    const identity = createConnectedServiceMaterializationIdentity({ nowMs: () => NOW });
    const sessionId = 'session-failover';
    const persistedMetadata = { connectedServiceMaterializationIdentityV1: identity, connectedServices: poolBinding() };
    const target = 'emchristiansen';

    // The daemon's restart of an existing session: its own environment, and the native source it
    // derives from its authenticated read of the session (a recorded source, never the caller's).
    const result = await resolveConnectedServiceAuthForSpawnOfExactBindings({
      nativeSource: resolveExistingSessionSpawnNativeSource({
        existingSessionId: sessionId, attachContext: attachContext(persistedMetadata), materializationIdentity: identity,
      }),
      existingSessionMetadata: persistedMetadata,
      agentId: 'agy',
      sessionDirectory: f.sessionDirectory,
      connectedServicesBindingsRaw: poolBinding({ initialProfileId: target }),
      materializationKey: identity.id,
      connectedServiceMaterializationIdentityV1: identity,
      activeServerDir: f.activeServerDir,
      baseDir: f.baseDir,
      credentials,
      api: f.api,
      processEnv: f.daemonEnv,
      accountSettings: sharedStateSettings,
      runtimeQuotaSnapshots: f.runtimeQuotaSnapshots,
      quotaFreshnessMs: 300_000,
      nowMs: () => NOW,
      sessionId,
      perSessionAssignment: f.perSessionAssignment(() => 0.5),
    });

    const binding = result!.connectedServicesBindings.bindingsByServiceId[SERVICE_ID] as Record<string, any>;
    expect(binding.materializedAssignment).toMatchObject({ profileId: target });
    const geminiHome = result!.env.GEMINI_HOME!;
    expect(geminiHome.startsWith(f.memberHome(target))).toBe(true);
    const token = JSON.parse(await readFile(join(geminiHome, ...AGY_NATIVE_TOKEN_FILE_SEGMENTS), 'utf8'));
    expect(token).toMatchObject({ token: { refresh_token: `${target}-refresh` } });
    // The turn resumes on the new member: its conversation is reachable from the new home.
    expect(await verifyResumeReachableAgy({
      targetMaterializedRoot: geminiHome, targetMaterializedEnv: result!.env as Record<string, string>,
      vendorResumeId, cwd: f.sessionDirectory, targetStrict: true,
    })).toMatchObject({ ok: true });
  });
});
