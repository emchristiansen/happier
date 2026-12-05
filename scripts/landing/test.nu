# The landing queue's test command for this fork (landing.toml, [test]). It runs the repository's own unit lane,
# `yarn -s test:unit` (scripts/testing/runRootTests.ts: shared packages, ui, cli, server, stack), and judges it against
# its base (Orchestrator ruling n652, 2026-12-04): a change must not make the lane worse.
#
# A failure is one row {suite, id}: a vitest test case, a vitest file that failed to run, a shard that ended without a
# report, or a command that failed with no failing test of its own (scripts/testing/landingTestReport.mjs writes what
# each one records). KNOWN_BASE_FAILURES lists the rows that fail on the base head in this same lane. Each row is judged
# on its first outcome; nothing is rerun. The verdict:
#   0   every failing row is listed (a listed row that now passes is printed, so its row can be deleted);
#   1   some failing row is not listed; the file LANDING_VERDICT names says `failed = ["test:unit"]`;
#   75  the lane was ended from outside (a signal), so there is no verdict and the queue runs it again
#       (Muninn landing/pipeline/README.md, "The exit contract").
# `nu scripts/landing/test.nu record-base-failures`, run on the base head in the queue's environment, writes
# KNOWN_BASE_FAILURES from that run instead of judging it. No test is left out of the run because it is listed.

const INTERRUPTED = 75
const LANE = "test:unit"
# The exits of a command ended from outside: SIGHUP, SIGINT, SIGKILL and SIGTERM, as Nushell and as a shell report them.
const ENDED = [-1 -2 -9 -15 129 130 137 143]

# Test files the queue leaves out of the lane, repository-relative; apps/website/vitest.config.ts reads them from
# HAPPIER_LANDING_TEST_EXCLUDE. Both measure the site against the released and the unreleased trees, which they find
# as sibling checkouts of this repository; a landing slot has no sibling checkouts, so they cannot run there (queue
# owner's decision, 2026-12-03). They still run, unchanged, wherever the siblings exist.
const LEFT_OUT_TESTS = [
  "apps/website/src/data/agents.test.ts"
  "apps/website/src/data/availability.test.ts"
]

# The time limit, in milliseconds, of the tests that read HAPPIER_LANDING_LOADED_TEST_TIMEOUT_MS
# (packages/protocol/src/pets/contract.test.ts, "defines the Codex-compatible atlas constants and row timings").
# Under the queue the workstation's load reached about 460 on 2026-12-03 (queue owner's decision), and that test's
# 5 s default timed out (entry 6336, run 3). 60 s is twelve times the default: enough for a cold import under that load,
# small enough that a real hang still ends the run. Reconsider if the load or the test changes.
const LOADED_TEST_TIMEOUT_MS = 60000

# How many of the ui package's vitest shards run at once (apps/ui/scripts/runVitestShards.mjs reads it from
# HAPPIER_UI_VITEST_SHARD_CONCURRENCY; unset, developers keep one at a time). The ui lane is 32 shards, each 5 to 9
# minutes under the load of 2026-12-03, so one at a time held a slot for over three hours (queue owner, 2026-12-04).
# 8: each shard is one vitest process with one fork (vitest.config.ts maxForks) and a heap of at most a third of
# memory; the workstation has 256 cores and 754 GiB with about 120 GiB free tonight, so eight such processes fit
# beside the other slots, and 32 shards finish in four waves. Every shard's verdict still counts. Reconsider if the
# shard count, the per-shard heap or the workstation's free memory changes.
const UI_VITEST_SHARD_CONCURRENCY = 8

# How many of the cli package's unit shards run at once (apps/cli/scripts/runVitestShards.mjs reads it from
# HAPPIER_CLI_VITEST_SHARD_CONCURRENCY; unset, developers keep one at a time). The cli lane is 64 shards, about 110 s each
# under the load of 2026-12-04, so one at a time would hold a slot for about two hours (lane run of 2026-12-04, candidate
# 4e1f3563: 27 shards in 51 minutes). 8: each shard is one vitest process with at most two forks (runVitestShards.mjs,
# maxWorkers 2, its default, which the lane keeps), so eight shards are sixteen forks, fewer than the ui stage's eight
# full-heap processes that ran beside the other slots tonight; 64 shards finish in eight waves. The isolated runs after
# the shards stay one at a time (they spawn and kill process trees). Every shard's verdict still counts. Reconsider if
# the shard count, the per-shard worker bound or the workstation's free memory changes.
const CLI_VITEST_SHARD_CONCURRENCY = 8

