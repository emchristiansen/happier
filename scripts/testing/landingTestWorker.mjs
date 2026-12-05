import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Package commands and their parallel shards use the same worker boundary in the landing lane.
export function landingTestWorker(command, args, env = process.env) {
  if (!env.HAPPIER_LANDING_WORKERS) return { command, args };
  // A shard can receive a parent-owned file list; mounting over the parent's temp directory would hide it.
  const root = mkdtempSync(join(env.HAPPIER_LANDING_WORKERS, 'w'));
  const uid = String(process.getuid());
  const runtime = '/run/user/' + uid;
  const passwd = join(root, 'passwd');
  // Native tools can obtain the login home through getpwuid instead of HOME.
  const accounts = readFileSync('/etc/passwd', 'utf8').split('\n');
  if (!accounts.some(line => line.split(':')[2] === uid)) throw new Error(`Missing local passwd entry for landing worker UID ${uid}`);
  const privateAccounts = accounts.map(line => {
    const fields = line.split(':');
    if (fields[2] !== uid) return line;
    fields[5] = join(root, 'home');
    return fields.join(':');
  });
  writeFileSync(passwd, privateAccounts.join('\n'), { mode: 0o600 });
  const paths = {
    HOME: 'home', TMPDIR: 'tmp', XDG_CACHE_HOME: 'cache', XDG_CONFIG_HOME: 'config',
    XDG_DATA_HOME: 'data', XDG_STATE_HOME: 'state',
  };
  const sandbox = [
    '--die-with-parent', '--new-session', '--unshare-pid', '--bind', '/', '/', '--dev-bind', '/dev', '/dev',
    '--proc', '/proc', '--ro-bind', passwd, '/etc/passwd', '--tmpfs', root,
    '--perms', '0700', '--tmpfs', runtime, '--setenv', 'XDG_RUNTIME_DIR', runtime,
    '--unsetenv', 'DBUS_SESSION_BUS_ADDRESS', '--setenv', 'HAPPIER_LANDING_WORKER_ROOT', root,
  ];
  for (const [variable, name] of Object.entries(paths)) {
    const dir = `${root}/${name}`;
    sandbox.push('--perms', '0700', '--dir', dir, '--setenv', variable, dir);
  }
  // CommonJS through --require, so Node entry points keep their own loader (landingNodeTestHome.cjs says why).
  const preload = fileURLToPath(new URL('./landingNodeTestHome.cjs', import.meta.url));
  const options = env.NODE_OPTIONS ?? '';
  const flag = '--require=' + preload;
  sandbox.push('--unsetenv', 'HAPPIER_LANDING_NODE_WORKER', '--setenv', 'NODE_OPTIONS',
    options.split(/\s+/).includes(flag) ? options : [options, flag].filter(Boolean).join(' '));
  // Bubblewrap's PID 1 reaps orphans until the command exits.
  return { command: 'bwrap', args: [...sandbox, '--', command, ...args] };
}
