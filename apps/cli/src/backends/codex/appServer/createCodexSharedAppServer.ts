import { spawn, type ChildProcess, type SpawnOptions } from 'node:child_process';
import { mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { killProcessTree } from '@/agent/runtime/process/killProcessTree';
import { logger } from '@/ui/logger';
import { resolveWindowsCommandInvocation } from '@happier-dev/cli-common/process';

import {
  createCodexAppServerClient,
  sanitizeCodexAppServerEnv,
  type DisposableCodexAppServerClient,
} from './client/createCodexAppServerClient';
import { readCodexAppServerStartupRpcTimeoutMs } from './client/codexAppServerRpcTimeout';
import { appendCodexCliConfigOverridesArgs } from '../utils/appendCodexCliConfigOverridesArgs';
import { CODEX_APP_SERVER_OVERRIDE_ENV_KEYS, resolveCodexCliInvocation } from '../utils/resolveCodexCliInvocation';
import type { CodexSqliteLaunch } from '../connectedServices/codexStateFileNames';
import { readCodexNativeStartupVersion, withCodexNativeStartupLock } from '../utils/withCodexNativeStartupLock';

type InvocationResolver = (params: Readonly<{
  args: string[];
  cwd: string;
  processEnv: NodeJS.ProcessEnv;
}>) => Promise<Readonly<{ command: string; args: string[] }>>;

type SharedServerDependencies = Readonly<{
  createRuntimeDirectory: () => Promise<string>;
  resolveInvocation: InvocationResolver;
  spawnProcess: (command: string, args: readonly string[], options: SpawnOptions) => ChildProcess;
  waitForSocket: (socketPath: string, child: ChildProcess, timeoutMs: number) => Promise<void>;
  createClient: typeof createCodexAppServerClient;
  terminateProcess: (child: ChildProcess) => Promise<void>;
  removeRuntimeDirectory: (directory: string) => Promise<void>;
}>;

async function waitForSocket(socketPath: string, child: ChildProcess, timeoutMs: number): Promise<void> {
  const startedAt = Date.now();
  let terminalError: Error | null = null;
  child.once('error', (error) => { terminalError = error; });
  child.once('exit', (code, signal) => {
    terminalError = new Error(`Codex shared app-server exited before its socket was ready (${code ?? signal ?? 'unknown'})`);
  });
  while (Date.now() - startedAt < timeoutMs) {
    if (terminalError) throw terminalError;
    try {
      await stat(socketPath);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  }
  throw new Error(`Timed out waiting for Codex shared app-server socket at ${socketPath}`);
}

function defaultDependencies(): SharedServerDependencies {
  return {
    // AF_UNIX sockets have a platform pathname limit; a caller's TMPDIR can
    // already exceed it. mkdtemp keeps the owned Unix directory private (0700).
    // Preserve the Windows temporary-directory behavior.
    createRuntimeDirectory: async () => await mkdtemp(join(
      process.platform === 'win32' ? tmpdir() : '/tmp', 'happier-codex-',
    )),
    resolveInvocation: async ({ args, cwd, processEnv }) => await resolveCodexCliInvocation({
      args,
      cwd,
      processEnv,
      overrideEnvVarKeys: CODEX_APP_SERVER_OVERRIDE_ENV_KEYS,
      targetLabel: 'Codex app-server',
    }),
    spawnProcess: spawn,
    waitForSocket,
    createClient: createCodexAppServerClient,
    terminateProcess: async (child) => { await killProcessTree(child); },
    removeRuntimeDirectory: async (directory) => await rm(directory, { recursive: true, force: true }),
  };
}

type CodexSharedAppServerParams = Readonly<{
  directory: string;
  processEnv?: NodeJS.ProcessEnv;
  configOverrides?: readonly string[];
  dependencies?: Partial<SharedServerDependencies>;
}>;

/** How the shared app-server process ended: its exit code, or the signal that ended it. */
export type CodexSharedAppServerExit = Readonly<{
  code: number | null;
  signal: NodeJS.Signals | null;
}>;

/** A client was asked of a shared app-server whose process has already exited. */
export class CodexSharedAppServerExitedError extends Error {
  readonly exit: CodexSharedAppServerExit;

  constructor(exit: CodexSharedAppServerExit) {
    super(`Codex shared app-server process exited (code=${exit.code ?? 'null'} signal=${exit.signal ?? 'null'})`);
    this.name = 'CodexSharedAppServerExitedError';
    this.exit = exit;
  }
}

type CodexSharedAppServer = Readonly<{
  endpoint: string;
  createClient: () => Promise<DisposableCodexAppServerClient>;
  /**
   * Calls `handler` once when the app-server process exits on its own; never after `dispose`,
   * which ends the process deliberately. A handler added after the exit is called at once.
   */
  onExit: (handler: (exit: CodexSharedAppServerExit) => void) => void;
  dispose: () => Promise<void>;
}>;

export async function createCodexSharedAppServer(params: CodexSharedAppServerParams): Promise<CodexSharedAppServer> {
  const dependencies = { ...defaultDependencies(), ...params.dependencies };
  const processEnv = sanitizeCodexAppServerEnv(params.processEnv ?? process.env);
  // Resolve only once so the version probe and actual native process agree.
  const invocation = await dependencies.resolveInvocation({ args: ['app-server'], cwd: params.directory, processEnv });
  const versionOutput = await readCodexNativeStartupVersion(invocation, processEnv, params.directory);
  // Failed initialization remains exclusive until native process shutdown,
  // too. The returned server's ongoing session activity is not locked.
  return await withCodexNativeStartupLock(readCodexAppServerStartupRpcTimeoutMs(processEnv), async (configOverrides, runtimeStore) => (
    await createUnlockedCodexSharedAppServer({ ...params, configOverrides, runtimeStore }, dependencies, invocation)
  ), undefined, { processEnv, cwd: params.directory, configOverrides: params.configOverrides, versionOutput });
}

async function createUnlockedCodexSharedAppServer(
  params: CodexSharedAppServerParams & Readonly<{ runtimeStore: CodexSqliteLaunch | null }>,
  dependencies: SharedServerDependencies,
  resolvedInvocation: Readonly<{ command: string; args: string[] }>,
): Promise<CodexSharedAppServer> {
  const processEnv = sanitizeCodexAppServerEnv(params.processEnv ?? process.env);
  const runtimeDirectory = await dependencies.createRuntimeDirectory();
  // Leave the socket parent absent so Codex creates it with its cross-platform
  // private-directory policy (0700 on Unix, a user-only DACL on Windows).
  const socketPath = join(runtimeDirectory, 'private', 'app-server.sock');
  const endpoint = `unix://${socketPath}`;
  let child: ChildProcess | null = null;
  let initialClient: DisposableCodexAppServerClient | null = null;
  let disposed = false;
  try {
    const baseInvocation = { command: resolvedInvocation.command, args: [...resolvedInvocation.args, '--listen', endpoint] };
    const resolved = appendCodexCliConfigOverridesArgs(baseInvocation, params.configOverrides ?? []);
    const invocation = resolveWindowsCommandInvocation({
      command: resolved.command,
      args: resolved.args,
      env: processEnv,
      resolveCommandOnPath: true,
    });
    child = dependencies.spawnProcess(invocation.command, invocation.args, {
      cwd: params.directory,
      env: processEnv,
      stdio: ['ignore', 'ignore', 'pipe'],
      windowsHide: true,
      windowsVerbatimArguments: invocation.windowsVerbatimArguments,
    });
    child.stderr?.on('data', (chunk) => {
      logger.debug('[codex-shared-app-server] stderr', String(chunk).trim());
    });
    await dependencies.waitForSocket(
      socketPath,
      child,
      readCodexAppServerStartupRpcTimeoutMs(processEnv),
    );
    // Socket publication is not native initialization readiness. Complete the
    // actual handshake before another native process can touch shared state.
    initialClient = await dependencies.createClient({
      cwd: params.directory,
      processEnv,
      runtimeStore: params.runtimeStore,
      transport: { kind: 'unixWebSocket', socketPath },
    });
  } catch (error) {
    const failures: unknown[] = [error];
    try {
      if (child) await dependencies.terminateProcess(child);
    } catch (cleanupError) {
      failures.push(cleanupError);
    }
    try {
      await dependencies.removeRuntimeDirectory(runtimeDirectory);
    } catch (cleanupError) {
      failures.push(cleanupError);
    }
    if (failures.length > 1) throw new AggregateError(failures, 'Codex shared app-server startup and cleanup failed');
    throw error;
  }

  const serverChild = child;
  // Watch the app-server process for the runner's whole life. Clients reach it only through its
  // socket, so after it exits no new client can attach, and the owner must hear of it at once.
  let serverExit: CodexSharedAppServerExit | null = null;
  const exitHandlers = new Set<(exit: CodexSharedAppServerExit) => void>();
  const observeServerExit = (code: number | null, signal: NodeJS.Signals | null): void => {
    if (serverExit) return;
    serverExit = { code, signal };
    if (disposed) return;
    logger.info('[codex-shared-app-server] Shared app-server process exited', {
      pid: serverChild?.pid ?? null,
      code,
      signal,
    });
    for (const handler of [...exitHandlers]) handler(serverExit);
  };
  if (serverChild) {
    if (typeof serverChild.exitCode === 'number' || typeof serverChild.signalCode === 'string') {
      observeServerExit(serverChild.exitCode ?? null, serverChild.signalCode ?? null);
    } else {
      serverChild.once('exit', (code, signal) => observeServerExit(code, signal));
    }
  }
  return {
    endpoint,
    createClient: async () => {
      if (serverExit) throw new CodexSharedAppServerExitedError(serverExit);
      if (initialClient) {
        const client = initialClient;
        initialClient = null;
        return client;
      }
      return await dependencies.createClient({
        cwd: params.directory,
        processEnv,
        runtimeStore: params.runtimeStore,
        transport: { kind: 'unixWebSocket', socketPath },
      });
    },
    onExit: (handler) => {
      if (serverExit) {
        if (!disposed) handler(serverExit);
        return;
      }
      exitHandlers.add(handler);
    },
    dispose: async () => {
      if (disposed) return;
      disposed = true;
      exitHandlers.clear();
      await initialClient?.dispose();
      initialClient = null;
      if (serverChild) await dependencies.terminateProcess(serverChild);
      await dependencies.removeRuntimeDirectory(runtimeDirectory);
    },
  };
}
