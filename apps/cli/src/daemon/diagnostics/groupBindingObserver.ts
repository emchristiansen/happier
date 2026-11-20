import { z } from 'zod';
import type { ConnectedServiceId } from '@happier-dev/protocol';
import type { TrackedSession } from '../types';
import type { ConnectedServiceRuntimeRegistry } from '../connectedServices/runtimeRegistry/registry';
import type { createRuntimeGenerationApplicationProofResolver } from '../connectedServices/accountGroups/generation/createRuntimeGenerationApplicationProofResolver';
import { readPerSessionSessionBinding } from '../connectedServices/accountGroups/perSession/readPerSessionSessionBinding';

const identity = z.string().min(1).refine(value => value.trim() === value);
export const GroupBindingObservationSchema = z.object({
  sessionId: identity.nullable(), pid: z.number().int().positive(),
  currentProfileId: identity.nullable(), pendingProfileId: identity.nullable(),
  trackedProfileId: identity.nullable(), generation: z.number().int().nonnegative().nullable(),
  status: z.enum(['verified', 'unknown']), reason: z.string().nullable(), proofSource: identity.nullable(),
}).superRefine((row, ctx) => {
  const valid = row.status === 'verified'
    ? row.sessionId !== null && row.currentProfileId !== null && row.generation !== null && row.proofSource !== null && row.reason === null
    : row.currentProfileId === null && row.generation === null && row.proofSource === null && !!row.reason;
  if (!valid) ctx.addIssue({ code: 'custom', message: 'Inconsistent group binding proof' });
});
export const GroupBindingSnapshotSchema = z.object({
  v: z.literal(2), machineId: identity, daemonId: identity.nullable(),
  daemonVersion: identity, daemonPid: z.number().int().positive(),
  accountId: identity.nullable(), serverUrl: z.url(),
  serviceId: identity, groupId: identity, observedAt: z.number().int().nonnegative(),
  coverage: z.literal('tracked-sessions-only'), temporalScope: z.literal('point-in-time-not-a-fence'),
  children: z.array(GroupBindingObservationSchema),
});
export type GroupBindingSnapshot = z.infer<typeof GroupBindingSnapshotSchema>;
export type GroupBindingQuery = { serviceId: ConnectedServiceId; groupId: string };

/**
 * Read-only composition over the daemon's live registry and canonical provider proof resolver.
 * Restored/webhook metadata is reported separately, never promoted into provider or generation proof.
 */
export function createGroupBindingObserver(input: {
  getChildren: () => TrackedSession[];
  registry: ConnectedServiceRuntimeRegistry;
  resolveProofs: ReturnType<typeof createRuntimeGenerationApplicationProofResolver>;
  readAccountId: () => Promise<string>;
  identity: Pick<GroupBindingSnapshot, 'machineId' | 'daemonId' | 'daemonVersion' | 'daemonPid' | 'serverUrl'>;
}): (query: GroupBindingQuery) => Promise<GroupBindingSnapshot> {
  return async query => {
    const accountId = await input.readAccountId();
    const currentnessChecks: Array<(() => boolean) | undefined> = [];
    const observedChildren = await Promise.all(input.getChildren().map(async (child, index) => {
      const binding = readPerSessionSessionBinding(child, query.serviceId, query.groupId);
      const tracked = readPerSessionSessionBinding({ ...child, spawnOptions: undefined }, query.serviceId, query.groupId);
      const base = {
        sessionId: child.happySessionId ?? null, pid: child.pid,
        trackedProfileId: tracked?.currentProfileId ?? null,
        pendingProfileId: binding?.materializedAssignment?.profileId ?? null,
        currentProfileId: null, generation: null, status: 'unknown' as const,
        reason: 'no-live-provider-proof', proofSource: null,
      };
      const target = input.registry.getByPid(child.pid);
      if (!target || !child.happySessionId || target.sessionId !== child.happySessionId) return base;
      const registration = { key: { kind: 'session' as const, pid: child.pid }, target };
      const isCurrent = () => child.pid === base.pid && child.happySessionId === base.sessionId
        && input.registry.getCurrentTargetForRegistration(registration) === target
        && input.getChildren().some(candidate => candidate === child && candidate.happySessionId === target.sessionId);
      currentnessChecks[index] = isCurrent;
      try {
        const proofs = await input.resolveProofs({ ...target, activeBindings: target.activeBindings.filter(
          binding => binding.serviceId === query.serviceId && binding.groupId === query.groupId,
        ) }, {
          isCurrent: candidate => isCurrent() && target.activeBindings.some(binding => binding === candidate),
        });
        const proof = proofs.find(proof => proof.serviceId === query.serviceId && proof.groupId === query.groupId);
        if (!isCurrent()) return { ...base, reason: 'runtime-changed' };
        if (!proof) return base;
        return { ...base, status: 'verified' as const, reason: null, currentProfileId: proof.profileId,
          generation: proof.generation, proofSource: proof.proof.source };
      } catch {
        return { ...base, reason: 'provider-verification-failed' };
      }
    }));
    // A sibling may have changed an earlier row while its own provider verification was pending.
    const children = observedChildren.map((row, index) => row.status === 'verified' && !currentnessChecks[index]?.()
      ? { ...row, status: 'unknown' as const, reason: 'runtime-changed', currentProfileId: null, generation: null, proofSource: null }
      : row);
    return GroupBindingSnapshotSchema.parse({ ...input.identity, ...query, v: 2, accountId,
      observedAt: Date.now(), coverage: 'tracked-sessions-only', temporalScope: 'point-in-time-not-a-fence', children });
  };
}
