# Claude remote runner 2632108 · 27 December 2026 (PST)

No blocking operation established yet. The prior receipt directory was absent and the report empty. Detached creation succeeded at /home/eric/cockpits/ie-hap-wedge-1798406932638184474-1659526. Fork main@origin aac0e7d0563f5fd9d48b3bf45ec761e79b2bf0ad, upstream main@upstream 21f2ad477caced79390343aed7a08d7e256d65d9. References below are under apps/cli/src.

## Timeline

In /var/lib/happier/daemon/logs/2026-12-27-07-32-21-pid-2632108.log, admission at 09:57:58.228 was followed by queue activity at 09:58:10.602. At 10:00:02.387 materialization was held by provider custody. Acceptance at 10:00:05.648 and opaque contract and settlement admission at .649 were the last records. File mtime was 10:00:05.919. The daemon’s session-exit/*-pid-2632108.json records process-missing at 10:25:47.184, with null code and signal. This establishes a 25m41s observation gap. It cannot identify the kill signal or the point of failure.

The 18h00U snapshot of the 549726 log ends at 10:00 local and the 19h00U copy starts at 10:34:11.177. The live file also rolled past the incident. The 10:02 diagnostics, inactive status, 10:11–23 refusals and forced stop sequence come from the ticket. The 18h copy already has 34 hot-apply diagnostics mentioning this PID from 09:12:39 to 09:52:45, including while the runner was making progress. Those warnings alone cannot identify a wedge.

## Comparison with other runners

The census covered all 4,467 files matching *-pid-[0-9]+.log in the live log directory. I joined by PID to daemon-observed session-exit JSON events within 24 hours after mtime, comparing integer epoch seconds. 3,328 matched, including 3,254 with matching session ID in the log. 1,139 lacked a qualifying observation. I also scanned retained daemon logs for child exit and removal entries, aligning time-of-day to file mtime and unwinding midnight rollovers. 375 files matched that check within a day (allowing 3 seconds of flush skew). The one long direct match, 3423088, was tracked at 17:10:35 and removed at 17:10:36.847 on Dec 8. PID-only attribution is weaker, particularly for reused PIDs. Rotation and missing exit reports limit coverage.

All other observations at least 60 seconds after last write are below. Every one records terminationSignal SIGTERM. The middle column is elapsed time to daemon observation, which can include cleanup or delayed discovery.

| PID | Seconds | Last log event | Seconds from recorded SIGTERM request to observation |
|---|---:|---|---:|
| 3885 | 4086 | queue decision | 10.125 |
| 1116430 | 6750 | queue decision | 10.230 |
| 3423088 | 4515 | queue decision, PID-only join | 10.657 |
| 233703 | 3518 | transcript commit retries exhausted | 10.176 |
| 278517 | 449 | transcript commit retries exhausted | 10.623 |
| 2203609 | 67 | socket state | 67.926 |

The first five have termination evidence long after logging ceased. For 2203609 termination already began around the last write. None repeats the combination of final settlement admission, extended silence and absent runner termination evidence. Quiet logs alone make a poor watchdog. Journal filtering also found PID mentions from 10:02:06 through 10:25:47 and two spawn-rejected matches in the window, without reliable attribution of the latter to this PID.

## What runs next

The runner log identifies remote agent-sdk, 42 settlement admissions in all. Fork CLI metadata says 0.2.20. Refetched upstream main (0.2.28) has the same async design in api/session/sessionClient.ts:1774–1821,5664–5674 without the fork's diagnostic. I cross-checked the installed 0.2.28 source bundle under /nix/store/bgvrwvd988d2vhxn7gzzjw7rwp75jrz6-happier-0.2.28/libexec/happier/package-dist. Version alone cannot prove this exact build ran in the morning.

* In command-CkWcW1L9.mjs:13241–50 the SDK observes ingress ahead of ordered consumption. A matching user echo or result removes the unresolved prompt and calls acceptance (10588–10601,30503–07). After the callback the observer can mark an echo in a WeakSet and resume consumption. The separate input pump awaits selection (12963–89). Fork equivalents include backends/claude/remote/claudeRemoteAgentSdk.ts:1920 and backends/claude/claudeRemoteLauncher.ts:2032–36. Replay retirement queues promise work (agent/runtime/prompt/createProviderPromptAcceptanceSettlement.ts:14–36).
* api-BgsE6X6v.mjs:115612–17 and fork api/session/sessionClient.ts:6853–58 start and track a promise. Admission establishes authority to try settlement. It gives no evidence of commitment or the next completed instruction. The resolver (bundle 111804–111874, fork 2287–2380) guards duplicate work, can wait for primary turn publication via an event/abort promise (4601–66), then awaits a socket acknowledgement (api/session/pendingQueueV2Transport.ts:1061–84). Retries can outlive a turn but have delayed waits and authority checks. No demonstrated tight loop, blocking lock, synchronous child invocation or synchronous filesystem call in this immediate chain. Transcript proof has a statSync (backends/claude/session.ts:264), with no evidence of invocation here. SDK dispatch awaits the provider with guarded startup fallbacks (remote/claudeRemoteDispatch.ts:227–265). A stuck async wait alone leaves timers runnable.
* backends/claude/session.ts:489–493,619–631 schedules independent recursive timeouts on the same Node event loop, 2 s thinking and 15 s idle by default (configuration.ts:610–615, bundle command-CkWcW1L9.mjs:1030–40). api/session/sessionClient.ts:6386–6406,6470–93 emits session-alive only when connected, with idle delivery potentially volatile. Debug logging is conditional. Server inactivity cannot distinguish lost transport from timer starvation. ui/logFileAppender.ts:5,75–78,118 buffers writes for 250 ms by default. The final mtime is consistent with a later drain, making an immediate freeze at the marker uncertain.
* backends/claude/runClaude.ts:2365–75 and agent/runtime/runnerTerminationHandlers.ts:90–130 run termination on that loop. Installed resolveEffectiveCodingPrompt-DYRjAFtP.mjs:3774–3849 attempts synchronous termination reporting before async cleanup, with a default 10 s cleanup timer. createDaemonMemoryActionDeps-DxqR5Mxe.mjs:265–291 merges existing fields on daemon write. Missing termination fields plus reported survival for 17 s after SIGTERM support loss of responsiveness. Signal delivery, report write success and configured timeout remain unverified. No stack, event-loop delay sample or last successful heartbeat identifies the cause. Synchronous blocking or microtask starvation could suppress both timers and JS signal handling. There is no evidence selecting an operation to reproduce or patch.

## Earlier detection

Use daemon/lifecycle/heartbeat.ts:134,214–245 and daemon/startDaemon.ts:10082–10102 (installed index-DztjxpFd.mjs:19883–19915,52452). Today process identity and optional terminal supervision can leave a live but unresponsive runner tracked. Extend the existing healthy callback for daemon-owned runners. Record monotonic receipt of a local pulse from the runner timer, keyed to exact runner incarnation. After startup grace and 60 s without a pulse, issue a local challenge answered on the runner event loop, with a 60 s deadline and one retry. Keep probes single-flight and off the heartbeat loop's critical path. Cancel on recovery, replacement, retirement or shutdown. Distinguish typed probe timeout from unavailable transport and unknown identity. Record last pulse, loop delay and current dispatch/settlement phase without payloads.

Recheck sole tracked identity and serviceability via daemon/sessions/isSessionRunnerActive.ts:320–351. Only on confirmed local unresponsiveness with healthy probe infrastructure and unchanged ownership use the existing exact replacement path (daemon/startDaemon.ts:3616,6510, installed index-DztjxpFd.mjs:46128,48945). Verify old writer exit before resumption. Preserve pending custody and never infer permission to redeliver accepted input. Alert on ambiguous probes, daemon pauses or widespread outages. Server inactivity or log age alone should never trigger termination.

## Disposition and command results

No cause-specific reproducer, source change, Buck2 build/test, pushed head, bookmark or PR. No session or daemon action against Happier. Detached command exits so far were 0 for cockpit create --fetch (AoWaIwAM), exact census (raz2Vo2D), journal window and PID projections (9l3bH2RM, X8n1cPZv, 8iPtkd0q), daemon exit scan (j6G6AQ9M), expanded census (i5eASReo) and jj git fetch --remote upstream --branch main (LC0G7xtZ). Read-only source and event projections succeeded. Discovery misses included absent prior receipts and task-directory AGENTS.md, git remote outside a colocated repo (128), absent local main (1), and unmatched installed source layout globs (2). Used member AGENTS.md, remote bookmarks and installed package-dist instead.

Cleanup finished. buck2 kill in the dedicated member exited 2 (Mf81nhgp, missing .buckconfig). No build or test started a daemon. cockpit archive -C /home/eric/cockpits/ie-hap-wedge-1798406932638184474-1659526 exited 0 (6Ox41eie).

[codex-builder frame 1798406932638184474-1659526 result 1497 c57c6d8c785c730c]
[codex-builder ticket 1798406932638184474-1659526]
[Investigation report]( /home/eric/scratch/ie-codex-builder/happier-runner-wedge/report.md )

The runner’s missing SIGTERM record and 25-minute silence support event-loop unresponsiveness. The exact blocking operation remains unproven. Settlement admission starts asynchronous work, and heartbeat timers share the runner’s Node event loop.

Scanned 4,467 runner logs. Six other runners had prolonged logging gaps, but all recorded SIGTERM. None reproduced the full incident signature.

Checked upstream and the installed 0.2.28 bundle. Documented a daemon-side detection design with source locations.

- **Fix, push, PR:** None. No demonstrated cause to patch.
- **Tests:** None run.
- **Cleanup:** `buck2 kill` exited 2 because `.buckconfig` was absent. No build daemon was started. `cockpit archive` exited 0.

No Happier daemon or session was disturbed.

DONE ok codex-fresh codex/ericchristiansen@sothmod.com model=gpt-6.3-astra effort=medium 424s (waited 0s for the worker)
Cockpit receipt ownership unverified; retained for explicit recovery at /home/eric/agent-memory/notes/codex-workers/.dispatcher/cockpit-receipts/1798406932638184474-1659526.
Cockpit cleanup 1798406932638184474-1659526.retry-1: /home/eric/agent-memory/notes/codex-workers/.dispatcher/cockpit-closes/reports/1798406932638184474-1659526.retry-1 (receipts /home/eric/agent-memory/notes/codex-workers/.dispatcher/cockpit-receipts/1798406932638184474-1659526.retry-1).

[codex-builder end 1798406932638184474-1659526 result]
