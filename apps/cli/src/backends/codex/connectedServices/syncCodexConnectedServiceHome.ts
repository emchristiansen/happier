import { lstat, mkdir, mkdtemp, open, readdir, readFile, realpath, rename, rm } from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';

import { stringify, type TomlTable, type TomlValue } from 'smol-toml';

import {
  resolveConnectedServicesProviderStateSharingPolicyV1,
  type AccountSettings,
  type ConnectedServicesProviderStateSharingPolicyV1,
} from '@happier-dev/protocol';

import { codexConnectedServiceStateSharingDescriptor } from '@/backends/codex/connectedServices/codexConnectedServiceStateSharingDescriptor';
import { resolveConfiguredCodexHome } from '@/backends/codex/utils/resolveConfiguredCodexHome';
import { expandHomeDirPath } from '@/utils/path/expandHomeDirPath';
import { isCodexRolloutFilePath, isMatchingCodexRolloutFileName, normalizeCodexVendorResumeId, parseCodexRolloutFilename } from '@/backends/codex/utils/codexSessionFiles';
import { resolveConnectedServiceHomesDir } from '@/daemon/connectedServices/homes/resolveConnectedServiceHomeDir';
import { isConnectedServiceStateRootWithin } from '@/daemon/connectedServices/materialize/resolveConnectedServicePreviousStateRoot';
import {
  ConnectedServiceNativeSourceProvenanceError,
  type ConnectedServiceNativeSourceAuthority,
} from '@/daemon/connectedServices/materialize/providerMaterializerTypes';
import { ConnectedServiceSharedStateLinkUnavailableError } from '@/daemon/connectedServices/stateSharing/createSharedStateLink';
import { withConnectedServiceStateSharingLocks } from '@/daemon/connectedServices/stateSharing/connectedServiceStateSharingLock';
import {
  readConnectedServiceStateSharingManifest,
  removeLegacyConnectedServiceStateSharingManifest,
  writeConnectedServiceStateSharingManifest,
} from '@/daemon/connectedServices/stateSharing/connectedServiceStateSharingManifest';
import { applyConnectedServiceStateSharingDescriptor, parseConnectedServiceTomlConfig } from '@/daemon/connectedServices/stateSharing/applyConnectedServiceStateSharingDescriptor';
import {
  importConnectedServiceSessionFiles,
  type ConnectedServiceSessionFileImportDetail,
} from '@/daemon/connectedServices/stateSharing/importConnectedServiceSessionFiles';
import { logger } from '@/ui/logger';

import {
  isSameCodexAdmittedNativeSource,
  readCodexHomeProvenance,
  type CodexAdmittedNativeSource,
  type CodexHomeProvenance,
} from './codexHomeNativeSource';
import { withCodexAppServerClient } from '../appServer/client/withCodexAppServerClient';
import { resolveCodexSqliteLaunch } from './codexStateFileNames';
import { isCodexFixedJsonlStateFile, reconcileCodexSharedJsonlState } from './reconcileCodexSharedJsonlState';

const CODEX_IMPORTABLE_SESSION_HOME_ENTRIES = Object.freeze([
  'sessions',
  'archived_sessions',
] as const);

const CODEX_SHARED_STATE_DIRECTORY_ENTRIES = Object.freeze([
  'sessions',
  'archived_sessions',
  'memories',
] as const);

const CODEX_SHARED_STATE_FILE_ENTRIES = Object.freeze([
  'session_index.jsonl',
  'history.jsonl',
] as const);

type CodexStateMode = 'shared' | 'isolated';

// Codex keys local hook decisions by the defining file; plugin keys use stable plugin IDs.
const CODEX_HOOK_CONFIG_ENTRIES = ['hooks.json', 'config.toml'] as const;

export type CodexConnectedServiceStateSharingDiagnostic = Readonly<{
  code: 'state_symlink_unavailable';
  providerId: 'codex';
  requestedStateMode: 'shared';
  effectiveStateMode: 'isolated';
  entryName: string;
  reason: 'symlink_unavailable';
  fsCode?: string;
}>;

/**
 * The caller's Codex SQLite home, recorded as part of its admitted native source: its configuration
 * when that decides it. Otherwise, for shared state, the native app-server's own answer (upstream
 * #1006: a guessed index is never used where managed requirements may override the configuration;
 * upstream asks only for shared state); for isolated state, which never uses the source SQLite home,
 * the home its environment names (CODEX_SQLITE_HOME, else CODEX_HOME), so isolated admission never
 * starts a native process.
 */
