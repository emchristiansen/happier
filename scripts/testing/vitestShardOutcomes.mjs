import { existsSync } from 'node:fs';
import { landingTestWorker } from './landingTestWorker.mjs';
import { runManagedChildCommand, resolveSignalExitCode } from './process/managedChildLifecycle.mjs';
import { landingShardReportPath, recordLandingTestShard } from './landingTestReport.mjs';

/**
 * A crashed or non-zero shard is recorded so later shards still run. Only an operator
 * interrupt stops the remaining work, which would otherwise be spawned into the same signal.
 */
export function classifyVitestShardTermination({ code, signal, timedOut = false, missingReport = false }) {
  if (timedOut === true) {
    return { outcome: 'failed', exitCode: 124, signal: signal ?? null, timedOut: true };
  }
  if (signal) {
    const interrupted = signal === 'SIGINT' || signal === 'SIGTERM' || signal === 'SIGHUP';
    return {
      outcome: interrupted ? 'aborted' : 'failed',
      exitCode: resolveSignalExitCode(signal),
      signal,
    };
  }
  if (missingReport) return { outcome: 'failed', exitCode: code || 1, signal: null, missingReport: true };
  if (typeof code === 'number' && code !== 0) {
    return { outcome: 'failed', exitCode: code, signal: null };
  }
  return { outcome: 'passed', exitCode: 0, signal: null };
}

/** Produces one truthful terminal result for every shard that ran, failed, or was skipped. */
export function summarizeVitestShardOutcomes({ shardCount, outcomes, unitLabel = 'shard' }) {
  const allOutcomes = Array.from(outcomes ?? []);
  const executed = allOutcomes.filter((entry) => (
    entry.outcome === 'passed' || entry.outcome === 'failed' || entry.outcome === 'aborted'
  ));
  const failedShards = allOutcomes.filter((entry) => entry.outcome === 'failed');
  const abortedShard = allOutcomes.find((entry) => entry.outcome === 'aborted') ?? null;
  const passedCount = allOutcomes.filter((entry) => entry.outcome === 'passed').length;
  const emptyCount = allOutcomes.filter((entry) => entry.outcome === 'empty').length;
  const unexecutedCount = allOutcomes.filter((entry) => entry.outcome === 'unexecuted').length;
  const pluralLabel = `${unitLabel}s`;

  const lines = [];
  if (abortedShard) {
    lines.push(
      `[vitest] run ABORTED by ${abortedShard.signal} at ${unitLabel} ${abortedShard.shard}/${shardCount};`
      + ` ${pluralLabel} after it did not run`,
    );
  }
  lines.push(
    `[vitest] ${executed.length} ${unitLabel}(s) ran of ${shardCount}:`
    + ` ${passedCount} passed, ${failedShards.length} failed`
    + (emptyCount > 0 ? `, ${emptyCount} empty` : '')
    + (unexecutedCount > 0 ? `, ${unexecutedCount} unexecuted` : ''),
  );
  for (const entry of failedShards) {
    lines.push(
      `[vitest]   ${unitLabel} ${entry.shard}/${shardCount} FAILED`
      + (entry.startError !== undefined ? ` (could not run: ${entry.startError instanceof Error ? entry.startError.message : String(entry.startError)})`
        : entry.missingReport ? ' (missing Vitest report)' : entry.timedOut ? ' (timed out)' : entry.signal ? ` (signal ${entry.signal})` : ` (exit ${entry.exitCode})`)
      + ` — ${entry.fileCount} file(s)`,
    );
  }

  const exitCode = abortedShard?.exitCode ?? failedShards[0]?.exitCode ?? 0;
  return {
    exitCode,
    failedShards,
    abortedShard,
    passedCount,
    executedCount: executed.length,
    emptyCount,
    unexecutedCount,
    lines,
  };
}

/**
 * Runs shards through a pool of at most `concurrency` at once and returns one outcome for each, in the order given.
 * Each entry is `{ shard, fileCount }`; an entry with no files is recorded as empty and not run. `runShard(entry)`
 * resolves to a managed child's result. A shard that could not be run (its result is not ok, or `runShard` threw) is a
 * failed outcome carrying the error as `startError`, so the shards in flight beside it are still awaited and their
 * processes cleaned up, and the shards after it still run. An interrupt (see classifyVitestShardTermination) leaves
 * every shard not yet started unexecuted.
 */
export async function runVitestShardPool({ shards, concurrency, runShard }) {
  if (!Number.isInteger(concurrency) || concurrency < 1) {
    throw new RangeError(`[runVitestShards] concurrency must be a positive integer, got ${concurrency}`);
  }
  const entries = Array.from(shards);
  const outcomes = new Array(entries.length);
  let aborted = false;
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < entries.length) {
      const index = nextIndex;
      nextIndex += 1;
      const { shard, fileCount } = entries[index];
      if (fileCount === 0) {
        outcomes[index] = { outcome: 'empty', shard, fileCount, exitCode: 0, signal: null };
        continue;
      }
      if (aborted) {
        outcomes[index] = { outcome: 'unexecuted', shard, fileCount, exitCode: null, signal: null };
        continue;
      }

      let result;
      try {
        result = await runShard(entries[index]);
      } catch (error) {
        result = { ok: false, error };
      }
      if (!result.ok) {
        outcomes[index] = { outcome: 'failed', shard, fileCount, exitCode: 1, signal: null, startError: result.error };
        continue;
      }

      const termination = classifyVitestShardTermination(result);
      outcomes[index] = { ...termination, shard, fileCount };
      if (termination.outcome === 'aborted') aborted = true;
    }
  }

  await Promise.all(Array.from({ length: Math.max(1, Math.min(concurrency, entries.length)) }, () => worker()));
  return outcomes;
}

/**
 * Under the landing test (scripts/testing/landingTestReport.mjs), records each shard that failed without a vitest report
 * of its own: it timed out, was killed by a signal, or could not be run. A shard that exited non-zero wrote its report,
 * which names its failing tests.
 */
export function recordVitestShardsWithoutReport({ label, shardCount, outcomes }) {
  for (const entry of outcomes) {
    if (entry.outcome !== 'failed') continue;
    const ending = entry.startError !== undefined ? 'could not run'
      : entry.missingReport ? 'ended without a Vitest report' : entry.timedOut ? 'timed out'
        : entry.signal ? `ended by ${entry.signal}`
          : null;
    if (ending !== null) recordLandingTestShard({ label, shard: entry.shard, shardCount, ending });
  }
}

export async function runVitestWorker(args, options) {
  const report = landingShardReportPath(options.spawnOptions.env);
  const env = report ? { ...options.spawnOptions.env, HAPPIER_LANDING_SHARD_REPORT: report } : options.spawnOptions.env;
  const result = await runManagedChildCommand({
    ...options,
    ...landingTestWorker('vitest', args, env),
    spawnOptions: { ...options.spawnOptions, env },
  });
  return report && result.ok && !existsSync(report) ? { ...result, missingReport: true } : result;
}
