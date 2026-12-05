import { mkdtempSync } from 'node:fs';
import { join } from 'node:path';

// Package commands and their parallel shards use the same worker boundary in the landing lane.
export function landingTestWorker(command, args, env = process.env) {
  if (!env.HAPPIER_LANDING_WORKERS) return { command, args };
  // A shard can receive a parent-owned file list; mounting over the parent's temp directory would hide it.
  const root = mkdtempSync(join(env.HAPPIER_LANDING_WORKERS, 'w'));
  const paths = {
    HOME: 'home', TMPDIR: 'tmp', XDG_CACHE_HOME: 'cache', XDG_CONFIG_HOME: 'config',
    XDG_DATA_HOME: 'data', XDG_STATE_HOME: 'state', XDG_RUNTIME_DIR: 'run',
  };
  const sandbox = [
    '--die-with-parent', '--unshare-pid', '--bind', '/', '/', '--dev-bind', '/dev', '/dev',
    '--proc', '/proc', '--tmpfs', root,
  ];
  for (const [variable, name] of Object.entries(paths)) {
    const dir = `${root}/${name}`;
    sandbox.push('--perms', '0700', '--dir', dir, '--setenv', variable, dir);
  }
  const preload = new URL('./landingNodeTestHome.mjs', import.meta.url).href;
  const options = env.NODE_OPTIONS ?? '';
  const flag = '--import=' + preload;
  sandbox.push('--unsetenv', 'HAPPIER_LANDING_NODE_WORKER', '--setenv', 'NODE_OPTIONS',
    options.split(/\s+/).includes(flag) ? options : [options, flag].filter(Boolean).join(' '));
  // Bubblewrap's PID 1 reaps orphans until the command exits.
  return { command: 'bwrap', args: [...sandbox, '--', command, ...args] };
}
