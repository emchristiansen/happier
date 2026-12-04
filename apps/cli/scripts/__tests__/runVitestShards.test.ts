import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';

import {
  resolveVitestConfigPath,
  resolveVitestMaxWorkers,
  resolveVitestWorkerArgs,
  resolveVitestIsolationPlan,
  resolveVitestShardRange,
  resolveVitestShardCount,
  resolveVitestShardConcurrency,
  runCliVitestShardRuns,
  runCliVitestSchedule,
} from '../runVitestShards.mjs';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  recordVitestShardsWithoutReport,
  summarizeVitestShardOutcomes,
} from '../../../../scripts/testing/vitestShardOutcomes.mjs';
import {
  landingTestChildCommand,
  landingVitestReporterConfig,
  recordLandingTestCommand,
} from '../../../../scripts/testing/landingTestReport.mjs';

describe('runVitestShards', () => {
  it('bounds inner Vitest concurrency for the process-heavy CLI unit lane', () => {
    expect(resolveVitestMaxWorkers({}, 'vitest.config.ts')).toBe(2);
    expect(resolveVitestWorkerArgs({}, 'vitest.config.ts')).toEqual(['--maxWorkers', '2']);
    expect(resolveVitestMaxWorkers({}, 'vitest.integration.config.ts')).toBe(null);
    expect(resolveVitestWorkerArgs({}, 'vitest.integration.config.ts')).toEqual([]);
  });

  it('accepts a positive inner-worker override and rejects invalid values', () => {
    expect(resolveVitestMaxWorkers({ HAPPIER_CLI_VITEST_MAX_WORKERS: '2' }, 'vitest.config.ts')).toBe(2);
    expect(resolveVitestMaxWorkers({ HAPPIER_CLI_VITEST_MAX_WORKERS: '0' }, 'vitest.config.ts')).toBe(2);
    expect(resolveVitestMaxWorkers({ HAPPIER_CLI_VITEST_MAX_WORKERS: 'many' }, 'vitest.config.ts')).toBe(2);
  });

  it('uses a smaller per-process unit slice while retaining the integration default', () => {
    expect(resolveVitestShardCount({}, 'vitest.config.ts')).toBe(64);
    expect(resolveVitestShardCount({}, 'vitest.integration.config.ts')).toBe(8);
  });

  it('uses HAPPIER_CLI_VITEST_SHARDS override when valid', () => {
    expect(resolveVitestShardCount({ HAPPIER_CLI_VITEST_SHARDS: '4' }, 'vitest.config.ts')).toBe(4);
  });

  it('ignores invalid shard overrides', () => {
    expect(resolveVitestShardCount({ HAPPIER_CLI_VITEST_SHARDS: '0' }, 'vitest.config.ts')).toBe(64);
    expect(resolveVitestShardCount({ HAPPIER_CLI_VITEST_SHARDS: 'nope' }, 'vitest.config.ts')).toBe(64);
  });

  it('partitions the configured shard count into balanced CI parts', () => {
    expect(resolveVitestShardRange({ HAPPIER_CLI_VITEST_PART: '1', HAPPIER_CLI_VITEST_PARTS: '2' }, 64)).toEqual({
      start: 1,
      end: 32,
      part: 1,
      parts: 2,
    });
    expect(resolveVitestShardRange({ HAPPIER_CLI_VITEST_PART: '2', HAPPIER_CLI_VITEST_PARTS: '2' }, 8)).toEqual({
      start: 5,
      end: 8,
      part: 2,
      parts: 2,
    });
  });

  it('runs the full shard range when partition inputs are absent or invalid', () => {
    expect(resolveVitestShardRange({}, 8)).toEqual({ start: 1, end: 8, part: 1, parts: 1 });
    expect(resolveVitestShardRange({ HAPPIER_CLI_VITEST_PART: '3', HAPPIER_CLI_VITEST_PARTS: '2' }, 8)).toEqual({
      start: 1,
      end: 8,
      part: 1,
      parts: 1,
    });
  });

  it('runs reset-heavy suites in bounded fresh processes', () => {
    const plan = resolveVitestIsolationPlan('vitest.config.ts');
    const resetHeavyFiles = [
      'src/cli/commands/daemon.startSyncOwnership.test.ts',
      'src/ui/auth.nonInteractiveBoth.test.ts',
      'src/api/session/sessionClient.durableMutationOutbox.test.ts',
      'src/agent/executionRuns/runtime/runEphemeralExecutionRunTextPrompt.test.ts',
    ];

    expect(plan.shardExcludes).toEqual(expect.arrayContaining(resetHeavyFiles));
    expect(new Set(plan.shardExcludes).size).toBe(plan.shardExcludes.length);
    expect(new Set(plan.runs.map((run) => run.file))).toEqual(new Set(plan.shardExcludes));
    for (const file of resetHeavyFiles) {
      expect(plan.runs).toContainEqual({ file, testNamePattern: '.*' });
    }

    // These exceptionally large suites intentionally remain split into several
    // fresh processes rather than one whole-file process.
    expect(plan.runs.filter((run) => run.file === 'src/daemon/service/cli.test.ts')).toHaveLength(3);
    expect(plan.runs.filter((run) => run.file === 'src/api/machine/rpcHandlers.sessionHandoff.test.ts')).toHaveLength(4);
    expect(resolveVitestIsolationPlan('vitest.integration.config.ts')).toEqual({
      shardExcludes: [],
      runs: [],
    });
  });

  it('selects existing files for each isolated unit run', () => {
    const files = [...new Set(resolveVitestIsolationPlan('vitest.config.ts').runs.map(run => run.file))];
    expect(files.filter(file => !existsSync(fileURLToPath(new URL(`../../${file}`, import.meta.url))))).toEqual([]);
  });

  it('parses --config path from argv', () => {
    expect(resolveVitestConfigPath(['node', 'run', '--config', 'vitest.integration.config.ts'])).toBe(
      'vitest.integration.config.ts',
    );
  });

  it.each([
    ['src/daemon/service/cli.test.ts', 'runDaemonServiceCliCommand renders background service start and stop as timed steps'],
    ['src/daemon/service/cli.test.ts', 'runDaemonServiceCliCommand starts a stopped linux service that runs another CLI as it is instead of switching it to the managed CLI'],
    ['src/daemon/service/cli.test.ts', 'runDaemonServiceCliCommand preserves a running Windows service across install and retry'],
    ['src/daemon/service/cli.test.ts', 'runDaemonServiceCliCommand runs nothing when starting the healthy darwin service that already owns the running daemon'],
    ['src/daemon/service/cli.test.ts', 'runDaemonServiceCliCommand lets the installed definition outrank the inherited autostart env, and the flag outrank both'],
    ['src/daemon/service/cli.test.ts', 'runDaemonServiceCliCommand after "Keep my own" reports a service that runs the managed CLI as a switch to the kept CLI, never as drift (R13)'],
    ['src/daemon/service/cli.test.ts', 'runDaemonServiceCliCommand allows an existing named case'],
    ['src/daemon/service/cli.test.ts', 'runDaemonServiceCliCommand rejects an existing named case'],
    ['src/daemon/service/cli.test.ts', 'a newly named suite selects a newly named case\nwith another line'],
    ['src/api/machine/rpcHandlers.sessionHandoff.test.ts', 'rpcHandlers (session handoff) aborts an existing named case'],
    ['src/api/machine/rpcHandlers.sessionHandoff.test.ts', 'rpcHandlers (session handoff) waits for an existing named case'],
    ['src/api/machine/rpcHandlers.sessionHandoff.test.ts', 'a newly named suite selects a future handoff case'],
  ])('selects exactly one isolated run for %s: %s', (file, name) => {
    const runs = resolveVitestIsolationPlan('vitest.config.ts').runs.filter((run) => run.file === file);
    expect(runs.filter((run) => new RegExp(run.testNamePattern).test(name))).toHaveLength(1);
  });

  it.each([2, 3, 32])('distributes every isolated run exactly once across %i CI parts', (parts) => {
    const fullPlan = resolveVitestIsolationPlan('vitest.config.ts');
    const plans = Array.from({ length: parts }, (_, index) => resolveVitestIsolationPlan(
      'vitest.config.ts',
      resolveVitestShardRange({
        HAPPIER_CLI_VITEST_PART: String(index + 1),
        HAPPIER_CLI_VITEST_PARTS: String(parts),
      }, 64),
    ));

    for (const plan of plans) {
      expect(plan.shardExcludes).toEqual(fullPlan.shardExcludes);
    }
    const assignedRuns = plans.flatMap((plan) => plan.runs);
    expect(assignedRuns).toHaveLength(fullPlan.runs.length);
    expect(assignedRuns.map((run) => JSON.stringify(run)).sort()).toEqual(
      fullPlan.runs.map((run) => JSON.stringify(run)).sort(),
    );
    const runCounts = plans.map((plan) => plan.runs.length);
    expect(Math.max(...runCounts) - Math.min(...runCounts)).toBeLessThanOrEqual(1);
  });

  it('returns null when --config is missing', () => {
    expect(resolveVitestConfigPath(['node', 'run'])).toBe(null);
  });

  it('overlaps the private outbox process with regular shards and drains both before exclusive runs', async () => {
    const safe = 'src/api/session/sessionClient.durableMutationOutbox.test.ts';
    const transcript = 'src/backends/claude/unifiedTerminal/createClaudeUnifiedTranscriptBridge.test.ts';
    const exclusive = 'src/agent/runtime/process/killProcessTree.test.ts';
    const events: string[] = [];
    let release!: () => void;
    const gate = new Promise<void>((resolve) => { release = resolve; });
    const result = runCliVitestSchedule({
      start: 3, end: 3, concurrency: 2,
      runs: [exclusive, safe, transcript].map((file) => ({ file, testNamePattern: '.*' })),
      runRegular: async (shard: number) => {
        events.push('regular ' + shard);
        await gate;
        return { ok: true, code: 0 };
      },
      runIsolated: async ({ file }: { file: string }) => {
        events.push(file);
        if (file === safe) await gate;
        return { ok: true, code: file === safe ? 1 : 0 };
      },
    });
    expect(events).toEqual([safe, 'regular 3']);
    release();
    const { regularResults, isolatedResults } = await result;
    expect(events).toEqual([safe, 'regular 3', transcript, exclusive]);
    expect(regularResults.map((row) => row.shard)).toEqual([3]);
    expect(isolatedResults.map((row) => [row.shard, row.outcome])).toEqual([[1, 'passed'], [2, 'failed'], [3, 'passed']]);
  });

  it('keeps the exclusive CLI phase behind the other landing suites', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'cli-exclusive-phase-'));
    try {
      const marker = join(dir, 'peers-running');
      await writeFile(marker, '');
      const exclusive = vi.fn(async () => {
        expect(existsSync(marker)).toBe(false);
        return { ok: true, code: 0 };
      });
      const result = runCliVitestSchedule({
        start: 1, end: 1, concurrency: 2, peersRunning: marker,
        runs: [{ file: 'exclusive', testNamePattern: '.*' }],
        runRegular: async () => ({ ok: true, code: 0 }),
        runIsolated: exclusive,
      });
      await new Promise<void>((resolve) => setImmediate(resolve));
      const ranBeforeDrain = exclusive.mock.calls.length;
      await rm(marker);
      await result;
      expect(ranBeforeDrain).toBe(0);
      expect(exclusive).toHaveBeenCalledTimes(1);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });

  it('an interrupted shared run never starts an exclusive run', async () => {
    const runIsolated = vi.fn();
    const result = await runCliVitestSchedule({
      start: 1, end: 1, concurrency: 2,
      runs: [{ file: 'exclusive', testNamePattern: '.*' }],
      runRegular: async () => ({ ok: true, signal: 'SIGTERM' }),
      runIsolated,
    });
    expect(runIsolated).not.toHaveBeenCalled();
    expect(result.regularResults[0].outcome).toBe('aborted');
    expect(result.isolatedResults[0].outcome).toBe('unexecuted');
  });

  it('runs every later shard after an earlier shard fails', async () => {
    const runShard = vi.fn()
      .mockResolvedValueOnce({ ok: true, code: 1, signal: null })
      .mockResolvedValueOnce({ ok: true, code: 0, signal: null })
      .mockResolvedValueOnce({ ok: true, code: 1, signal: null });

    const outcomes = await runCliVitestShardRuns({ shardCount: 3, concurrency: 1, runShard });

    expect(runShard.mock.calls.map(([entry]) => entry.shard)).toEqual([1, 2, 3]);
    expect(outcomes.map((entry) => entry.outcome)).toEqual(['failed', 'passed', 'failed']);
  });

  it('runs only the assigned absolute shard range', async () => {
    const runShard = vi.fn().mockResolvedValue({ ok: true, code: 0, signal: null });

    const outcomes = await runCliVitestShardRuns({ shardCount: 8, startShard: 5, endShard: 8, concurrency: 1, runShard });

    expect(runShard.mock.calls.map(([entry]) => entry.shard)).toEqual([5, 6, 7, 8]);
    expect(outcomes.map((entry) => entry.shard)).toEqual([5, 6, 7, 8]);
  });

  it('runs shards one at a time unless HAPPIER_CLI_VITEST_SHARD_CONCURRENCY asks for more', () => {
    expect(resolveVitestShardConcurrency({})).toBe(1);
    expect(resolveVitestShardConcurrency({ HAPPIER_CLI_VITEST_SHARD_CONCURRENCY: '8' })).toBe(8);
    expect(resolveVitestShardConcurrency({ HAPPIER_CLI_VITEST_SHARD_CONCURRENCY: '0' })).toBe(1);
    expect(resolveVitestShardConcurrency({ HAPPIER_CLI_VITEST_SHARD_CONCURRENCY: 'nope' })).toBe(1);
  });

  it('keeps at most the bounded number of shards in flight and reports outcomes in shard order', async () => {
    let inFlight = 0;
    let peak = 0;
    const runShard = vi.fn(async ({ shard }: { shard: number }) => {
      inFlight += 1;
      peak = Math.max(peak, inFlight);
      await new Promise((resolve) => setTimeout(resolve, (10 - shard) * 3));
      inFlight -= 1;
      return shard === 4 ? { ok: true, code: 1, signal: null } : { ok: true, code: 0, signal: null };
    });

    const outcomes = await runCliVitestShardRuns({ shardCount: 9, concurrency: 3, runShard });

    expect(peak).toBe(3);
    expect(outcomes.map((entry) => entry.shard)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(outcomes.filter((entry) => entry.outcome !== 'passed').map((entry) => entry.shard)).toEqual([4]);
  });

  it('records a shard that throws as failed and still awaits the shards beside it', async () => {
    const finished: number[] = [];
    const runShard = vi.fn(async ({ shard }: { shard: number }) => {
      if (shard === 1) throw new Error('spawn failed');
      await new Promise((resolve) => setTimeout(resolve, 10));
      finished.push(shard);
      return { ok: true, code: 0, signal: null };
    });

    const outcomes = await runCliVitestShardRuns({ shardCount: 4, concurrency: 2, runShard });

    // Every other shard ran to its end before the pool returned: none was left running unawaited.
    expect(finished.sort()).toEqual([2, 3, 4]);
    expect(outcomes.map((entry) => entry.outcome)).toEqual(['failed', 'passed', 'passed', 'passed']);
    const summary = summarizeVitestShardOutcomes({ shardCount: 4, outcomes });
    expect(summary.exitCode).not.toBe(0);
    expect(summary.lines.join('\n')).toContain('shard 1/4 FAILED (could not run: spawn failed)');
  });

  it('records under the landing test only the shards that ended without a report of their own', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'happier-landing-report-'));
    try {
      const env = { HAPPIER_LANDING_TEST_REPORT_DIR: dir, HAPPIER_LANDING_TEST_COMMAND: 'cli' };
      const outcomes = [
        { outcome: 'passed', shard: 1, fileCount: 1, exitCode: 0, signal: null },
        { outcome: 'failed', shard: 2, fileCount: 1, exitCode: 1, signal: null },
        { outcome: 'failed', shard: 3, fileCount: 1, exitCode: 124, signal: 'SIGTERM', timedOut: true },
        { outcome: 'failed', shard: 4, fileCount: 1, exitCode: 1, signal: null, startError: new Error('spawn failed') },
      ];
      const saved = { ...process.env };
      Object.assign(process.env, env);
      try {
        recordVitestShardsWithoutReport({ label: 'apps/cli', shardCount: 4, outcomes });
      } finally {
        for (const key of Object.keys(env)) delete process.env[key];
        Object.assign(process.env, saved);
      }
      const files = (await readdir(dir)).sort();
      expect(files.every((name) => name.startsWith('shard--cli--'))).toBe(true);
      const ids = await Promise.all(files.map(async (name) => JSON.parse(await readFile(join(dir, name), 'utf8')).id));
      expect(ids.sort()).toEqual(['apps/cli shard 3/4 timed out', 'apps/cli shard 4/4 could not run']);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });

  it('adds the json reporter and records commands only under the landing test', async () => {
    expect(landingVitestReporterConfig({})).toEqual({});
    expect(landingTestChildCommand('agents', {})).toBe('agents');
    expect(landingTestChildCommand('agents', { HAPPIER_LANDING_TEST_COMMAND: 'shared-packages' })).toBe('shared-packages/agents');
    const dir = await mkdtemp(join(tmpdir(), 'happier-landing-report-'));
    try {
      const env = { HAPPIER_LANDING_TEST_REPORT_DIR: dir, HAPPIER_LANDING_TEST_COMMAND: 'shared-packages/agents' };
      const reporters = landingVitestReporterConfig(env).reporters;
      expect(reporters?.[0]).toBe('default');
      expect(reporters?.[1]?.[1].outputFile.startsWith(join(dir, 'vitest--shared-packages%2Fagents--'))).toBe(true);
      recordLandingTestCommand({ command: 'shared-packages/agents', passed: false }, env);
      const [file] = await readdir(dir);
      expect(file.startsWith('command--shared-packages%2Fagents--')).toBe(true);
      expect(JSON.parse(await readFile(join(dir, file), 'utf8'))).toEqual({ passed: false });
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
});
