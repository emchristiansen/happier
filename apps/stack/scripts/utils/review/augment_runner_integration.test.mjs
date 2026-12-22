import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { gitEnv, initMonorepoStub, withTempRoot } from '../../testkit/monorepo_port_testkit.mjs';

const reviewScript = fileURLToPath(new URL('../../review.mjs', import.meta.url));

async function createReviewRepo(tmp) {
  const dir = path.join(tmp, 'repo');
  await initMonorepoStub({ dir, env: gitEnv() });
  fs.writeFileSync(path.join(dir, 'apps/ui/package.json'), '{"name":"fixture"}\n');
  return dir;
}

function buildToolStubPath(binDir) {
  const nodeBinDir = path.dirname(process.execPath);
  const existing = (process.env.PATH ?? '').split(path.delimiter).filter(Boolean);
  const rest = existing.filter((entry) => entry !== binDir && entry !== nodeBinDir);
  return [binDir, nodeBinDir, ...rest].join(path.delimiter);
}

test('review script provides a non-empty prompt to augment in normal uncommitted mode', async (t) => {
  const tmp = await withTempRoot(t);
  const binDir = path.join(tmp, 'bin');
  fs.mkdirSync(binDir, { recursive: true });

  const auggiePath = path.join(binDir, 'auggie');
  fs.writeFileSync(
    auggiePath,
    `#!/usr/bin/env node
const args = process.argv.slice(2);
const last = args[args.length - 1] ?? '';
if (!String(last).trim()) {
  console.error('missing instruction');
  process.exit(2);
}
process.stdout.write('ok\\n\\n===FINDINGS_JSON===\\n[]\\n');
`,
    { mode: 0o755 }
  );

  const repoRoot = await createReviewRepo(tmp);
  const env = {
    ...process.env,
    // Keep the real Node bin available without letting its real auggie binary shadow our stub.
    PATH: buildToolStubPath(binDir),
    // Keep Augment cache writes out of the repo.
    HAPPIER_STACK_AUGMENT_CACHE_DIR: path.join(tmp, 'augment-home'),
    HAPPIER_STACK_REPO_DIR: repoRoot,
  };

  const res = spawnSync(
    process.execPath,
    [
      reviewScript,
      '--base-ref=HEAD',
      'all',
      '--reviewers=augment',
      '--type=uncommitted',
      '--depth=normal',
      '--no-chunks',
      '--no-stream',
      '--run-label=test-augment-normal-uncommitted',
    ],
    { cwd: repoRoot, env, encoding: 'utf8' }
  );

  assert.equal(res.status, 0, `expected exit 0; stderr:\n${res.stderr}\nstdout:\n${res.stdout}`);
});

test('review script infers repo dir from cwd even when target positionals are provided', async (t) => {
  const tmp = await withTempRoot(t);
  const binDir = path.join(tmp, 'bin');
  fs.mkdirSync(binDir, { recursive: true });

  const auggiePath = path.join(binDir, 'auggie');
  fs.writeFileSync(
    auggiePath,
    `#!/usr/bin/env node
process.stdout.write('ok\\n\\n===FINDINGS_JSON===\\n[]\\n');
`,
    { mode: 0o755 }
  );

  const repoRoot = await createReviewRepo(tmp);
  const env = {
    ...process.env,
    PATH: buildToolStubPath(binDir),
    HAPPIER_STACK_AUGMENT_CACHE_DIR: path.join(tmp, 'augment-home'),
  };

  delete env.HAPPIER_STACK_REPO_DIR;

  const res = spawnSync(
    process.execPath,
    [
      reviewScript,
      '--base-ref=HEAD',
      'all',
      '--reviewers=augment',
      '--type=uncommitted',
      '--depth=normal',
      '--no-chunks',
      '--run-label=test-augment-repo-infer-with-positionals',
    ],
    { cwd: repoRoot, env, encoding: 'utf8' }
  );

  assert.equal(res.status, 0, `expected exit 0; stderr:\n${res.stderr}\nstdout:\n${res.stdout}`);
  const repoRootPattern = repoRoot
    .replaceAll('\\', '\\\\')
    .replace(/^\/private/, '(?:\\/private)?');
  assert.match(res.stdout, new RegExp(`\\[review\\] monorepo detected at ${repoRootPattern}`));
});
