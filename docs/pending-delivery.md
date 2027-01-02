# Pending delivery architecture

## Runner version changes

The workstation daemon asks the single-process relay to hold new claims while an eligible stale runner finishes its turn.
An explicit CLI restart can request the same hold.
An old runner wakes its input consumer before reporting its terminal event, so the daemon needs an acknowledged hold before that boundary.
The relay checks the authenticated machine against the current publisher and serializes the hold with claims.
While held, both claim paths return the existing retryable transaction refusal.
Settlement of earlier claims continues.
The hold follows one publisher incarnation through reconnects and ends on release or machine disconnect.
The replacement has a different incarnation and can claim the original rows immediately.
Only a matching terminal event permits the daemon to retry the normal restart checks.
A missing hold, an older relay or a distributed relay leaves the runner in place.

## Live custody and recovery

A claim belongs to one producer. The input consumer hands the launcher a
custody handle with the batch. The handle follows the carrier and its riders
through preparation, parking and submission. A producer that accepts input
settles it by local ID and the server's claim time (the attempt ID). Releases
use the captured handle. Shutdown leaves unowned claims to publisher recovery.
The relay rejects stale attempt IDs. Older clients omit the field, so deploy
the relay first and finish the CLI rollout to fence every writer. A refusal before effect carries the provider's typed
reason. If the owner exits before writing, it releases the input to Pending.
A cancelled dispatch and a terminal that dies before the pump starts are both
unwritten releases.

A quiet producer can still write or acknowledge the input. The watchdog lets
later rows pass, checks again at twice and four times the initial interval,
then waits for an event. Neither elapsed time, a failed discovery read nor a
turn boundary proves the producer died. The relay remembers the runner's
publisher incarnation and machine ID across socket reconnects and relay restarts. While a row
is delivering, only that incarnation on the original machine may register again. A new
or unidentified publisher must wait for settlement or a fenced stop. The
relay recovers runner claims when the machine reports
an exit or confirms a stop against the current publisher fence.
An external handoff belongs to a
separate producer. A matching transcript retires it, and explicit transport
uncertainty permits recovery. Neither age nor runner turnover authorizes replay. A Codex steer can still
receive an exact echo on its original client, thread and turn.

If a producer dies or the transport fails after a write without an echo, the
outcome is uncertain. Each identity can produce one automatic successor. The
relay atomically tombstones the source and records its local ID on the
successor. Duplicate reports for the same source cannot create a second copy.
A successor needs its own new uncertainty before it can be replayed in turn.
Neither prior replay nor a previous failure is evidence of another loss.

Recovered rows keep their FIFO positions. If a producer holds A and B when C
arrives, its successor recovers A and B ahead of C. A pre-write release keeps
the same ID and position even if the releases arrive in reverse order.
The relay carries the requested action unchanged and
computes the provider operation from the current foreground state. A replayed
`steer_now` can steer the active turn. For a replay of `steer_now_bound`, the relay supplies
the original local ID. Codex binds the replay to the current steerable turn and
checks that binding again before dispatch. Ordinary bound requests still
require their original runtime and turn for steering. If Codex refuses an
expired binding before dispatch, the relay converts that exact claim to
`enqueue` on release. It keeps its ID and position for a new turn.

A repeated release of an already released row succeeds without another
mutation. Once the relay grants a newer attempt, the old attempt cannot release
it. A runner that lost the release response drops its stale intent when it
receives the newer claim timestamp.

A user can explicitly send any outstanding row as new, including a replay.
This is a deliberate resend even when the producer might still deliver the
old input. Repeating the same request rejoins its deterministic replacement.

Each uncertain window can repeat an effect if the provider applied the input but its receipt
was lost before recording. Use the provider's client message ID where supported.
Once acceptance is known, retry only durable settlement. Never infer acceptance
from a timeout or hold the rest of the queue behind a quiet claim.

## Batched delivery (development)

Eric, 2026-12-09: every delivery takes everything waiting, up to limits, and concatenates the messages "in some sort of structure where it's clear that they're concatenated".

- **Claiming.** Ready drains and waits request an ordered group of eligible sends in one transaction.
  A server that omits riders still supports one-row claims through `extendClaimedRowBatch`.
  The runner captures the producer generation before reconciling custody and checks it before claiming and before each handoff.
  Every row gets its own custody handle. If a callback fails before submission, the next claim rejoins the failed send and its unhanded suffix in FIFO order under their original IDs.
  The v0.2.1 relay commits before returning the message. After a producer change on the same live socket, the current registration receives that committed message once.
  Rows the runner holds undispatched for the batch are named in `batchHeldLocalIds` and do not hold back the next claim; any other unaccepted claim still does.
- **Limits.** At most 16 rows and 65,536 bytes of rendered batch text (`pendingQueueBatchConstants.ts`).
  The first row is always taken, so one row over the byte cap goes alone, whole.
  A row claimed past the cap waits locally and opens the next batch.
- **What joins.** Consecutive claimed rows with the same mode and provider action, an `enqueue` or `steer_if_active` requested action, exactly one localId, no leading slash and no structured input.
  Anything else is delivered alone.
- **Text.** A batch of one is the message's own text.
  A larger batch is the envelope of `pendingQueueBatchEnvelope.ts`: one header per message (position from 0, count, localId, send time, sender when provenance names one), then its text.
- **Carrier and riders.** The first row is the carrier; its localId is the only identity any backend sees.
  The session client binds the other rows as riders (`bindPendingBatchRiders`), and every outcome or block reported for the carrier applies to each rider through the exact-localId paths.
  A rider is settled only after the provider accepted the input that contained it.
