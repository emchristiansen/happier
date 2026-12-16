# A scripted check of the infrastructure rule (scripts/landing/infrastructure.nu), run from the repository root:
#
#   nu scripts/landing/infrastructure-check.nu
#
# It puts a fake `yarn` first on PATH and runs scripts/landing/gate-test.nu and scripts/landing/install.nu against it,
# so both paths show: a failure whose output has an infrastructure phrase exits 75 and writes no LANDING_VERDICT; a
# failure without one exits 1 and writes `failed = ["build-cli"]`; a pass exits 0. Exits 1 if any case differs.

const CASES = [
  {name: "pass", output: "built", yarn_exit: 0, want_exit: 0, want_verdict: "failed = []"}
  {name: "refused: service unavailable", output: "error: status: Unavailable, message: \"The service is currently unavailable\"", yarn_exit: 1, want_exit: 75, want_verdict: null}
  {name: "refused: tcp connect error, other case", output: "transport error\nTCP Connect Error: Connection refused", yarn_exit: 1, want_exit: 75, want_verdict: null}
  {name: "real failure", output: "src/a.ts(3,1): error TS2322: Type 'string' is not assignable", yarn_exit: 1, want_exit: 1, want_verdict: "failed = [\"build-cli\"]"}
  {name: "phrase in a passing run", output: "retrying after transport error", yarn_exit: 0, want_exit: 0, want_verdict: "failed = []"}
]

def run-case [case: record, script: string] {
  let dir = (^mktemp -d -t "infrastructure-check.XXXXXXXX" | str trim)
  let yarn = $"($dir)/yarn"
  $"#!/bin/sh\necho '($case.output)'\nexit ($case.yarn_exit)\n" | save --force $yarn
  ^chmod +x $yarn
  let verdict = $"($dir)/LANDING_VERDICT"
  let root = $env.PWD
  let done = (with-env {PATH: ([$dir] ++ $env.PATH), LANDING_VERDICT: $verdict} {
    do { nu $"($root)/($script)" } | complete
  })
  let written = (if ($verdict | path exists) { open --raw $verdict | str trim } else { null })
  ^rm -rf $dir
  {exit: $done.exit_code, verdict: $written}
}

const STREAM_PAUSE = 4sec

# A command that prints, waits, then prints again: the first line must reach the log before the wait ends, not when the
# command does. The log is a file the child writes its stdout to; it is read while the child still waits.
def stream-case [] {
  let dir = (^mktemp -d -t "infrastructure-stream.XXXXXXXX" | str trim)
  let log = $"($dir)/log"
  let root = $env.PWD
  let pause = ($STREAM_PAUSE | into int) / 1000000000
  let child = $"use ($root)/scripts/landing/infrastructure.nu run-logged; run-logged { ^sh -c \"echo first; sleep ($pause); echo second\" } | ignore"
  job spawn { ^nu -c $child o> $log }
  sleep 2sec
  let early = (open --raw $log)
  sleep ($STREAM_PAUSE)
  let late = (open --raw $log)
  ^rm -rf $dir
  {early: $early, late: $late}
}

def main [] {
  mut bad = 0
  let stream = (stream-case)
  let streamed = ($stream.early | str contains "first") and not ($stream.early | str contains "second") and ($stream.late | str contains "second")
  print $"(if $streamed { 'ok  ' } else { 'FAIL' }) run-logged streams: after 2 s the log has [($stream.early | str trim)], later [($stream.late | str trim | str replace --all (char nl) '/')]"
  if not $streamed { $bad += 1 }
  for case in $CASES {
    let got = (run-case $case "scripts/landing/gate-test.nu")
    let ok = ($got.exit == $case.want_exit and $got.verdict == $case.want_verdict)
    print $"(if $ok { 'ok  ' } else { 'FAIL' }) gate-test.nu: ($case.name): exit ($got.exit), verdict ($got.verdict | default 'not written')"
    if not $ok { $bad += 1 }
  }
  # install.nu: its first step is `yarn install`, which the same fake answers. A pass runs the second step too, the
  # real postinstall refresh, so only the failing cases are run there.
  for case in ($CASES | where yarn_exit != 0) {
    let got = (run-case $case "scripts/landing/install.nu")
    let want = (if $case.want_exit == 75 { 75 } else { 1 })
    let ok = ($got.exit == $want and $got.verdict == null)
    print $"(if $ok { 'ok  ' } else { 'FAIL' }) install.nu: ($case.name): exit ($got.exit)"
    if not $ok { $bad += 1 }
  }
  exit (if $bad == 0 { 0 } else { 1 })
}
