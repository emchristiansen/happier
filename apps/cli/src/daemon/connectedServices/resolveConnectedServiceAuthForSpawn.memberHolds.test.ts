import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, describe, expect, it, vi } from 'vitest';

import { ConnectedServiceAuthGroupPolicyV1Schema } from '@happier-dev/protocol';

import type { ApiClient } from '@/api/api';
import type { Credentials } from '@/persistence';

import {
  ConnectedServiceGroupMemberHeldForSpawnError,
  type ConnectedServiceMemberHoldView,
} from './accountGroups/holds/connectedServiceMemberHolds';
import { ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore } from './accountGroups/quotas/ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore';
import { NEW_CALLER_SPAWN_NATIVE_SOURCE } from './connectedServiceSpawnNativeSource';
import { resolveConnectedServiceAuthForSpawnOfExactBindings } from './resolveConnectedServiceAuthForSpawn';
import { createDaemonConnectedServiceAuthGroupSwitchCoordinator } from './runtimeAuth/createDaemonConnectedServiceAuthGroupSwitchCoordinator';
// The credential reader wraps any read failure (upstream); the read itself is the evidence that admission reached it.
import { ConnectedServiceCredentialResolutionError } from '@/cloud/connectedServices/resolveConnectedServiceCredentials';

const NOW = 2_000_000_000_000;
const SERVICE_ID = 'claude-subscription' as const;
const credentials = {
  token: 'synthetic',
  encryption: { type: 'legacy', secret: new Uint8Array(32).fill(3) },
} satisfies Credentials;

class CredentialReadReached extends Error {
  constructor(readonly profileId: string) {
    super(`credential read reached for ${profileId}`);
  }
}

function heldView(entries: Array<[string, 'until_released' | number]>): ConnectedServiceMemberHoldView {
  return {
    status: 'readable',
    modelHolds: [],
    holdsByProfileId: new Map(entries.map(([profileId, lifetime]) => [profileId, {
      serviceId: SERVICE_ID, profileId, reason: 'seven_day 429', source: 'operator', heldAtMs: NOW - 1,
      lifetime: lifetime === 'until_released' ? { kind: 'until_released' as const } : { kind: 'until' as const, untilMs: lifetime },
    }])),
  };
}

/**
 * Real spawn resolver (and, when requested, the real daemon switch coordinator) against a
 * synthetic server. The credential read is the first materialization step; reaching it with a
 * profile id proves which member the spawn would run as, and nothing is ever materialized.
 */