async function resolveCallerCodexSqliteHome(
  processEnv: NodeJS.ProcessEnv,
  stateMode: CodexStateMode,
): Promise<string> {
  const cwd = process.cwd();
  const store = await resolveCodexSqliteLaunch({ env: processEnv, cwd });
  if (store.sqliteHome) return resolve(store.sqliteHome);
  if (stateMode === 'isolated') {
    const named = processEnv.CODEX_SQLITE_HOME?.trim();
    return named
      ? resolve(cwd, expandHomeDirPath(named, processEnv))
      : resolve(resolveConfiguredCodexHome(processEnv));
  }
  const sqliteHome = await withCodexAppServerClient({
    processEnv, cwd, runtimeStore: store,
    run: async client => await client.readRuntimeSqliteHome?.() ?? null,
  });
  if (!sqliteHome) throw new Error('Codex native source requires a resolved SQLite home');
  return resolve(sqliteHome);
}

/**
 * Decide, before any lock, traversal or write, which native source this materialization may use.
 *
 * The admitted source belongs to the session's homes for their whole lifecycle: once the destination or
 * the session's previous home records one, no later materialization (account switch, daemon spawn or
 * recovery, refresh) may name another, whatever its environment says.
 * - `caller_env`: the caller's own CODEX_HOME/CODEX_SQLITE_HOME, refused if either record differs. An
 *   absent or legacy-unrecorded destination is (re-)admitted by this producing caller.
 * - `recorded`: the destination's record; a never-produced destination inherits the previous home's
 *   record. A legacy-unrecorded destination, or no record at all, is refused.
 * Both participating records must agree; an invalid record is refused, never inherited around.
 */
async function admitCodexNativeSource(params: Readonly<{
  nativeSourceAuthority: ConnectedServiceNativeSourceAuthority;
  destinationCodexHome: string;
  previousCodexHome: string | null;
  processEnv: NodeJS.ProcessEnv;
  activeServerDir: string | null;
  stateMode: CodexStateMode;
}>): Promise<CodexAdmittedNativeSource> {
  const destination = await readCodexHomeProvenance(params.destinationCodexHome);
  const previous = params.previousCodexHome && resolve(params.previousCodexHome) !== resolve(params.destinationCodexHome)
    ? await readCodexHomeProvenance(params.previousCodexHome)
    : null;
  const refuseUnless = (recorded: CodexHomeProvenance | null, requested: CodexAdmittedNativeSource) => {
    if (recorded?.kind === 'recorded' && !isSameCodexAdmittedNativeSource(recorded.source, requested)) {
      throw new CodexConnectedServiceNativeSourceConflictError(params.destinationCodexHome, recorded.source, requested);
    }
  };
  if (params.nativeSourceAuthority === 'caller_env') {
    const requestedHome = resolve(resolveConfiguredCodexHome(params.processEnv));
    // A different CODEX_HOME conflicts whatever its SQLite home is. Refuse it before resolving that
    // SQLite home, which may need the native app-server (upstream #1006) and can fail on its own.
    for (const recorded of [destination, previous]) {
      if (recorded?.kind === 'recorded' && recorded.source.CODEX_HOME !== requestedHome) {
        const namedSqlite = params.processEnv.CODEX_SQLITE_HOME?.trim();
        throw new CodexConnectedServiceNativeSourceConflictError(params.destinationCodexHome, recorded.source, {
          CODEX_HOME: requestedHome,
          // As the caller named it; the home alone decides this conflict.
          CODEX_SQLITE_HOME: namedSqlite ? resolve(namedSqlite) : requestedHome,
        });
      }
    }
    const requested: CodexAdmittedNativeSource = {
      CODEX_HOME: requestedHome,
      CODEX_SQLITE_HOME: await resolveCallerCodexSqliteHome(params.processEnv, params.stateMode),
    };
    refuseUnless(destination, requested);
    refuseUnless(previous, requested);
    return requested;
  }
  if (destination.kind === 'recorded') {
    refuseUnless(previous, destination.source);
    return destination.source;
  }
  // A never-produced home (or a pool member's home that records no source) takes the session's own
  // source from its previous home; failing that, the one source every recorded member home of the
  // provider's pool shares (all were produced by the daemon from the same admitted source).
  const memberHome = params.activeServerDir
    ? isCodexPoolMemberHome({ activeServerDir: params.activeServerDir, codexHome: params.destinationCodexHome })
    : false;
  const inherited = previous?.kind === 'recorded'
    ? previous.source
    : memberHome && params.activeServerDir
      ? await readCodexPoolMemberHomesSource({ activeServerDir: params.activeServerDir, except: params.destinationCodexHome })
      : null;
  if (inherited && destination.kind === 'absent') {
    refuseUnless(previous, inherited);
    return inherited;
  }
  if (inherited && destination.kind === 'unrecorded' && memberHome) {
    // A member home left from before sources were recorded is never used as it is and never imported
    // from: it is set aside, kept, and the home is produced afresh (2026-12-08: an 11-09 home of a
    // held account blocked every switch and respawn onto that account).
    await setAsideUnrecordedCodexHome(params.destinationCodexHome);
    refuseUnless(previous, inherited);
    return inherited;
  }
  throw new ConnectedServiceNativeSourceProvenanceError(
    'connected_service_native_source_unrecorded',
    params.destinationCodexHome,
    `Codex connected-service home ${params.destinationCodexHome} records no admitted native source; `
      + 'refusing to rematerialize it from any other source',
    {
      destinationProvenance: destination.kind,
      previousHome: params.previousCodexHome,
      previousProvenance: previous ? previous.kind : 'none',
    },
  );
}