- **Clear and compact.** A `/clear` or `/compact` keeps claimed rows already in the local queue and delivers them ahead of itself, as one-at-a-time delivery would have; unclaimed local input is still cleared.
- **Steers into an active ACP turn.** The permission-mode binding (`bindPermissionModeQueue.ts`) holds every claimed steer while the input consumer's drain pass is open (`PendingSteerClaimPass`).
  The pass keeps claiming while the held steers still form one batch with room; when no pass is open, the held steers go out through the same batching rule, one steer for each batch, with the carrier's identity and the riders bound to it.
  A steer claimed outside a pass is sent at once.
  A row that changes the permission mode starts a new batch, and its batch applies the mode once.
  A batch that cannot reach the turn before any provider effect is unbound and each row takes its own fallback; a batch refused after that point is blocked through its carrier, so every rider returns to Pending with it.
- **Steers into an active Codex turn** are not batched by the runner: Codex queues each `turn/steer` as pending input on the running turn and takes all of it into history before its next model request (openai/codex `rust-v0.172.0`, `codex-rs/core/src/session/turn.rs:546-570`, `codex-rs/core/src/session/input_queue.rs:442-460`, `:481-512`), so every steer waiting at that boundary reaches the model together.
- **Recovery.** A crash between the provider effect and receipt persistence can leave several rows uncertain. The relay re-offers only those rows, with one automatic replay per original row.

## Exact Codex steering (development)

An explicit pending-input action can steer the selected `localId` into the
currently active Codex app-server turn. The runner captures that native turn
before admitting the action and sends it as `expectedTurnId` at provider dispatch.
If that turn ends, the input is refused before effect rather than redirected into
a later turn. The action uses the existing Pending custody and delivery owners.

The server advertises this operation separately as
`capabilities.session.pendingInputExactLocalId: { protocolVersion: 1 }`.
The strict `pendingInput` object keeps its existing shape, so older readers can
ignore the optional sibling. A client requires both Pending-input support and
the exact-local-ID capability. The exact materialization event selects only the
requested eligible `steer_now_bound` row; an unavailable target never substitutes another
urgent input. Ordinary materialization may defer on an unresolved delivery claim;
exact selection of an eligible input can bypass an unrelated held input, while
custody of the selected input still prevents duplicate dispatch. Publisher authority,
the original runtime/turn binding and existing fail-closed checks still apply;
selection does not prove provider acceptance.

The control observes provider outcomes before sending the admission PATCH because
a Pending wake can deliver the input before that HTTP acknowledgement returns.
A durable admission acknowledgement alone does not prove provider delivery.
`admitted_and_steered` requires observed acceptance on the captured turn;
`admitted_delivery_unobserved` means admission is known but delivery was not
observed. A lost or uncertain admission response retains the captured binding
without claiming admission or replaying the provider input. Known rejection before
effect remains distinct from that uncertainty. Session replacement and cleanup
retain the existing publisher, generation and lifetime checks.

## Accepted settlement retry (development)

Once a provider accepts a Pending input, the session client retains that exact
accepted `localId` until settlement or exact committed replay proves delivery.
The settlement loop retries the same accepted identity while canonical custody
and its accepted outcome remain retained, and the captured connected socket,
connection epoch, producer generation and session lifetime remain current. It
never submits the provider input again. A typed `forbidden` settlement refusal
marks publisher loss: it stops the originating operation while retaining
unresolved custody. The existing recovery path can reoffer that settlement after
a connection reclaims publisher status.

The runner makes at most four settlement writes per accepted attempt, waiting
60, 120 and 240 seconds between them. After the fourth failure it retains the
provider receipt as proof of delivery and stops writing. Reconnection cannot
reset that budget. The runner never invents a transcript sequence.

Before starting settlement, the runner writes a private receipt under the active
server directory for each identified attempt. It contains the local ID, claim
time and terminal handoff flag. Successful settlement removes it. On observed
runner exit the daemon forwards outstanding receipts and retries transport
failures while running. The relay verifies the machine and incarnation, settles
matching attempts and recovers remaining claims in one transaction. This also
works when the runner closed its socket first. Upgrade the database and relay
before the daemon and runners. Older daemons cannot forward receipts.

A release has a separate budget of four writes and one recovery write. A
definite pre-effect refusal retains its reason. After five failures the runner
omits the claim from its held IDs so the relay can recover it. It keeps
retrying the exact release at the capped interval until it succeeds, a new
attempt supersedes it, or the runner exits.

Successful settlement or exact committed replay releases that accepted input's
retained local state. Acceptance already permits later inputs to materialize;
settlement is not a global queue gate. Canonical custody of the same input still
protects against duplicate dispatch.
Continued transport failure cannot promise queue progress. Disconnect, producer
replacement and shutdown stop the originating operation; reconnect retains the
existing exact-intent reconciliation path.

Ordinary info-level file entries identify exact acceptance observation, absent
canonical custody, unavailable settlement authority and admission to the existing
settlement owner, with the original session/input identity and generation/epoch.
Admission records an owner handoff, not proof that a request reached the server.
The existing unresolved-settlement warning includes the recognized socket,
ambiguous-transport or server-acknowledgement failure and the chosen retry
disposition; an unrecognized failure remains explicitly unknown. These entries
do not include arbitrary error messages, stacks or payload values. A missing
entry does not prove that acceptance or settlement never happened.

## Idleness evidence (development)

The single-session `GET /v2/sessions/:sessionId` response includes optional
`pendingBlockedNoEffectCount`: queued blocked inputs whose protocol delivery
status proves that no provider effect is possible. The database reads this count
with the session's existing Pending counters in one snapshot. Uncertain delivery,
unknown reasons, and missing reasons do not contribute to this proof.

The CLI subtracts only this proven subset when checking for an in-flight turn.
An older server's missing proof preserves conservative treatment of all Pending
input. `pendingCount` and `pendingBlockedCount` keep their existing meanings;
list and socket payloads do not carry the additional detail-only count.

## Explicit non-interrupting delivery (development)

**Send now** and **Steer now** request immediate delivery of the exact Pending
row without interrupting the agent. The server claims it as `send` when the foreground is
ready and `steer` while a turn is active. An idle live runner accepts it through
its ordinary prompt path. If active steering is unavailable before provider
effect, the runner retains the same prompt and identity in its existing queue
for the next safe input slot. **Send now (interrupt)** is the separate action
that authorizes interruption of the foreground turn.

