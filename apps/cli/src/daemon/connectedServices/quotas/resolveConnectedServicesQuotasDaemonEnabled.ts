import type { FeatureDecision } from '@happier-dev/protocol';

import { resolveCliFeatureDecisionForServer } from '@/features/featureDecisionService';

export type ConnectedServicesQuotasDaemonFeatureId = 'connectedServices.quotas' | 'connectedServices.subscription';

/**
 * The daemon's decision for one connected-service quota feature. `unknown` means the
 * server's features could not be read (for example the server was not answering yet);
 * it is not a decision, and the daemon resolves it again when the server connects.
 */
export async function resolveConnectedServicesQuotasDaemonFeatureState(params: {
  env: NodeJS.ProcessEnv;
  serverUrl: string;
  timeoutMs?: number;
  featureId?: ConnectedServicesQuotasDaemonFeatureId;
}): Promise<FeatureDecision['state']> {
  const resolved = await resolveCliFeatureDecisionForServer({
    featureId: params.featureId ?? 'connectedServices.quotas',
    env: params.env,
    serverUrl: params.serverUrl,
    timeoutMs: params.timeoutMs,
  });

  return resolved.decision.state;
}

export async function resolveConnectedServicesQuotasDaemonEnabled(params: {
  env: NodeJS.ProcessEnv;
  serverUrl: string;
  timeoutMs?: number;
  featureId?: ConnectedServicesQuotasDaemonFeatureId;
}): Promise<boolean> {
  return await resolveConnectedServicesQuotasDaemonFeatureState(params) === 'enabled';
}