/** Where a set-aside home goes: beside it, named with this suffix and the time it was set aside. */
export const CODEX_UNRECORDED_HOME_ASIDE_SUFFIX = '.unrecorded-aside-';

/** A home kept beside the original, never deleted: it may hold the only copy of old local state. */
async function setAsideUnrecordedCodexHome(codexHome: string): Promise<void> {
  await rename(codexHome, `${codexHome}${CODEX_UNRECORDED_HOME_ASIDE_SUFFIX}${Date.now()}`);
}

/** A pool member's own home: <homes>/openai-codex/<profileId>/codex/codex-home. */
function isCodexPoolMemberHome(input: Readonly<{ activeServerDir: string; codexHome: string }>): boolean {
  const serviceDir = join(resolveConnectedServiceHomesDir({ activeServerDir: input.activeServerDir }), 'openai-codex');
  const home = resolve(input.codexHome);
  return basename(home) === 'codex-home'
    && basename(dirname(home)) === 'codex'
    && resolve(dirname(dirname(dirname(home)))) === resolve(serviceDir);
}

/**
 * The one admitted source every recorded member home of the provider's pool shares; null when none
 * is recorded or they disagree (a home produced from another source is never assumed).
 */
async function readCodexPoolMemberHomesSource(input: Readonly<{ activeServerDir: string; except: string }>): Promise<CodexAdmittedNativeSource | null> {
  const serviceDir = join(resolveConnectedServiceHomesDir({ activeServerDir: input.activeServerDir }), 'openai-codex');
  const entries = await readdir(serviceDir, { withFileTypes: true }).catch(() => []);
  const sources: CodexAdmittedNativeSource[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const home = join(serviceDir, entry.name, 'codex', 'codex-home');
    if (resolve(home) === resolve(input.except)) continue;
    const provenance = await readCodexHomeProvenance(home).catch(() => null);
    if (provenance?.kind === 'recorded') sources.push(provenance.source);
  }
  const [first] = sources;
  return first && sources.every((source) => isSameCodexAdmittedNativeSource(source, first)) ? first : null;
}

/**
 * The target was produced from another admitted source (or, for a rematerializer, its recorded source
 * changed underneath it). Refused before the requested source is traversed or linked.
 */
export class CodexConnectedServiceNativeSourceConflictError extends ConnectedServiceNativeSourceProvenanceError {
  constructor(
    readonly destinationCodexHome: string,
    readonly recorded: CodexAdmittedNativeSource,
    readonly requested: CodexAdmittedNativeSource,
  ) {
    super(
      'connected_service_native_source_conflict',
      destinationCodexHome,
      `Codex connected-service home ${destinationCodexHome} was produced from native source `
        + `${recorded.CODEX_HOME} (SQLite ${recorded.CODEX_SQLITE_HOME}); refusing to materialize it from `
        + `${requested.CODEX_HOME} (SQLite ${requested.CODEX_SQLITE_HOME})`,
      null,
    );
    this.name = 'CodexConnectedServiceNativeSourceConflictError';
  }
}