The server's existing requested action accompanies the claimed provider action
through the runner queue. This preserves the distinction from automatic
`steer_if_active`: when that conditional steer becomes unavailable before effect,
the canonical Pending owner returns it to ordinary delivery admission, including
`after_runtime_idle`. Explicit steering does not require the foreground or
background activity summary to become idle first.

Claims are otherwise one provider invocation at a time: the server rejoins an
unresolved `delivering` claim before claiming another row. Steers are the
exception. While every unresolved claim is a `steer` and the runner reports the
turn as `active_steerable`, the server may claim a further steer row
(`steer_if_active` or `steer_now`) without waiting for the earlier steer's
acceptance. The provider queues each steer natively and injects all of them, in
order, at its next input boundary, with per-steer acceptance evidence (Claude
Code replays each queued message and records one `queued_command` attachment per
prompt). Any other candidate, an unresolved non-steer claim, or a turn that is no
longer steerable rejoins the unresolved claim first. The runner's claim gate
likewise ignores held steer claims and leaves the decision to the server rule.
Inside the steer pipeline, a claim the runner does not list in `heldLocalIds`
and made more than `PENDING_CLAIM_ACCEPTANCE_WINDOW_MS` (120 s) ago never
reached the runner (its answer was lost after the runner's 90 s ACK timeout), so
the server rejoins it; without this it stayed `delivering` and every later claim
answered `no_pending` until the turn ended (codex-hard-28, 2026-12-10).

Claude terminal readiness uses positive native generation evidence even when a
turn-start lifecycle signal is missing or delayed. Input safety and provider
acceptance remain owned by the existing terminal readiness and custody paths.
Once a provider effect may have occurred, steering failures do not automatically
replay the prompt through ordinary delivery.

In development source, Claude's main-chain `[Request interrupted by user]` and
`[Request interrupted by user for tool use]` transcript markers both abort the
foreground turn through the shared transcript lifecycle classifier. This releases
a waiting **Send now** prompt through the existing arbiter; the interruption
itself does not establish provider acceptance of that follow-up.

In a remote Claude Agent SDK session, Abort targets the active foreground turn
and leaves detached shell work running. Send Now resolves and validates the
replacement's input context before requesting interruption. If validation rejects
the replacement, the foreground turn keeps running. After validation succeeds,
Send Now waits for the selected foreground turn to settle before applying the
replacement's live SDK settings.
If Claude rejects the interrupt, the replacement leaves those settings alone.
If a setting is rejected after the interruption, Pending records the replacement
as rejected before submission.

## Composer busy-steer policy (development)

`decideSessionMessageDelivery` owns the requested action for ordinary composer
sends. With a Pending-capable CLI, the `agent_queue` and `server_pending`
values of `sessionMessageSendMode` take the same durable Pending path, so the
settings screen exposes one choice (**Steer into the current turn**, **Queue
until the turn ends**, **Interrupt and send**) through
`resolveSessionBusySendBehavior` / `getSessionBusySendBehaviorSettings` in
`submitMode.ts`. It writes the two existing keys, so older clients keep reading
them. A `steer_immediately` policy durably enqueues `steer_if_active` when the
session supports in-turn steering or the foreground can start a turn. A ready
foreground can claim that input while ordinary Pending inputs wait for tracked
activity to become idle. The claim owner retains FIFO order among eligible inputs
and respects unresolved provider custody. Explicit Queue and the
`server_pending` busy policy use `enqueue`. Runtime readiness and payload
steerability still gate delivery through the Pending owner, and a
`steer_if_active` row that cannot steer the active turn shows the
`steer_unavailable_waiting_for_turn` wait reason.

The existing-session composer's send button offers per-message choices on long
press (or right-click on web). **Send now** is available when the foreground is
ready. During a foreground turn the menu offers **Send now (interrupt)** and, when
available, **Steer now**. **Queue** follows the saved Pending delivery timing.
Selecting a choice submits the current draft through
the same submission owner, overriding the saved send preference for that message.
A normal tap keeps the saved behavior; dismissing the menu preserves the draft.
Voice, Stop, pending-message editing, participant routing, and armed Agent
continuations retain their own actions without this menu.

Composer shortcuts in development source use the platform modifier: Command on
Apple platforms and Control elsewhere. Normal submit follows the saved delivery
preference. `Mod+Enter` queues when the default steers. When the default queues,
it requests immediate non-interrupting delivery. `Mod+Shift+Enter` sends immediately
and can interrupt an active foreground turn. With no composer text or attachments, these shortcuts
act on the first queued row and preserve its message identity. Pending interrupt
actions retain their confirmation, and failures leave queued custody intact.

The send menu and hover/focus tooltip show the effective shortcuts, including
custom bindings. The existing persisted `composer.sendImmediate` command id now
names alternate send; `composer.sendPending` remains rebindable with no default,
and `composer.sendInterrupt` owns the new Shift binding. No settings format or
Pending wire shape changes. Explicit steering never selects interrupt as a fallback.


## UI settlement convergence (development)

Voice-agent speech and composer text share `submitDurableVoiceTextTurn`. After
a successful external handoff, it calls the existing Pending handled operation,
which commits the original user message and retires its exact pending row in one
server transaction. This also persists input for the OpenAI-compatible backend,
whose conversation history otherwise lives in UI memory. Definite pre-provider
rejections remain failed sends. Aborted or unknown-outcome dispatches and settlement
failures remain ambiguous and do not automatically resend the provider input. The `handoff_acknowledged` result remains distinct from
runner-proven provider acceptance.

Provider acceptance carries the exact Pending `localId` to `SessionClient`, which
requests server settlement. The server transaction commits or updates the
transcript message and removes that Pending row before publishing the message
event and the separate Pending count/version event.

In development source, native Codex app-server acceptance explicitly identifies
primary-turn delivery. `SessionClient` retains the exact Pending row until its
bound canonical turn's begin has been acknowledged through the existing durable
mutation outbox. Local journal admission alone does not establish publication.
The target may already be terminal; delayed acceptance still belongs to the
captured input and turn. Native steering binds to the existing turn before
provider dispatch, and retries before acceptance can bind the same input to a
new turn. Locally handled clear and compact commands explicitly require no turn.
Provider dispatch does not wait for network publication, and transcript anchors
still wait for accepted input commitment.

Other accepted-input producers retain their released opaque delivery contract
and emit a default-level file diagnostic when using it. Their exact Pending
acceptance does not yet establish a canonical primary-turn publication barrier.
In particular, Claude terminal queued steering may be consumed by a later turn;
its submission or acceptance callback cannot safely bind to whichever turn is
currently active. Missing delivery classification is never interpreted as a
no-turn command.

In development source, Claude's Agent SDK and legacy remote runtimes share
`createClaudeRemotePromptSettlementTracker`. They request the documented
[`--replay-user-messages`](https://code.claude.com/docs/en/cli-reference) acknowledgment and correlate its main-chain user UUID
with the exact submitted Pending prompt. Native results that identify an answered
prompt through `user_message_uuids` (or the older `user_message_uuid`) also settle
that prompt; their result output remains visible. Local enqueue, SDK iterable
consumption, and stdin writes do not settle Pending or retire its replay handoff.
A submitted prompt awaiting acknowledgment stays with its live producer. Its handoff
remains available until acceptance or failure. Inputs rejected
before submission remain retryable. Matching acknowledgment echoes carry
provider-only context and are excluded from the visible transcript. Locally
handled commands retain their explicit local settlement.
Both runtimes observe the acknowledgment when Claude emits it, at raw ingress.
The Agent SDK runtime reads its stream ahead of its ordered loop (`readProviderIngressAhead`), because that loop awaits durable transcript commits at every tool-call boundary.
Observed in order, a slow server delayed acknowledgments by up to 15 minutes, past the 120 s custody timeout, so accepted prompts were reported uncertain and re-offered again and again (2026-12-10).

The same owner tracks which submitted prompts still await results, separately
from delivery acknowledgement. An attributable result can finish those prompts
while `queued_turn_count` still reports other native sends. Earlier or partial
results retain foreground custody until the remaining submitted prompts have
outcomes. Attribution is consumed by the ordered result handler, so raw ingress
read-ahead cannot make an older result finish a newer prompt. Native results
without attribution retain the existing queue-count boundary. Because native
attribution lists are capped at 64 entries, an empty-queue result also retains
the existing closeout for omitted older IDs once the latest submitted prompt
has an attributable outcome; it does not acknowledge omitted delivery receipts.
Elapsed silence, server snapshots, background-task counts, and unattributed
idle events do not establish that a submitted prompt completed or was discarded.

In development source, Claude unified terminal reports exact transcript-proven acceptance before stopping
for missing required session hooks. The hook failure still stops the wrapper and
surfaces a runtime issue; it does not make an already accepted prompt undelivered
or eligible for replay. The arbiter owns this ordering even when the transcript
evidence arrives while the terminal injection is still completing.

Claude unified-terminal prompt identity uses one normalizer for submission hooks,
transcript acceptance, and echo suppression. In development source it accounts
for native paste wrappers, line endings, and Claude's expansion of each pasted
tab to four spaces (observed in Claude Code 2.1.316). A replay seed containing
tab-indented history must therefore correlate with the provider's space-expanded
prompt. Identity also accounts for the zero-width space, word joiner, and byte
order mark that Claude Code 2.1.346 removed from pastes, and for its removal of
joiners in ASCII text. Joiners in emoji and non-ASCII text remain significant.
These rules compare identity and leave the submitted prompt intact.

An in-flight Claude unified-terminal steer stays pending while Claude holds it in
its native queue. `UserPromptSubmit` can fire at enqueue and does not prove that
Claude has consumed the steer. The arbiter accepts a steer from its exact
transcript consumption evidence; the existing queued-command matcher correlates
the native enqueue/remove episode with its main-chain `queued_command` attachment.
The attachment may precede native queue consumption, so the custody episode joins
both facts in either order. Native cancellation and plugin-discard removals do
not establish acceptance, and available native command and delivery identities
keep a canceled episode separate from an identical replacement.
The session scanner observes that evidence after awaiting earlier live
visible-message commits, including known resumes and rows appended while the
replay baseline loads. It prepares historical rows in source order and admits
them to the durable session outbox independently of live consumption. Historical
rows cannot establish acceptance for a pending prompt.
There is no separate acceptance-only follower of the resume transcript.
Hookless discovery identifies the main transcript without settling Pending; its
newly created transcript enters that same ordered live importer from the first row.
The queued indicator and exact-row interrupt action remain owned by terminal
custody until that acceptance. Prompts injected to start a new turn may still use
their exact submission hook as acceptance evidence.

In development source, identical unresolved Claude terminal attempts remain
ambiguous: transcript text and a new provider UUID cannot identify a Pending
row. The arbiter holds a second prompt with the same normalized text until the
first attempt is accepted or retired. Distinct steers can still enter Claude's
queue together. Already ambiguous evidence, confirmed transcript rows, and
delayed echoes of hook-confirmed prompts cannot settle a later attempt. Rechecking
recent transcript evidence preserves the original assignment of each native
queue operation. Exact canonical retirement releases the retired attempt's
correlation so new unique evidence can settle a remaining attempt.

A standalone Claude `/compact` may create a foreground turn without a new
`UserPromptSubmit` hook. Its live manual compaction boundary completes that
turn through the existing lifecycle so the relay can release the next queued
prompt. Automatic compaction continues the existing turn.

The UI's canonical pending snapshot owns exact server-row reconciliation.
Receiving a committed user message whose `localId` matches a displayed
`server_pending` row requests that snapshot, even when the transcript reducer
already contains the identical message. Transcript equality does not establish
Pending freshness. The committed twin alone cannot authorize row removal: a
snapshot may legitimately retain it. Local-outbox reconciliation and repeated
message side effects keep their existing owners; this recovery adds no polling.

The pending snapshot owner coalesces the complete read and reconciliation while
the session's Pending version, transcript, decryption context, and captured
transport lifetime remain unchanged. A newer receipt, transcript update, or local
Pending edit starts a fresh server read, bypassing
generic HTTP in-flight sharing. Publication rejects reads captured before the
current Pending version, including first-open sessions with no loaded transcript
sequence. Socket receipts publish their version before awaiting transcript
materialization; row retirement still waits for that materialization. Existing
acceptance and committed-sequence fences continue to protect in-flight sends and
legitimate durable Pending/transcript coexistence.

In development source, acceptance fences bind to the refresh outstanding when
HTTP success arrives. Waiting for response-body identity validation cannot attach
that earlier acceptance to a newer read that already proves row removal. The
shared requested-action entry point reconciles the exact session on row
`not-found` and `action-conflict`, then preserves the original action error. This
covers Send now, steering, and resume actions without UI-owned row removal.

To distinguish settlement from display failures, inspect the canonical Pending
read for the exact session and `localId`. A retained server row points to
acceptance or settlement; an absent server row with a stale mounted Pending row
points to client convergence. Host contention can delay either path and is not
itself evidence of a projection defect.

A Pending claim that conflicts with the transcript at the same `localId` is
re-offered as new (`reofferPendingRowAsNewInTx`), and the claim then selects
again, so delivery continues without a manual dismissal. The server preserves the
transcript row unchanged, preserves the replay allowance and leaves the original Pending row as a `resent_as_new`
tombstone. Upstream
moves such a claim to blocked delivery, which this fork does not do.

Accepted settlement retries transient server `internal` errors, transaction
unavailability, and lost socket acknowledgements through the same exact-`localId`
operation while its session/runtime authority remains current. This retries only
the idempotent server settlement, never provider input. Existing server-directed
delays and the acknowledgement-loss retry cadence govern retry waits; reconnect,
runtime replacement, and close use the existing Session lifecycle.

The relay assigns the committed transcript sequence. Claude's Agent SDK, legacy
remote runner, and Unified Terminal admit transcript observations and exact
accepted Pending settlements to the same Session mutation outbox. A settlement
enters after the transcript rows already admitted and depends on its exact Turn
begin when a Turn is present. Later output stays behind a retryable settlement.
On reconnect in the same process, the outbox resumes delivery using the current
transport. Ending the Session client ends this live custody. A process exit or
downgrade before settlement uses the existing delivery-uncertain recovery.

A current publisher can include exact live acceptance for a held Pending row in
its next claim. The relay can then select a different eligible explicit Send Now
or Steer Now while the earlier accepted row awaits settlement. Automatic
delivery still waits for settlement, with the existing exception for pipelining
steers behind held native steers. A held row with unknown or inherited custody
follows the existing rejoin rule. The claim returns held-row statuses and the
selected body through the same transaction.

The Agent SDK runner publishes buffered tool calls and results before an SDK echo
or attributed result reports acceptance. Publishing these rows enters the launcher
queue without waiting for relay acknowledgements. Retained streamed text whose
first write is already queued keeps that place when relay readiness returns.
After Send Now interrupts an SDK turn, the launcher records the aborted turn and
lets the SDK accept the replacement prompt while the ordered transcript drains.

The session runner records each scheduled retry in its file log. When an accepted
row remains unresolved after a non-retryable outcome, it records a file-only info
diagnostic with the session and `localId`. This includes server no-ops or
not-found responses without exact committed proof, and unexpected resolution
crashes. The diagnostic is present at the default session file log level and
does not write to the provider's interactive terminal.

## Pi terminal handoff (development)

The native Pi bridge confirms when it invokes the stock Pi submission API. Pi
can still transform, consume or reject the input during preparation. Happier
projects the actual user turn from Pi's events. An error after confirmed handoff
is visible in the terminal. When the bridge reply is lost, the original Pending
item follows the existing uncertain-delivery path. The existing turn lifecycle
publishes readiness after the Pi transcript is committed and the turn settles.

The exact settlement socket event `pending-delivery-accepted-v1` also accepts
`{ v: 2, sessionId, localId, outcome: 'handed_off' }`. The current authenticated
session publisher can retire an active provider claim for that exact `localId`.
The server updates the existing Pending counts, version, activation and
participant projections in one transaction. The successful response carries
`didResolve`, `pendingCount`, `pendingBlockedCount` and `pendingVersion`.
An already absent row returns current state with `didResolve: false`. Removing
a row publishes the existing Pending update. Settlement retries contact the
server only. V1 keeps its transcript-writing acceptance contract.

Eligible CLI launches require `capabilities.session.pendingTerminalHandoff`
to be `true` in `GET /v1/features`. Servers that omit it use the existing RPC
launch path. The capability is separate from the Pending input protocol version,
which describes the broader queue contract.

When a Pending snapshot drops several locally admitted sends before their
transcript rows arrive, the app checks their local IDs in one authenticated
request to `POST /v2/sessions/:sessionId/messages/by-local-id`. The request
carries `localIds` and the response lists only `absentLocalIds`. A confirmed
absence clears that local Pending projection. A matching transcript row replaces
it after the row reaches the app. An unavailable lookup preserves the projection
and the app still applies the rest of the Pending snapshot. Older servers
continue to materialize ordinary sends in the transcript.

## Live runner wake-up recovery (development)

Pending counts and versions come from the server's projection. A materialization
acknowledgement without that projection, including the released-server adapter,
retains the last server state. It does not decrement counts or increment versions:
the same claim's post-commit hint may already have arrived during transcript lookup.
Older snapshots and hints remain unable to replace newer pending state.

The session client owns pending-input wake subscriptions. A transient socket
disconnect does not end those subscriptions: idle and active-turn consumers must
still observe later eligibility updates. Caller cancellation and client close
release the client's listeners. The runtime separately aborts its consumer when
the turn or session ends.

Idle and active consumers share the same wake handling. The existing backoff for
unavailable adapters does not periodically materialize the queue. Reconnect does
not bypass settings convergence, admission, or the Pending row's blocked state;
an explicitly blocked message still requires its existing Retry action.

If the session socket stays connected after a transient server-feature probe
failure, a later pending materialization attempt reuses the session client's
connection-readiness convergence. It re-probes that same connection and, for
the current Runtime Activity contract, waits for the publisher's snapshot
settlement before claiming input.
Authentication failures and unsupported contracts still fail closed; this
recovery adds no polling or reconnect side effects.

Development source also retries transient materialization failures through the
existing idle consumer or active-turn pump. Each episode permits at most 12 failed
attempts within an absolute 30-minute window. Exponential backoff adds positive
jitter and caps the resulting local delay at 300 seconds. Eligible server retry
guidance remains a lower bound, even across a new event; guidance that cannot fit
within the remaining window exhausts the episode instead of causing an early
request. The episode's own timer never renews its budget.

Account-settings convergence uses the same budget at its existing request-only
owner. A transient failure can retry on the same connection without another hint.
The failed or applying settings barrier remains conservative, and only a current
source may commit settings. Concurrent waiters share convergence; cancelling one
waiter does not cancel the others. A still-owned request whose source becomes
stale before completion leaves a failed barrier and observes backoff, while an
older completion cannot alter a newer barrier. Request-only callers recheck the
highest observed minimum before resolving and rejoin the same owner if needed.

Exhaustion retains a typed disposition and writes one
`[pendingInput] retry episode exhausted` entry to the default-enabled session file
log, identifying the operation, reason, failed attempts, and episode timing. The
consumer then waits for an existing eligibility event or reconnect to start a
fresh episode. Cancellation stops future retries; it does not retire accepted
provider custody or authorize a new message identity. An exhausted episode is not
renewed by elapsed time alone.

### Authoritative discovery after a missed hint

A live session client's canonical provider binding owns one low-frequency timer.
The timer reads the existing authoritative session snapshot even if the cached
pending projection says empty or positive. It uses the same reconciliation and
snapshot single flights as hints and turn-end work; a joining request dirties the
current pass without starting another read. New authoritative queue state wakes
the existing consumer, which still owns materialization and provider admission.
Turn-end reconciliation also requests an authoritative snapshot. Websocket hints
and turn ends remain the fast path.

An idle healthy binding waits an independently sampled 240–360 seconds after
each completed pass. A successful read taking at least two seconds stretches the
base delay to the greater of twice the previous base and five minutes per rounded-up
second of elapsed read time, capped at thirty minutes. Failures double the base
with the same cap. Reads under one second restore the five-minute base; intermediate
read times retain it. Sampling remains 80–120% of that base, capped at thirty
minutes, and a server Retry-After remains an independent lower bound even when it
exceeds that cap. There is no immediate periodic retry burst. The maximum added
periodic read rate is one read per 240 seconds per eligible binding: 1.667 reads
per second for 400 continuously eligible bindings. At the stretched cap it is
at most one per 1,440 seconds, or 0.278 reads per second for 400 bindings. These
are source bounds, not measurements of the participating population or relay cost.
Periodic discovery never initiates the compatibility reader's paginated session-list
fallback. An older relay without the detail route therefore has no periodic recovery
guarantee; existing non-periodic compatibility callers retain their fallback.

Ticks defer during a locally active provider turn: turn-end reconciliation already
handles that boundary. They also defer while readiness or settings application is
unsettled, or the client holds reserved/accepted provider custody. Close,
termination, changed producer generation, socket/connection epoch, machine identity,
lost publisher binding and an authoritative archive observation fence late results
and disable originating timers. This adds no archive cleanup or replacement owner.

A failed authoritative discovery read followed by a readable pending snapshot at
the same authority permits one existing consumer recovery wake. New queue state
can supply its ordinary eligibility wake. Repeated unchanged readable snapshots
cannot keep renewing exhausted consumer budgets. Existing retry/server lower bounds,
settings convergence, archive admission, runtime readiness and exact provider
acceptance/settlement remain in force. A missing server row does not retire local
reserved or accepted custody; an accepted input is never delivered to the provider
again merely because its settlement acknowledgement was lost.
External deletion or manual handling without an exact completion receipt leaves
that reservation or accepted operation unresolved and blocks a later claim. The
existing exact settlement/committed-proof path must release it.

A missed hint can add up to six minutes while healthy, or thirty minutes under
stretched cadence, plus read completion and any larger server lower bound. Active
turns and unsettled prerequisites can defer discovery longer. A permanently hung
read, readiness/settings operation, reservation or provider acceptance remains
owned and unresolved; discovery does not time it out into permission or launch a
parallel operation. This development source does not update already loaded runners.

If a claim is deferred with `runtime_activity_unknown`, the runner retries with
the exact committed idle revision when its runtime activity publisher can prove
one. This also covers claims whose effective delivery timing is tightened by
the session client while account settings are converging.

In current development source, an admitted prompt does not wait for the daemon's
`prompt_or_steer` lifecycle response. That notification informs recovery and
switching; it is not input authorization. A delayed or failed notification does
not block the Pending row. Exact turn-marker and terminal notifications retain
their existing serialized lifecycle handling.

## Claude startup activity (development)

The Claude remote launcher publishes its prelaunch activity through the existing
provider activity adapter before waiting for Pending input on each SDK or legacy
provider launch. Those runners start their provider process only after input arrives.
Waiting for their stream observer to publish activity would deadlock delivery
configured as `after_runtime_idle`.

A confirmed exit of an owned Claude process retires its tracked provider tasks
through the shared activity ledger and publishes idle immediately. Local, legacy
remote, Agent SDK, and unified-terminal runners use that same owner. The retired
tasks are recorded at the default `info` file-log level. Closing an SDK stream or
transport alone does not prove process exit: its owned child must actually exit,
and the remote query finishes that cleanup before a replacement query can reuse
the ledger. Native launchers report the native child's actual exit over their
private IPC channel; the owner drains that channel before deciding whether the
provider stopped. A launcher exit code or signal alone cannot establish that fact.
The standalone binary payload includes the shared native-exit sidecar. Claude's
launch-mode classifier follows symlinks to the same real path that the launcher
imports. The launcher also reports when it imports the provider into its own
process; its actual exit then proves provider exit, including extensionless links
to JavaScript. Filesystem classification alone never retires provider tasks.
Agent SDK process capture qualifies direct provider/runtime invocations separately
from Windows shell shims. A shim's exit alone retains unknown task inventory;
successful owned tree cleanup can establish stop when it observed the live root.
Local Windows shell exits use the same uncertainty rule. An abort or operation
error from a running child does not settle its physical-exit waiter; cleanup and
task retirement still wait for actual exit.
Unverified owned cleanup or an unexpected native launcher exit whose provider
termination cannot be confirmed ends the runner instead of retrying into the same
ledger; unresolved task identities remain unknown. Native children may keep stream
pipes open after launcher death, so unverified exit reporting does not wait for
those pipes to close.

Positive provider-stop evidence remains authoritative through delayed observation
loss and task records. The existing prelaunch boundary opens observation for the
next provider attempt; installing an observer alone does not undo a stop. After
that boundary, hooks without launch provenance can still make observation unknown.

An external terminal host's pane death or clean exit status does not supply the
private native-exit proof. Its lost observation retains task identities as unknown;
an expected prompt-input exit remains a normal session end, while unexpected host
death takes the fatal runtime path.

Losing only observation, such as the transcript feed, retains task identities and
demotes their activity to unknown. Fresh native evidence can confirm a task again;
a confirmed process exit settles the retained inventory. Prelaunch publication
does not install the new stream observer. Each owned local process attempt uses
this publication before activating its installed scanner, including retries after
process failure. Unified-terminal attachment retains its observation startup
because the attached provider may already be working.

Local fast-start retains a deferred session client across the switch to remote.
That wrapper must forward provider input outcomes and delivery-state reads to the
attached `SessionClient`, which owns acceptance and settlement. It also forwards
the activity revision read and wait used by the idle claim retry. Buffering or
submitting a provider prompt alone does not settle its Pending row.
The same forwarding preserves the all-blocked queue signal used by Claude's
ready notification, so blocked messages do not suppress completion indefinitely.

Claude remote capability reports register the runner with the daemon using the
Happier session ID. The Claude session ID identifies the provider transcript and
must not replace the daemon's Happier session identity. Otherwise a subsequent
wake can miss the live runner and attach a second one. The new registration
alone cannot establish that the previous producer died.

## Current Queue V2 activation ownership

Pending Queue V2 remains the sole durable owner of message custody, ordering, and exact-row actions. An inactive-session start request is a small session-level authorization for one exact eligible queued row; it is not another message-delivery state machine and does not change that row's delivery priority.

- The server transaction that mutates Pending rows is the only writer of the current activation authorization. Pending Input V2 accepts `resumeWhenAvailable` as a mutation command, applies it atomically to the existing Session authorization, and never persists it as a second row-level desired state.
- In development, explicit `steer_now` requests authorize runtime activation just like `send_now`, unless the mutation explicitly sets `resumeWhenAvailable: false`. The row retains its non-interrupting steering action. Ordinary `enqueue` and conditional `steer_if_active` requests need an explicit resume authorization.
- `Session.lastActiveAt` is the lifecycle fence. An authorization at or before that value is stale and is not projected. Publisher activity therefore invalidates an old start request without a second client-owned timestamp.
- The Pending activation hint is lossy notification only. The authorization persisted on `Session` is authoritative.
- A retained resume recipe may name a replaced Machine. Activation uses the existing authenticated Machine-locality resolver to recognize its successor and targets that daemon without rewriting historical Session metadata. An unrelated or unverified Machine remains ineligible to start the Session.
- The daemon on the session's exact owning machine is the only unattended starter. It consumes live hints and one finite reconnect scan through the same activator, re-reads the session and exact Pending row, and then uses the existing inactive-session resume path.
- Machine unreachability leaves the request in `waiting`. A genuine terminal inability to start records `failed`; it is not retried merely because a daemon reconnects. When the machine is reachable, explicit **Retry** uses the canonical manual resume action. While it is offline, **Process when online** re-arms the same exact Session authorization without changing the row's delivery action.
- Current clients delegate unattended starts only when the server advertises Pending Input V2 and the exact target machine advertises daemon activation support. Otherwise they retain the released direct-resume compatibility path.
- The account preference has one three-state owner. All ordinary inactive/offline input persists as FIFO `enqueue`. `when_available` additionally arms the exact Session authorization; `online_only` makes at most one user-present UI resume attempt when the exact machine is currently reachable; `manual` only persists the row. The default is `online_only`.
- Neither `when_available` nor `online_only` changes an ordinary row to `send_now`; that action remains reserved for an explicit immediate-delivery request. If reachability changes or an `online_only` attempt fails, Pending custody remains without authorization for a later unattended start.
- The banner action **Process when online** re-arms the exact Session authorization. **Retry** uses the existing manual resume action when the machine is reachable. **Keep queued** clears the authorization and preserves FIFO delivery. These actions do not change the account preference or create a second activation path.

This design intentionally has no polling loop, lease, generation, retry counter, or client-side activation clock. Pending owns the payload; the server owns activation intent; session activity fences staleness; and the daemon owns process start.

> **Superseded attempt-design record (2026-07-14).** Queue V2 is the only active pending-delivery system. `attempt_v1` will not be activated: its runtime/protocol branches are removed after the live exact-selector contract is extracted, and its schema/migrations are squashed or forward-contracted from bounded persistence evidence. Current authority and markers: `.project/plans/pending-delivery-attempt-v1-and-session-lifecycle-reliability-unification.md`. Everything below this notice is historical design evidence, not implementation or cutover instruction.

## Historical attempt design

Pending Queue V2 remains the released durable payload and ordering owner. The following describes the abandoned admission-off attempt proposal.

## Canonical ownership

- `SessionPendingMessage` owns the exact encrypted/plain envelope, stable `localId`, role, position, and retained row disposition.
- Enqueue selects `tag_queue_v2` or `attempt_v1` once. A retry reuses the persisted selection and cannot change it.
- `packages/protocol/src/sessionMessages/pendingDeliveryAttemptV1.ts` owns only bounded attempt identity, claim selectors, the pure transition table, exact-coordinate release, and derived presentation.
- `pendingDeliveryAttemptAdmission.ts` owns the single fail-closed server admission decision. Feature advertisement, enqueue selection, and the dormant claim registrar all consume that same decision; it remains hard-disabled until the cutover gates pass.
- `pendingDeliveryAttemptEnqueueSelection.ts` translates that admission decision into the immutable protocol selected by the enqueue transaction. It is not a second gate.
- `pendingDeliveryAttemptAuthorization.ts` maps bounded human actions to the existing session access levels. Runtime claim authority remains a separate R0 concern.
- D1 will own the sole durable aggregate transaction service. Routes, sockets, workers, runtimes, providers, and UI must not write attempt or row lifecycle state directly.
- Runtime Activity remains externally owned. Pending will later consume only its typed decision and exact revision; it does not infer, time out, or write Activity truth.

## Admission boundary

There is one server-owned admission decision. It drives the advertised `sharing.pendingDeliveryAttempts` bit, immutable protocol selection at enqueue, and registration of the dormant claim transport. The decision is currently hard false; missing, malformed, or non-true advertised values therefore select the released queue contract.

The decision only makes the attempt corridor reachable; it does not authorize an individual claim. Claim authorization belongs to the D1/R0 aggregate transaction and must prove the persisted attempt contract, session active-attempt coordinate, current authenticated runtime authority, exact attempt identity, expected revision, and scoped unlogged idempotency key.

Disabling the gate must never prevent exact completion, cancellation, ambiguity resolution, or recovery of already persisted attempt work.

## Attempt kernel

One public attempt id identifies an attempt but grants no authority. The pure kernel recognizes:

`reserved → write_authorized → custody_observed → accepted`

Only exact attempt identity and expected revision can advance a state. Custody is nonterminal and never acceptance. Weaker synchronous provider submission terminates as `handoff_acknowledged`, which remains observably distinct from `accepted`.

Pre-write terminal outcomes are `retryable`, `blocked`, `cancelled`, and `dead_letter`. Post-authorization uncertainty terminates as `ambiguous`; it is never automatically retried. Owner resolution is explicit.

The session active-attempt coordinate is released only when it still equals the exact terminal attempt id. A stale terminal completion cannot clear a successor.

Head and owner-authorized exact-target dispatch share one selector contract. Exact-target dispatch identifies the stable `localId` and the deliberate `send_now | steer` override; it cannot request reorder or substitute another row.

## Derived presentation

Coarse presentation is a pure derivation from retained row disposition plus the current/latest attempt facts. No writable queued/delivering/custody/accepted twin is permitted.

- no attempt projects queued;
- reserved/write-authorized project delivering;
- custody-observed projects custody;
- terminal outcomes retain their exact names, including `handoff_acknowledged` and `ambiguous`.

The public shape may contain bounded row/attempt correlation, phase, outcome, reason, and revision. It must never contain the scoped idempotency key, provider secrets, raw evidence, content, or private runtime authority.

## Human actions

Viewers may inspect derived state. Editors may enqueue, edit/reorder/discard/restore safe pending rows, cancel before write, and request ordinary dispatch/steer/interrupt actions. Provider cancellation, hide/mark-handled, ambiguity resolution, and duplicate-risk resend are owner-only and remain distinct operations.

Human ownership never substitutes for authenticated current-runtime authority, the scoped claim idempotency key, expected-revision CAS, or exact provider evidence. UI removal is not provider cancellation and cannot delete replay fences.

## Physical compatibility fence

D1 persists attempt-retained rows with `status='attempt_queued'`. The released June materializer selects only `status='queued'`, so it cannot select those rows. Public projection maps `attempt_queued` to queued without creating a writable lifecycle shadow.

The fence, aggregate kernel, and admission-off schema exist in Remote and Dev. They remain unreachable from production enqueue because the single admission decision is hard false; cutover remains blocked until a real provider claim/evidence/mutation consumer is proven.

## Deferred work

Exact provider evidence history is deferred. A future evidence phase may add bounded, crash-safe attempt-bound receipts after provider capabilities and retention requirements are proven. D0 defines no receipt-scope registry, receipt key history, evidence capability catalog, provider declaration, or provider-specific branch.

Provider cancellation transport, consumed provider evidence adapters, owner resolution UI, cutover migration, and live ship proof remain downstream corridors. A separate runner incarnation or cryptographic claim-verifier layer must not be added unless a discriminating executable failure proves the existing authenticated channel, revision CAS, and scoped idempotency key insufficient.

## Deletion gate

Before production cutover, searches must show no active alternate owner for:

- numeric protocol floors or floor-to-contract mapping;
- per-session protocol promotion or cohort admission;
- a separate claim feature gate;
- receipt-scope/evidence-history capability scaffolding;
- provider/catalog pending-attempt capability constructors;
- direct durable transition writers outside the future aggregate;
- mutable coarse attempt presentation state;
- automatic retry after possible provider write;
- provider or Runtime Activity branching in the shared kernel.
