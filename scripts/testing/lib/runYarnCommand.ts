import { landingTestWorker } from '../landingTestWorker.mjs';
import { spawn } from 'node:child_process';

import { resolveYarnCommandInvocation } from '../../workspaces/execYarnCommand.mjs';
import {
  LANDING_TEST_COMMAND_ENV,
  landingTestChildCommand,
  recordLandingTestCommand,
} from '../landingTestReport.mjs';
import type { CommandSuiteEntry } from './runCommandSuite.ts';

export async function runYarnCommand(command: CommandSuiteEntry, rootDir: string): Promise<void> {
  const yarn = resolveYarnCommandInvocation([...command.args], { npmExecPath: process.env.npm_execpath });
  // The command path names this command under the landing test (scripts/testing/landingTestReport.mjs); unused elsewhere.
  const commandPath = landingTestChildCommand(command.id);
  try {
    await new Promise<void>((resolveRun, rejectRun) => {
      const worker = landingTestWorker(yarn.command, yarn.args);
      const child = spawn(worker.command, worker.args, {
        cwd: rootDir,
        stdio: 'inherit',
        env: { ...process.env, [LANDING_TEST_COMMAND_ENV]: commandPath },
        ...(yarn.windowsVerbatimArguments === true ? { windowsVerbatimArguments: true } : {}),
      });
      child.once('error', rejectRun);
      child.once('exit', (code, signal) => {
        if (signal) rejectRun(new Error(`terminated with signal ${signal}`));
        else if (code !== 0) rejectRun(new Error(`exited with status ${code ?? 1}`));
        else resolveRun();
      });
    });
  } catch (error) {
    recordLandingTestCommand({ command: commandPath, passed: false });
    throw error;
  }
  recordLandingTestCommand({ command: commandPath, passed: true });
}