# The rows that fail on the base head in this lane, written only by `record-base-failures` (its header says how).
const KNOWN_BASE_FAILURES = "scripts/landing/known-base-failures.toml"


# The environment of the lane; `reports` is where landingTestReport.mjs writes, `workers` holds the worker roots.
def lane-env [reports: string, workers: string] {
  {
    HAPPIER_LANDING_TEST_EXCLUDE: ($LEFT_OUT_TESTS | str join "\n")
    HAPPIER_LANDING_LOADED_TEST_TIMEOUT_MS: ($LOADED_TEST_TIMEOUT_MS | into string)
    HAPPIER_UI_VITEST_SHARD_CONCURRENCY: ($UI_VITEST_SHARD_CONCURRENCY | into string)
    HAPPIER_CLI_VITEST_SHARD_CONCURRENCY: ($CLI_VITEST_SHARD_CONCURRENCY | into string)
    HAPPIER_LANDING_WORKERS: $workers
    HAPPIER_LANDING_TEST_REPORT_DIR: $reports
  }
}

# Everything the lane writes outside the work tree goes under one run directory: its TMPDIR, the worker roots and the
# report files. Without it the lane's own processes, which run outside the worker sandbox, left their happier-*
# directories in /tmp: about 108,000 of them and 35 GiB in a day (n934, 2026-12-05). The directory is named after the
# work tree, where one stage runs at a time, and its name stays short because tests put Unix sockets under TMPDIR.
const RUN_DIR_PREFIX = "hl."

# The run directory of this work tree, under the TMPDIR the stage was given.
def run-dir [] {
  let base = ($env.TMPDIR? | default "/tmp")
  $base | path join $"($RUN_DIR_PREFIX)($env.PWD | hash sha256 | str substring 0..11)"
}

# Removes the run directory, including directories a test left without write permission. A failure is reported, never
# raised: it cannot change the verdict, and the next run in this work tree removes the leftover first.
def remove-run-dir [run: string] {
  if not ($run | path exists) { return }
  let opened = (^chmod -R u+rwX $run | complete)
  let removed = (^rm -rf $run | complete)
  if $removed.exit_code != 0 {
    print --stderr $"[landing] could not remove ($run): ($opened.stderr)($removed.stderr)"
  }
}

# Runs the lane with every failure recorded in the run directory; returns its exit and its failing rows. The run
# directory is removed when the lane ends, pass or fail. Nushell cannot trap a signal, so a stage that is killed
# cannot remove it; the next run in the same work tree removes that leftover before it starts.
def run-lane [] {
  let run = (run-dir)
  remove-run-dir $run
  let tmp = ($run | path join "t")
  let reports = ($run | path join "r")
  let workers = ($run | path join "w")
  ^mkdir -m 700 $run $tmp $reports $workers
  let lane = try {
    let exit = (with-env ((lane-env $reports $workers) | insert TMPDIR $tmp) {
      try { ^yarn -s $LANE; 0 } catch { $env.LAST_EXIT_CODE }
    })
    {exit: $exit, rows: (failing-rows $reports $exit)}
  } catch {|error|
    remove-run-dir $run
    error make {msg: $"[landing] the lane could not be judged: ($error.msg)"}
  }
  remove-run-dir $run
  $lane
}

# A report file's kind and command path, from its name: <kind>--<url-encoded command path>--<uuid>.json.
def report-name [file: string] {
  let parts = ($file | path basename | parse "{kind}--{command}--{uuid}.json" | get 0)
  {kind: $parts.kind, command: ($parts.command | url decode)}
}

# The suite of a command path is its first command: shared-packages, ui, cli, server or stack.
def suite-of [command: string] {
  if ($command | is-empty) { $LANE } else { $command | split row "/" | first }
}

# Preserve each failing case or file as its base-ledger identity.
def vitest-failures [result: record, root: string] {
  $result.testResults | each {|file|
    let name = ($file.name | str replace $root "")
    let failed = ($file.assertionResults | where status == "failed")
    if ($failed | is-empty) {
      if $file.status == "failed" { [{id: $name}] } else { [] }
    } else {
      $failed | each {|case|
        let names = ($case.ancestorTitles | append $case.title)
        {id: ([$name ...$names] | str join " > ")}
      }
    }
  } | flatten
}

