import { join } from 'node:path';

import type { AccountSettings, ConnectedServiceBindingsV1, ConnectedServiceMaterializationIdentityV1 } from '@happier-dev/protocol';

import type { ApiClient } from '@/api/api';
import { resolveConnectedServiceCandidatePersistedSessionFile } from '@/backends/catalog';
import type { CatalogAgentId } from '@/backends/types';
import { configuration } from '@/configuration';
import { NEW_CALLER_SPAWN_NATIVE_SOURCE } from '@/daemon/connectedServices/connectedServiceSpawnNativeSource';
import { resolveConnectedServiceAuthForSpawnOfExactBindings } from '@/daemon/connectedServices/resolveConnectedServiceAuthForSpawn';
import type { Credentials } from '@/persistence';

/**
 * Produces one account's own home from the caller's environment (`process.env`), with the arguments
 * the direct CLI launch (`resolveDirectConnectedServiceEnvironment`) passes to the spawn resolver.
 *
 * The direct launch itself now binds every session to its provider pool (Eric, 2026-12-08), so it can
 * no longer produce a single account's home. Tests whose subject is such a home (its native-source
 * provenance, its continuation, its direct credential revisions) produce it here instead, through
 * the resolver's exact-bindings body. Child-environment composition is not part of their subject.
 */
export async function produceSingleAccountHomeAsCaller(params: Readonly<{
  agentId: CatalogAgentId;
  credentials: Credentials;
  api: unknown;
  accountSettings: AccountSettings;
  directory: string;
  sessionId: string;
  connectedServices: ConnectedServiceBindingsV1;
  identity: ConnectedServiceMaterializationIdentityV1;
}>) {
  const sessionMetadata = { connectedServiceMaterializationIdentityV1: params.identity };
  return await resolveConnectedServiceAuthForSpawnOfExactBindings({
    agentId: params.agentId,
    sessionDirectory: params.directory,
    connectedServicesBindingsRaw: params.connectedServices,
    materializationKey: params.identity.id,
    connectedServiceMaterializationIdentityV1: params.identity,
    activeServerDir: configuration.activeServerDir,
    baseDir: join(configuration.happyHomeDir, 'daemon', 'connected-services', 'materialized'),
    credentials: params.credentials,
    api: params.api as ApiClient,
    sessionId: params.sessionId,
    resumingPersistedAssignment: false,
    accountSettings: params.accountSettings,
    processEnv: process.env,
    nativeSource: NEW_CALLER_SPAWN_NATIVE_SOURCE,
    existingSessionMetadata: sessionMetadata,
    resumeReachabilityRequired: false,
    candidatePersistedSessionFile: resolveConnectedServiceCandidatePersistedSessionFile(params.agentId, sessionMetadata),
  });
}
