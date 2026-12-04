# The landing queue's test command for this fork (landing.toml, [test]). It runs the repository's own unit lane,
# `yarn -s test:unit` (scripts/testing/runRootTests.ts: shared packages, ui, cli, server, stack), and answers by the
# queue's exit contract (Muninn landing/pipeline/README.md, "The exit contract"):
#   0   the lane passed;
#   1   the lane failed, and the file LANDING_VERDICT names says `failed = ["test:unit"]`;
#   75  the lane was ended from outside (a signal), so there is no verdict and the queue runs it again.
# The lane is named as one test: listing its five suites here would copy runRootTests.ts and drift from it.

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

def main [] {
  let exit = (with-env {
    HAPPIER_LANDING_TEST_EXCLUDE: ($LEFT_OUT_TESTS | str join "\n")
    HAPPIER_LANDING_LOADED_TEST_TIMEOUT_MS: ($LOADED_TEST_TIMEOUT_MS | into string)
  } {
    try { ^yarn -s $LANE; 0 } catch { $env.LAST_EXIT_CODE }
  })
  if $exit in $ENDED { exit $INTERRUPTED }
  if ($env.LANDING_VERDICT? != null) {
    {failed: (if $exit == 0 { [] } else { [$LANE] })} | to toml | save --force $env.LANDING_VERDICT
  }
  exit (if $exit == 0 { 0 } else { 1 })
}