async function spawnWith(input: Readonly<{
  selection: 'group' | 'profile';
  memberHolds: ConnectedServiceMemberHoldView;
  withCoordinator: boolean;
  modelId?: string;
  vendorResumeId?: string;
  spent?: boolean;
}>) {
  const dir = await mkdtemp(join(tmpdir(), 'happier-spawn-member-holds-'));
  let active: 'A' | 'B' = 'A';
  let generation = 1;
  const activeProfileWrites: string[] = [];
  const credentialReads: string[] = [];
  const groupId = input.spent ? 'claude-all' : 'g';
  const runtimeQuotaSnapshots = new ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore();
  if (input.spent) runtimeQuotaSnapshots.recordSnapshot({
    serviceId: SERVICE_ID, groupId, profileId: 'A',
    snapshot: {
      v: 1, serviceId: SERVICE_ID, profileId: 'A', fetchedAt: NOW - 1, staleAfterMs: 300_000,
      planLabel: 'Max', accountLabel: 'A',
      meters: [{ meterId: 'seven_day_fable', label: 'Fable', used: null, limit: null, unit: 'unknown',
        utilizationPct: 100, remainingPct: 0, resetsAt: NOW + 600_000, status: 'ok', details: {} }],
    },
  });
  const group = () => ({
    v: 1, serviceId: SERVICE_ID, groupId, displayName: null, activeProfileId: active, generation,
    runtimeStateRevision: 0,
    policy: ConnectedServiceAuthGroupPolicyV1Schema.parse({ autoSwitch: true, strategy: 'priority' }),
    state: { v: 1 },
    members: (['A', 'B'] as const).map((profileId, index) => ({
      v: 1, serviceId: SERVICE_ID, groupId, profileId, priority: index + 1, enabled: true,
      state: { v: 1 }, createdAt: 1, updatedAt: 1,
    })),
    createdAt: 1, updatedAt: 1,
  });
  const api: Record<string, unknown> = {
    getConnectedServiceAuthGroup: async () => group(),
    getAccountEncryptionMode: async () => 'plain',
    getConnectedServiceCredentialPlain: async (request: { profileId: string }) => {
      credentialReads.push(request.profileId);
      throw new CredentialReadReached(request.profileId);
    },
    updateConnectedServiceAuthGroupRuntimeState: async () => group(),
    updateConnectedServiceAuthGroupActiveProfile: async (request: { activeProfileId: 'A' | 'B' }) => {
      activeProfileWrites.push(request.activeProfileId);
      active = request.activeProfileId;
      generation += 1;
      return group();
    },
  };
  const readMemberHolds = async () => input.memberHolds;
  const authGroupSwitchCoordinator = input.withCoordinator
    ? createDaemonConnectedServiceAuthGroupSwitchCoordinator({
      api: api as unknown as ApiClient,
      readMemberHolds,
      runtimeQuotaSnapshots: new ConnectedServiceAuthGroupRuntimeQuotaSnapshotStore(),
      quotaFreshnessMs: 60_000,
      nowMs: () => NOW,
      resolveCurrentCredentialRevision: async () => null,
      restartSession: async () => {},
    } as unknown as Parameters<typeof createDaemonConnectedServiceAuthGroupSwitchCoordinator>[0])
    : null;
  const outcome = await resolveConnectedServiceAuthForSpawnOfExactBindings({
    agentId: 'claude',
    modelId: input.modelId,
    vendorResumeId: input.vendorResumeId,
    runtimeQuotaSnapshots,
    connectedServicesBindingsRaw: {
      v: 1,
      bindingsByServiceId: {
        [SERVICE_ID]: input.selection === 'group'
          ? { source: 'connected', selection: 'group', groupId, profileId: 'A' }
          : { source: 'connected', selection: 'profile', profileId: 'A' },
      },
    },
    materializationKey: 'holds',
    nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
    activeServerDir: join(dir, 'server'),
    baseDir: join(dir, 'base'),
    credentials,
    api: api as unknown as ApiClient,
    nowMs: () => NOW,
    processEnv: { HOME: join(dir, 'home') },
    readMemberHolds,
    authGroupSwitchCoordinator,
  } as unknown as Parameters<typeof resolveConnectedServiceAuthForSpawnOfExactBindings>[0]).then(
    () => ({ kind: 'resolved' as const, error: null }),
    (error: unknown) => ({ kind: 'refused' as const, error }),
  );
  return { outcome, credentialReads, activeProfileWrites };
}

