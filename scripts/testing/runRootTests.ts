import { unlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { LANDING_TEST_COMMAND_ENV, LANDING_TEST_REPORT_DIR_ENV } from './landingTestReport.mjs';
import { runCommandSuite, type CommandSuiteEntry } from './lib/runCommandSuite.ts';
import { runYarnCommand } from './lib/runYarnCommand.ts';

// The December 4 landing inventory has five independent root commands.
// Give each a slot so the long UI, CLI and stack suites can start together.
const LANDING_ROOT_SUITE_SLOTS = 5;

const commands = {
  unit: [
    { id: 'shared-packages', args: ['-s', 'test:shared-packages:local'] },
    { id: 'ui', args: ['workspace', '@happier-dev/app', 'test'] },
    { id: 'cli', args: ['workspace', '@happier-dev/cli', 'test:unit'] },
    { id: 'server', args: ['--cwd', 'apps/server', 'test:unit'] },
    { id: 'stack', args: ['--cwd', 'apps/stack', 'test:unit'] },
  ],
  integration: [
    { id: 'ui', args: ['workspace', '@happier-dev/app', 'test:integration'] },
    { id: 'cli', args: ['workspace', '@happier-dev/cli', 'test:integration'] },
    { id: 'server', args: ['--cwd', 'apps/server', 'test:integration'] },
    { id: 'stack', args: ['--cwd', 'apps/stack', 'test:integration'] },
  ],
} as const satisfies Record<string, readonly CommandSuiteEntry[]>;

export async function runRootTests(lane: string): Promise<void> {
  if (lane !== 'unit' && lane !== 'integration') throw new Error('Test lane must be unit or integration');
  const reports = process.env[LANDING_TEST_REPORT_DIR_ENV];
  const landingUnit = lane === 'unit' && reports && !process.env[LANDING_TEST_COMMAND_ENV];
  const peersRunning = landingUnit ? join(reports, `non-cli-suites-running-${process.pid}`) : undefined;
  if (peersRunning) writeFileSync(peersRunning, '', { flag: 'wx' });
  let remainingPeers = commands[lane].filter((command) => command.id !== 'cli').length;
  await runCommandSuite<CommandSuiteEntry>({
    commands: commands[lane],
    suiteName: `Root ${lane} test suite`,
    maxConcurrent: peersRunning ? LANDING_ROOT_SUITE_SLOTS : 1,
    runCommand: async (command) => {
      if (!peersRunning) return runYarnCommand(command, process.cwd());
      if (command.id === 'cli') {
        return runYarnCommand(command, process.cwd(), { HAPPIER_LANDING_PEERS_RUNNING: peersRunning });
      }
      try {
        await runYarnCommand(command, process.cwd());
      } finally {
        // A failed suite also releases its slot and the CLI still runs every isolated case.
        if (--remainingPeers === 0) unlinkSync(peersRunning);
      }
    },
  });
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  void runRootTests(process.argv[2]).catch((error: unknown) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
