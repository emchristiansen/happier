import {
  ConnectedServiceBindingsV1Schema,
  ConnectedServiceIdSchema,
  type ConnectedServiceBindingsV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';

import type { TrackedSession } from '@/daemon/types';

import {
  HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY,
  findConnectedServiceChildSelection,
  readConnectedServiceChildSelectionsFromEnv,
  serializeConnectedServiceChildSelections,
  type ConnectedServiceChildSelection,
} from '../connectedServiceChildEnvironment';
import { buildRuntimeActiveBindings } from '../runtimeRegistry/identity';
import type { ConnectedServiceRuntimeTarget } from '../runtimeRegistry/target';
import { resolveTrackedConnectedServiceBindingsRaw } from '../trackedSessionConnectedServiceBindings';
import type { RegisteredRuntimeAuthFailureSourceResolution } from './handleConnectedServiceRuntimeAuthFailureForSession';
import { isPerSessionMemberHomeRegistration } from './isPerSessionMemberHomeRegistration';
import type { ConnectedServiceRuntimeFailureClassification } from './types';

/** Where a lost registered binding was re-established from, in the order they are tried. */
export type RuntimeAuthFailureSourceBindingRestorationSource =
  | 'tracked_selections'
  | 'session_pool_binding'
  | 'account_default_pool';

export type RuntimeAuthFailureSourceBindingRestoration = Readonly<{
  sessionId: string;
  serviceId: ConnectedServiceId;
  source: RuntimeAuthFailureSourceBindingRestorationSource;
}>;

/** Why a lost registered binding was NOT re-established; each is logged, none is silent. */
export type RuntimeAuthFailureSourceBindingRestorationFailureReason =
  /** The report names no service this daemon knows. */
  | 'unknown_service'
  /** Neither spawn options nor a webhook directory exist to register the session from. */
  | 'no_session_options'
  /** Neither the session nor the account's spawn defaults bind the reported service to a pool. */
  | 'no_pool'
  /** The report lacks the profile or credential revision, names another pool, or (group mode) lacks a generation. */
  | 'reported_selection_outside_pool'
  /** The reported profile is not a verified member of the session's group. */
  | 'reported_member_not_in_group'
  /** The restored selection was registered but the registry still holds no binding for the service. */
  | 'restored_selection_did_not_bind';

export type RuntimeAuthFailureSourceBindingRestorationFailure = Readonly<{
  sessionId: string;
  serviceId: string | null;
  reason: RuntimeAuthFailureSourceBindingRestorationFailureReason;
}>;

type ConnectedServiceBindingSelection = ConnectedServiceBindingsV1['bindingsByServiceId'][string];
type ConnectedBindingSelection = Extract<ConnectedServiceBindingSelection, Readonly<{ source: 'connected' }>>;

function readConnectedBinding(bindings: ConnectedServiceBindingsV1 | null, serviceId: ConnectedServiceId): ConnectedBindingSelection | null {
  const binding = bindings?.bindingsByServiceId[serviceId];
  return binding?.source === 'connected' ? binding : null;
}

function parseBindings(value: unknown): ConnectedServiceBindingsV1 | null {
  const parsed = ConnectedServiceBindingsV1Schema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

function readTrimmed(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

/**
 * The selection the runner reported it is running on, accepted only inside the pool the daemon
 * itself records for the session (or, with no record, the account's default pool for spawns). The
 * runner's report is drawn from the environment it was launched with, i.e. the original spawn's
 * selections, which the daemon lost; the pool check keeps the daemon the authority on WHICH pool.
 */
function readReportedSelectionInPool(
  serviceId: ConnectedServiceId,
  classification: ConnectedServiceRuntimeFailureClassification,
  pool: ConnectedBindingSelection,
): ConnectedServiceChildSelection | null {
  const profileId = readTrimmed(classification.profileId);
  const credentialRevision = classification.credentialRevision ?? null;
  if (!profileId || !credentialRevision) return null;
  const reportedGroupId = readTrimmed(classification.groupId);
  if (pool.selection === 'profile') {
    if (reportedGroupId !== null || pool.profileId !== profileId) return null;
    return { kind: 'profile', serviceId, profileId, credentialRevision };
  }
  if (reportedGroupId !== pool.groupId) return null;
  if (classification.perSessionMemberHome === true) {
    // A per-session member home runs on its own profile selection inside the session's group. The
    // runner reports the member it was LAUNCHED on, a fact about the live process; the recorded
    // member may have drifted since (a re-draw, a superseded recovery; incident 2026-12-06). Any
    // member of the group is accepted here, and the caller verifies membership with the daemon's
    // own group read before restoring.
    return { kind: 'profile', serviceId, profileId, credentialRevision };
  }
  const generation = classification.groupGeneration;
  if (typeof generation !== 'number' || !Number.isInteger(generation) || generation < 0) return null;
  return {
    kind: 'group', serviceId, groupId: pool.groupId,
    activeProfileId: profileId, fallbackProfileId: profileId, generation, credentialRevision,
  };
}

function withSelection(
  environment: Record<string, string>,
  selection: ConnectedServiceChildSelection,
): Record<string, string> {
  const selections = new Map<ConnectedServiceId, ConnectedServiceChildSelection>();
  for (const existing of readConnectedServiceChildSelectionsFromEnv(environment)) {
    selections.set(existing.serviceId, existing);
  }
  selections.set(selection.serviceId, selection);
  const serialized = serializeConnectedServiceChildSelections(selections);
  return serialized ? { ...environment, [HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY]: serialized } : environment;
}

function resolveRegistered(
  target: Pick<ConnectedServiceRuntimeTarget, 'activeBindings' | 'connectedServiceSelections' | 'connectedServicesBindingsRaw'> | null,
  serviceId: ConnectedServiceId | null,
): RegisteredRuntimeAuthFailureSourceResolution {
  if (!target) return { status: 'absent', reason: 'session_unregistered', registeredServiceIds: [] };
  const binding = serviceId
    ? target.activeBindings.find((candidate) => candidate.serviceId === serviceId) ?? null
    : null;
  if (!binding) {
    return {
      status: 'absent',
      reason: 'service_unbound',
      registeredServiceIds: target.activeBindings.map((candidate) => candidate.serviceId),
    };
  }
  const perSessionMemberHome = isPerSessionMemberHomeRegistration({
    binding,
    selections: target.connectedServiceSelections,
    bindingsRaw: target.connectedServicesBindingsRaw,
  });
  return {
    status: 'bound',
    binding: {
      serviceId: binding.serviceId,
      groupId: binding.groupId,
      profileId: binding.profileId,
      generation: binding.generation,
      credentialRevision: binding.credentialRevision,
    },
    ...(perSessionMemberHome ? { perSessionMemberHome: true } : {}),
  };
}

/**
 * The canonical daemon resolver of a session's REGISTERED connected-service binding, used to
 * authorize a limit or auth-failure switch, with a backstop for a lost binding.
 *
 * Backstop (incident 2026-12-01): resumes of already-running role sessions dropped their
 * connected-service selections from the tracked spawn options, so their registrations had no
 * binding and every limit switch was refused with 503 registered_binding_absent / service_unbound;
 * twelve role sessions sat unbound, each dying silently at its account's limit. Where the binding is
 * absent, it is re-established and the switch proceeds. The selection comes from, in order:
 *   1. the tracked session's own selections, when present (the registration was merely stale);
 *   2. the session's recorded pool binding (spawn options or session metadata, as persisted with the
 *      session), with the member the runner reports it was launched on inside that pool;
 *   3. with no recorded binding for the service, the account's default pool for spawns of this
 *      agent kind, with the runner's reported member inside it.
 * A per-session member home is restored on the member the runner reports it was launched on, when the
 * daemon verifies that member belongs to the session's group (incident 2026-12-06: the recorded
 * member had drifted from the live runner's, and the backstop refused it silently).
 * A successful restore updates existing spawn options for the next registration and respawn.
 * Without spawn options, the webhook directory is used only for runtime registration.
 * Every lost binding that is not re-established is reported to `onBindingRestorationFailed` with its
 * reason, so no refusal is silent.
 */
export function createRegisteredRuntimeAuthFailureSourceResolver(deps: Readonly<{
  getTargetBySessionId: (sessionId: string) => ConnectedServiceRuntimeTarget | null;
  registerTrackedSession: (tracked: TrackedSession) => ConnectedServiceRuntimeTarget | null;
  isGroupMember: (serviceId: ConnectedServiceId, groupId: string, profileId: string) => Promise<boolean>;
  resolveAccountDefaultBindings: (tracked: TrackedSession) => Promise<ConnectedServiceBindingsV1 | null>;
  onBindingRestored?: (restoration: RuntimeAuthFailureSourceBindingRestoration, tracked: TrackedSession) => void;
  onBindingRestorationFailed: (failure: RuntimeAuthFailureSourceBindingRestorationFailure) => void;
}>) {
  return async function resolve(input: Readonly<{
    sessionId: string;
    tracked: TrackedSession;
    classification: ConnectedServiceRuntimeFailureClassification;
  }>): Promise<RegisteredRuntimeAuthFailureSourceResolution> {
    const parsedServiceId = ConnectedServiceIdSchema.safeParse(input.classification.serviceId);
    const serviceId = parsedServiceId.success ? parsedServiceId.data : null;
    const target = deps.getTargetBySessionId(input.sessionId);
    const registered = resolveRegistered(target, serviceId);
    if (registered.status === 'bound') return registered;
    const fail = (reason: RuntimeAuthFailureSourceBindingRestorationFailureReason): RegisteredRuntimeAuthFailureSourceResolution => {
      deps.onBindingRestorationFailed({ sessionId: input.sessionId, serviceId: serviceId ?? null, reason });
      return registered;
    };
    if (!serviceId) return fail('unknown_service');

    const tracked = input.tracked;
    const originalOptions = tracked.spawnOptions;
    const spawnOptions: NonNullable<TrackedSession['spawnOptions']> | null = tracked.spawnOptions
      ?? (() => {
        const directory = readTrimmed(tracked.happySessionMetadataFromLocalWebhook?.path);
        return directory ? { directory } : null;
      })();
    if (!spawnOptions) return fail('no_session_options');
    const environment = spawnOptions.environmentVariables ?? (!originalOptions && target ? target.connectedServiceSelectionsEnv : {});
    const trackedBindings = parseBindings(resolveTrackedConnectedServiceBindingsRaw(tracked));
    const recordedBindings = !originalOptions && target
      ? { v: 1 as const, bindingsByServiceId: {
        ...parseBindings(target.connectedServicesBindingsRaw)?.bindingsByServiceId,
        ...trackedBindings?.bindingsByServiceId,
      } }
      : trackedBindings;

    const restore = (
      source: RuntimeAuthFailureSourceBindingRestorationSource,
      next: Readonly<{ environmentVariables: Record<string, string>; connectedServices: ConnectedServiceBindingsV1 }>,
    ): RegisteredRuntimeAuthFailureSourceResolution | null => {
      const candidate = {
        ...spawnOptions,
        connectedServices: next.connectedServices,
        environmentVariables: next.environmentVariables,
      };
      const resolution = resolveRegistered(deps.registerTrackedSession({ ...tracked, spawnOptions: candidate }), serviceId);
      if (resolution.status !== 'bound') {
        // Leave the session exactly as it was when the restored selection does not bind.
        deps.registerTrackedSession(originalOptions || !target ? tracked : {
          ...tracked,
          spawnOptions: { ...spawnOptions, environmentVariables: environment, connectedServices: recordedBindings ?? undefined },
        });
        return null;
      }
      // A webhook directory alone cannot reconstruct a session marker.
      if (originalOptions) tracked.spawnOptions = candidate;
      deps.onBindingRestored?.({ sessionId: input.sessionId, serviceId, source }, tracked);
      return resolution;
    };

    const recordedPool = readConnectedBinding(recordedBindings, serviceId);
    if (tracked.pid !== 0 && recordedPool && recordedBindings && findConnectedServiceChildSelection(environment, serviceId)) {
      const restored = restore('tracked_selections', { environmentVariables: environment, connectedServices: recordedBindings });
      if (restored) return restored;
    }
    const beforeLookup = deps.getTargetBySessionId(input.sessionId);
    if (tracked.pid === 0 && !recordedPool) return fail('no_pool');
    const pool = recordedPool ?? readConnectedBinding(await deps.resolveAccountDefaultBindings(tracked), serviceId);
    const selection = pool && readReportedSelectionInPool(serviceId, input.classification, pool);
    const memberVerified = selection && pool?.selection === 'group'
      ? await deps.isGroupMember(serviceId, pool.groupId, selection.kind === 'group' ? selection.activeProfileId : selection.profileId)
      : true;

    // Another restoration or resume may have changed the authoritative inputs during either read.
    if (tracked.spawnOptions !== originalOptions || deps.getTargetBySessionId(input.sessionId) !== beforeLookup) {
      return resolve(input);
    }
    if (!pool) return fail('no_pool');
    if (!selection) return fail('reported_selection_outside_pool');
    if (!memberVerified) return fail('reported_member_not_in_group');
    if (tracked.pid === 0 && recordedBindings) {
      // Project the same verified selection without entering a nonexistent
      // process into the live registry or writing a marker for PID zero.
      const source = { connectedServicesBindingsRaw: recordedBindings, connectedServiceSelections: [selection] };
      return resolveRegistered({ ...source, activeBindings: buildRuntimeActiveBindings(source) }, serviceId);
    }
    return restore(recordedPool ? 'session_pool_binding' : 'account_default_pool', {
      environmentVariables: withSelection(environment, selection),
      connectedServices: {
        v: 1,
        bindingsByServiceId: { ...recordedBindings?.bindingsByServiceId, [serviceId]: pool },
      },
    }) ?? fail('restored_selection_did_not_bind');
  };
}
