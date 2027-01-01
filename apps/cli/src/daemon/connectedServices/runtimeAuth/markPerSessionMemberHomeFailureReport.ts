import { ConnectedServiceIdSchema } from '@happier-dev/protocol';
import type { TrackedSession } from '@/daemon/types';
import { readLiveConnectedServiceBinding } from '../trackedSessionConnectedServiceBindings';
import type { ConnectedServiceRuntimeTarget } from '../runtimeRegistry/target';
import { isPerSessionMemberHomeRegistration } from './isPerSessionMemberHomeRegistration';
import type { ConnectedServiceRuntimeFailureClassification } from './types';
import {
  findConnectedServiceBindingSelectionFromSessionMetadata,
  readConnectedServiceChildSelectionsFromEnv,
  type ConnectedServiceChildSelection,
  type ConnectedServiceRuntimeAuthMetadataSession,
} from '../connectedServiceChildEnvironment';

/**
 * The group of the per-session member home this runner was launched on, or null when it was not
 * launched on one. A member home is a runner launched with its own profile selection while the
 * session's binding is a connected group that carries per-session ownership: an applied member, or a
 * pending member-home target. A group-home pending target with no applied member is never a member
 * home.
 *
 * WHICH member the binding names does not decide it (incident 2026-12-06, brain-designer): a runner
 * launched by a failover whose decision was still proposed read a metadata snapshot that named the
 * previous member, so its Fable-limit notice was dropped before any report. The launch selection is a
 * fact about this process; the runner reports it, and the daemon authorizes the report against its
 * own registered member-home binding (`isPerSessionMemberHomeRegistration`).
 */
export function resolvePerSessionMemberHomeGroupId(input: Readonly<{
  session: ConnectedServiceRuntimeAuthMetadataSession;
  launchSelection: ConnectedServiceChildSelection | null;
}>): string | null {
  const selection = input.launchSelection;
  if (selection?.kind !== 'profile') return null;
  const binding = findConnectedServiceBindingSelectionFromSessionMetadata(input.session, selection.serviceId);
  if (binding?.source !== 'connected' || binding.selection !== 'group') return null;
  const pending = binding.materializedAssignment;
  const launchedOnMemberHome = binding.member !== undefined || (pending !== undefined && pending.home !== 'group');
  return launchedOnMemberHome ? binding.groupId : null;
}

/**
 * Every runner reports a failure of a per-session member home in that home's exact form: the session
 * binding's group, its own profile and credential revision, no group generation (no shared generation
 * applies to a member's own home), and `perSessionMemberHome: true`. The daemon verifies that form
 * against the runner's registered member-home binding (`isPerSessionMemberHomeRegistration`); without
 * the group the report never matches the registration, and the per-session failover never starts.
 * A report that already names a group, or that names another profile than the launched one, is
 * returned unchanged, as is any report from a runner not launched on a member home.
 */
export function withPerSessionMemberHomeReport<T extends Readonly<{ profileId?: string | null; groupId?: string | null; credentialRevision?: string | null }>>(
  input: Readonly<{
    session: ConnectedServiceRuntimeAuthMetadataSession;
    launchSelection: ConnectedServiceChildSelection | null;
    classification: T;
  }>,
): T {
  const { classification, launchSelection } = input;
  if (classification.groupId) return classification;
  if (launchSelection?.kind !== 'profile') return classification;
  if (!classification.profileId || classification.profileId !== launchSelection.profileId) return classification;
  const groupId = resolvePerSessionMemberHomeGroupId(input);
  if (groupId === null) return classification;
  return {
    ...classification, groupId, perSessionMemberHome: true,
    ...(!classification.credentialRevision && launchSelection.credentialRevision
      ? { credentialRevision: launchSelection.credentialRevision } : {}),
  };
}

/** Resolve the launch once, before the failed turn and the daemon report diverge. */
export function attributeMemberHomeFailure<T extends Readonly<{
  serviceId: string;
  profileId?: string | null;
  groupId?: string | null;
}>>(session: ConnectedServiceRuntimeAuthMetadataSession, env: NodeJS.ProcessEnv, classification: T): T {
  if (classification.groupId || !classification.profileId) return classification;
  const launchSelection = readConnectedServiceChildSelectionsFromEnv(env)
    .find(selection => selection.serviceId === classification.serviceId) ?? null;
  return withPerSessionMemberHomeReport({ session, launchSelection, classification });
}

export type FailureRegistration = ConnectedServiceRuntimeTarget | TrackedSession;

/** Only the daemon's own session registration can complete a legacy pool identity. */
export function registeredFailureBinding(
  registration: FailureRegistration | null | undefined,
  sessionId: string,
  serviceId: string | undefined,
) {
  if (registration && !('activeBindings' in registration)) {
    if (registration.happySessionId !== sessionId) return undefined;
    const service = ConnectedServiceIdSchema.safeParse(serviceId);
    if (!service.success) return undefined;
    const pool = readLiveConnectedServiceBinding(registration, service.data);
    if (pool?.source !== 'connected' || pool.selection !== 'group') return undefined;
    return {
      serviceId: service.data, groupId: pool.groupId,
      durableMemberHome: Boolean(pool.member || (pool.materializedAssignment && pool.materializedAssignment.home !== 'group')),
    };
  }
  return registration?.sessionId === sessionId
    ? registration.activeBindings.find(binding => binding.serviceId === serviceId)
    : undefined;
}

export function completeRegisteredFailureReport(
  classification: ConnectedServiceRuntimeFailureClassification,
  sessionId: string,
  registration: FailureRegistration | null,
): ConnectedServiceRuntimeFailureClassification {
  const binding = registeredFailureBinding(registration, sessionId, classification.serviceId);
  if (!registration || !binding?.groupId || classification.groupId != null || !classification.profileId) {
    return classification;
  }
  if ('durableMemberHome' in binding) {
    // A durable pool records ownership, not an opaque credential or a shared generation.
    return { ...classification, groupId: binding.groupId, ...(binding.durableMemberHome ? { perSessionMemberHome: true } : {}) };
  }
  if (!('activeBindings' in registration)) return classification;
  const memberHome = isPerSessionMemberHomeRegistration({
    binding, selections: registration.connectedServiceSelections, bindingsRaw: registration.connectedServicesBindingsRaw,
  });
  if (!memberHome && binding.generation === null) return classification;
  return {
    ...classification,
    groupId: binding.groupId,
    groupGeneration: classification.groupGeneration ?? binding.generation,
    ...(memberHome ? { perSessionMemberHome: true } : {}),
    ...(classification.profileId === binding.profileId && !classification.credentialRevision
      ? { credentialRevision: binding.credentialRevision } : {}),
  };
}
