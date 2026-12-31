import { notifyProviderAccountSettingsMaterialized } from '@/daemon/lifecycle/providerAccountSettingsMaterializations';
import { randomUUID } from 'node:crypto';
import { lstat, mkdir, rmdir } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, relative } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

import type {
  AccountSettings,
  ConnectedServiceCredentialRecordV1,
  ConnectedServiceCredentialRevisionV1,
  ConnectedServiceId,
  ConnectedServiceMaterializationIdentityV1,
} from '@happier-dev/protocol';

import type { CatalogAgentId } from '@/backends/types';
import { getConnectedServiceMaterializer } from '@/backends/catalog';
import { replaceDirectoryAtomically } from '@/utils/fs/replaceDirectoryAtomically';
import { logger } from '@/ui/logger';
import { deleteConnectedServiceHomeCredentials } from '../credentials/deleteConnectedServiceHomeCredentials';
import type { ConnectedServiceCredentialStorageCleanupKind } from '../credentials/lifecycleTypes';
import {
  HAPPIER_CONNECTED_SERVICE_MATERIALIZED_ENV_KEYS_ENV_KEY,
  HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY,
  HAPPIER_CONNECTED_SERVICE_TARGET_MATERIALIZED_ROOT_ENV_KEY,
  serializeConnectedServiceMaterializedEnvKeys,
  serializeConnectedServiceChildSelections,
} from '../connectedServiceChildEnvironment';
import type {
  ConnectedServiceNativeSourceAuthority,
  ConnectedServicesMaterializationDiagnostic,
  ConnectedServicesMaterializeResult,
  ConnectedServicesProviderMaterializerInput,
} from './providerMaterializerTypes';
import {
  claimRetiredConnectedServiceHome,
  releaseRetiredConnectedServiceHomeCustody,
  settleRetiredConnectedServiceHomes,
} from './cleanup/retiredConnectedServiceHomeCustody';
import { resolveConnectedServiceMaterializedRootDir } from './resolveConnectedServiceMaterializedRootDir';
import { resolveConnectedServicePreviousStateRoot } from './resolveConnectedServicePreviousStateRoot';
import { resolveConnectedServiceTargetMaterializedRoot } from './resolveConnectedServiceTargetMaterializedRoot';

export type ConnectedServiceResolvedSelection =
  | Readonly<{
      kind: 'profile';
      serviceId: ConnectedServiceId;
      profileId: string;
      credentialRevision?: ConnectedServiceCredentialRevisionV1 | null;
      record: ConnectedServiceCredentialRecordV1;
    }>
  | Readonly<{
      kind: 'group';
      serviceId: ConnectedServiceId;
      groupId: string;
      activeProfileId: string;
      fallbackProfileId: string;
      generation: number;
      credentialRevision?: ConnectedServiceCredentialRevisionV1 | null;
      record: ConnectedServiceCredentialRecordV1;
      policy: unknown;
    }>;

type ConnectedServiceMaterializationCredentialRefresh = (
  params: Readonly<{
    serviceId: ConnectedServiceId;
    profileId: string;
    record: ConnectedServiceCredentialRecordV1;
  }>,
) => Promise<
  | ConnectedServiceCredentialRecordV1
  | Readonly<{
      record: ConnectedServiceCredentialRecordV1;
      credentialRevision: ConnectedServiceCredentialRevisionV1 | null;
    }>
  | null
>;

const activeMaterializationAttemptByRootDir = new Map<string, string>();
const materializationWorkTailByRootDir = new Map<string, Promise<void>>();
const materializationPromotionTailByRootDir = new Map<string, Promise<void>>();

export class ConnectedServiceMaterializationSupersededError extends Error {
  readonly code = 'connected_service_materialization_superseded';

  constructor(rootDir: string) {
    super(`Connected-service materialization for ${rootDir} was superseded by a newer attempt`);
    this.name = 'ConnectedServiceMaterializationSupersededError';
  }
}

/**
 * Shares one in-flight or successful release among callers. A failed release keeps its custody:
 * the rejection reaches every current caller, and the next call retries.
 */
function retryableRelease(release: () => Promise<void>): () => Promise<void> {
  let cleanup: Promise<void> | undefined;
  return () => {
    if (!cleanup) {
      const pending = release();
      cleanup = pending;
      void pending.catch((error) => {
        if (cleanup === pending) cleanup = undefined;
        logger.warn('Could not revoke connected-service home credentials', error);
      });
    }
    return cleanup;
  };
}

