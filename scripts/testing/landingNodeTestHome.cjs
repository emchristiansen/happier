// Node's test runner forks file workers inside a package command.
// Only the file worker allocates directories; its fixture children inherit those same directories.
// This preload is CommonJS and loaded with --require: an --import preload would send every Node entry point through
// the ESM loader, which refuses executable fixtures whose names have no JavaScript extension (cmd.exe, *.par).
const { mkdirSync, mkdtempSync } = require('node:fs');
const { join } = require('node:path');

if (process.env.HAPPIER_LANDING_WORKER_ROOT && process.env.NODE_TEST_CONTEXT && !process.env.HAPPIER_LANDING_NODE_WORKER) {
  const root = mkdtempSync(join(process.env.HAPPIER_LANDING_WORKER_ROOT, 'n'));
  process.env.HAPPIER_LANDING_NODE_WORKER = root;
  for (const key of ['HOME', 'TMPDIR', 'XDG_CACHE_HOME', 'XDG_CONFIG_HOME', 'XDG_DATA_HOME', 'XDG_STATE_HOME', 'XDG_RUNTIME_DIR']) {
    const dir = join(root, key.toLowerCase());
    mkdirSync(dir, { mode: 0o700 });
    process.env[key] = dir;
  }
}

// node:test has no per-test timeout by default, and --test-timeout is refused in NODE_OPTIONS. A `node --test` runner
// passes its own execArgv to the file workers it starts, so the runner gets the lane's per-test bound here; each file
// worker then applies it to every test. A runner given its own --test-timeout keeps it.
if (!process.env.NODE_TEST_CONTEXT && process.execArgv.includes('--test')
  && !process.execArgv.some(argument => argument.startsWith('--test-timeout'))) {
  const { LANDING_TEST_TIMEOUT_MS } = require('./landingConstants.mjs');
  process.execArgv.push(`--test-timeout=${LANDING_TEST_TIMEOUT_MS}`);
}