export type SyncCodexConnectedServiceHomeResult = Readonly<{
  providerId: 'codex';
  requestedStateMode: CodexStateMode;
  effectiveStateMode: CodexStateMode;
  diagnostics: readonly CodexConnectedServiceStateSharingDiagnostic[];
  targetSqliteHome: string | null;
}>;

function resolveCodexHomeSharingSettings(
  settingsLike: AccountSettings | Readonly<Record<string, unknown>> | null | undefined,
): ConnectedServicesProviderStateSharingPolicyV1 {
  return resolveConnectedServicesProviderStateSharingPolicyV1(
    settingsLike?.connectedServicesProviderStateSharingSettingsV1,
    'codex',
  );
}

function dedupeEntries(entries: readonly string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const entry of entries) {
    if (!entry || seen.has(entry)) continue;
    seen.add(entry);
    result.push(entry);
  }
  return result;
}

function asTomlTable(value: TomlValue | undefined): TomlTable | null {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as TomlTable : null;
}

async function readCodexProfileHookState(effectiveCodexHome: string): Promise<TomlTable> {
  const configPath = join(effectiveCodexHome, 'config.toml');
  try {
    // Only preferences owned by this profile may survive replacement. A linked
    // native config does not establish a profile-owned hook trust decision.
    if (!(await lstat(configPath)).isFile()) return {};
    const content = await readFile(configPath, 'utf8');
    let config: TomlTable;
    try {
      config = parseConnectedServiceTomlConfig(content, configPath);
    } catch (error) {
      logger.infoFile('[Codex] Rebuilding malformed profile config from native config or defaults', error);
      return {};
    }
    const states = asTomlTable(asTomlTable(config.hooks)?.state);
    const ownState: TomlTable = {};
    for (const [key, value] of Object.entries(states ?? {})) {
      if (!CODEX_HOOK_CONFIG_ENTRIES.some((entry) => key.startsWith(`${join(effectiveCodexHome, entry)}:`))) continue;
      const state = asTomlTable(value);
      if (!state) continue;
      const fields: TomlTable = {};
      if (typeof state.trusted_hash === 'string') fields.trusted_hash = state.trusted_hash;
      if (typeof state.enabled === 'boolean') fields.enabled = state.enabled;
      if (Object.keys(fields).length > 0) ownState[key] = fields;
    }
    return ownState;
  } catch (error) {
    if ((error as NodeJS.ErrnoException)?.code === 'ENOENT') return {};
    throw error;
  }
}

function mergeCodexHookState(content: string, ownState: TomlTable, sourceHome: string, effectiveHome: string): string {
  const config = parseConnectedServiceTomlConfig(content, join(sourceHome, 'config.toml'));
  const hooks = asTomlTable(config.hooks);
  const sourceState = asTomlTable(hooks?.state);
  if (!sourceState && Object.keys(ownState).length === 0) return content;
  const rebasedState = Object.fromEntries(Object.entries(sourceState ?? {}).map(([key, value]) => {
    for (const entry of CODEX_HOOK_CONFIG_ENTRIES) {
      const prefix = `${join(sourceHome, entry)}:`;
      if (key.startsWith(prefix)) return [`${join(effectiveHome, entry)}:${key.slice(prefix.length)}`, value];
    }
    return [key, value];
  }));
  config.hooks = { ...hooks, state: { ...rebasedState, ...ownState } };
  // Retain native trust hashes verbatim. Codex remains the authority that
  // compares them with the current hook definition and marks changes untrusted.
  return stringify(config);
}

async function resolveCodexConfigEntryNames(sourceCodexHome: string): Promise<readonly string[]> {
  const names: string[] = [];
  for (const descriptorEntry of codexConnectedServiceStateSharingDescriptor.config.entries) {
    if (descriptorEntry.path !== 'skills') {
      names.push(descriptorEntry.path);
      continue;
    }
    const skillsPath = join(sourceCodexHome, 'skills');
    let childNames: string[];
    try {
      childNames = await readdir(skillsPath);
    } catch (error) {
      const err = error as NodeJS.ErrnoException;
      if (err?.code === 'ENOENT') continue;
      throw error;
    }
    for (const childName of childNames) {
      names.push(join('skills', childName));
    }
  }
  return dedupeEntries(names);
}

