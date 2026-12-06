# The landing queue's test command for this fork (landing.toml, [test]): the CLI build Eric's installed Happier is
# made from (nix-config packages/happier.nix runs `yarn --cwd apps/cli build` on the fork's revision). Its prebuild
# builds the bundled workspace packages, and apps/cli/scripts/build.mjs typechecks the CLI (`tsconfig.build.json`,
# `--noEmit`) before it bundles.
#
# This is the whole of the fork line's landing test, under Eric's rule of 2026-12-05 19:23:21 PST: "the happier
# landing gates are untenable - we cannot wait 2 hours per landing. 10 minutes max. figure out what we can do in that
# time, and make that the rule" (and 19:25:52: "just ensure we only run things that will def pass within 10 min").
# Blackboard docs/gates.md has the row, with the measurements. What left the gate (the repository's typecheck and the
# unit lane) runs after landing as a report: scripts/landing/after-landing-report.nu.
#
# The verdict: 0 passed; 75 ended from outside (the queue runs it again); otherwise failed, and the file
# LANDING_VERDICT names says `failed = ["build-cli"]` (Muninn landing/pipeline/README.md, "The exit contract").

use infrastructure.nu [INTERRUPTED run-logged shows-infrastructure-refusal]

const TEST = "build-cli"
# The exits of a command ended from outside: SIGHUP, SIGINT, SIGKILL and SIGTERM, as Nushell and as a shell report them.
const ENDED = [-1 -2 -9 -15 129 130 137 143]

def main [] {
  let run = (run-logged { ^yarn workspace @happier-dev/cli build })
  let exit = $run.exit
  if $exit in $ENDED { exit $INTERRUPTED }
  # NativeLink or the network refused a connection: nothing was judged, so nothing is written to LANDING_VERDICT
  # (scripts/landing/infrastructure.nu has the phrases and where they come from).
  if $exit != 0 and (shows-infrastructure-refusal $run.output) { exit $INTERRUPTED }
  if ($env.LANDING_VERDICT? != null) {
    {failed: (if $exit == 0 { [] } else { [$TEST] })} | to toml | save --force $env.LANDING_VERDICT
  }
  exit (if $exit == 0 { 0 } else { 1 })
}