describe('resolveConnectedServiceAuthForSpawn member holds', () => {
  const providerFetch = vi.fn(async () => {
    throw new Error('no provider request is permitted');
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    providerFetch.mockClear();
  });

  it('checks family holds at the last admission before materialization', async () => {
    const memberHolds: ConnectedServiceMemberHoldView = {
      status: 'readable', holdsByProfileId: new Map(),
      modelHolds: [{ serviceId: SERVICE_ID, profileId: 'A', model: 'fable', reason: 'spent',
        source: 'operator', heldAtMs: NOW - 1, lifetime: { kind: 'until_released' } }],
    };
    const spawn = (modelId: string) => spawnWith({ selection: 'group', memberHolds, withCoordinator: false, modelId });
    expect((await spawn('claude-fable-5-2')).outcome.error).toBeInstanceOf(ConnectedServiceGroupMemberHeldForSpawnError);
    expect((await spawn('claude-sonnet-4-6')).credentialReads).toEqual(['A']);
    const resume = await spawnWith({ selection: 'group', memberHolds, withCoordinator: false, vendorResumeId: 'busy' });
    expect(resume.outcome.error).toBeInstanceOf(ConnectedServiceGroupMemberHeldForSpawnError);
  });

  it('checks all family windows when the model of a resumed conversation is unknown', async () => {
    const result = await spawnWith({ selection: 'group', memberHolds: heldView([]), withCoordinator: false,
      vendorResumeId: 'busy', spent: true });
    expect(result.credentialReads).toEqual([]);
  });

  it.each([undefined, 'default', 'fable', 'claude-fable-5-2'])('scopes a spent Fable week for %s', async modelId => {
    const result = await spawnWith({ selection: 'group', memberHolds: heldView([]), withCoordinator: false, modelId, spent: true });
    expect(result.credentialReads).toEqual(!modelId || modelId === 'default' ? ['A'] : []);
  });

  it.each([undefined, 'default'])('keeps the active account for the Claude default (%s)', async modelId => {
    const result = await spawnWith({ selection: 'group', memberHolds: heldView([]), withCoordinator: true, modelId, spent: true });
    expect(result.activeProfileWrites).toEqual([]);
    expect(result.credentialReads).toEqual(['A']);
  });

  it('refuses a spent Claude week before shared spawn even without a switch coordinator', async () => {
    const spawn = (modelId: string) => spawnWith({
      selection: 'group', memberHolds: heldView([]), withCoordinator: false, modelId, spent: true,
    });
    expect((await spawn('claude-fable-5-2')).credentialReads).toEqual([]);
    expect((await spawn('claude-opus-5-5')).credentialReads).toEqual(['A']);
  });

  it('refuses a group spawn onto a held active member before any credential is read', async () => {
    vi.stubGlobal('fetch', providerFetch);
    const { outcome, credentialReads } = await spawnWith({
      selection: 'group', memberHolds: heldView([['A', 'until_released']]), withCoordinator: false,
    });
    expect(outcome.error).toBeInstanceOf(ConnectedServiceGroupMemberHeldForSpawnError);
    expect((outcome.error as ConnectedServiceGroupMemberHeldForSpawnError).exclusion).toMatchObject({ reason: 'held', retryAtMs: null });
    expect(credentialReads).toEqual([]);
    expect(providerFetch).not.toHaveBeenCalled();
  });

  it('refuses when hold state is unreadable rather than spawning as if there were no holds', async () => {
    const { outcome, credentialReads } = await spawnWith({
      selection: 'group', memberHolds: { status: 'unreadable', error: 'invalid member hold file' }, withCoordinator: false,
    });
    expect(outcome.error).toBeInstanceOf(ConnectedServiceGroupMemberHeldForSpawnError);
    expect((outcome.error as Error).message).toContain('invalid member hold file');
    expect(credentialReads).toEqual([]);
  });

  it('spawns as the unheld active member, and after an until-hold expires', async () => {
    const unheld = await spawnWith({ selection: 'group', memberHolds: heldView([['B', 'until_released']]), withCoordinator: false });
    expect(unheld.outcome.error).toBeInstanceOf(ConnectedServiceCredentialResolutionError);
    expect(unheld.credentialReads).toEqual(['A']);
    const expired = await spawnWith({ selection: 'group', memberHolds: heldView([['A', NOW]]), withCoordinator: false });
    expect(expired.credentialReads).toEqual(['A']);
  });

  it('moves a group spawn off a held active member through the switch coordinator', async () => {
    const { outcome, credentialReads, activeProfileWrites } = await spawnWith({
      selection: 'group', memberHolds: heldView([['A', NOW + 60_000]]), withCoordinator: true,
    });
    expect(activeProfileWrites).toEqual(['B']);
    expect(outcome.error).toBeInstanceOf(ConnectedServiceCredentialResolutionError);
    expect(credentialReads).toEqual(['B']);
  });

  it('does not apply group holds to an explicit profile selection', async () => {
    const { outcome, credentialReads } = await spawnWith({
      selection: 'profile', memberHolds: heldView([['A', 'until_released']]), withCoordinator: false,
    });
    expect(outcome.error).toBeInstanceOf(ConnectedServiceCredentialResolutionError);
    expect(credentialReads).toEqual(['A']);
  });
});