# Attribute failures to their innermost command.
def failing-rows [reports: string, exit: int] {
  let root = $"($env.PWD)/"
  let files = (glob $"($reports)/*.json" | each {|file| (report-name $file) | insert file $file })
  let vitest = ($files | where kind == "vitest" | each {|report|
    let result = (open --raw $report.file | from json)
    let cases = (vitest-failures $result $root | each {|row| $row | insert command $report.command })
    if ($cases | is-empty) and (not $result.success) {
      [{command: $report.command, id: $"($report.command): a vitest run failed with no failing test"}]
    } else { $cases }
  } | flatten)
  let shards = ($files | where kind == "shard"
    | each {|report| {command: $report.command, id: (open --raw $report.file | from json | get id)} })
  let tests = ($vitest | append $shards)
  let failed_commands = ($files | where kind == "command" | where {|report| not (open --raw $report.file | from json | get passed) })
  # A failed command is a row only if nothing under it, a test or a failed command it ran, is a row already.
  let below = ($tests | get command | append ($failed_commands | get command))
  let commands = ($failed_commands
    | where {|report| not ($tests | any {|row| $row.command == $report.command }) }
    | where {|report| not ($below | any {|command| $command | str starts-with $"($report.command)/" }) }
    | each {|report| {command: $report.command, id: $"($report.command): failed with no failing test of its own"} })
  let found = ($tests | append $commands
    | each {|row| {suite: (suite-of $row.command), id: $row.id} } | uniq-by suite id | sort-by suite id)
  if $exit != 0 and ($found | is-empty) {
    [{suite: $LANE, id: $"the lane exited ($exit) with no failure recorded"}]
  } else { $found }
}

# Prints the verdict on the failing rows against KNOWN_BASE_FAILURES and returns the rows not listed there.
def judge [rows: list] {
  let known = (open $KNOWN_BASE_FAILURES | get failure | select suite id)
  let new = ($rows | where {|row| not ({suite: $row.suite, id: $row.id} in $known) })
  let passing = ($known | where {|row| not ($row in ($rows | select suite id)) })
  print $"[landing] ($rows | length) failing, ($new | length) not on the base \(($KNOWN_BASE_FAILURES)\)"
  for row in $new { print $"[landing]   NEW ($row.suite): ($row.id)" }
  if not ($passing | is-empty) {
    print $"[landing] ($passing | length) listed base failure\(s\) passed here; their rows can be deleted:"
    for row in $passing { print $"[landing]   PASSES ($row.suite): ($row.id)" }
  }
  $new
}

# An unexpected first-pass failure is the verdict.
def verdict [rows: list] {
  let red = (judge $rows)
  print $"[landing] verdict: (if ($red | is-empty) { 'green' } else { 'red' }); ($red | length) unexpected failure\(s\)"
  if ($env.LANDING_VERDICT? != null) {
    {failed: (if ($red | is-empty) { [] } else { [$LANE] })} | to toml | save --force $env.LANDING_VERDICT
  }
  exit (if ($red | is-empty) { 0 } else { 1 })
}

def main [] {
  let lane = (run-lane)
  if $lane.exit in $ENDED { exit $INTERRUPTED }
  # Every failing row is printed first, so the run can be judged again from its log (`main judge-log`).
  for row in $lane.rows { print $"[landing] FAILING ($row.suite): ($row.id)" }
  verdict $lane.rows
}

# Re-evaluate the recorded identities against the current ledger without executing tests.
def "main judge-log" [log: path] {
  let rows = (open --raw $log | lines | parse --regex '^\[landing\] FAILING (?<suite>[^:]+): (?<id>.*)$')
  verdict $rows
}

# Writes KNOWN_BASE_FAILURES from one run of the lane on the base head (the HEAD own-git.nu checked out).
def "main record-base-failures" [] {
  let lane = (run-lane)
  if $lane.exit in $ENDED { exit $INTERRUPTED }
  let base = (^git rev-parse HEAD | str trim)
  let header = [
    "# Generated; never edit by hand, and never edit to make a pull request pass. Regenerate at each upstream merge."
    "# The rows that fail on the base head in the landing lane; scripts/landing/test.nu fails a change only on a row"
    "# not listed here. Written by, from the repository root, in the queue's environment (landing.toml [environment]"
    "# and pin) with the base head checked out:"
    "#   nu scripts/landing/own-git.nu nu scripts/landing/test.nu record-base-failures"
    ""
  ]
  let body = ({failure: ($lane.rows | each {|row| {suite: $row.suite, id: $row.id, base: $base} })} | to toml)
  ($header | str join "\n") + $body | save --force $KNOWN_BASE_FAILURES
  print $"[landing] wrote ($lane.rows | length) base failure row\(s\) at ($base) to ($KNOWN_BASE_FAILURES)"
}

# Prints, as TOML, the failing rows a report directory holds; for checking the row rules by hand.
def "main failing-rows" [reports: path, exit: int] {
  print ({failure: (failing-rows $reports $exit | select suite id)} | to toml)
}
