// Node's test runner forks file workers inside a package command.
// Only the file worker allocates directories; its fixture children inherit those same directories.
import { mkdirSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';

if (process.env.HAPPIER_LANDING_WORKER_ROOT && process.env.NODE_TEST_CONTEXT && !process.env.HAPPIER_LANDING_NODE_WORKER) {
  const root = mkdtempSync(join(process.env.HAPPIER_LANDING_WORKER_ROOT, 'n'));
  process.env.HAPPIER_LANDING_NODE_WORKER = root;
  for (const key of ['HOME', 'TMPDIR', 'XDG_CACHE_HOME', 'XDG_CONFIG_HOME', 'XDG_DATA_HOME', 'XDG_STATE_HOME', 'XDG_RUNTIME_DIR']) {
    const dir = join(root, key.toLowerCase());
    mkdirSync(dir, { mode: 0o700 });
    process.env[key] = dir;
  }
}
