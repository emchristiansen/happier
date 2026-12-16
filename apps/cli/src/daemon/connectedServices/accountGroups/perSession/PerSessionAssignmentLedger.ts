import { existsSync, readFileSync } from 'node:fs';
import { chmod, mkdir, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

import { TIMEOUT_FLOOR_MS, type ConnectedServiceId } from '@happier-dev/protocol';

import { withJsonOwnerFileLock } from '@/utils/fs/jsonOwnerFileLock';

import type { PerSessionAssignmentProposal } from './decidePerSessionGroupMember';

/**
 * Durable per-daemon record of this daemon's per-session assignment decisions (spec A.3, A.5).
 *
 * It is the spawn-attempt record for initial decisions and the reservation-lease book for every
 * decision: local degraded counts, lease renewal, release and startup rebuild read it. Recovery
 * decisions are also owned by their durable recovery intent; this ledger never decides targets.
 */
export type PerSessionAssignmentLedgerEntry = Readonly<{
  decisionId: string;
  sessionId: string;
  serviceId: ConnectedServiceId;
  groupId: string;
  origin: 'spawn' | 'recovery';
  proposal: PerSessionAssignmentProposal;
  /** pending until the daemon launches a runner on its member (adoption); applied afterwards. */
  state: 'pending' | 'applied';
  updatedAtMs: number;
  /**
   * The runner process launched for this decision, once one exists. Its proved absence is the
   * retirement evidence that lets an unowned decision be released (spec A.4, T17); a decision
   * without a recorded runner may still have a pending/pre-registration child and keeps custody.
   */
  runner?: PerSessionAssignmentRunner;
  /**
   * Earlier decisions of the same session this one replaces (pending targets that failed before
   * adoption, or reserved targets that became ineligible). They keep custody, untouched, until this
   * decision is adopted, which proves their runners were retired (spec A.5, T20).
   */
  replacesDecisionIds?: ReadonlyArray<string>;
  /**
   * When the spawn attempt entered a launch adapter for this decision. From then on a child may
   * exist before any runner is observable, so no pre-launch release is definite (spec A.4, T17).
   */
  launchAttemptedAtMs?: number;
  /**
   * The runner process most recently started carrying this decision, written only once that process
   * exists. Unlike session metadata or respawn options, which name a target before its launch, this
   * proves the decision's runner was launched (spec A.5 T20).
   */
  launchedRunner?: PerSessionAssignmentRunner;
  /**
   * The session-runner child a wrapper launch started, bound while its live parent was exactly this
   * decision's launched runner (both process instances known). It is launch evidence for that same
   * child after the wrapper is gone and the child was reparented (R16-WRAPPER-02). A later launch of
   * the decision clears it.
   */
  launchedReporter?: PerSessionAssignmentRunner;
  /**
   * Whether the session's own runner was launched carrying this decision (`session_runner`), or only an
   * execution run hosted by it (`execution_run`, which materializes a run home, not the session
   * runner's). Once a session-runner launch is recorded it stays recorded. Only a session-runner launch
   * adopts (PerSessionAssignmentRuntime). Absent on entries whose launch was recorded before this field
   * existed: such a launch may have been either kind, so it is never adopted on that record; the
   * decision is adopted by its next session-runner launch, or retires with its runner.
   */
  launchKind?: PerSessionLaunchKind;
  /**
   * A live runner observed carrying this decision in its bindings. It is never launch evidence: the
   * bindings of a pending target name it before its launch (HPI-21). It ties the decision to a live
   * process, so the decision is not definitely pre-launch and retires when that process ends while
   * the daemon is down (HPI-33/36).
   */
  carrierRunner?: PerSessionAssignmentRunner;
  /** First proved provider activity on this applied decision's member (spec A.3). */
  firstProviderActivityAtMs?: number;
  /**
   * The shared reservation was released at the first fresh snapshot captured after first provider
   * activity (spec A.3). The decision still owns its session; only its reservation count ended.
   */
  reservationReleasedAtMs?: number;
  /**
   * A renewal of this still-pending decision found no reservation on the server (a definite
   * `conflict`: the lease lapsed and was pruned). Renewal does not readmit a pending decision (admission
   * is the decision owner's compare-and-swap, spec A.5 R2), so it is not renewed again while pending.
   * The decision keeps custody of its session; adoption recreates its reservation as applied.
   */
  pendingReservationLapsedAtMs?: number;
}>;

export type PerSessionLaunchKind = 'session_runner' | 'execution_run';

export type PerSessionAssignmentRunner = Readonly<{ pid: number; processInstanceFingerprint?: string }>;

/** The same process: equal pid, and equal fingerprint when both sides know one. */
export function isSamePerSessionRunner(left: PerSessionAssignmentRunner, right: PerSessionAssignmentRunner): boolean {
  if (left.pid !== right.pid) return false;
  return !left.processInstanceFingerprint || !right.processInstanceFingerprint
    || left.processInstanceFingerprint === right.processInstanceFingerprint;
}

type LedgerSnapshot = Readonly<{ v: 1; entriesByDecisionId: Readonly<Record<string, PerSessionAssignmentLedgerEntry>> }>;

export function resolvePerSessionAssignmentLedgerPath(activeServerDir: string): string {
  return join(activeServerDir, 'connected-services', 'per-session-assignments.json');
}

function isEntry(value: unknown): value is PerSessionAssignmentLedgerEntry {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Record<string, unknown>;
  return typeof entry.decisionId === 'string' && typeof entry.sessionId === 'string'
    && typeof entry.serviceId === 'string' && typeof entry.groupId === 'string'
    && (entry.state === 'pending' || entry.state === 'applied')
    && !!entry.proposal && typeof entry.proposal === 'object';
}

export class PerSessionAssignmentLedger {
  private readonly entries = new Map<string, PerSessionAssignmentLedgerEntry>();
  private writeQueue: Promise<void> = Promise.resolve();
  private sequence = 0;

  constructor(private readonly filePath: string) {
    this.loadFresh();
  }

  private loadFresh(): void {
    this.entries.clear();
    try {
      if (!existsSync(this.filePath)) return;
      const parsed = JSON.parse(readFileSync(this.filePath, 'utf8')) as Partial<LedgerSnapshot>;
      if (parsed?.v !== 1 || !parsed.entriesByDecisionId) return;
      for (const entry of Object.values(parsed.entriesByDecisionId)) {
        if (isEntry(entry)) this.entries.set(entry.decisionId, entry);
      }
    } catch {
      this.entries.clear();
    }
  }

  private async persist(): Promise<void> {
    this.sequence += 1;
    const tmpPath = `${this.filePath}.${process.pid}.${Date.now()}.${this.sequence}.tmp`;
    const snapshot: LedgerSnapshot = { v: 1, entriesByDecisionId: Object.fromEntries(this.entries) };
    await mkdir(dirname(this.filePath), { recursive: true });
    try {
      await writeFile(tmpPath, JSON.stringify(snapshot), { mode: 0o600 });
      await rename(tmpPath, this.filePath);
      if (process.platform !== 'win32') await chmod(this.filePath, 0o600).catch(() => {});
    } finally {
      await unlink(tmpPath).catch(() => {});
    }
  }

  private async mutate(mutation: () => boolean): Promise<boolean> {
    let changed = false;
    const run = this.writeQueue.catch(() => undefined).then(async () => {
      await withJsonOwnerFileLock({
        lockPath: `${this.filePath}.lock`,
        // Eric, 2026-12-09: timeouts are at least 60 s. Was 10 s; a live owner is never stolen, so expiry only failed the write.
        timeoutMs: TIMEOUT_FLOOR_MS,
        staleAfterMs: 30_000,
        errorCode: 'per_session_assignment_ledger_lock_timeout',
      }, async () => {
        this.loadFresh();
        changed = mutation();
        if (changed) await this.persist();
      });
    });
    this.writeQueue = run.catch(() => undefined);
    await run;
    return changed;
  }

  async recordProposal(
    input: Omit<PerSessionAssignmentLedgerEntry, 'state' | 'updatedAtMs' | 'runner' | 'launchAttemptedAtMs' | 'launchedRunner' | 'launchedReporter' | 'launchKind' | 'carrierRunner' | 'firstProviderActivityAtMs' | 'reservationReleasedAtMs' | 'pendingReservationLapsedAtMs'>
      & Readonly<{ nowMs: number }>,
  ): Promise<void> {
    await this.mutate(() => {
      const previous = this.entries.get(input.decisionId);
      this.entries.set(input.decisionId, {
        decisionId: input.decisionId,
        sessionId: input.sessionId,
        serviceId: input.serviceId,
        groupId: input.groupId,
        origin: input.origin,
        proposal: input.proposal,
        state: previous?.state ?? 'pending',
        updatedAtMs: input.nowMs,
        ...(previous?.runner ? { runner: previous.runner } : {}),
        ...(previous?.launchAttemptedAtMs === undefined ? {} : { launchAttemptedAtMs: previous.launchAttemptedAtMs }),
        ...(previous?.launchedRunner ? { launchedRunner: previous.launchedRunner } : {}),
        ...(previous?.launchedReporter ? { launchedReporter: previous.launchedReporter } : {}),
        ...(previous?.launchKind ? { launchKind: previous.launchKind } : {}),
        ...(previous?.carrierRunner ? { carrierRunner: previous.carrierRunner } : {}),
        ...(previous?.firstProviderActivityAtMs === undefined ? {} : { firstProviderActivityAtMs: previous.firstProviderActivityAtMs }),
        ...(previous?.reservationReleasedAtMs === undefined ? {} : { reservationReleasedAtMs: previous.reservationReleasedAtMs }),
        ...(previous?.pendingReservationLapsedAtMs === undefined ? {} : { pendingReservationLapsedAtMs: previous.pendingReservationLapsedAtMs }),
        ...((input.replacesDecisionIds ?? previous?.replacesDecisionIds)?.length
          ? { replacesDecisionIds: input.replacesDecisionIds ?? previous!.replacesDecisionIds! }
          : {}),
      });
      return true;
    });
  }

  async markApplied(decisionId: string, nowMs: number): Promise<boolean> {
    return await this.mutate(() => {
      const entry = this.entries.get(decisionId);
      if (!entry) return false;
      this.entries.set(decisionId, { ...entry, state: 'applied', updatedAtMs: nowMs });
      return true;
    });
  }

  /** Records the runner launched for a decision; false when the decision is unknown. */
  async recordRunner(decisionId: string, runner: PerSessionAssignmentRunner, nowMs: number): Promise<boolean> {
    return await this.mutate(() => {
      const entry = this.entries.get(decisionId);
      if (!entry) return false;
      this.entries.set(decisionId, { ...entry, runner, updatedAtMs: nowMs });
      return true;
    });
  }

  /** Durably records that a launch adapter was entered for these decisions (before the launch). */
  async markLaunchAttempted(decisionIds: ReadonlyArray<string>, nowMs: number): Promise<void> {
    if (decisionIds.length === 0) return;
    await this.mutate(() => {
      let changed = false;
      for (const decisionId of decisionIds) {
        const entry = this.entries.get(decisionId);
        if (!entry || entry.launchAttemptedAtMs !== undefined) continue;
        this.entries.set(decisionId, { ...entry, launchAttemptedAtMs: nowMs, updatedAtMs: nowMs });
        changed = true;
      }
      return changed;
    });
  }

  /** Records the runner process just started carrying these decisions (launch evidence only). */
  async recordLaunchedRunner(decisionIds: ReadonlyArray<string>, runner: PerSessionAssignmentRunner, nowMs: number): Promise<void> {
    if (decisionIds.length === 0) return;
    await this.mutate(() => {
      let changed = false;
      for (const decisionId of decisionIds) {
        const entry = this.entries.get(decisionId);
        if (!entry) continue;
        const { launchedReporter: _supersededReporter, ...rest } = entry;
        // A live session runner serving the decision (read from its bindings).
        this.entries.set(decisionId, { ...rest, launchedRunner: runner, launchKind: 'session_runner', updatedAtMs: nowMs });
        changed = true;
      }
      return changed;
    });
  }

  /**
   * Launch custody of one spawn attempt in a single commit: `runner` on the decisions the attempt
   * created and `launchedRunner` on every decision it launched, so a crash or a failed write cannot
   * leave a surviving child with only part of its custody (T5/T19).
   */
  async recordSpawnCustody(input: Readonly<{
    spawnDecisionIds: ReadonlyArray<string>;
    launchedDecisionIds: ReadonlyArray<string>;
    runner: PerSessionAssignmentRunner;
    launchKind: PerSessionLaunchKind;
    nowMs: number;
  }>): Promise<void> {
    if (input.spawnDecisionIds.length === 0 && input.launchedDecisionIds.length === 0) return;
    await this.mutate(() => {
      let changed = false;
      for (const decisionId of new Set([...input.spawnDecisionIds, ...input.launchedDecisionIds])) {
        const entry = this.entries.get(decisionId);
        if (!entry) continue;
        const { launchedReporter: _supersededReporter, ...rest } = entry;
        this.entries.set(decisionId, {
          ...rest,
          ...(input.spawnDecisionIds.includes(decisionId) ? { runner: input.runner } : {}),
          launchedRunner: input.runner,
          // A session-runner launch, once recorded, is not undone by a later execution-run launch.
          launchKind: entry.launchKind === 'session_runner' ? 'session_runner' : input.launchKind,
          updatedAtMs: input.nowMs,
        });
        changed = true;
      }
      return changed;
    });
  }

  /**
   * Binds a wrapper launch's reporter child to the decisions whose launched runner is exactly
   * `launcher` (pid and process instance both known and equal). The caller has verified that the
   * reporter's live parent is that launcher. Returns the decisions bound.
   */
  async recordLaunchedReporter(input: Readonly<{
    launcher: PerSessionAssignmentRunner;
    reporter: PerSessionAssignmentRunner;
    nowMs: number;
  }>): Promise<string[]> {
    const { launcher, reporter } = input;
    if (!launcher.processInstanceFingerprint || !reporter.processInstanceFingerprint || launcher.pid === reporter.pid) return [];
    const bound: string[] = [];
    await this.mutate(() => {
      for (const [decisionId, entry] of this.entries) {
        const launched = entry.launchedRunner ?? entry.runner;
        if (!launched || launched.pid !== launcher.pid
          || launched.processInstanceFingerprint !== launcher.processInstanceFingerprint) continue;
        if (entry.launchedReporter && isSamePerSessionRunner(entry.launchedReporter, reporter)
          && entry.launchedReporter.processInstanceFingerprint === reporter.processInstanceFingerprint) continue;
        this.entries.set(decisionId, { ...entry, launchedReporter: reporter, updatedAtMs: input.nowMs });
        bound.push(decisionId);
      }
      return bound.length > 0;
    });
    return bound;
  }

  /** Records the live runner observed carrying a decision (never launch evidence). */
  async recordCarrierRunner(decisionId: string, runner: PerSessionAssignmentRunner, nowMs: number): Promise<void> {
    await this.mutate(() => {
      const entry = this.entries.get(decisionId);
      if (!entry) return false;
      this.entries.set(decisionId, { ...entry, carrierRunner: runner, updatedAtMs: nowMs });
      return true;
    });
  }

  /** Records the first provider activity of an applied decision; later activity changes nothing. */
  async recordFirstProviderActivity(decisionId: string, atMs: number): Promise<boolean> {
    return await this.mutate(() => {
      const entry = this.entries.get(decisionId);
      if (!entry || entry.state !== 'applied' || entry.firstProviderActivityAtMs !== undefined) return false;
      this.entries.set(decisionId, { ...entry, firstProviderActivityAtMs: atMs, updatedAtMs: atMs });
      return true;
    });
  }

  async markReservationReleased(decisionId: string, nowMs: number): Promise<void> {
    await this.mutate(() => {
      const entry = this.entries.get(decisionId);
      if (!entry || entry.reservationReleasedAtMs !== undefined) return false;
      this.entries.set(decisionId, { ...entry, reservationReleasedAtMs: nowMs, updatedAtMs: nowMs });
      return true;
    });
  }

  /** Records that a pending decision's reservation lapsed on the server; false if not pending or already recorded. */
  async markPendingReservationLapsed(decisionId: string, nowMs: number): Promise<boolean> {
    return await this.mutate(() => {
      const entry = this.entries.get(decisionId);
      if (!entry || entry.state !== 'pending' || entry.pendingReservationLapsedAtMs !== undefined) return false;
      this.entries.set(decisionId, { ...entry, pendingReservationLapsedAtMs: nowMs, updatedAtMs: nowMs });
      return true;
    });
  }

  async remove(decisionId: string): Promise<PerSessionAssignmentLedgerEntry | null> {
    let removed: PerSessionAssignmentLedgerEntry | null = null;
    await this.mutate(() => {
      removed = this.entries.get(decisionId) ?? null;
      return this.entries.delete(decisionId);
    });
    return removed;
  }

  list(): PerSessionAssignmentLedgerEntry[] {
    this.loadFresh();
    return [...this.entries.values()];
  }

  get(decisionId: string): PerSessionAssignmentLedgerEntry | null {
    this.loadFresh();
    return this.entries.get(decisionId) ?? null;
  }

  /**
   * Whether a later decision replaces this one (`replacesDecisionIds`). A replaced decision is no
   * session's target, whatever its own state still says: nothing may resume, replay or apply it.
   */
  isReplaced(decisionId: string): boolean {
    return this.list().some((entry) => entry.replacesDecisionIds?.includes(decisionId) === true);
  }

  /**
   * Live local decisions per member for degraded selection (pending and applied both count) until
   * their reservation is released.
   */
  localCounts(serviceId: ConnectedServiceId, groupId: string, excludeDecisionId?: string): Map<string, number> {
    const counts = new Map<string, number>();
    for (const entry of this.list()) {
      if (entry.serviceId !== serviceId || entry.groupId !== groupId || entry.decisionId === excludeDecisionId) continue;
      if (entry.reservationReleasedAtMs !== undefined) continue;
      counts.set(entry.proposal.profileId, (counts.get(entry.proposal.profileId) ?? 0) + 1);
    }
    return counts;
  }
}