function retireMaterializedHome(
  rootDir: string, agentId: CatalogAgentId, kind: ConnectedServiceCredentialStorageCleanupKind,
  expectedRoot?: Readonly<{ dev: number; ino: number }>,
): () => Promise<void> {
  const revoke = async () => {
    if (expectedRoot) {
      let currentRoot;
      try { currentRoot = await lstat(rootDir); }
      catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') return;
        throw error;
      }
      if (currentRoot.dev !== expectedRoot.dev || currentRoot.ino !== expectedRoot.ino) return;
    }
    await deleteConnectedServiceHomeCredentials({ rootDir, agentId, kind });
    if (kind === 'materialized_attempt') {
      // Promotion consumes staging by rename. Durable homes bypass promotion and
      // leave an empty UUID directory. Never recursively remove retained state.
      const maxRetries = 2;
      for (let retry = 0; ; retry++) {
        try {
          await rmdir(rootDir);
          return;
        } catch (error) {
          const code = (error as NodeJS.ErrnoException).code;
          if (code === 'ENOENT' || code === 'ENOTEMPTY' || code === 'EEXIST') return;
          if (retry === maxRetries) {
            logger.warn('Could not remove empty connected-service staging directory', { path: rootDir, code });
            return;
          }
          await delay(10);
        }
      }
    }
  };
  // A late callback belongs to its promoted directory, not a successor using the same key.
  return retryableRelease(() => expectedRoot ? runSerializedPromotion(rootDir, revoke) : revoke());
}

/** Throws the single failure as-is, or every failure together; history is retained either way. */
function throwReleaseFailures(failures: readonly unknown[]): void {
  if (failures.length === 1) throw failures[0];
  if (failures.length > 1) throw new AggregateError(failures, 'Connected-service credential retirement failed; history was retained');
}

async function revokeRetiredHome(input: Readonly<{ rootDir: string; agentId: CatalogAgentId }>): Promise<void> {
  await deleteConnectedServiceHomeCredentials({ ...input, kind: 'retired_home' });
}

function forgetActiveAttemptIfCurrent(rootDir: string, attemptId: string): void {
  if (activeMaterializationAttemptByRootDir.get(rootDir) === attemptId) {
    activeMaterializationAttemptByRootDir.delete(rootDir);
  }
}

function assertActiveAttempt(params: Readonly<{
  rootDir: string;
  attemptId: string;
  cleanupRoot: () => void;
}>): void {
  if (activeMaterializationAttemptByRootDir.get(params.rootDir) === params.attemptId) {
    return;
  }
  params.cleanupRoot();
  throw new ConnectedServiceMaterializationSupersededError(params.rootDir);
}

/**
 * RR-3 backstop: every leaf inside a serialized segment is bounded (fetch/keychain budgets +
 * the external-waits invariant guard), so a predecessor that never settles is pathological. A
 * joiner therefore waits at most this long, then fails LOUDLY (typed error) instead of hanging
 * every future materialization of that root forever — and the finally-cleanup drops the stuck
 * tail from the map so the NEXT attempt starts a fresh queue (self-healing).
 */
const MATERIALIZATION_TAIL_WAIT_TIMEOUT_MS = 6 * 60_000;

export class ConnectedServiceMaterializationTailStuckError extends Error {
  constructor(rootDir: string) {
    super(`connected_service_materialization_tail_stuck:${rootDir}`);
    this.name = 'ConnectedServiceMaterializationTailStuckError';
  }
}

