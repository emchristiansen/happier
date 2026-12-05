// What the landing test records about each failure, so that scripts/landing/test.nu can judge the lane against its
// base by test, not by exit code. Everything here is inert unless HAPPIER_LANDING_TEST_REPORT_DIR is set, which only
// scripts/landing/test.nu does; anywhere else the lane runs exactly as before.
//
// Three writers put files in that directory, each one file per process, so that no two writers share a file:
//   vitest   every vitest run's json reporter (landingVitestConfig, spread last into each vitest config's `test`);
//   command  every command a test suite runs, and whether it passed (recordLandingTestCommand, from runYarnCommand);
//   shard    every vitest shard that ended without a report: timed out, killed or never started (recordLandingTestShard).
// Every file name carries the command path it ran under (HAPPIER_LANDING_TEST_COMMAND, "ui", "shared-packages/agents"),
// so a failure is attributed to the innermost command that ran it.
import { randomUUID } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { LANDING_TEST_TIMEOUT_MS } from './landingConstants.mjs';

export const LANDING_TEST_REPORT_DIR_ENV = 'HAPPIER_LANDING_TEST_REPORT_DIR';
export const LANDING_TEST_COMMAND_ENV = 'HAPPIER_LANDING_TEST_COMMAND';

function reportDir(env) {
  const dir = env[LANDING_TEST_REPORT_DIR_ENV];
  return typeof dir === 'string' && dir.length > 0 ? dir : null;
}

function reportFile(dir, kind, env) {
  const command = encodeURIComponent(env[LANDING_TEST_COMMAND_ENV] ?? '');
  return join(dir, `${kind}--${command}--${randomUUID()}.json`);
}

export function landingShardReportPath(env) {
  const dir = reportDir(env);
  return dir === null ? null : reportFile(dir, 'vitest', env);
}

/**
 * The `test` fields of the landing test, none anywhere else: the json reporter, and the lane's per-test bound
 * (LANDING_TEST_TIMEOUT_MS) in place of the config's own test and hook timeouts. Each config spreads it last in its
 * `test`, so the bound replaces the config's values only under the landing test.
 */
export function landingVitestConfig(env = process.env) {
  const dir = reportDir(env);
  if (dir === null) return {};
  return {
    reporters: ['default', ['json', { outputFile: env.HAPPIER_LANDING_SHARD_REPORT || reportFile(dir, 'vitest', env) }]],
    testTimeout: LANDING_TEST_TIMEOUT_MS,
    hookTimeout: LANDING_TEST_TIMEOUT_MS,
  };
}

/** The command path a child command runs under: its parent's path, then its own id. */
export function landingTestChildCommand(id, env = process.env) {
  const parent = env[LANDING_TEST_COMMAND_ENV];
  return typeof parent === 'string' && parent.length > 0 ? `${parent}/${id}` : id;
}

/** Records that the command at `command` (a full command path) ended, and whether it passed. */
export function recordLandingTestCommand({ command, passed }, env = process.env) {
  const dir = reportDir(env);
  if (dir === null) return;
  writeFileSync(reportFile(dir, 'command', { ...env, [LANDING_TEST_COMMAND_ENV]: command }), JSON.stringify({ passed }));
}

/** Records a shard that ended without a vitest report of its own, named by its runner's label and its position. */
export function recordLandingTestShard({ label, shard, shardCount, ending }, env = process.env) {
  const dir = reportDir(env);
  if (dir === null) return;
  writeFileSync(reportFile(dir, 'shard', env), JSON.stringify({ id: `${label} shard ${shard}/${shardCount} ${ending}` }));
}

