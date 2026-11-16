import type { ConnectedServiceAuthGroupV1, ConnectedServiceId } from '@happier-dev/protocol';
import { ConnectedServiceIdSchema } from '@happier-dev/protocol';

import { ConnectedServiceAuthGroupGenerationConflictError } from '@/api/connectedServices/connectedServiceCredentialApi';

/** The enabling configuration: a comma-separated list of connected-service ids. */
export const CONNECTED_SERVICE_GROUPS_FULL_MEMBERSHIP_ENV_KEY = 'HAPPIER_CONNECTED_SERVICE_GROUPS_FULL_MEMBERSHIP';

const DEFAULT_INTERVAL_MS = 5 * 60_000;

export type ConnectedServiceGroupFullMembershipApi = Readonly<{
  listConnectedServiceProfiles(params: { serviceId: ConnectedServiceId; forceRefresh?: boolean }): Promise<Readonly<{
    profiles: ReadonlyArray<Readonly<{ profileId: string }>>;
  }>>;
  listConnectedServiceAuthGroups(params: { serviceId: ConnectedServiceId }): Promise<readonly ConnectedServiceAuthGroupV1[]>;
  getConnectedServiceAuthGroup(params: { serviceId: ConnectedServiceId; groupId: string }): Promise<ConnectedServiceAuthGroupV1 | null>;
  createConnectedServiceAuthGroupMember(params: {
    serviceId: ConnectedServiceId;
    groupId: string;
    profileId: string;
    priority?: number;
    enabled?: boolean;
    expectedGeneration: number;
  }): Promise<ConnectedServiceAuthGroupV1>;
}>;

export type ConnectedServiceGroupMemberAddition = Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string;
  profileId: string;
  generation: number;
}>;

export type ConnectedServiceGroupFullMembershipFailure = Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string | null;
  profileId: string | null;
  error: string;
}>;

export type ConnectedServiceGroupFullMembershipResult = Readonly<{
  added: readonly ConnectedServiceGroupMemberAddition[];
  failures: readonly ConnectedServiceGroupFullMembershipFailure[];
}>;

/** Parses the enabling configuration; unknown ids are refused rather than ignored. */
export function parseConnectedServiceGroupsFullMembershipServiceIds(
  raw: string | undefined,
): Readonly<{ serviceIds: readonly ConnectedServiceId[]; invalid: readonly string[] }> {
  const entries = (raw ?? '').split(',').map((entry) => entry.trim()).filter((entry) => entry.length > 0);
  const serviceIds: ConnectedServiceId[] = [];
  const invalid: string[] = [];
  for (const entry of entries) {
    const parsed = ConnectedServiceIdSchema.safeParse(entry);
    if (!parsed.success) invalid.push(entry);
    else if (!serviceIds.includes(parsed.data)) serviceIds.push(parsed.data);
  }
  return { serviceIds, invalid };
}

function nextPriority(group: ConnectedServiceAuthGroupV1): number {
  return group.members.reduce((max, member) => Math.max(max, member.priority), 0) + 1;
}

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/**
 * Adds every stored profile of each configured service to every group of that service that lacks
 * it, so a newly connected subscription joins automatically. Existing member rows (their enabled
 * flag, priority and runtime state) are never changed or removed; a deliberately disabled member
 * stays disabled. Each addition is generation-checked; a conflict reloads the group and retries
 * once, so a concurrent edit is never overwritten.
 */
export async function reconcileConnectedServiceGroupFullMembership(input: Readonly<{
  api: ConnectedServiceGroupFullMembershipApi;
  serviceIds: readonly ConnectedServiceId[];
}>): Promise<ConnectedServiceGroupFullMembershipResult> {
  const added: ConnectedServiceGroupMemberAddition[] = [];
  const failures: ConnectedServiceGroupFullMembershipFailure[] = [];
  for (const serviceId of input.serviceIds) {
    let profileIds: string[];
    let groups: readonly ConnectedServiceAuthGroupV1[];
    try {
      const profiles = await input.api.listConnectedServiceProfiles({ serviceId, forceRefresh: true });
      profileIds = [...new Set(profiles.profiles.map((profile) => profile.profileId.trim()).filter(Boolean))];
      groups = await input.api.listConnectedServiceAuthGroups({ serviceId });
    } catch (error) {
      failures.push({ serviceId, groupId: null, profileId: null, error: describeError(error) });
      continue;
    }
    for (const listed of groups) {
      let group = listed;
      for (const profileId of profileIds) {
        if (group.members.some((member) => member.profileId === profileId)) continue;
        try {
          group = await addMember({ api: input.api, serviceId, group, profileId });
          if (group.members.some((member) => member.profileId === profileId)) {
            added.push({ serviceId, groupId: group.groupId, profileId, generation: group.generation });
          }
        } catch (error) {
          failures.push({ serviceId, groupId: group.groupId, profileId, error: describeError(error) });
        }
      }
    }
  }
  return { added, failures };
}

async function addMember(input: Readonly<{
  api: ConnectedServiceGroupFullMembershipApi;
  serviceId: ConnectedServiceId;
  group: ConnectedServiceAuthGroupV1;
  profileId: string;
}>): Promise<ConnectedServiceAuthGroupV1> {
  const create = (group: ConnectedServiceAuthGroupV1) => input.api.createConnectedServiceAuthGroupMember({
    serviceId: input.serviceId,
    groupId: group.groupId,
    profileId: input.profileId,
    priority: nextPriority(group),
    enabled: true,
    expectedGeneration: group.generation,
  });
  try {
    return await create(input.group);
  } catch (error) {
    if (!(error instanceof ConnectedServiceAuthGroupGenerationConflictError)) throw error;
    const reloaded = await input.api.getConnectedServiceAuthGroup({ serviceId: input.serviceId, groupId: input.group.groupId });
    if (!reloaded) throw new Error(`group ${input.group.groupId} disappeared during membership reconciliation`);
    if (reloaded.members.some((member) => member.profileId === input.profileId)) return reloaded;
    return await create(reloaded);
  }
}

/** Runs the reconciliation at start and on an interval; overlapping passes are skipped. */
export class ConnectedServiceGroupFullMembershipReconciler {
  private timer: ReturnType<typeof setInterval> | null = null;
  private running: Promise<void> | null = null;

  constructor(private readonly input: Readonly<{
    api: ConnectedServiceGroupFullMembershipApi;
    serviceIds: readonly ConnectedServiceId[];
    intervalMs?: number;
    onResult: (result: ConnectedServiceGroupFullMembershipResult) => void;
    onError: (error: unknown) => void;
  }>) {}

  runOnce(): Promise<void> {
    if (this.running) return this.running;
    this.running = reconcileConnectedServiceGroupFullMembership({ api: this.input.api, serviceIds: this.input.serviceIds })
      .then((result) => this.input.onResult(result), (error) => this.input.onError(error))
      .finally(() => { this.running = null; });
    return this.running;
  }

  start(): void {
    if (this.timer || this.input.serviceIds.length === 0) return;
    void this.runOnce();
    this.timer = setInterval(() => { void this.runOnce(); }, this.input.intervalMs ?? DEFAULT_INTERVAL_MS);
    this.timer.unref?.();
  }

  stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
}
