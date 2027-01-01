import { connectedServiceUsageRequiresOrganizationId, ConnectedServiceIdSchema } from '@happier-dev/protocol';
import { logger } from '@/ui/logger';
import type { ConnectedServiceRuntimeFailureClassification } from './types';
import { resolveConnectedServiceGroupMemberProviderAccountResolution, type ConnectedServiceGroupMemberProviderAccountIdentity } from '../shared/resolveConnectedServiceGroupMemberByProviderAccountId';

type RuntimeAuthFailureGroupMember = Readonly<{
  profileId: string;
  enabled: boolean;
}>;

function readNonEmptyString(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

/**
 * Reconcile immutable launch metadata with provider-qualified account evidence.
 *
 * Shared provider auth surfaces can advance while a long-lived runner keeps its original
 * selection environment. The provider account context observed from the live auth surface
 * can identify an exhausted account even if several member homes share it. Only a unique
 * match can redirect the reported profile. Group generation and credential revision
 * are removed when the matching member differs; exact-runtime providers can then re-establish
 * their stronger tuple through their existing live-source resolver.
 */
export async function resolveRuntimeAuthFailureSourceProfile(input: Readonly<{
  classification: ConnectedServiceRuntimeFailureClassification;
  getGroupMembers: () => Promise<readonly RuntimeAuthFailureGroupMember[] | null>;
  resolveProviderAccountIdentity: (profileId: string) => Promise<ConnectedServiceGroupMemberProviderAccountIdentity | null>;
}>): Promise<ConnectedServiceRuntimeFailureClassification> {
  const groupId = readNonEmptyString(input.classification.groupId);
  const sourceProviderAccountId = readNonEmptyString(input.classification.sourceProviderAccountId);
  const hasProviderEvidence = input.classification.providerReportedOrganizationId !== undefined;
  if (!groupId || (!sourceProviderAccountId && !hasProviderEvidence)) return input.classification;

  const unattributed = {
    ...input.classification,
    profileId: null,
    groupGeneration: null,
    credentialRevision: null,
  };
  const providerReportedOrganizationId = readNonEmptyString(input.classification.providerReportedOrganizationId);
  const capturedOrganizationId = readNonEmptyString(input.classification.sourceProviderOrganizationId);
  const unproven = (reason: string) => {
    logger.warnFile('[CONNECTED SERVICE] Runtime failure account attribution unproven; quota probe required', {
      serviceId: input.classification.serviceId, groupId,
      reportedProfileId: input.classification.profileId,
      sourceProviderOrganizationId: capturedOrganizationId,
      providerReportedOrganizationId, reason,
    });
    return unattributed;
  };
  if (hasProviderEvidence && !providerReportedOrganizationId) return unproven('provider_organization_unknown');
  if (providerReportedOrganizationId && capturedOrganizationId && providerReportedOrganizationId !== capturedOrganizationId) {
    return unproven('provider_organization_mismatch');
  }
  const serviceId = ConnectedServiceIdSchema.safeParse(input.classification.serviceId);
  if (
    input.classification.kind === 'usage_limit'
    && !capturedOrganizationId && !providerReportedOrganizationId
    && serviceId.success
    && connectedServiceUsageRequiresOrganizationId(serviceId.data)
  ) return unproven('source_organization_unknown');
  let members: readonly RuntimeAuthFailureGroupMember[] | null;
  try {
    members = await input.getGroupMembers();
  } catch {
    return unproven('group_read_failed');
  }
  if (!members || members.length === 0) return unproven('group_members_unavailable');

  const accountQualifiedMemberQuota = input.classification.kind === 'usage_limit'
    && input.classification.perSessionMemberHome && input.classification.profileId
    && input.classification.groupGeneration == null
    && sourceProviderAccountId && (!hasProviderEvidence || capturedOrganizationId === providerReportedOrganizationId);
  // A member-home report identifies the failed launch even after that profile's
  // credential disappears or changes accounts. A current alias cannot replace it.
  const reportedProfileId = readNonEmptyString(input.classification.profileId);
  if (accountQualifiedMemberQuota && reportedProfileId && members.some(member => member.profileId === reportedProfileId)) {
    const current = await input.resolveProviderAccountIdentity(reportedProfileId).catch(() => null);
    if (readNonEmptyString(current?.providerAccountId) !== sourceProviderAccountId
      || readNonEmptyString(current?.providerOrganizationId) === capturedOrganizationId) {
      return input.classification;
    }
  }
  const resolution = await resolveConnectedServiceGroupMemberProviderAccountResolution({
    providerAccountId: hasProviderEvidence && !accountQualifiedMemberQuota ? null : sourceProviderAccountId,
    providerOrganizationId: providerReportedOrganizationId ?? capturedOrganizationId,
    members,
    resolveProviderAccountIdentity: input.resolveProviderAccountIdentity,
  });
  if (resolution.kind !== 'unique_member') return unproven('member_identity_ambiguous_or_unknown');
  const sourceProfileId = resolution.profileId;
  if (sourceProfileId === readNonEmptyString(input.classification.profileId)) {
    return input.classification;
  }
  return {
    ...input.classification,
    profileId: sourceProfileId,
    groupGeneration: null,
    credentialRevision: null,
  };
}
