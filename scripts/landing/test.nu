# The landing queue's test command for this fork (landing.toml, [test]). It runs the repository's own unit lane,
# `yarn -s test:unit` (scripts/testing/runRootTests.ts: shared packages, ui, cli, server, stack), and judges it against
# its base (Orchestrator ruling n652, 2026-12-04): a change must not make the lane worse.
#
# A failure is one row {suite, id}: a vitest test case, a vitest file that failed to run, a shard that ended without a
# report, or a command that failed with no failing test of its own (scripts/testing/landingTestReport.mjs writes what
# each one records). KNOWN_BASE_FAILURES lists the rows that fail on the base head in this same lane. The verdict:
#   0   every failing row is listed, or passed when rerun once alone (a listed row that now passes is printed, so its
#       row can be deleted);
#   1   some failing row is not listed and failed again alone, or cannot be rerun alone; the file LANDING_VERDICT names
#       says `failed = ["test:unit"]`;
#   75  the lane was ended from outside (a signal), or it failed with no failing test and its output shows NativeLink or the network refused a
#       connection (scripts/landing/infrastructure.nu), so there is no verdict and the queue runs it again; the after-landing
#       report marks such a run interrupted, not red;
#       (Muninn landing/pipeline/README.md, "The exit contract").
# The rerun is the Orchestrator's ruling n680 (2026-12-04), not Eric's: a failure that appears only under load passes
# this judge. Each rerun is printed and appended to FLAKE_RERUNS, so a test that keeps needing it is visible.
# `nu scripts/landing/test.nu record-base-failures`, run on the base head in the queue's environment, writes
# KNOWN_BASE_FAILURES from that run instead of judging it. No test is left out of the run because it is listed.

use infrastructure.nu [INTERRUPTED run-logged shows-infrastructure-refusal]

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
# 4e1f3563: 27 shards in 51 minutes). 8: each shard is one vitest process with at most two forks (runVitestShards.mjs, maxWorkers 2), so eight
# shards are sixteen forks, fewer than the ui stage's eight full-heap processes that ran beside the other slots tonight;
# 64 shards finish in eight waves. The isolated runs after the shards stay one at a time (they spawn and kill process
# trees). Every shard's verdict still counts. Reconsider if the shard count, the per-shard worker bound or the
# workstation's free memory changes.
const CLI_VITEST_SHARD_CONCURRENCY = 8

# The rows that fail on the base head in this lane, written only by `record-base-failures` (its header says how).
const KNOWN_BASE_FAILURES = "scripts/landing/known-base-failures.toml"


# Every rerun of a failure not on the base, kept in the candidate's tree (committed by whoever carries it) and, so that
# it survives the slot, under the queue's state directory as well (Orchestrator ruling n680, 2026-12-04).
const FLAKE_RERUNS = "scripts/landing/flake-reruns.toml"
const FLAKE_RERUNS_KEPT = "happier-landing/flake-reruns.toml"

# The environment of the lane and of every rerun; `reports` is where landingTestReport.mjs writes.
def lane-env [reports: string] {
  {
    HAPPIER_LANDING_TEST_EXCLUDE: ($LEFT_OUT_TESTS | str join "\n")
    HAPPIER_LANDING_LOADED_TEST_TIMEOUT_MS: ($LOADED_TEST_TIMEOUT_MS | into string)
    HAPPIER_UI_VITEST_SHARD_CONCURRENCY: ($UI_VITEST_SHARD_CONCURRENCY | into string)
    HAPPIER_CLI_VITEST_SHARD_CONCURRENCY: ($CLI_VITEST_SHARD_CONCURRENCY | into string)
    HAPPIER_LANDING_TEST_REPORT_DIR: $reports
  }
}

