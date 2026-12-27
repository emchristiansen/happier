# Proposal: daemon-side replacement of a wedged session runner

Status: proposal, not built.
Ruling n3260 (the Orchestrator, 2026-12-27): do not build this yet; build it on a second wedge of the kind below, which the spent-account watcher flags as "SECOND-WEDGE TRIGGER (n3260)".

## The fault it answers

On 2026-12-27 the Orchestrator's runner (pid 2632108, Claude remote mode) logged nothing after accepting an input at 10:00:05.648.
Its process stayed alive for 25 minutes, its heartbeat to the server stopped, the server marked the session inactive, and every resume was refused.
The daemon's own log then records the stop: "Sent SIGTERM to daemon-spawned session process group ... (pid=2632108)" at 10:25:30.236, "Timed out waiting for tracked runner exit; escalating to forced termination" at 10:25:45.246, and "Forced process-tree termination ... reached process_group coverage" at 10:25:47.074.
The runner did not exit within the stop's wait; the investigation could not confirm from the runner's side which signal ended it.
The investigation (2026-12-27-runner-wedge-investigation.md, beside this file) did not find the blocking operation; the heartbeat timers share the runner's event loop with the turn's work, which fits an unresponsive loop.
Of 4,467 runner logs, this was the only one with that signature.

## What recovers it today

The spent-account watcher (nix-config packages/ie-spent-account-watch.nu, step 6d) stops and resumes a role session that stays inactive with messages waiting for more than 3 minutes, which bounds such an outage at about 13 to 15 minutes after the wedge.
Before the stop it saves a read-only picture of the runner (thread states and wait channels, and the last lines of its log), so a second wedge shows its blocking operation.

## The design, if built

- The daemon records, for each daemon-owned runner, the monotonic time of the last local heartbeat pulse from that runner's own timer, keyed to the exact runner incarnation (apps/cli/src/daemon/lifecycle/heartbeat.ts:134,214-245; apps/cli/src/daemon/startDaemon.ts:10082-10102).
- When a tracked runner's process lives but its pulse has stopped for longer than a stated bound, and the daemon's own probe is healthy and the runner's ownership is unchanged (recheck with apps/cli/src/daemon/sessions/isSessionRunnerActive.ts:320-351), the daemon replaces it through the existing exact-replacement path (apps/cli/src/daemon/startDaemon.ts:3616,6510).
- It verifies that the old writer has exited before resuming, and keeps the session's pending messages.
- The bound is at least 60 seconds (Eric's floor for any timeout) and must exceed the longest healthy event-loop busy period a runner shows, measured first; a false trigger costs a healthy session its turn.

## Why it is not built yet

One occurrence, its blocking operation unshown, and the mechanism ends live runners automatically inside the daemon every role depends on (ruling n3260; Eric's words of 2026-12-22 on changing default behaviour sparingly).
