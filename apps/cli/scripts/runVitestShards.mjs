#!/usr/bin/env node
import { existsSync, watch } from 'node:fs';
import { basename, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

import { runManagedChildCommand } from '../../../scripts/testing/process/managedChildLifecycle.mjs';
import {
  recordVitestShardsWithoutReport,
  runVitestShardPool,
  summarizeVitestShardOutcomes,
} from '../../../scripts/testing/vitestShardOutcomes.mjs';
import { resolveMaxOldSpaceSizeMb, upsertMaxOldSpaceSize } from './withNodeHeapLimit.mjs';

function parsePositiveInt(raw) {
  const parsed = Number.parseInt(String(raw ?? '').trim(), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export function resolveVitestShardCount(env, configPath = null) {
  const override = parsePositiveInt(env?.HAPPIER_CLI_VITEST_SHARDS);
  if (override !== null) return override;
  return typeof configPath === 'string' && basename(configPath) === 'vitest.config.ts' ? 64 : 8;
}

export function resolveVitestMaxWorkers(env, configPath = null) {
  if (typeof configPath !== 'string' || basename(configPath) !== 'vitest.config.ts') return null;
  return parsePositiveInt(env?.HAPPIER_CLI_VITEST_MAX_WORKERS) ?? 2;
}

export function resolveVitestWorkerArgs(env, configPath = null) {
  const maxWorkers = resolveVitestMaxWorkers(env, configPath);
  return maxWorkers === null ? [] : ['--maxWorkers', String(maxWorkers)];
}

export function resolveVitestShardRange(env, shardCount) {
  const part = parsePositiveInt(env?.HAPPIER_CLI_VITEST_PART);
  const parts = parsePositiveInt(env?.HAPPIER_CLI_VITEST_PARTS);
  if (part === null || parts === null || part > parts || parts > shardCount) {
    return { start: 1, end: shardCount, part: 1, parts: 1 };
  }
  const start = Math.floor(((part - 1) * shardCount) / parts) + 1;
  const end = Math.floor((part * shardCount) / parts);
  return { start, end, part, parts };
}

function buildCompleteIsolatedRuns(file, patterns) {
  return [
    ...patterns.map((testNamePattern) => ({ file, testNamePattern })),
    // Keep the final fresh process exhaustive when a case or describe is renamed.
    { file, testNamePattern: `^(?![\\s\\S]*(?:${patterns.join('|')}))[\\s\\S]*$` },
  ];
}

export function resolveVitestIsolationPlan(configPath, { part = 1, parts = 1 } = {}) {
  if (typeof configPath !== 'string' || basename(configPath) !== 'vitest.config.ts') {
    return { shardExcludes: [], runs: [] };
  }
  const daemonServiceFile = 'src/daemon/service/cli.test.ts';
  const sessionHandoffFile = 'src/api/machine/rpcHandlers.sessionHandoff.test.ts';
  const unifiedTranscriptBridgeFile = 'src/backends/claude/unifiedTerminal/createClaudeUnifiedTranscriptBridge.test.ts';
  const sessionScannerFile = 'src/backends/claude/utils/sessionScanner.test.ts';
  const codexAppServerRuntimeFile = 'src/backends/codex/appServer/runtime.test.ts';
  const sessionClientEphemeralSendOutcomeFile = 'src/api/session/sessionClient.ephemeralSendOutcome.test.ts';
  const processTreeFile = 'src/agent/runtime/process/killProcessTree.test.ts';
  const acpDisposeProcessTreeFile = 'src/agent/acp/__tests__/AcpBackend.dispose.killsProcessTree.test.ts';
  const acpProbeProcessTreeFile = 'src/capabilities/probes/acpProbe.processTreeCleanup.test.ts';
  const piBrokerPreflightFile = 'src/backends/pi/rpc/PiRpcBackend.brokerPreflight.test.ts';
  const piPendingTurnLifecycleFile = 'src/backends/pi/rpc/PiRpcBackend.pendingTurnLifecycle.test.ts';
  const claudeSignalCleanupFile = 'src/backends/claude/sdk/query.signalCleanup.test.ts';
  const codexAppServerClientFile = 'src/backends/codex/appServer/client/createCodexAppServerClient.test.ts';
  const processRunStateFile = 'src/daemon/processRunState.test.ts';
  const daemonStartSyncOwnershipFile = 'src/cli/commands/daemon.startSyncOwnership.test.ts';
  const nonInteractiveAuthFile = 'src/ui/auth.nonInteractiveBoth.test.ts';
  const durableMutationOutboxFile = 'src/api/session/sessionClient.durableMutationOutbox.test.ts';
  const ephemeralExecutionRunPromptFile = 'src/agent/executionRuns/runtime/runEphemeralExecutionRunTextPrompt.test.ts';
  return {
    shardExcludes: [
      daemonServiceFile,
      sessionHandoffFile,
      unifiedTranscriptBridgeFile,
      sessionScannerFile,
      codexAppServerRuntimeFile,
      sessionClientEphemeralSendOutcomeFile,
      processTreeFile,
      acpDisposeProcessTreeFile,
      acpProbeProcessTreeFile,
      piBrokerPreflightFile,
      piPendingTurnLifecycleFile,
      claudeSignalCleanupFile,
      codexAppServerClientFile,
      processRunStateFile,
      daemonStartSyncOwnershipFile,
      nonInteractiveAuthFile,
      durableMutationOutboxFile,
      ephemeralExecutionRunPromptFile,
    ],
    runs: [
      ...buildCompleteIsolatedRuns(daemonServiceFile, [
        'runDaemonServiceCliCommand (?:allows|expands|prefers|resolves|restarts|restores|sets|treats)\\b',
        'runDaemonServiceCliCommand (?:defaults|fails|plans|refreshes|reports|stops|supports|uses)\\b',
      ]),
      ...buildCompleteIsolatedRuns(sessionHandoffFile, [
        '^rpcHandlers \\(session handoff\\) (?:aborts|acknowledges|applies|claims|classifies|delegates|does|durably)\\b',
        '^rpcHandlers \\(session handoff\\) (?:fails|keeps)\\b',
        '^rpcHandlers \\(session handoff\\) (?:maps|normalizes|omits|passes|persists|prefers|propagates|publishes|recovers|registers|rejects|retries)\\b',
      ]),
      { file: unifiedTranscriptBridgeFile, testNamePattern: '.*' },
      { file: sessionScannerFile, testNamePattern: '.*' },
      { file: codexAppServerRuntimeFile, testNamePattern: '.*' },
      { file: sessionClientEphemeralSendOutcomeFile, testNamePattern: '.*' },
      { file: processTreeFile, testNamePattern: '.*' },
      { file: acpDisposeProcessTreeFile, testNamePattern: '.*' },
      { file: acpProbeProcessTreeFile, testNamePattern: '.*' },
      { file: piBrokerPreflightFile, testNamePattern: '.*' },
      { file: piPendingTurnLifecycleFile, testNamePattern: '.*' },
      { file: claudeSignalCleanupFile, testNamePattern: '.*' },
      { file: codexAppServerClientFile, testNamePattern: '.*' },
      { file: processRunStateFile, testNamePattern: '.*' },
      { file: daemonStartSyncOwnershipFile, testNamePattern: '.*' },
      { file: nonInteractiveAuthFile, testNamePattern: '.*' },
      { file: durableMutationOutboxFile, testNamePattern: '.*' },
      { file: ephemeralExecutionRunPromptFile, testNamePattern: '.*' },
    ].filter((_, index) => index % parts === part - 1),
  };
}

export function resolveVitestConfigPath(argv) {
  const idx = argv.indexOf('--config');
  if (idx === -1) return null;
  const value = argv[idx + 1];
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function spawnVitest({ args, nodeOptions }) {
  return runManagedChildCommand({
    command: 'vitest',
    args,
    spawnOptions: {
      env: {
        ...process.env,
        NODE_OPTIONS: nodeOptions,
      },
      stdio: 'inherit',
      shell: process.platform === 'win32',
    },
    cleanupPollMs: 25,
    signalCleanupGraceMs: 0,
    exitCleanupGraceMs: 1_000,
    parentWatchdogPollMs: Number.parseInt(process.env.HAPPIER_TEST_PARENT_WATCHDOG_MS ?? '1000', 10),
  });
}

/**
 * How many of the unit lane's shards run at once. Unset, it is 1: shards run one after another, as developers have
 * always run them. The landing queue sets HAPPIER_CLI_VITEST_SHARD_CONCURRENCY (scripts/landing/test.nu); CI already
 * spreads the shard range across matrix jobs (HAPPIER_CLI_VITEST_PART/PARTS). Every shard is still its own process with
 * its own worker bound, and every outcome counts.
 */
export function resolveVitestShardConcurrency(env) {
  return parsePositiveInt(env?.HAPPIER_CLI_VITEST_SHARD_CONCURRENCY) ?? 1;
}

/**
 * Runs the shard range through the shared bounded pool (scripts/testing/vitestShardOutcomes.mjs, runVitestShardPool).
 * The shards are vitest's own `--shard` slices, so the runner does not know their files; each counts as one.
 */
export async function runCliVitestShardRuns({ shardCount, startShard = 1, endShard = shardCount, concurrency, runShard, leadingShards = [] }) {
  const shards = [...leadingShards];
  for (let shard = startShard; shard <= endShard; shard += 1) shards.push({ shard, fileCount: 1 });
  return runVitestShardPool({ shards, concurrency, runShard });
}

// Each listed file still runs in a fresh process. Outbox cases create a private
// HAPPIER_HOME_DIR and stub both sockets; transcript cases watch mkdtemp paths.
// Process-tree, daemon, signal and other unclassified runs keep the exclusive phase.
const overlapFiles = new Set([
  'src/api/session/sessionClient.durableMutationOutbox.test.ts',
  'src/backends/claude/unifiedTerminal/createClaudeUnifiedTranscriptBridge.test.ts',
]);

// The root removes its marker from the lane's fresh report directory after all its other suites exit.
async function waitForOtherSuites(marker) {
  if (!marker || !existsSync(marker)) return;
  await new Promise((resolve, reject) => {
    const check = () => {
      if (!existsSync(marker)) {
        watcher.close();
        resolve();
      }
    };
    const watcher = watch(dirname(marker), check);
    watcher.once('error', reject);
    check();
  });
}

export async function runCliVitestSchedule({ start, end, concurrency, runs, runRegular, runIsolated, peersRunning = '' }) {
  const isolated = runs.map((run, index) => ({ shard: index + 1, fileCount: 1, run, serial: true }));
  const overlaps = (job) => concurrency > 1 && overlapFiles.has(job.run.file);
  const shared = isolated.filter(overlaps);
  const exclusive = isolated.filter((job) => !overlaps(job));

  const first = await runCliVitestShardRuns({
    shardCount: end, startShard: start, leadingShards: shared,
    concurrency,
    runShard: (job) => job.run ? runIsolated(job.run) : runRegular(job.shard),
  });
  const sharedResults = first.slice(0, shared.length);
  const regularResults = first.slice(shared.length);
  const aborted = first.some((result) => result.outcome === 'aborted');
  if (!aborted && exclusive.length > 0) await waitForOtherSuites(peersRunning);
  const exclusiveResults = aborted
    ? exclusive.map(({ shard, fileCount }) => ({ shard, fileCount, outcome: 'unexecuted', exitCode: null, signal: null }))
    : await runVitestShardPool({
      shards: exclusive, concurrency: 1, runShard: (job) => runIsolated(job.run),
    });
  return {
    regularResults,
    isolatedResults: [...sharedResults, ...exclusiveResults].sort((a, b) => a.shard - b.shard),
  };
}

async function main(argv) {
  const configPath = resolveVitestConfigPath(argv);
  if (!configPath) {
    // eslint-disable-next-line no-console
    console.error('Usage: node scripts/runVitestShards.mjs --config <vitest.config.ts>');
    process.exit(1);
  }

  const shardCount = resolveVitestShardCount(process.env, configPath);
  const workerArgs = resolveVitestWorkerArgs(process.env, configPath);
  const shardRange = resolveVitestShardRange(process.env, shardCount);
  const isolationPlan = resolveVitestIsolationPlan(configPath, shardRange);
  const sizeMb = resolveMaxOldSpaceSizeMb(process.env);
  const nodeOptions = upsertMaxOldSpaceSize(process.env.NODE_OPTIONS, sizeMb);

  const { regularResults: shardOutcomes, isolatedResults: isolatedOutcomes } = await runCliVitestSchedule({
    ...shardRange,
    concurrency: resolveVitestShardConcurrency(process.env),
    runs: isolationPlan.runs,
    peersRunning: process.env.HAPPIER_LANDING_PEERS_RUNNING,
    runRegular: (shard) => {
      // eslint-disable-next-line no-console
      console.log(`[vitest] shard ${shard}/${shardCount}`);
      return spawnVitest({
        args: [
          'run',
          '--config',
          configPath,
          '--shard',
          `${shard}/${shardCount}`,
          ...workerArgs,
          ...isolationPlan.shardExcludes.flatMap((exclude) => ['--exclude', exclude]),
        ],
        nodeOptions,
      });
    },
    runIsolated: (isolatedRun) => {
      // eslint-disable-next-line no-console
      console.log(`[vitest] isolated ${isolatedRun.file} (${isolatedRun.testNamePattern})`);
      return spawnVitest({
        args: [
          'run',
          '--config',
          configPath,
          isolatedRun.file,
          '--testNamePattern',
          isolatedRun.testNamePattern,
          ...workerArgs,
        ],
        nodeOptions,
      });
    },
  });
  const shardSummary = summarizeVitestShardOutcomes({ shardCount, outcomes: shardOutcomes });
  recordVitestShardsWithoutReport({ label: 'apps/cli', shardCount, outcomes: shardOutcomes });
  for (const line of shardSummary.lines) {
    // eslint-disable-next-line no-console
    console.log(line);
  }
  const isolatedSummary = summarizeVitestShardOutcomes({
    shardCount: isolationPlan.runs.length,
    outcomes: isolatedOutcomes,
    unitLabel: 'isolated run',
  });
  recordVitestShardsWithoutReport({ label: 'apps/cli isolated run', shardCount: isolationPlan.runs.length, outcomes: isolatedOutcomes });
  for (const line of isolatedSummary.lines) {
    // eslint-disable-next-line no-console
    console.log(line);
  }

  const exitCode = shardSummary.abortedShard?.exitCode ?? isolatedSummary.abortedShard?.exitCode
    ?? (shardSummary.exitCode || isolatedSummary.exitCode);
  if (exitCode !== 0) process.exit(exitCode);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // eslint-disable-next-line no-void
  void main(process.argv);
}
