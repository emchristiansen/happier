import { buildInactiveSessionResumeSpawnOptions } from '@/daemon/sessions/runtimeSnapshot/buildInactiveSessionResumeSpawnOptions';
import type { Credentials } from '@/persistence';
import type { SpawnSessionOptions, SpawnSessionResult } from '@/rpc/handlers/registerSessionHandlers';
import { resolveMachineControlLocalityProof } from '@/session/machineControlLocality';
import { tryDecryptSessionMetadata } from '@/session/transport/encryption/sessionEncryptionContext';
import { fetchSessionByIdCompat } from '@/session/transport/http/sessionsHttp';

import { parseConnectedServiceBindingSelections, resolvePerSessionTargetProfileId } from '../parseConnectedServicesBindings';
import type { ConnectedServiceRuntimeTarget } from '../runtimeRegistry/target';

/** No predecessor exists to signal. Resume from the binding committed by the switch,
 * never the failed member's pre-switch snapshot. A racing launch must serve the selected member. */
export async function resumeInactiveRuntimeAuthSession(input: Readonly<{
  credentials: Credentials;
  machineId: string;
  sessionId: string;
  serviceId: string;
  groupId: string | null;
  profileId?: string | null;
  isCurrent: () => boolean;
  settleRacingSessionSpawns: (input: { sessionId: string }) => Promise<void>;
  getRegistration: () => ConnectedServiceRuntimeTarget | null;
  spawnSession: (options: SpawnSessionOptions) => Promise<SpawnSessionResult>;
}>): Promise<void> {
  const { credentials, sessionId, machineId, serviceId, groupId, profileId } = input;
  const rawSession = await fetchSessionByIdCompat({ token: credentials.token, sessionId });
  if (!rawSession || rawSession.id !== sessionId || rawSession.archivedAt != null) {
    throw new Error('connected_service_recovery_session_unavailable');
  }
  const metadata = tryDecryptSessionMetadata({ credentials, rawSession });
  const options = metadata && buildInactiveSessionResumeSpawnOptions({ sessionId, rawSession, metadata, fallbackMachineId: machineId });
  if (!options || !await resolveMachineControlLocalityProof({
    sessionMachineId: options.machineId, currentMachineId: machineId, credentials,
  })) throw new Error('connected_service_recovery_resume_unavailable');

  const binding = parseConnectedServiceBindingSelections(options.connectedServices).find(item => item.serviceId === serviceId);
  const selected = binding?.kind === 'profile' ? binding.profileId : binding && resolvePerSessionTargetProfileId(binding);
  if (!binding || (binding.kind === 'group' ? binding.groupId : null) !== groupId
    || (profileId && selected && selected !== profileId)) {
    throw new Error('connected_service_recovery_binding_changed');
  }
  await input.settleRacingSessionSpawns({ sessionId });
  if (!input.isCurrent()) throw new Error('connected_service_recovery_superseded');
  const registered = input.getRegistration();
  if (registered) {
    if (registered.sessionId === sessionId && registered.activeBindings.some(candidate =>
      candidate.serviceId === serviceId && candidate.groupId === groupId && candidate.profileId === profileId)) return;
    throw new Error('connected_service_recovery_replacement_mismatch');
  }
  const result = await input.spawnSession({ ...options, machineId });
  if (result.type !== 'success' || result.sessionId !== sessionId) throw new Error('connected_service_recovery_spawn_failed');
}
