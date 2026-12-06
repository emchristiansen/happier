# The fork's after-landing report: the checks that left the landing gate under Eric's rule of 2026-12-05 19:23:21 PST
# ("10 minutes max"; Blackboard docs/gates.md has the row). They report; they gate nothing. Run it from the repository
# root, in the landing queue's environment (landing.toml [environment] and pin; scripts/landing/install.nu first), on
# a commit of the line's main after it lands:
#
#   nu scripts/landing/after-landing-report.nu
#
# In the queue's own slot, where GIT_DIR names the shared store, wrap the unit lane as landing.toml used to:
# `nu scripts/landing/own-git.nu nu scripts/landing/after-landing-report.nu`.
#
# It runs, one after the other, and runs both whatever the first one says:
#   typecheck  `yarn -s typecheck` (scripts/testing/runTypecheck.ts: every workspace), measured 32 to 236 s;
#   test:unit  scripts/landing/test.nu, the unit lane judged against known-base-failures.toml with one rerun alone of
#              each new failure, measured 1.8 to 5.3 hours under the queue's load.
# It prints one line for each and exits 0 only if both passed. A check that exits 75 (infrastructure.nu: NativeLink or the
# network refused a connection) is printed INTERRUPTED, not FAILED; the report exits 1 if any check failed, else 75 if any
# was interrupted, else 0.

use infrastructure.nu [INTERRUPTED]

def run [name: string, command: closure] {
  let start = (date now)
  let exit = (try { do $command; 0 } catch { $env.LAST_EXIT_CODE })
  let seconds = (((date now) - $start) / 1sec | math round)
  {check: $name, passed: ($exit == 0), interrupted: ($exit == $INTERRUPTED), exit: $exit, seconds: $seconds}
}

def main [] {
  let results = [
    (run "typecheck" { ^yarn -s typecheck })
    (run "test:unit" { ^nu scripts/landing/test.nu })
  ]
  let head = (try { ^git rev-parse HEAD | str trim } catch { "unknown" })
  print $"[after-landing] report at ($head)"
  for row in $results {
    print $"[after-landing] (if $row.passed { 'PASSED' } else if $row.interrupted { 'INTERRUPTED' } else { 'FAILED' }) ($row.check) exit=($row.exit) seconds=($row.seconds)"
  }
  exit (if ($results | any {|row| not $row.passed and not $row.interrupted }) { 1 } else if ($results | any {|row| $row.interrupted }) { $INTERRUPTED } else { 0 })
}
