import {
  findConnectedServiceBindingSelectionFromSessionMetadata,
  type ConnectedServiceChildSelection,
  type ConnectedServiceRuntimeAuthMetadataSession,
} from '../connectedServiceChildEnvironment';

/**
 * The group of the per-session member home this runner was launched on, or null when it was not
 * launched on one. A member home is a runner launched with its own profile selection while the
 * session's binding is a connected group that records that profile as its applied member, or as a
 * pending member-home target. The applied member keeps serving, and its failures stay attributable,
 * while another target is pending (R19-PENDING-SOURCE-01); a group-home pending target is never a
 * member home.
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
  const launchedOnMemberHome = binding.member?.profileId === selection.profileId
    || (pending !== undefined && pending.home !== 'group' && pending.profileId === selection.profileId);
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
export function withPerSessionMemberHomeReport<T extends Readonly<{ profileId?: string | null; groupId?: string | null }>>(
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
  return { ...classification, groupId, perSessionMemberHome: true };
}
