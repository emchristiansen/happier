import { providers } from '@happier-dev/agents';
import type { ConnectedServiceId } from '@happier-dev/protocol';
import type { TrackedSession } from '@/daemon/types';
import type { ConnectedServiceRuntimeTarget } from '../runtimeRegistry/registry';

export type ResolveRequiredModelIdsForGroup = (input: Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string;
  sessionId?: string;
}>) => readonly string[];

export function requiredModelsForBackend(agentId: string | null | undefined, models: readonly string[]): readonly string[] {
  const concrete = models.map(id => id.trim()).filter(id => id && id !== 'default');
  return concrete.length === 0 && agentId === 'claude' ? [providers.claude.CURRENT_FLAGSHIP_CLAUDE_MODEL_ID] : concrete;
}

export function resolveConnectedServiceAuthGroupRequiredModelIds(input: Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string;
  targets: ReadonlyArray<ConnectedServiceRuntimeTarget>;
  sessions: ReadonlyArray<TrackedSession>;
  /** Restrict to one session's own model (per-session decisions); absent = every session in the group. */
  sessionId?: string;
}>): ReadonlyArray<string> {
  const models = new Set<string>();
  for (const target of input.targets) {
    if (input.sessionId !== undefined && target.sessionId !== input.sessionId) continue;
    if (!target.activeBindings.some((binding) => binding.serviceId === input.serviceId && binding.groupId === input.groupId)) continue;
    const session = input.sessions.find((candidate) => candidate.happySessionId === target.sessionId
      && (candidate.pid === target.pid || candidate.sessionRunnerPid === target.pid));
    if (!session) continue;
    for (const id of resolveTrackedSessionRequiredModelIds(session, target.agentId ?? (input.serviceId === 'claude-subscription' ? 'claude' : null))) models.add(id);
  }
  return [...models];
}

export function resolveTrackedSessionRequiredModelIds(session: TrackedSession, agentId?: string | null): ReadonlyArray<string> {
  const models = new Set<string>();
  const metadata = session.happySessionMetadataFromLocalWebhook;
  const requested = metadata?.modelOverrideV1;
  const applied = metadata?.sessionAppliedModelV1;
  const native = metadata?.sessionModelsV1;
  const add = (model: string | null | undefined) => {
    const modelId = model?.trim();
    if (modelId && modelId !== 'default') models.add(modelId);
  };
  add(requested?.modelId);
  add(applied?.modelId);
  add(native?.currentModelId);
  // Spawn intent is useful before the first metadata report, but must not retain an old model
  // after the session publishes a newer selection (including an explicitly cleared override).
  const metadataUpdatedAt = Math.max(requested?.updatedAt ?? 0, applied?.updatedAt ?? 0, native?.updatedAt ?? 0);
  if (!metadataUpdatedAt || (session.spawnOptions?.modelUpdatedAt ?? 0) > metadataUpdatedAt) add(session.spawnOptions?.modelId);
  return requiredModelsForBackend(agentId, [...models]);
}