function toStateSymlinkUnavailableDiagnostic(
  error: ConnectedServiceSharedStateLinkUnavailableError,
): CodexConnectedServiceStateSharingDiagnostic {
  return {
    code: 'state_symlink_unavailable',
    providerId: 'codex',
    requestedStateMode: 'shared',
    effectiveStateMode: 'isolated',
    entryName: error.entryName,
    reason: 'symlink_unavailable',
    ...(error.fsCode ? { fsCode: error.fsCode } : {}),
  };
}

function resolveVendorResumeIdFromImportedRollout(
  detail: ConnectedServiceSessionFileImportDetail,
): string | null {
  const candidates = [basename(detail.sourcePath), basename(detail.destinationPath), detail.relativePath];
  for (const candidate of candidates) {
    const threadId = parseCodexRolloutFilename(candidate)?.threadId;
    if (threadId) return threadId;
  }
  return null;
}

async function ensureNativeCodexSharedStateStore(sourceCodexHome: string): Promise<void> {
  await mkdir(sourceCodexHome, { recursive: true });
  await Promise.all(CODEX_SHARED_STATE_DIRECTORY_ENTRIES.map(async (entryName) => {
    await mkdir(join(sourceCodexHome, entryName), { recursive: true });
  }));
  await Promise.all(CODEX_SHARED_STATE_FILE_ENTRIES.map(async (entryName) => {
    const handle = await open(join(sourceCodexHome, entryName), 'a');
    await handle.close();
  }));
}

async function backfillCodexNonSessionState(params: Readonly<{
  destinationCodexHome: string;
  previousCodexHome?: string | null;
  sourceCodexHome: string;
}>): Promise<void> {
  for (const stateSourceHome of dedupeEntries([
    resolve(params.destinationCodexHome),
    ...(params.previousCodexHome ? [resolve(params.previousCodexHome)] : []),
  ])) {
    await importConnectedServiceSessionFiles({
      roots: [{
        sourceRoot: stateSourceHome,
        destinationRoot: params.sourceCodexHome,
        includeDirectory: (relativePath) =>
          relativePath === 'memories' || relativePath.startsWith('memories/'),
        includeFile: (relativePath) =>
          relativePath.startsWith('memories/'),
      }],
    });
    await reconcileCodexSharedJsonlState({
      previousCodexHome: stateSourceHome,
      sourceCodexHome: params.sourceCodexHome,
    });
  }
}

async function withCodexSharedStatePreflightSource<T>(params: Readonly<{
  enabled: boolean;
  sourceCodexHome: string;
  run: (preflightSourceCodexHome: string | null) => Promise<T>;
}>): Promise<T> {
  if (!params.enabled) return await params.run(null);
  await mkdir(params.sourceCodexHome, { recursive: true });
  // Shared preparation holds the source-home lock for this whole callback. A prior invocation
  // cannot still own a scratch directory here, so remove interrupted preflights before ours exists.
  for (const entry of await readdir(params.sourceCodexHome, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name.startsWith('.happier-state-preflight-')) {
      await rm(join(params.sourceCodexHome, entry.name), { recursive: true, force: true });
    }
  }
  const preflightSourceCodexHome = await mkdtemp(join(params.sourceCodexHome, '.happier-state-preflight-'));
  try {
    await Promise.all(CODEX_SHARED_STATE_DIRECTORY_ENTRIES.map(async (entryName) => {
      await mkdir(join(preflightSourceCodexHome, entryName), { recursive: true });
    }));
    await Promise.all(CODEX_SHARED_STATE_FILE_ENTRIES.map(async (entryName) => {
      const handle = await open(join(preflightSourceCodexHome, entryName), 'w');
      await handle.close();
    }));
    return await params.run(preflightSourceCodexHome);
  } finally {
    await rm(preflightSourceCodexHome, { recursive: true, force: true });
  }
}