async function awaitTailWithBackstop(previousTail: Promise<void>, rootDir: string): Promise<void> {
  let timer: NodeJS.Timeout | undefined;
  const backstop = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new ConnectedServiceMaterializationTailStuckError(rootDir)),
      MATERIALIZATION_TAIL_WAIT_TIMEOUT_MS,
    );
    timer.unref?.();
  });
  try {
    await Promise.race([previousTail.catch(() => {}), backstop]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Single owner of per-root tail serialization (used for both materialization work and staged
 * promotion — previously two identical copies). Segments run strictly after the root's previous
 * segment; a stuck predecessor is bounded by the RR-3 backstop above.
 */
async function runSerializedOnRootTail<T>(
  tailByRootDir: Map<string, Promise<void>>,
  rootDir: string,
  work: () => Promise<T>,
): Promise<T> {
  const previousTail = tailByRootDir.get(rootDir) ?? Promise.resolve();
  let releaseCurrent!: () => void;
  const currentTailSegment = new Promise<void>((resolve) => {
    releaseCurrent = resolve;
  });
  const currentTail = previousTail.catch(() => {}).then(() => currentTailSegment);
  tailByRootDir.set(rootDir, currentTail);

  try {
    await awaitTailWithBackstop(previousTail, rootDir);
    return await work();
  } finally {
    releaseCurrent();
    if (tailByRootDir.get(rootDir) === currentTail) {
      tailByRootDir.delete(rootDir);
    }
  }
}

/** Serializes work on a canonical root with its staged promotion, including rollback. */
export async function runSerializedPromotion<T>(
  rootDir: string,
  promote: () => Promise<T>,
): Promise<T> {
  return await runSerializedOnRootTail(materializationPromotionTailByRootDir, rootDir, promote);
}

export async function runSerializedMaterializationForRoot<T>(
  rootDir: string,
  materialize: () => Promise<T>,
): Promise<T> {
  return await runSerializedOnRootTail(materializationWorkTailByRootDir, rootDir, materialize);
}

function rewriteEnvRoot(
  env: Readonly<Record<string, string>>,
  fromRoot: string,
  toRoot: string,
): Record<string, string> {
  const rewritten: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    const rel = relative(fromRoot, value);
    rewritten[key] = rel === ''
      ? toRoot
      : !rel.startsWith('..') && !isAbsolute(rel)
        ? join(toRoot, rel)
        : value;
  }
  return rewritten;
}

function rewritePathRoot(
  value: string,
  fromRoot: string,
  toRoot: string,
): string {
  const rel = relative(fromRoot, value);
  return rel === ''
    ? toRoot
    : !rel.startsWith('..') && !isAbsolute(rel)
      ? join(toRoot, rel)
      : value;
}

async function resolveFreshMaterializationRecords(params: Readonly<{
  recordsByServiceId: ReadonlyMap<ConnectedServiceId, ConnectedServiceCredentialRecordV1>;
  selectionsByServiceId?: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedSelection>;
  refreshCredentialForMaterialization?: ConnectedServiceMaterializationCredentialRefresh | null;
}>): Promise<Readonly<{
  recordsByServiceId: ReadonlyMap<ConnectedServiceId, ConnectedServiceCredentialRecordV1>;
  selectionsByServiceId?: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedSelection>;
}>> {
  if (!params.refreshCredentialForMaterialization) {
    return {
      recordsByServiceId: params.recordsByServiceId,
      ...(params.selectionsByServiceId ? { selectionsByServiceId: params.selectionsByServiceId } : {}),
    };
  }

  let recordsByServiceId: Map<ConnectedServiceId, ConnectedServiceCredentialRecordV1> | null = null;
  let selectionsByServiceId: Map<ConnectedServiceId, ConnectedServiceResolvedSelection> | null = null;
  for (const [serviceId, record] of params.recordsByServiceId) {
    if (
      record.kind !== 'oauth'
      || typeof record.expiresAt !== 'number'
      || !Number.isFinite(record.expiresAt)
    ) {
      continue;
    }
    const refreshResult = await params.refreshCredentialForMaterialization({
      serviceId,
      profileId: record.profileId,
      record,
    });
    const refreshed = refreshResult && 'record' in refreshResult
      ? refreshResult.record
      : refreshResult;
    if (!refreshed || refreshed === record) continue;
    if (refreshed.serviceId !== serviceId || refreshed.profileId !== record.profileId) {
      throw new Error(`Connected-service materialization refresh returned mismatched credential for ${serviceId}/${record.profileId}`);
    }
    recordsByServiceId ??= new Map(params.recordsByServiceId);
    recordsByServiceId.set(serviceId, refreshed);

    const selection = params.selectionsByServiceId?.get(serviceId);
    if (selection) {
      selectionsByServiceId ??= new Map(params.selectionsByServiceId);
      selectionsByServiceId.set(serviceId, {
        ...selection,
        record: refreshed,
        ...(refreshResult && 'record' in refreshResult
          ? { credentialRevision: refreshResult.credentialRevision }
          : {}),
      });
    }
  }

  return {
    recordsByServiceId: recordsByServiceId ?? params.recordsByServiceId,
    ...(params.selectionsByServiceId
      ? { selectionsByServiceId: selectionsByServiceId ?? params.selectionsByServiceId }
      : {}),
  };
}

export async function materializeConnectedServicesForSpawn(params: Readonly<{
  agentId: CatalogAgentId;
  materializationKey: string;
  connectedServiceMaterializationIdentityV1?: ConnectedServiceMaterializationIdentityV1 | null;
  activeServerDir: string;
  baseDir: string;
  sessionDirectory?: string | null;
  previousMaterializedRoot?: string | null;
  existingSessionMetadata?: unknown;
  recordsByServiceId: ReadonlyMap<ConnectedServiceId, ConnectedServiceCredentialRecordV1>;
  selectionsByServiceId?: ReadonlyMap<ConnectedServiceId, ConnectedServiceResolvedSelection>;
  refreshCredentialForMaterialization?: ConnectedServiceMaterializationCredentialRefresh | null;
  accountSettings?: AccountSettings | Readonly<Record<string, unknown>> | null;
  processEnv?: NodeJS.ProcessEnv;
  /** Whether `processEnv` may name the provider-native source, or only the target's recorded one. */
  nativeSourceAuthority: ConnectedServiceNativeSourceAuthority;
  vendorResumeId?: string | null;
  candidatePersistedSessionFile?: string | null;
  sessionStateMode?: 'existing';
  materializationPurpose?: 'probe';
  signal?: AbortSignal;
  onCleanup?: (cleanup: () => Promise<void>) => void;
  validateGroupMutationCurrentness?: ConnectedServicesProviderMaterializerInput['validateGroupMutationCurrentness'];
  validatePromotedMaterialization?: (input: Readonly<{
    env: Readonly<Record<string, string>>;
    targetMaterializedRoot: string | null;
    materializationRoot: string;
    diagnostics: readonly ConnectedServicesMaterializationDiagnostic[] | undefined;
  }>) => Promise<void> | void;
}>): Promise<(ConnectedServicesMaterializeResult & Readonly<{
  materializationRoot: string;
  cleanupMaterializationRoot: () => Promise<void>;
}>) | null> {
  const rootDir = resolveConnectedServiceMaterializedRootDir({
    baseDir: params.baseDir,
    agentId: params.agentId,
    materializationKey: params.materializationKey,
    materializationIdentity: params.connectedServiceMaterializationIdentityV1 ?? null,
  });
  const result = await runSerializedMaterializationForRoot(rootDir, async () => {
  params.signal?.throwIfAborted();
  const previousMaterializedRoot = await resolveConnectedServicePreviousStateRoot({
    previousRoot: params.previousMaterializedRoot ?? rootDir,
    managedRoots: [params.baseDir, join(params.activeServerDir, 'daemon', 'connected-services', 'homes')],
  });
  const freshMaterial = await resolveFreshMaterializationRecords({
    recordsByServiceId: params.recordsByServiceId,
    ...(params.selectionsByServiceId ? { selectionsByServiceId: params.selectionsByServiceId } : {}),
    refreshCredentialForMaterialization: params.refreshCredentialForMaterialization ?? null,
  });
  // `rootDir` is `<baseDir>/<segment>/<agentId>`; recover the segment for the sibling attempt dir.
  const materializationSegment = basename(dirname(rootDir));
  const attemptRoot = join(params.baseDir, '.attempts', `${materializationSegment}-${params.agentId}-${randomUUID()}`);
  const attemptId = attemptRoot;
  activeMaterializationAttemptByRootDir.set(rootDir, attemptId);
  const cleanupRoot = retireMaterializedHome(attemptRoot, params.agentId, 'materialized_attempt');

  const materializer = await getConnectedServiceMaterializer(params.agentId);
  if (!materializer) {
    forgetActiveAttemptIfCurrent(rootDir, attemptId);
    return null;
  }
  let disposed = false;
  let cleanupFinalRoot: (() => Promise<void>) | undefined;
  let artifactWrite: Promise<unknown> | undefined;
  let promotion: Promise<void> | undefined;
  const assertOpen = () => {
    params.signal?.throwIfAborted();
    if (disposed) throw new Error('Connected-service materialization was disposed');
  };
  const writeArtifacts = async <T>(write: () => Promise<T>): Promise<T> => {
    assertOpen();
    const pending = write();
    artifactWrite = pending;
    try {
      const result = await pending;
      assertOpen();
      return result;
    } finally {
      if (artifactWrite === pending) artifactWrite = undefined;
    }
  };
  const cancel = retryableRelease(async () => {
    await artifactWrite?.catch(() => {});
    // The last write can settle before atomic promotion has rolled back its target.
    await promotion?.catch(() => {});
    const releases = await Promise.allSettled([cleanupRoot(), Promise.resolve().then(() => cleanupFinalRoot?.())]);
    throwReleaseFailures(releases.flatMap((result) => result.status === 'rejected' ? [result.reason] : []));
  });
  params.onCleanup?.(() => {
    disposed = true;
    return cancel();
  });
  let materialized: ConnectedServicesMaterializeResult | null;
  try {
    await writeArtifacts(() => mkdir(attemptRoot, { recursive: true }));
    materialized = await materializer({
      agentId: params.agentId,
      activeServerDir: params.activeServerDir,
      rootDir: attemptRoot,
      previousMaterializedRoot,
      existingSessionMetadata: params.existingSessionMetadata,
      sessionDirectory: params.sessionDirectory ?? null,
      recordsByServiceId: freshMaterial.recordsByServiceId,
      selectionsByServiceId: freshMaterial.selectionsByServiceId,
      accountSettings: params.accountSettings ?? null,
      processEnv: params.processEnv ?? process.env,
      nativeSourceAuthority: params.nativeSourceAuthority,
      vendorResumeId: params.vendorResumeId ?? null,
      candidatePersistedSessionFile: params.candidatePersistedSessionFile ?? null,
      sessionStateMode: params.sessionStateMode,
      materializationPurpose: params.materializationPurpose,
      cleanupRoot,
      writeArtifacts,
      ...(params.validateGroupMutationCurrentness
        ? { validateGroupMutationCurrentness: params.validateGroupMutationCurrentness }
        : {}),
    });
    assertOpen();
  } catch (error) {
    forgetActiveAttemptIfCurrent(rootDir, attemptId);
    await cleanupRoot();
    throw error;
  }
  if (!materialized) {
    forgetActiveAttemptIfCurrent(rootDir, attemptId);
    await cleanupRoot();
    return null;
  }
  const materializedEnv = rewriteEnvRoot(materialized.env, attemptRoot, rootDir);
  const explicitTargetMaterializedRoot = typeof materialized.targetMaterializedRoot === 'string'
    && materialized.targetMaterializedRoot.trim().length > 0
    ? rewritePathRoot(materialized.targetMaterializedRoot, attemptRoot, rootDir)
    : null;
  const serializedSelections = serializeConnectedServiceChildSelections(freshMaterial.selectionsByServiceId);
  const serializedMaterializedEnvKeys = serializeConnectedServiceMaterializedEnvKeys(materializedEnv);
  const targetMaterializedRoot = explicitTargetMaterializedRoot ?? resolveConnectedServiceTargetMaterializedRoot({
    agentId: params.agentId,
    targetMaterializedEnv: materializedEnv,
  }) ?? (materialized.cleanupOnFailure ? rootDir : null);
  const buildPromotedEnv = (): Record<string, string> => ({
    ...materializedEnv,
    ...(targetMaterializedRoot
      ? { [HAPPIER_CONNECTED_SERVICE_TARGET_MATERIALIZED_ROOT_ENV_KEY]: targetMaterializedRoot }
      : null),
    ...(serializedSelections
      ? { [HAPPIER_CONNECTED_SERVICE_SELECTIONS_ENV_KEY]: serializedSelections }
      : null),
    ...(serializedMaterializedEnvKeys
      ? { [HAPPIER_CONNECTED_SERVICE_MATERIALIZED_ENV_KEYS_ENV_KEY]: serializedMaterializedEnvKeys }
      : null),
  });
  // Providers already declare their actual native home. A target outside the owned attempt
  // is durable account/binding state, not a directory this session may replace or release.
  const targetRelativeToOwnedRoot = targetMaterializedRoot ? relative(rootDir, targetMaterializedRoot) : null;
  const durableRoot = targetMaterializedRoot && targetRelativeToOwnedRoot !== null
    && (targetRelativeToOwnedRoot.startsWith('..') || isAbsolute(targetRelativeToOwnedRoot))
    ? targetMaterializedRoot
    : null;
  try {
    if (durableRoot) {
      assertOpen();
      await materialized.afterPromote?.({ env: materializedEnv, targetMaterializedRoot, finalRootDir: durableRoot });
      await params.validatePromotedMaterialization?.({
        env: buildPromotedEnv(), targetMaterializedRoot, materializationRoot: durableRoot,
        diagnostics: materialized.diagnostics,
      });
      assertOpen();
      await cleanupRoot();
      return { ...materialized, materializationRoot: durableRoot,
        cleanupMaterializationRoot: cleanupRoot, env: buildPromotedEnv() };
    }
    await runSerializedPromotion(rootDir, async () => {
      assertOpen();
      assertActiveAttempt({ rootDir, attemptId, cleanupRoot });
      promotion = replaceDirectoryAtomically({
        stagedDir: attemptRoot,
        targetDir: rootDir,
        preserveUnprovidedEntries: materialized.preserveUnprovidedEntriesAcrossPromotion ?? [],
        // Custody of every sibling this promotion may retain is recorded before anything moves, so a
        // failed revocation stays owned by the next promotion of this root and by the
        // materialized-home cleanup scheduler, and a claim that cannot be recorded aborts the
        // promotion while the staged attempt is still owned by its attempt cleanup.
        claimRetiredDirectory: async ({ retired, canonical, identity }) => {
          await claimRetiredConnectedServiceHome({
            baseDir: params.baseDir, agentId: params.agentId, sourcePath: canonical, retiredPath: retired, identityPath: identity,
          });
        },
        releaseRetiredDirectoryClaim: async (retiredRoot) => {
          await releaseRetiredConnectedServiceHomeCustody(params.baseDir, retiredRoot);
        },
        retireDirectory: async (retiredRoot) => {
          await revokeRetiredHome({ rootDir: retiredRoot, agentId: params.agentId });
          await releaseRetiredConnectedServiceHomeCustody(params.baseDir, retiredRoot);
        },
        writeArtifacts,
        afterPromote: async () => {
          await materialized.afterPromote?.({
            env: materializedEnv,
            targetMaterializedRoot,
            finalRootDir: rootDir,
          });
          assertActiveAttempt({ rootDir, attemptId, cleanupRoot });
          await params.validatePromotedMaterialization?.({
            env: buildPromotedEnv(),
            targetMaterializedRoot,
            materializationRoot: rootDir,
            diagnostics: materialized.diagnostics,
          });
          assertActiveAttempt({ rootDir, attemptId, cleanupRoot });
          // Backup retirement can fail after a valid promotion. Bind the new root before
          // that retirement so failure and cancellation still revoke its credentials.
          cleanupFinalRoot = retireMaterializedHome(rootDir, params.agentId, 'materialized_home', await lstat(rootDir));
        },
      });
      await promotion;
      // Settle retired siblings that an earlier failed promotion of this root left in custody.
      const retiredFailures = await settleRetiredConnectedServiceHomes({ baseDir: params.baseDir, revoke: revokeRetiredHome, sourcePath: rootDir });
      for (const failure of retiredFailures) {
        logger.warn('Could not revoke retired connected-service home credentials; custody retained for cleanup', failure);
      }
    });
    assertActiveAttempt({ rootDir, attemptId, cleanupRoot });
    if (!cleanupFinalRoot) throw new Error('Connected-service promotion did not establish cleanup custody');
    const cleanupOnFailure = materialized.cleanupOnFailure ? cleanupFinalRoot : materialized.cleanupOnFailure;
    const cleanupOnExit = materialized.cleanupOnExit ? cleanupFinalRoot : materialized.cleanupOnExit;
    return {
      ...materialized,
      materializationRoot: rootDir,
      cleanupMaterializationRoot: cleanupFinalRoot,
      cleanupOnFailure,
      cleanupOnExit,
      env: buildPromotedEnv(),
    };
  } catch (error) {
    const releases = await Promise.allSettled([
      Promise.resolve().then(() => materialized.cleanupOnFailure?.()),
      Promise.resolve().then(() => cleanupFinalRoot?.()),
      cleanupRoot(),
    ]);
    const failures = releases.flatMap((result) => result.status === 'rejected' ? [result.reason] : []);
    if (failures.length > 0) {
      throw new AggregateError([error, ...failures], 'Materialization failed and credential retirement failed; history was retained');
    }
    throw error;
  } finally {
    forgetActiveAttemptIfCurrent(rootDir, attemptId);
  }
  });
  // Refresh only after the materializer's home and settings locks have been released.
  if (result && params.materializationPurpose !== 'probe') {
    await notifyProviderAccountSettingsMaterialized({ activeServerDir: params.activeServerDir });
  }
  return result;
}
