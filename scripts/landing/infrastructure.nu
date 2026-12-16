# What the fork's landing scripts share about infrastructure refusals (install.nu, gate-test.nu, test.nu).
#
# The landing queue's exit contract (Muninn landing/pipeline/README.md, "The exit contract"): 0 passed, 75 interrupted
# (the queue makes the entry again), anything else failed. A command that failed only because NativeLink or the network
# refused it is interrupted, not red: the same candidate would pass when the service answers.

# The exit that means interrupted.
export const INTERRUPTED = 75

# Phrases that show a command was refused by the infrastructure, not judged by it. Matched as exact phrases, case
# insensitively, in the command's combined stdout and stderr, and only when the command also failed. Provenance: the
# queue owner's audit of 2026-12-05, which found the fork's verdict scripts judging red, and the queue sending back
# entries 6782, 6783, 6850, 6851 and 7412, when NativeLink or the network refused connections with these messages. Add a
# phrase only from a failure of this kind seen in a queue log; a phrase that also appears in a real test failure would
# turn that failure into a rerun, so reconsider the list when a failure is seen to be hidden this way.
export const INFRASTRUCTURE_SIGNATURES = [
  "service is currently unavailable"
  "tcp connect error"
  "transport error"
]

# Whether a failed command's output shows an infrastructure refusal.
export def shows-infrastructure-refusal [output: string] {
  let lowered = ($output | str downcase)
  $INFRASTRUCTURE_SIGNATURES | any {|signature| $lowered | str contains $signature }
}

# Runs a command (a closure that starts external programs), printing each line of its combined output as it arrives and
# appending it to a temporary file, whose text is returned for the signature match. Returns {exit, output}; a nonzero
# exit is returned, not raised.
export def run-logged [command: closure] {
  let log = (^mktemp -t "happier-landing-output.XXXXXXXX" | str trim)
  let result = (do {
    do $command o+e>| tee { lines | each {|line| print $line; $"($line)\n" | save --append --raw $log } | ignore }
  } | complete)
  let output = (open --raw $log)
  ^rm -f $log
  {exit: $result.exit_code, output: $output}
}