export async function syncCodexConnectedServiceHome(params: Readonly<{
  destinationCodexHome: string;
  previousCodexHome?: string | null;
  activeServerDir?: string;
  vendorResumeId?: string | null;
  accountSettings?: AccountSettings | Readonly<Record<string, unknown>> | null;
  processEnv?: NodeJS.ProcessEnv;
  nativeSourceAuthority: ConnectedServiceNativeSourceAuthority;
}>): Promise<SyncCodexConnectedServiceHomeResult> {
  const settings = resolveCodexHomeSharingSettings(params.accountSettings ?? null);
  // A rematerializer that did not produce this home reads its source only from the home's own record
  // (or the session's previous home); its environment (the daemon's) is never a source. Admission is
  // decided before any lock: locking a source creates it, so a refused source is never touched.
  const admittedSource = await admitCodexNativeSource({
    nativeSourceAuthority: params.nativeSourceAuthority,
    destinationCodexHome: params.destinationCodexHome,
    previousCodexHome: params.previousCodexHome ?? null,
    processEnv: params.processEnv ?? process.env,
    activeServerDir: params.activeServerDir ?? null,
    stateMode: settings.stateMode,
  });
  const processEnv: NodeJS.ProcessEnv = params.nativeSourceAuthority === 'recorded'
    ? admittedSource
    : params.processEnv ?? process.env;
  const configuredSourceCodexHome = admittedSource.CODEX_HOME === resolve(params.destinationCodexHome)
    ? null
    : admittedSource.CODEX_HOME;
  const sourceCodexHome = admittedSource.CODEX_HOME;
  const sourceSqliteHome = admittedSource.CODEX_SQLITE_HOME;
  const lockRoots = settings.stateMode === 'shared' && configuredSourceCodexHome
    ? [params.destinationCodexHome, sourceCodexHome]
    : [params.destinationCodexHome];
  return await withConnectedServiceStateSharingLocks(lockRoots, async () => {
    // Re-check under the home lock: another producer may have recorded a source since admission.
    const currently = await readCodexHomeProvenance(params.destinationCodexHome);
    if (currently.kind === 'recorded' && !isSameCodexAdmittedNativeSource(currently.source, admittedSource)) {
      throw new CodexConnectedServiceNativeSourceConflictError(
        params.destinationCodexHome,
        currently.source,
        admittedSource,
      );
    }
    if (!configuredSourceCodexHome && settings.stateMode === 'shared') {
      // The home is its own shared source: nothing to link, but it is admitted and recorded like
      // any other, so a later recorded rematerialization keeps this exact SQLite home. Its modes are
      // published before returning the shared SQLite home, also when an earlier isolated pass left
      // the recorded home isolated, so consumers choose the SQLite home this producer chose.
      const existing = await readConnectedServiceStateSharingManifest(params.destinationCodexHome);
      if (
        currently.kind !== 'recorded'
        || existing.requestedStateMode !== 'shared'
        || existing.effectiveStateMode !== 'shared'
      ) {
        await writeConnectedServiceStateSharingManifest(params.destinationCodexHome, {
          ...existing,
          requestedStateMode: 'shared',
          effectiveStateMode: 'shared',
          nativeSourceEnv: admittedSource,
        });
      }
      return {
        providerId: 'codex',
        requestedStateMode: settings.stateMode,
        effectiveStateMode: settings.stateMode,
        diagnostics: [],
        targetSqliteHome: sourceSqliteHome,
      };
    }

    await mkdir(params.destinationCodexHome, { recursive: true });
    const manifest = await readConnectedServiceStateSharingManifest(params.destinationCodexHome);
    const hookState = settings.configMode === 'isolated'
      ? {}
      : await readCodexProfileHookState(params.destinationCodexHome);
    const configEntryNames = await resolveCodexConfigEntryNames(sourceCodexHome);
    const stateEntryNames = codexConnectedServiceStateSharingDescriptor.state.entries.map((entry) => entry.path);

    const applyResult = await withCodexSharedStatePreflightSource({
      enabled: settings.stateMode === 'shared',
      sourceCodexHome,
      run: async (preflightSourceCodexHome) => await applyConnectedServiceStateSharingDescriptor({
        descriptor: codexConnectedServiceStateSharingDescriptor,
        nativeSourceContext: {
          sourceRoot: sourceCodexHome,
          sourceEnv: processEnv as Record<string, string>,
        },
        target: {
          targetMaterializedRoot: params.destinationCodexHome,
          targetMaterializedEnv: {},
        },
        configMode: settings.configMode,
        requestedStateMode: settings.stateMode,
        effectiveStateMode: settings.stateMode,
        cwd: process.cwd(),
        existingManifest: manifest,
        configEntryNames,
        copyTransformByEntry: {
          'config.toml': (content) => mergeCodexHookState(content, hookState, sourceCodexHome,
            resolve(params.destinationCodexHome)),
        },
        stateEntryNames,
        prepareSharedStateSource: preflightSourceCodexHome ? async () => {
          await backfillCodexNonSessionState({
            destinationCodexHome: params.destinationCodexHome,
            previousCodexHome: params.previousCodexHome ?? null,
            sourceCodexHome,
          });
          await ensureNativeCodexSharedStateStore(sourceCodexHome);
        } : undefined,
        resolveStatePreflightSourceRoot: preflightSourceCodexHome
          ? () => preflightSourceCodexHome
          : undefined,
        resolveStateSourceRoot: () => sourceCodexHome,
        mapStateSymlinkUnavailableDiagnostic: (error) => toStateSymlinkUnavailableDiagnostic(error),
        sessionImportRoots: settings.stateMode === 'shared'
          ? dedupeEntries([
            resolve(params.destinationCodexHome),
            ...(params.previousCodexHome ? [resolve(params.previousCodexHome)] : []),
          ]).flatMap((sessionSourceHome) => CODEX_IMPORTABLE_SESSION_HOME_ENTRIES.map((entryName) => ({
            sourceRoot: join(sessionSourceHome, entryName),
            destinationRoot: join(sourceCodexHome, entryName),
            includeFile: isCodexRolloutFilePath,
          })))
          : [],
        resolveVendorResumeIdFromImportedFile: resolveVendorResumeIdFromImportedRollout,
        providerLabel: 'Codex',
      }),
    });

    if (settings.stateMode === 'isolated' && params.previousCodexHome
      && resolve(params.previousCodexHome) !== resolve(params.destinationCodexHome)) {
      let previousAccountHome: string | null = null;
      if (params.activeServerDir) {
        try {
          const [accountHomesRoot, previousRoot] = await Promise.all([
            realpath(resolveConnectedServiceHomesDir({ activeServerDir: params.activeServerDir })),
            realpath(params.previousCodexHome),
          ]);
          if (isConnectedServiceStateRootWithin(accountHomesRoot, previousRoot)) previousAccountHome = previousRoot;
        } catch (error) {
          if ((error as NodeJS.ErrnoException)?.code !== 'ENOENT') throw error;
        }
      }
      if (previousAccountHome) {
        const vendorResumeId = normalizeCodexVendorResumeId(params.vendorResumeId);
        if (vendorResumeId) {
          // Account-local history is not session carry-forward. Adopt only the requested
          // conversation through the same importer; archives, memories and fixed indexes stay local.
          await importConnectedServiceSessionFiles({ roots: [{
            sourceRoot: join(previousAccountHome, 'sessions'),
            destinationRoot: join(params.destinationCodexHome, 'sessions'),
            includeFile: path => isMatchingCodexRolloutFileName(basename(path), vendorResumeId),
          }] });
        }
      } else {
        const entries = codexConnectedServiceStateSharingDescriptor.state.entries.map((entry) => entry.path);
        // Legacy per-session homes belong to this resumed session, not another account. Canonical
        // preparation detaches borrowed state first; symlinked ambient state is never bulk-imported.
        await importConnectedServiceSessionFiles({ roots: [{
          sourceRoot: params.previousCodexHome, destinationRoot: params.destinationCodexHome,
          includeDirectory: (path) => entries.some((entry) => path === entry || path.startsWith(`${entry}/`) || entry.startsWith(`${path}/`)),
          includeFile: (path) => !isCodexFixedJsonlStateFile(path)
            && entries.some((entry) => path === entry || path.startsWith(`${entry}/`)),
        }] });
        await reconcileCodexSharedJsonlState({
          previousCodexHome: params.previousCodexHome,
          sourceCodexHome: params.destinationCodexHome,
          localStateOnly: true,
        });
      }
    }
    await writeConnectedServiceStateSharingManifest(params.destinationCodexHome, {
      ...applyResult.manifest,
      nativeSourceEnv: admittedSource,
    });
    await removeLegacyConnectedServiceStateSharingManifest(params.destinationCodexHome);

    return {
      providerId: 'codex',
      requestedStateMode: settings.stateMode,
      effectiveStateMode: applyResult.manifest.effectiveStateMode,
      diagnostics: applyResult.diagnostics as readonly CodexConnectedServiceStateSharingDiagnostic[],
      targetSqliteHome: applyResult.manifest.effectiveStateMode === 'shared'
        ? sourceSqliteHome
        : params.destinationCodexHome,
    };
  }, { providerId: 'codex' });
}
