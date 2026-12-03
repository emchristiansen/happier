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

def main [] {
  let exit = (try { ^yarn -s $LANE; 0 } catch { $env.LAST_EXIT_CODE })
  if $exit in $ENDED { exit $INTERRUPTED }
  if ($env.LANDING_VERDICT? != null) {
    {failed: (if $exit == 0 { [] } else { [$LANE] })} | to toml | save --force $env.LANDING_VERDICT
  }
  exit (if $exit == 0 { 0 } else { 1 })
}
