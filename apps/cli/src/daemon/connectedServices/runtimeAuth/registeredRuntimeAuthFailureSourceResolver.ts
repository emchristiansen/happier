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
    // A per-session member home runs on its own profile selection; the session's group binding
    // must record that member as its own, or the restored registration would not be exact.
    const memberProfileId = pool.member?.profileId ?? pool.materializedAssignment?.profileId ?? null;
    if (memberProfileId !== profileId) return null;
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
  target: ConnectedServiceRuntimeTarget | null,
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
 * The re-established selection is written back into the tracked spawn options, so later
 * registrations, respawns and the session marker keep it. Only when none of these yields a selection
 * is the absence reported, as before.
 */
export function createRegisteredRuntimeAuthFailureSourceResolver(deps: Readonly<{
  getTargetBySessionId: (sessionId: string) => ConnectedServiceRuntimeTarget | null;
  registerTrackedSession: (tracked: TrackedSession) => ConnectedServiceRuntimeTarget | null;
  resolveAccountDefaultBindings: (tracked: TrackedSession) => Promise<ConnectedServiceBindingsV1 | null>;
  onBindingRestored?: (restoration: RuntimeAuthFailureSourceBindingRestoration, tracked: TrackedSession) => void;
}>) {
  return async (input: Readonly<{
    sessionId: string;
    tracked: TrackedSession;
    classification: ConnectedServiceRuntimeFailureClassification;
  }>): Promise<RegisteredRuntimeAuthFailureSourceResolution> => {
    const parsedServiceId = ConnectedServiceIdSchema.safeParse(input.classification.serviceId);
    const serviceId = parsedServiceId.success ? parsedServiceId.data : null;
    const registered = resolveRegistered(deps.getTargetBySessionId(input.sessionId), serviceId);
    if (registered.status === 'bound' || !serviceId) return registered;

    const tracked = input.tracked;
    const spawnOptions: NonNullable<TrackedSession['spawnOptions']> | null = tracked.spawnOptions
      ?? (() => {
        const directory = readTrimmed(tracked.happySessionMetadataFromLocalWebhook?.path);
        return directory ? { directory } : null;
      })();
    if (!spawnOptions) return registered;
    const environment = spawnOptions.environmentVariables ?? {};
    const recordedBindings = parseBindings(resolveTrackedConnectedServiceBindingsRaw(tracked));

    const restore = (
      source: RuntimeAuthFailureSourceBindingRestorationSource,
      next: Readonly<{ environmentVariables: Record<string, string>; connectedServices: ConnectedServiceBindingsV1 }>,
    ): RegisteredRuntimeAuthFailureSourceResolution | null => {
      const previous = tracked.spawnOptions;
      tracked.spawnOptions = {
        ...spawnOptions,
        connectedServices: next.connectedServices,
        environmentVariables: next.environmentVariables,
      };
      const resolution = resolveRegistered(deps.registerTrackedSession(tracked), serviceId);
      if (resolution.status !== 'bound') {
        // Leave the session exactly as it was when the restored selection does not bind.
        if (previous) tracked.spawnOptions = previous;
        else delete tracked.spawnOptions;
        deps.registerTrackedSession(tracked);
        return null;
      }
      deps.onBindingRestored?.({ sessionId: input.sessionId, serviceId, source }, tracked);
      return resolution;
    };

    const recordedPool = readConnectedBinding(recordedBindings, serviceId);
    if (recordedPool && recordedBindings && findConnectedServiceChildSelection(environment, serviceId)) {
      const restored = restore('tracked_selections', { environmentVariables: environment, connectedServices: recordedBindings });
      if (restored) return restored;
    }
    if (recordedPool && recordedBindings) {
      const selection = readReportedSelectionInPool(serviceId, input.classification, recordedPool);
      if (!selection) return registered;
      return restore('session_pool_binding', {
        environmentVariables: withSelection(environment, selection),
        connectedServices: recordedBindings,
      }) ?? registered;
    }
    const defaultPool = readConnectedBinding(await deps.resolveAccountDefaultBindings(tracked), serviceId);
    if (!defaultPool) return registered;
    const selection = readReportedSelectionInPool(serviceId, input.classification, defaultPool);
    if (!selection) return registered;
    return restore('account_default_pool', {
      environmentVariables: withSelection(environment, selection),
      connectedServices: {
        v: 1,
        bindingsByServiceId: { ...recordedBindings?.bindingsByServiceId, [serviceId]: defaultPool },
      },
    }) ?? registered;
  };
}