# Runs the lane with every failure recorded under a fresh report directory; returns its exit, whether its output shows an
# infrastructure refusal, and its failing rows.
def run-lane [] {
  let reports = (^mktemp -d -t "happier-landing-test-report.XXXXXXXX" | str trim)
  let run = (with-env (lane-env $reports) { run-logged { ^yarn -s $LANE } })
  let exit = $run.exit
  let rows = (failing-rows $reports $exit)
  # Only a run with no failing row of its own can have been refused: a real failing test whose log mentions a phrase is
  # still judged. failing-rows answers a failed run with no row by one placeholder row, which is what is tested here.
  let none_found = ($rows | all {|row| $row.id == (no-failure-recorded $exit) })
  let refused = ($exit != 0 and $none_found and (shows-infrastructure-refusal $run.output))
  ^rm -rf $reports
  {exit: $exit, refused: $refused, rows: $rows}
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

# The failing vitest cases and files in one json report; each carries what a rerun of it alone needs: its
# repository-relative file and, for a case, its describe titles then its own title.
def vitest-failures [result: record, root: string] {
  $result.testResults | each {|file|
    let name = ($file.name | str replace $root "")
    let failed = ($file.assertionResults | where status == "failed")
    if ($failed | is-empty) {
      if $file.status == "failed" { [{id: $name, rerun: {file: $name, names: []}}] } else { [] }
    } else {
      $failed | each {|case|
        let names = ($case.ancestorTitles | append $case.title)
        {id: ([$name ...$names] | str join " > "), rerun: {file: $name, names: $names}}
      }
    }
  } | flatten
}

# The id of the row for a failed lane that recorded no failure.
def no-failure-recorded [exit: int] { $"the lane exited ($exit) with no failure recorded" }

# Every failing row of the lane: {suite, id, rerun}, where rerun is null for a row no single vitest run can repeat
# (a report-less shard, a failed command, a vitest run that failed with no failing test).
def failing-rows [reports: string, exit: int] {
  let root = $"($env.PWD)/"
  let files = (glob $"($reports)/*.json" | each {|file| (report-name $file) | insert file $file })
  let vitest = ($files | where kind == "vitest" | each {|report|
    let result = (open --raw $report.file | from json)
    let cases = (vitest-failures $result $root | each {|row| $row | insert command $report.command })
    if ($cases | is-empty) and (not $result.success) {
      [{command: $report.command, id: $"($report.command): a vitest run failed with no failing test", rerun: null}]
    } else { $cases }
  } | flatten)
  let shards = ($files | where kind == "shard"
    | each {|report| {command: $report.command, id: (open --raw $report.file | from json | get id), rerun: null} })
  let tests = ($vitest | append $shards)
  let failed_commands = ($files | where kind == "command" | where {|report| not (open --raw $report.file | from json | get passed) })
  # A failed command is a row only if nothing under it, a test or a failed command it ran, is a row already.
  let below = ($tests | get command | append ($failed_commands | get command))
  let commands = ($failed_commands
    | where {|report| not ($tests | any {|row| $row.command == $report.command }) }
    | where {|report| not ($below | any {|command| $command | str starts-with $"($report.command)/" }) }
    | each {|report| {command: $report.command, id: $"($report.command): failed with no failing test of its own", rerun: null} })
  let found = ($tests | append $commands
    | each {|row| {suite: (suite-of $row.command), id: $row.id, rerun: $row.rerun} } | uniq-by suite id | sort-by suite id)
  if $exit != 0 and ($found | is-empty) {
    [{suite: $LANE, id: (no-failure-recorded $exit), rerun: null}]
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

# The directory of the package that owns a repository-relative file: its nearest ancestor with a package.json.
def package-of [file: string] {
  mut dir = ($file | path dirname)
  while not ($dir | is-empty) and not ($"($dir)/package.json" | path exists) { $dir = ($dir | path dirname) }
  $dir
}

# Reruns one failing row alone, once, through the vitest config its package's tests run under (its own
# vitest.config.ts, or the repository's for the packages that name it): its file, and for a case a -t filter that
# matches its full name exactly. Returns "passed", "failed", "not found" (the rerun ran no such test) or
# "not rerunnable" (the row is not one vitest test or file).
def rerun-alone [row: record] {
  if $row.rerun == null { return "not rerunnable" }
  let root = $env.PWD
  let package = (package-of $row.rerun.file)
  let package_dir = (if ($package | is-empty) { $root } else { $"($root)/($package)" })
  let own_config = $"($package_dir)/vitest.config.ts"
  let config = (if ($own_config | path exists) { $own_config } else { $"($root)/vitest.config.ts" })
  let file = $"($root)/($row.rerun.file)"
  let filter = (if ($row.rerun.names | is-empty) { [] } else {
    let full = ($row.rerun.names | str join " ")
    ["-t" $"^($full | str replace --all --regex '([\\^$.|?*+()\[\]{}/])' '\$1')$"]
  })
  let reports = (^mktemp -d -t "happier-landing-rerun.XXXXXXXX" | str trim)
  with-env ((lane-env $reports) | insert HAPPIER_LANDING_TEST_COMMAND "rerun") {
    do {
      cd $package_dir
      try { ^node $"($root)/node_modules/vitest/vitest.mjs" run --config $config $file ...$filter } catch { }
    }
  }
  let results = (glob $"($reports)/vitest--*.json" | each {|report| open --raw $report | from json | get testResults } | flatten
    | where {|file| ($file.name | str replace $"($root)/" "") == $row.rerun.file })
  ^rm -rf $reports
  let ran = (if ($row.rerun.names | is-empty) { $results } else {
    $results | get assertionResults | flatten
      | where {|case| ($case.ancestorTitles | append $case.title) == $row.rerun.names and $case.status != "skipped" and $case.status != "pending" }
  })
  if ($ran | is-empty) { "not found" } else if ($ran | all {|entry| $entry.status == "passed" }) { "passed" } else { "failed" }
}

# Appends the reruns to FLAKE_RERUNS in this tree and to the kept copy under the state directory.
def record-reruns [reruns: list] {
  let header = [
    "# Every failure not on the base that the landing test reran alone (scripts/landing/test.nu, Orchestrator ruling"
    "# n680): outcome \"passed\" means it failed in the lane but passed alone, so the run was not red for it. A test"
    "# that keeps appearing here is a flake its owner fixes. Appended by the landing test; the queue keeps a copy at"
    "# $XDG_STATE_HOME/happier-landing/flake-reruns.toml, from which this file is refreshed when committed."
    ""
  ]
  let state = ($env.XDG_STATE_HOME? | default $"($env.HOME)/.local/state")
  for target in [$FLAKE_RERUNS $"($state)/($FLAKE_RERUNS_KEPT)"] {
    mkdir ($target | path dirname)
    let earlier = (if ($target | path exists) { open $target | get rerun? | default [] } else { [] })
    ($header | str join "\n") + ({rerun: ($earlier | append $reruns)} | to toml) | save --force $target
  }
}

# Judges the failing rows: those not on the base are rerun alone, printed and recorded; exits with the verdict.
def verdict [rows: list] {
  let new = (judge $rows)
  let run = (^git rev-parse HEAD | str trim)
  let date = (date now | format date "%Y-%m-%dT%H:%M:%S%:z")
  let reruns = ($new | each {|row|
    let outcome = (rerun-alone $row)
    print $"[landing] RERUN ($outcome) ($row.suite): ($row.id)"
    {suite: $row.suite, id: $row.id, run: $run, date: $date, outcome: $outcome}
  })
  if not ($reruns | is-empty) { record-reruns $reruns }
  let red = ($reruns | where outcome != "passed")
  print $"[landing] verdict: (if ($red | is-empty) { 'green' } else { 'red' }); ($reruns | where outcome == 'passed' | length) passed alone, ($red | length) did not"
  if ($env.LANDING_VERDICT? != null) {
    {failed: (if ($red | is-empty) { [] } else { [$LANE] })} | to toml | save --force $env.LANDING_VERDICT
  }
  exit (if ($red | is-empty) { 0 } else { 1 })
}

def main [] {
  let lane = (run-lane)
  if $lane.exit in $ENDED or $lane.refused { exit $INTERRUPTED }
  # Every failing row is printed first, so the run can be judged again from its log (`main judge-log`).
  for row in $lane.rows { print $"[landing] FAILING ($row.suite): ($row.id)" }
  verdict $lane.rows
}

# Judges a finished run again from the FAILING lines its log printed, with the reruns, in this checkout. A case row's
# rerun is read back from its id (file, then titles, joined by " > "), so a title that itself holds " > " is not found
# and stays red.
def "main judge-log" [log: path] {
  let rows = (open --raw $log | lines | parse --regex '^\[landing\] FAILING (?<suite>[^:]+): (?<id>.*)$' | each {|row|
    let parts = ($row.id | split row " > ")
    let file = ($parts | first)
    let rerun = (if ($file | path exists) { {file: $file, names: ($parts | skip 1)} } else { null })
    {suite: $row.suite, id: $row.id, rerun: $rerun}
  })
  verdict $rows
}

# Writes KNOWN_BASE_FAILURES from one run of the lane on the base head (the HEAD own-git.nu checked out).
def "main record-base-failures" [] {
  let lane = (run-lane)
  if $lane.exit in $ENDED or $lane.refused { exit $INTERRUPTED }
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
