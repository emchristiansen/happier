import {
  ConnectedServiceCredentialRevisionV1Schema,
  ConnectedServiceIdSchema,
  type ConnectedServiceBindingsV1,
  type ConnectedServiceCredentialRevisionV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';

import { getConnectedServiceRuntimeAuthAdapter, resolveCatalogAgentId } from '@/backends/catalog';
import { CATALOG_AGENT_IDS, type CatalogAgentId } from '@/backends/types';
import type {
  ConnectedServiceProviderRuntimeAuthAdapter,
  ConnectedServiceRuntimeAuthTargetInput,
} from '../runtimeAuth/types';
import type { TrackedSession } from '@/daemon/types';
import { configuration } from '@/configuration';
import { readPerSessionCommittedTargetProfileId } from '../accountGroups/perSession/readPerSessionCommittedTargetProfileId';
import { resolvePerSessionBindingTargetProfileId } from '../parseConnectedServicesBindings';
import { isRetryableConnectedServiceCredentialApplyFailure } from '../runtimeAuth/connectedServiceAuthGenerationApplyFailure';
import type {
  AcceptedConnectedServiceAccountVerification,
  AcceptedConnectedServiceAccountVerificationByServiceId,
} from '../accountTransitions/acceptedConnectedServiceAccountVerification';

type HotApplyServiceResult = Readonly<{
  status: 'applied' | 'failed' | 'not_attempted';
  errorCode?: string;
}>;

/** A live application that did not take, applied instead by restarting the runner and resuming. */
export type HotApplyRestartRequirement = Readonly<{
  kind: 'restart_resume';
  /**
   * Why the live application did not take: the adapter's hot apply failed, or the switch refused a
   * live application (`hot_apply_restart_required`, `restart_disallowed_by_execution_policy`).
   * Either way a runner restart applies the credential.
   */
  source: 'failed_adapter_hot_apply' | 'live_apply_refused';
  serviceId: ConnectedServiceId;
  profileId: string | null;
  groupId: string | null;
  generation: number | null;
  credentialRevision: ConnectedServiceCredentialRevisionV1 | null;
}>;

export type HotApplyResult =
  | Readonly<{
      ok: true;
      verificationByServiceId?: AcceptedConnectedServiceAccountVerificationByServiceId;
    }>
  | Readonly<{
      ok: false;
      errorCode: 'hot_apply_unavailable' | 'hot_apply_failed' | 'hot_apply_restart_required' | 'credential_revision_missing' | 'credential_revision_superseded';
      serviceId?: string;
      serviceResultsByServiceId?: Readonly<Record<string, HotApplyServiceResult>>;
      underlyingError?: string;
      restartRequirement?: HotApplyRestartRequirement;
    }>;

function isCatalogAgentId(value: string): value is CatalogAgentId {
  return (CATALOG_AGENT_IDS as readonly string[]).includes(value);
}

function readAgentId(tracked: TrackedSession): CatalogAgentId {
  const target = tracked.spawnOptions?.backendTarget;
  if (target?.kind === 'configuredAcpBackend') return 'customAcp';
  if (target?.kind === 'builtInAgent') {
    return resolveCatalogAgentId(isCatalogAgentId(target.agentId) ? target.agentId : null);
  }
  return resolveCatalogAgentId(null);
}

function resultApplied(result: Readonly<Record<string, unknown>>): boolean {
  return result.applied === true || result.status === 'applied';
}

function readRecord(value: unknown): Readonly<Record<string, unknown>> | null {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Readonly<Record<string, unknown>>
    : null;
}

function readString(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

function readAcceptedVerificationFromHotApplyResult(
  result: Readonly<Record<string, unknown>>,
): AcceptedConnectedServiceAccountVerification | null {
  const verification = readRecord(result.verification);
  if (!verification) return null;

  const status = verification.status === 'verified' || verification.status === 'weakly_verified'
    ? verification.status
    : null;
  const proofStrength = verification.proofStrength === 'exact'
    || verification.proofStrength === 'weak'
    || verification.proofStrength === 'diagnostic'
    ? verification.proofStrength
    : null;
  const providerAccountId = readString(verification.providerAccountId);
  const activeAccountId = readString(verification.activeAccountId);
  const sharedAuthSurfaceId = readString(verification.sharedAuthSurfaceId);
  const source = readString(verification.source);
  const reason = readString(verification.reason);
  const credentialRevision = ConnectedServiceCredentialRevisionV1Schema.safeParse(verification.credentialRevision);
  const credentialFingerprint = readString(verification.credentialFingerprint);
  const generationApplicationRaw = readRecord(verification.generationApplication);
  const generationApplicationServiceId = ConnectedServiceIdSchema.safeParse(generationApplicationRaw?.serviceId);
  const generationApplicationCredentialRevision = ConnectedServiceCredentialRevisionV1Schema.safeParse(
    generationApplicationRaw?.credentialRevision,
  );
  const generationApplicationGeneration = generationApplicationRaw?.generation;
  const generationApplication = generationApplicationRaw
    && generationApplicationServiceId.success
    && readString(generationApplicationRaw.groupId)
    && readString(generationApplicationRaw.profileId)
    && typeof generationApplicationGeneration === 'number'
    && Number.isSafeInteger(generationApplicationGeneration)
    && generationApplicationGeneration >= 0
    && generationApplicationCredentialRevision.success
    && readString(generationApplicationRaw.credentialFingerprint)
    ? {
        serviceId: generationApplicationServiceId.data,
        groupId: readString(generationApplicationRaw.groupId)!,
        profileId: readString(generationApplicationRaw.profileId)!,
        generation: generationApplicationGeneration,
        credentialRevision: generationApplicationCredentialRevision.data,
        credentialFingerprint: readString(generationApplicationRaw.credentialFingerprint)!,
      }
    : null;

  const hasExactIdentityMaterial = providerAccountId !== null
    || activeAccountId !== null
    || sharedAuthSurfaceId !== null;

  if (status === 'verified' && proofStrength === 'exact' && !hasExactIdentityMaterial) {
    return null;
  }

  if (status) {
    return {
      status,
      ...(providerAccountId !== null ? { providerAccountId } : {}),
      ...(activeAccountId !== null ? { activeAccountId } : {}),
      ...(sharedAuthSurfaceId !== null ? { sharedAuthSurfaceId } : {}),
      ...(proofStrength !== null ? { proofStrength } : {}),
      ...(source !== null ? { source } : {}),
      ...(reason !== null ? { reason } : {}),
      ...(credentialRevision.success ? { credentialRevision: credentialRevision.data } : {}),
      ...(credentialFingerprint !== null ? { credentialFingerprint } : {}),
      ...(generationApplication !== null ? { generationApplication } : {}),
    };
  }

  if (proofStrength === 'exact' && hasExactIdentityMaterial) {
    return {
      status: 'verified',
      ...(providerAccountId !== null ? { providerAccountId } : {}),
      ...(activeAccountId !== null ? { activeAccountId } : {}),
      ...(sharedAuthSurfaceId !== null ? { sharedAuthSurfaceId } : {}),
      proofStrength: 'exact',
      ...(source !== null ? { source } : {}),
      ...(reason !== null ? { reason } : {}),
      ...(credentialRevision.success ? { credentialRevision: credentialRevision.data } : {}),
      ...(credentialFingerprint !== null ? { credentialFingerprint } : {}),
      ...(generationApplication !== null ? { generationApplication } : {}),
    };
  }

  return null;
}

function readHotApplyFailureErrorCode(
  result: Readonly<Record<string, unknown>>,
): Exclude<HotApplyResult, Readonly<{ ok: true }>>['errorCode'] {
  const reason = readString(result.reason) ?? readString(result.errorCode);
  if (reason && isRetryableConnectedServiceCredentialApplyFailure(reason)) return reason;
  if (
    result.status === 'superseded_after_apply'
    || result.reason === 'shared_generation_application_superseded'
  ) {
    return 'credential_revision_superseded';
  }
  return result.recovery === 'restart_resume'
    ? 'hot_apply_restart_required'
    : 'hot_apply_failed';
}

export function createSessionConnectedServiceAuthHotApply(deps?: Readonly<{
  resolveRuntimeAuthAdapter?: (agentId: CatalogAgentId) => Promise<ConnectedServiceProviderRuntimeAuthAdapter | null>;
  validateGroupMutationCurrentness?: (input: Readonly<{
    serviceId: ConnectedServiceId;
    groupId: string;
    profileId: string;
    generation: number;
    credentialRevision: ConnectedServiceCredentialRevisionV1 | null;
    /** Present for a write for one session's own per-session member. */
    session?: Readonly<{ readAssignedProfileId: () => string | null }>;
  }>) => ReturnType<NonNullable<ConnectedServiceRuntimeAuthTargetInput['validateCurrentBeforeMutation']>>;
}>) {
  const resolveRuntimeAuthAdapter = deps?.resolveRuntimeAuthAdapter
    ?? (async (agentId: CatalogAgentId) => await getConnectedServiceRuntimeAuthAdapter(agentId));

  return async function hotApplySessionConnectedServiceAuth(input: Readonly<{
    tracked: TrackedSession;
    normalizedBindings: ConnectedServiceBindingsV1;
    serviceIds?: ReadonlySet<ConnectedServiceId>;
    runtimeAuthSelectionsByServiceId?: ReadonlyMap<ConnectedServiceId, unknown>;
  }>): Promise<HotApplyResult> {
    const agentId = readAgentId(input.tracked);
    const adapter = await resolveRuntimeAuthAdapter(agentId);
    if (!adapter) return { ok: false, errorCode: 'hot_apply_unavailable' };

    const targetBindings = Object.entries(input.normalizedBindings.bindingsByServiceId)
      .flatMap(([serviceIdRaw, binding]) => {
        if (binding.source !== 'connected') return [];
        const serviceId = serviceIdRaw as ConnectedServiceId;
        if (input.serviceIds && !input.serviceIds.has(serviceId)) return [];
        return [{ serviceId, binding }];
      });
    const serviceResultsByServiceId: Record<string, HotApplyServiceResult> = {};
    const acceptedVerificationsByServiceId: Record<string, AcceptedConnectedServiceAccountVerification> = {};

    for (let index = 0; index < targetBindings.length; index += 1) {
      const { serviceId, binding } = targetBindings[index]!;
      const materializedSelection = input.runtimeAuthSelectionsByServiceId?.get(serviceId);
      const materializedSelectionRecord = readRecord(materializedSelection);
      const groupGeneration = materializedSelectionRecord?.groupGeneration ?? materializedSelectionRecord?.generation;
      const credentialRevision = ConnectedServiceCredentialRevisionV1Schema.safeParse(
        materializedSelectionRecord?.credentialRevision,
      );
      const validateCurrentBeforeMutation = binding.selection === 'group'
        ? async () => {
            const groupId = readString(materializedSelectionRecord?.groupId) ?? readString(binding.groupId);
            const profileId = readString(materializedSelectionRecord?.activeProfileId)
              ?? readString(materializedSelectionRecord?.profileId)
              ?? readString(binding.profileId);
            if (
              !deps?.validateGroupMutationCurrentness
              || !groupId
              || !profileId
              || !Number.isSafeInteger(groupGeneration)
            ) {
              return { current: false as const };
            }
            // A per-session binding names the session's own member: the write is current only while the
            // session's committed decision (the decision ledger) still chose that member.
            const perSessionTargetProfileId = resolvePerSessionBindingTargetProfileId(binding);
            return await deps.validateGroupMutationCurrentness({
              serviceId,
              groupId,
              profileId,
              generation: groupGeneration as number,
              credentialRevision: credentialRevision.success ? credentialRevision.data : null,
              ...(perSessionTargetProfileId
                ? { session: { readAssignedProfileId: () => readPerSessionCommittedTargetProfileId({ activeServerDir: configuration.activeServerDir, binding }) } }
                : {}),
            });
          }
        : undefined;
      const result = await adapter.hotApply({
        target: { agentId },
        selection: materializedSelection ?? {
          serviceId,
          binding,
          profileId: binding.profileId,
          ...(binding.selection === 'group'
            ? { groupId: binding.groupId, activeProfileId: binding.profileId }
            : {}),
        },
        ...(validateCurrentBeforeMutation ? { validateCurrentBeforeMutation } : {}),
      });
      if (!resultApplied(result)) {
        const errorCode = readHotApplyFailureErrorCode(result);
        serviceResultsByServiceId[serviceId] = { status: 'failed', errorCode };
        for (const remaining of targetBindings.slice(index + 1)) {
          serviceResultsByServiceId[remaining.serviceId] = { status: 'not_attempted' };
        }
        return {
          ok: false,
          errorCode,
          serviceId,
          serviceResultsByServiceId,
          ...(result.recovery === 'restart_resume' && errorCode !== 'credential_revision_superseded'
            ? {
                restartRequirement: {
                  kind: 'restart_resume' as const,
                  source: 'failed_adapter_hot_apply' as const,
                  serviceId,
                  profileId: readString(materializedSelectionRecord?.activeProfileId)
                    ?? readString(materializedSelectionRecord?.profileId)
                    ?? readString(binding.profileId),
                  groupId: binding.selection === 'group'
                    ? readString(materializedSelectionRecord?.groupId) ?? binding.groupId
                    : null,
                  generation: binding.selection === 'group' && typeof groupGeneration === 'number' && Number.isSafeInteger(groupGeneration)
                    ? groupGeneration
                    : null,
                  credentialRevision: credentialRevision.success ? credentialRevision.data : null,
                },
              }
            : {}),
        };
      }
      serviceResultsByServiceId[serviceId] = { status: 'applied' };
      const acceptedVerification = readAcceptedVerificationFromHotApplyResult(result);
      if (acceptedVerification) {
        acceptedVerificationsByServiceId[serviceId] = acceptedVerification;
      }
    }

    return {
      ok: true,
      ...(Object.keys(acceptedVerificationsByServiceId).length > 0
        ? { verificationByServiceId: acceptedVerificationsByServiceId }
        : {}),
    };
  };
}
