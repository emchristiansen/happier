import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { once } from 'node:events';
import { createServer, connect, type Socket } from 'node:net';
import { join } from 'node:path';
import { promisify } from 'node:util';

import { waitForDaemonState, stopDaemonFromHomeDir, sanitizeDaemonEnvForSpawn, type StartedDaemon } from './daemon/daemon';
import { type StartedServer } from './process/serverLight';
import { spawnLoggedProcess } from './process/spawnProcess';
import { waitFor } from './timing';

const exec = promisify(execFile);

export type ConnectedServicesInstalledRuntime = Readonly<{
  relayImage: string;
  cliExecutable: string;
}>;

// Use a fresh internal network and tmpfs, never the serving relay's volumes or credentials.
export async function startInstalledConnectedServicesRelay(params: {
  testDir: string;
  runtime: ConnectedServicesInstalledRuntime;
  extraEnv?: Record<string, string>;
}): Promise<StartedServer> {
  if (!/^sha256:[a-f0-9]{64}$/.test(params.runtime.relayImage)) {
    throw new Error('Installed relay qualification requires an immutable local image ID');
  }
  const name = `membership-fixture-${randomUUID()}`;
  await mkdir(params.testDir, { recursive: true });
  await exec('docker', ['network', 'create', '--internal', name]);
  let proc: ReturnType<typeof spawnLoggedProcess> | undefined;
  const connections = new Set<Socket>();
  const forwarder = createServer();
  const stop = async () => {
    for (const socket of connections) socket.destroy();
    if (forwarder.listening) await new Promise<void>((resolve, reject) => forwarder.close((error) => error ? reject(error) : resolve()));
    await exec('docker', ['rm', '-f', name]).catch(() => {});
    await proc?.stop();
    await exec('docker', ['network', 'rm', name]);
  };
  try {
    await exec('docker', [
      'create', '--name', name, '--pull=never', '--network', name,
      '--tmpfs', '/data:rw,mode=1777',
      '-e', 'HAPPIER_SERVER_UI_REQUIRED=0',
      ...Object.entries(params.extraEnv ?? {}).flatMap(([key, value]) => ['-e', `${key}=${value}`]),
      params.runtime.relayImage,
    ]);
    proc = spawnLoggedProcess({
      command: 'docker', args: ['start', '-a', name], cwd: params.testDir,
      stdoutPath: join(params.testDir, 'installed-relay.stdout.log'),
      stderrPath: join(params.testDir, 'installed-relay.stderr.log'),
    });
    let ip = '';
    await waitFor(async () => {
      const { stdout } = await exec('docker', ['inspect', '--format', '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}', name]);
      ip = stdout.trim();
      return ip.length > 0;
    }, { timeoutMs: 120_000, context: 'isolated relay internal address' });
    forwarder.on('connection', (client) => {
      const upstream = connect(3005, ip);
      for (const socket of [client, upstream]) {
        connections.add(socket);
        socket.on('close', () => connections.delete(socket));
      }
      upstream.on('error', () => client.destroy());
      client.on('error', () => upstream.destroy());
      client.on('close', () => upstream.destroy());
      upstream.on('close', () => client.destroy());
      client.pipe(upstream).pipe(client);
    });
    forwarder.listen(0, '127.0.0.1');
    await once(forwarder, 'listening');
    const address = forwarder.address();
    if (!address || typeof address !== 'object') throw new Error('Missing isolated relay forwarder address');
    const port = address.port;
    const baseUrl = `http://127.0.0.1:${port}`;
    await waitFor(async () => {
      if (proc?.child.exitCode !== null) throw new Error('Isolated installed relay exited before readiness');
      return await fetch(`${baseUrl}/v1/version`).then((response) => response.ok).catch(() => false);
    }, { timeoutMs: 120_000, context: 'isolated installed relay readiness' });
    return { baseUrl, port, dataDir: `${name}:/data`, proc, stop };
  } catch (error) {
    try { await stop(); }
    catch (cleanupError) { throw new AggregateError([error, cleanupError], 'Installed fixture startup and cleanup failed'); }
    throw error;
  }
}

export async function startInstalledConnectedServicesDaemon(params: {
  testDir: string;
  happyHomeDir: string;
  env: NodeJS.ProcessEnv;
  runtime: ConnectedServicesInstalledRuntime;
}): Promise<StartedDaemon> {
  const env = sanitizeDaemonEnvForSpawn(params.env);
  // The qualification must not inherit a development stack's source or pinned-dist override.
  for (const key of Object.keys(env)) {
    if (key.startsWith('HAPPIER_CLI_SUBPROCESS_') || key.startsWith('HAPPY_CLI_SUBPROCESS_')) delete env[key];
  }
  env.HAPPIER_E2E_PROVIDER_USE_CLI_SOURCE_ENTRYPOINT = '0';
  env.HAPPY_E2E_PROVIDER_USE_CLI_SOURCE_ENTRYPOINT = '0';
  const proc = spawnLoggedProcess({
    command: params.runtime.cliExecutable, args: ['daemon', 'start-sync'], cwd: params.testDir,
    env,
    stdoutPath: join(params.testDir, 'installed-daemon.stdout.log'),
    stderrPath: join(params.testDir, 'installed-daemon.stderr.log'),
  });
  const stop = async () => {
    await stopDaemonFromHomeDir(params.happyHomeDir, { hardKill: false });
    await proc.stop();
  };
  try {
    const state = await waitForDaemonState(params.happyHomeDir, { timeoutMs: 120_000 });
    return { happyHomeDir: params.happyHomeDir, proc, state, stop,
      restart: async () => { await stop(); return startInstalledConnectedServicesDaemon(params); } };
  } catch (error) {
    try { await stop(); }
    catch (cleanupError) { throw new AggregateError([error, cleanupError], 'Installed fixture startup and cleanup failed'); }
    throw error;
  }
}
