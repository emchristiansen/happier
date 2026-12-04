import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { LANDING_TEST_COMMAND_ENV, LANDING_TEST_REPORT_DIR_ENV } from './landingTestReport.mjs';
import { runCommandSuite, type CommandSuiteEntry } from './lib/runCommandSuite.ts';
import { runYarnCommand } from './lib/runYarnCommand.ts';
import { SHARED_PACKAGE_TEST_COMMANDS } from './lib/sharedPackageTestCommands.ts';

export { SHARED_PACKAGE_TEST_COMMANDS } from './lib/sharedPackageTestCommands.ts';

// The December 4 landing trace shows suites paying collection and startup serially.
// Four package slots overlap that work alongside the two shard pools, server and stack.
const LANDING_SHARED_SUITE_SLOTS = 4;

export interface RunSharedPackageTestsOptions {
  rootDir?: string;
  commands?: readonly CommandSuiteEntry[];
  maxConcurrent?: number;
  runCommand?: (command: CommandSuiteEntry) => Promise<void>;
}

export async function runSharedPackageTests(
  options: RunSharedPackageTestsOptions = {},
): Promise<readonly CommandSuiteEntry[]> {
  const rootDir = options.rootDir ?? process.cwd();
  const landingPool = process.env[LANDING_TEST_REPORT_DIR_ENV] && process.env[LANDING_TEST_COMMAND_ENV] === 'shared-packages';
  return runCommandSuite({
    commands: options.commands ?? SHARED_PACKAGE_TEST_COMMANDS,
    maxConcurrent: options.maxConcurrent ?? (landingPool ? LANDING_SHARED_SUITE_SLOTS : 1),
    suiteName: 'Shared package test suite',
    runCommand: options.runCommand ?? ((command) => runYarnCommand(command, rootDir)),
  });
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  void runSharedPackageTests().catch((error: unknown) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
