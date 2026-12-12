import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import type { ConnectedServiceId } from '@happier-dev/protocol';
import { describe, expect, it, vi } from 'vitest';

import type { ConnectedServiceAssignmentReservationApi } from '@/api/connectedServices/connectedServiceAssignmentReservationApi';
import type { TrackedSession } from '@/daemon/types';

import { resolveAppliedGenerationSwitchBinding } from '../../sessionAuthSwitch/resolveAppliedGenerationSwitchBinding';
import { selectCurrentConnectedServicesBindingsRecord } from '@/agent/runtime/sessionConnectedServicesBindingsEnv';
import {
  mergeReportedSessionMetadata,
  resolveLaunchConnectedServicesStamp,
  resolveTrackedConnectedServiceBindingsRaw,
} from '../../trackedSessionConnectedServiceBindings';
import { collectPerSessionLiveDecisions, collectPerSessionLiveSubjectIds } from './collectPerSessionLiveDecisions';
import type { PerSessionAssignmentProposal } from './decidePerSessionGroupMember';
import { PerSessionAssignmentLedger } from './PerSessionAssignmentLedger';
import { PerSessionAssignmentRuntime, type PerSessionLiveDecision, type PerSessionRunnerPresence } from './PerSessionAssignmentRuntime';

function proposal(decisionId: string, profileId: string): PerSessionAssignmentProposal {
  return {
    decisionId, proposalRevision: 1, profileId, reason: 'initial_sampled', fromProfileId: null,
    temperature: 1.5, offsetPercent: 10, probability: 0.4, decidedAtMs: 1, custody: 'reserved', observedReservationRevision: 3,
  };
}

async function newLedger(): Promise<PerSessionAssignmentLedger> {
  const dir = await mkdtemp(join(tmpdir(), 'per-session-launch-adoption-'));
  return new PerSessionAssignmentLedger(join(dir, 'connected-services', 'per-session-assignments.json'));
}

function reservationApi() {
  return {
    listAssignmentReservations: vi.fn(async () => ({ kind: 'ok' as const, reservationRevision: 0, reservations: [] })),
    putAssignmentReservation: vi.fn(async (params: Parameters<ConnectedServiceAssignmentReservationApi['putAssignmentReservation']>[0]) => ({
      kind: 'reserved' as const, outcome: 'created' as const, reservationRevision: 1,
      reservation: { decisionId: params.decisionId, ...params.body, createdAtMs: 0 },
    })),
    renewAssignmentReservations: vi.fn(async (params: Parameters<ConnectedServiceAssignmentReservationApi['renewAssignmentReservations']>[0]) => ({
      kind: 'ok' as const, reservationRevision: 1,
      outcomesByDecisionId: Object.fromEntries(Object.keys(params.body.statesByDecisionId).map((id) => [id, 'renewed' as const])),
    })),
    deleteAssignmentReservation: vi.fn(async () => ({ kind: 'ok' as const, reservationRevision: 2, deleted: true })),
  } satisfies ConnectedServiceAssignmentReservationApi;
}

function renewedStates(api: ReturnType<typeof reservationApi>): Array<[string, string]> {
  return vi.mocked(api.renewAssignmentReservations).mock.calls.flatMap(([params]) => Object.entries(params.body.statesByDecisionId));
}

function runtimeFor(input: Readonly<{
  ledger: PerSessionAssignmentLedger;
  api: ReturnType<typeof reservationApi>;
  live?: () => PerSessionLiveDecision[];
  liveSubjects?: () => ReadonlySet<string>;
  presence?: (pid: number) => PerSessionRunnerPresence;
  commitAdoptedBinding?: ConstructorParameters<typeof PerSessionAssignmentRuntime>[0]['commitAdoptedBinding'];
}>) {
  return new PerSessionAssignmentRuntime({
    ledger: input.ledger,
    ownerMachineId: 'm1',
    reservationApi: input.api,
    nowMs: () => 100,
    listLiveDecisions: input.live ?? (() => []),
    listLiveSubjectIds: input.liveSubjects ?? (() => new Set()),
    probeRunnerPresence: async (runner) => input.presence?.(runner.pid) ?? 'present',
    ...(input.commitAdoptedBinding ? { commitAdoptedBinding: input.commitAdoptedBinding } : {}),
  });
}

async function record(ledger: PerSessionAssignmentLedger, decisionId: string, profileId: string, extra: Readonly<{
  serviceId?: ConnectedServiceId; groupId?: string; sessionId?: string; origin?: 'spawn' | 'recovery'; replacesDecisionIds?: string[];
}> = {}): Promise<void> {
  await ledger.recordProposal({
    decisionId, sessionId: extra.sessionId ?? 'sess-1', serviceId: extra.serviceId ?? 'openai-codex', groupId: extra.groupId ?? 'codex-all',
    origin: extra.origin ?? 'spawn', proposal: proposal(decisionId, profileId),
    ...(extra.replacesDecisionIds ? { replacesDecisionIds: extra.replacesDecisionIds } : {}), nowMs: 1,
  });
}

describe('one adoption rule for every backend: the daemon launched the decision\'s runner', () => {
  it('adopts a Codex decision when its runner is recorded at spawn, renews it as applied and releases the member it replaced', async () => {
    const ledger = await newLedger();
    await record(ledger, 'd-0', 'acct-a');
    await ledger.markApplied('d-0', 2);
    await record(ledger, 'd-1', 'acct-b', { origin: 'recovery', replacesDecisionIds: [] });
    const api = reservationApi();
    const runtime = runtimeFor({ ledger, api });

    const custody = runtime.createSpawnCustody({ launch: 'session_runner' });
    custody.claim([]);
    custody.claimLaunched(['d-1']);
    await custody.markLaunchAttempted();
    await custody.recordRunner({ pid: 7, processInstanceFingerprint: 'fp-7' });

    expect(ledger.get('d-1')).toMatchObject({ state: 'applied', launchedRunner: { pid: 7 } });
    expect(renewedStates(api)).toContainEqual(['d-1', 'applied']);
    expect(ledger.get('d-0')).toBeNull();
    expect(api.deleteAssignmentReservation).toHaveBeenCalledWith(expect.objectContaining({ decisionId: 'd-0' }));
  });

  it('never adopts a decision that was decided but not launched', async () => {
    const ledger = await newLedger();
    await record(ledger, 'd-1', 'acct-b');
    const api = reservationApi();
    const runtime = runtimeFor({ ledger, api });
    const custody = runtime.createSpawnCustody({ launch: 'session_runner' });
    custody.claim(['d-1']);
    await custody.markLaunchAttempted();
    await runtime.tick();
    expect(ledger.get('d-1')).toMatchObject({ state: 'pending' });
  });

  it('at the tick adopts a pending decision whose session runner was launched while that runner lives, and retires one whose runner is gone', async () => {
    const ledger = await newLedger();
    await record(ledger, 'd-live', 'acct-a', { sessionId: 'sess-live' });
    await record(ledger, 'd-gone', 'acct-b', { sessionId: 'sess-gone' });
    await ledger.recordSpawnCustody({ spawnDecisionIds: ['d-live'], launchedDecisionIds: ['d-live'], runner: { pid: 7 }, launchKind: 'session_runner', nowMs: 2 });
    await ledger.recordSpawnCustody({ spawnDecisionIds: ['d-gone'], launchedDecisionIds: ['d-gone'], runner: { pid: 8 }, launchKind: 'session_runner', nowMs: 2 });
    const api = reservationApi();
    const runtime = runtimeFor({ ledger, api, presence: (pid) => (pid === 8 ? 'absent' : 'present') });

    await runtime.tick();

    expect(ledger.get('d-live')).toMatchObject({ state: 'applied' });
    expect(renewedStates(api)).toContainEqual(['d-live', 'applied']);
    expect(ledger.get('d-gone')).toBeNull();
  });

  it('never adopts a launched decision that a later decision of its session replaces', async () => {
    const ledger = await newLedger();
    await record(ledger, 'd-old', 'acct-a', { origin: 'recovery' });
    await ledger.recordSpawnCustody({ spawnDecisionIds: [], launchedDecisionIds: ['d-old'], runner: { pid: 7 }, launchKind: 'session_runner', nowMs: 2 });
    await record(ledger, 'd-new', 'acct-b', { origin: 'recovery', replacesDecisionIds: ['d-old'] });
    const runtime = runtimeFor({ ledger, api: reservationApi(), liveSubjects: () => new Set(['sess-1']) });

    await runtime.tick();

    expect(ledger.get('d-old')).toMatchObject({ state: 'pending' });
    expect(ledger.get('d-new')).toMatchObject({ state: 'pending' });
  });

  it('records the adoption on the session\'s stored binding when its live binding still names the decision as pending', async () => {
    const ledger = await newLedger();
    await record(ledger, 'd-1', 'acct-b');
    await ledger.recordSpawnCustody({ spawnDecisionIds: ['d-1'], launchedDecisionIds: ['d-1'], runner: { pid: 7 }, launchKind: 'session_runner', nowMs: 2 });
    const tracked = {
      pid: 7, happySessionId: 'sess-1',
      spawnOptions: {
        connectedServices: { v: 1, bindingsByServiceId: { 'openai-codex': {
          source: 'connected', selection: 'group', groupId: 'codex-all',
          materializedAssignment: { profileId: 'acct-b', decisionId: 'd-1', reason: 'initial_sampled', materializedAtMs: 1 },
        } } },
      },
    };
    const commitAdoptedBinding = vi.fn(async () => {});
    const runtime = runtimeFor({
      ledger, api: reservationApi(), commitAdoptedBinding,
      live: () => collectPerSessionLiveDecisions([tracked]), liveSubjects: () => collectPerSessionLiveSubjectIds([tracked]),
    });

    await runtime.tick();

    expect(ledger.get('d-1')).toMatchObject({ state: 'applied' });
    expect(commitAdoptedBinding).toHaveBeenCalledWith({
      sessionId: 'sess-1', serviceId: 'openai-codex', groupId: 'codex-all', decisionId: 'd-1', adoptedAtMs: 100,
    });
  });
});

describe('12-12 08:10: an account switch read after an adoption keeps one applied decision for the session', () => {
  it('rematerializes the adopted member, so the restarted runner carries no released decision to rebuild', async () => {
    // Claude session sess-1: launched with acct-a applied (d-a) and acct-b pending (d-b); acct-b was then
    // adopted (d-b applied in the ledger, d-a released) and the adoption written to its stored metadata.
    const ledger = await newLedger();
    await record(ledger, 'd-b', 'acct-b', { serviceId: 'claude-subscription', groupId: 'claude-all', origin: 'recovery' });
    await ledger.recordSpawnCustody({ spawnDecisionIds: [], launchedDecisionIds: ['d-b'], runner: { pid: 22 }, launchKind: 'session_runner', nowMs: 2 });
    await ledger.markApplied('d-b', 3);
    const launchCopy = { v: 1, bindingsByServiceId: { 'claude-subscription': {
      source: 'connected', selection: 'group', groupId: 'claude-all',
      member: { assignment: 'per_session', profileId: 'acct-a', decisionId: 'd-a', reason: 'initial_sampled', appliedAtMs: 1 },
      materializedAssignment: { profileId: 'acct-b', decisionId: 'd-b', reason: 'failover', fromProfileId: 'acct-a', materializedAtMs: 900 },
    } } };
    const adoptedRecord = { v: 1, bindingsByServiceId: { 'claude-subscription': {
      source: 'connected', selection: 'group', groupId: 'claude-all', appliedProfileId: 'acct-b',
      member: { assignment: 'per_session', profileId: 'acct-b', decisionId: 'd-b', reason: 'failover', fromProfileId: 'acct-a', appliedAtMs: 1500 },
    } } };
    const tracked = {
      pid: 22, happySessionId: 'sess-1', startedBy: 'daemon',
      spawnOptions: { directory: '/w', connectedServices: launchCopy, connectedServicesUpdatedAt: 1000 },
      happySessionMetadataFromLocalWebhook: { path: '/w', connectedServices: adoptedRecord, connectedServicesUpdatedAt: 2000 },
    } as unknown as TrackedSession;

    // A credential update for the member (a generation naming no pool) rematerializes the session's
    // current pool binding; the switch stamps it (a binding write, 3000) and restarts the runner. The
    // restart's spawn re-resolves that record, so it keeps the record's stamp; the runner's startup
    // merge and its report go through the same rule the daemon reads by.
    const switched = resolveAppliedGenerationSwitchBinding({
      serviceId: 'claude-subscription', groupId: null, activeProfileId: 'acct-b', perSessionBinding: null,
      currentBindingsRaw: resolveTrackedConnectedServiceBindingsRaw(tracked),
    });
    if (switched.kind !== 'binding') throw new Error('expected a binding');
    const relaunched = { v: 1 as const, bindingsByServiceId: { 'claude-subscription': switched.binding } };
    const read = { connectedServices: relaunched, connectedServicesUpdatedAt: 3000 };
    const stored = tracked.happySessionMetadataFromLocalWebhook!;
    const launchStamp = resolveLaunchConnectedServicesStamp({ read, launched: relaunched, stored, nowMs: 3100 });
    expect(launchStamp).toBe(3000);
    tracked.spawnOptions = { ...tracked.spawnOptions!, connectedServices: relaunched, connectedServicesUpdatedAt: launchStamp! };
    const runnerMetadata = selectCurrentConnectedServicesBindingsRecord<{ connectedServices?: unknown; connectedServicesUpdatedAt?: unknown }>({ launch: tracked.spawnOptions, stored })!;
    tracked.happySessionMetadataFromLocalWebhook = mergeReportedSessionMetadata(stored, {
      ...stored, connectedServices: runnerMetadata.connectedServices as typeof stored.connectedServices,
      connectedServicesUpdatedAt: runnerMetadata.connectedServicesUpdatedAt as number,
    });

    const runtime = runtimeFor({
      ledger, api: reservationApi(),
      live: () => collectPerSessionLiveDecisions([tracked]), liveSubjects: () => collectPerSessionLiveSubjectIds([tracked]),
    });
    await runtime.tick();

    expect(switched.binding).toMatchObject({ member: { decisionId: 'd-b', profileId: 'acct-b' } });
    expect(ledger.list().filter((entry) => entry.sessionId === 'sess-1' && entry.state === 'applied').map((entry) => entry.decisionId)).toEqual(['d-b']);
  });
});

describe('after a launch adoption, before its binding is rewritten', () => {
  const codex = (binding: Record<string, unknown>) => ({ v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'group', groupId: 'codex-all', ...binding } } });
  const member0 = { assignment: 'per_session', profileId: 'acct-a', decisionId: 'd-0', reason: 'initial_sampled', appliedAtMs: 1 };
  const pending1 = { profileId: 'acct-b', decisionId: 'd-1', reason: 'failover', fromProfileId: 'acct-a', materializedAtMs: 5 };

  it('keeps one applied decision: the released member the stale binding still names is not rebuilt', async () => {
    const ledger = await newLedger();
    await record(ledger, 'd-0', 'acct-a');
    await ledger.markApplied('d-0', 2);
    await record(ledger, 'd-1', 'acct-b', { origin: 'recovery' });
    const tracked = { pid: 7, happySessionId: 'sess-1', spawnOptions: { connectedServices: codex({ member: member0, materializedAssignment: pending1 }) } };
    const commitAdoptedBinding = vi.fn(async () => {});
    const runtime = runtimeFor({
      ledger, api: reservationApi(), commitAdoptedBinding,
      live: () => collectPerSessionLiveDecisions([tracked]), liveSubjects: () => collectPerSessionLiveSubjectIds([tracked]),
    });
    const custody = runtime.createSpawnCustody({ launch: 'session_runner' });
    custody.claimLaunched(['d-1']);
    await custody.recordRunner({ pid: 7 });
    await runtime.tick();
    await runtime.tick();

    expect(ledger.list().filter((entry) => entry.state === 'applied').map((entry) => entry.decisionId)).toEqual(['d-1']);
    expect(commitAdoptedBinding).toHaveBeenCalledWith(expect.objectContaining({ sessionId: 'sess-1', decisionId: 'd-1' }));
  });

  it('never adopts at an execution run\'s launch: it materialized a run home, not the session runner\'s', async () => {
    const ledger = await newLedger();
    await record(ledger, 'd-run', 'acct-b');
    const runtime = runtimeFor({ ledger, api: reservationApi() });
    const custody = runtime.createSpawnCustody({ launch: 'execution_run' });
    custody.claim(['d-run']);
    custody.claimLaunched(['d-run']);
    await custody.recordRunner({ pid: 9 });
    await runtime.tick();
    expect(ledger.get('d-run')).toMatchObject({ state: 'pending', launchKind: 'execution_run', runner: { pid: 9 } });
  });

  it('never adopts a launched decision older than the session\'s applied one (a launch record from before it)', async () => {
    const ledger = await newLedger();
    await ledger.recordProposal({ decisionId: 'd-old', sessionId: 'sess-1', serviceId: 'openai-codex', groupId: 'codex-all', origin: 'spawn', proposal: { ...proposal('d-old', 'acct-a'), decidedAtMs: 1 }, nowMs: 1 });
    await ledger.recordSpawnCustody({ spawnDecisionIds: ['d-old'], launchedDecisionIds: ['d-old'], runner: { pid: 7 }, launchKind: 'session_runner', nowMs: 2 });
    await ledger.recordProposal({ decisionId: 'd-new', sessionId: 'sess-1', serviceId: 'openai-codex', groupId: 'codex-all', origin: 'recovery', proposal: { ...proposal('d-new', 'acct-b'), decidedAtMs: 5 }, nowMs: 5 });
    await ledger.markApplied('d-new', 6);
    const runtime = runtimeFor({
      ledger, api: reservationApi(), liveSubjects: () => new Set(['sess-1']),
      live: () => [{ serviceId: 'openai-codex', groupId: 'codex-all', decisionId: 'd-new', profileId: 'acct-b', subjectId: 'sess-1', applied: true, reason: 'failover' }],
    });
    await runtime.tick();
    expect(ledger.get('d-new')).toMatchObject({ state: 'applied' });
    expect(ledger.get('d-old')?.state ?? 'released').not.toBe('applied');
  });

  it('moves the reservation with a provider correction: the corrected member is rebuilt applied and the one it replaced is released', async () => {
    const ledger = await newLedger();
    await record(ledger, 'd-0', 'acct-a');
    await ledger.markApplied('d-0', 2);
    const corrected = { assignment: 'per_session', profileId: 'acct-c', decisionId: 'd-observed', reason: 'provider_observed', fromProfileId: 'acct-a', appliedAtMs: 50 };
    const tracked = {
      pid: 7, happySessionId: 'sess-1',
      spawnOptions: { connectedServices: codex({ member: member0 }) },
      happySessionMetadataFromLocalWebhook: { connectedServices: codex({ member: corrected, appliedProfileId: 'acct-c' }), connectedServicesUpdatedAt: 60 },
    };
    const api = reservationApi();
    const runtime = runtimeFor({ ledger, api, live: () => collectPerSessionLiveDecisions([tracked]), liveSubjects: () => collectPerSessionLiveSubjectIds([tracked]) });
    await runtime.tick();
    expect(ledger.get('d-observed')).toMatchObject({ state: 'applied', proposal: { profileId: 'acct-c' } });
    expect(ledger.get('d-0')).toBeNull();
    expect(renewedStates(api)).toContainEqual(['d-observed', 'applied']);
    expect(api.deleteAssignmentReservation).toHaveBeenCalledWith(expect.objectContaining({ decisionId: 'd-0' }));
  });
});

describe('launch records written before the launch kind was recorded', () => {
  it('never adopts on such a record, and adopts at the next session-runner launch', async () => {
    const ledger = await newLedger();
    await record(ledger, 'd-0', 'acct-a');
    await ledger.markApplied('d-0', 2);
    await record(ledger, 'd-pre', 'acct-b', { origin: 'recovery' });
    await ledger.recordRunner('d-pre', { pid: 7 }, 3);
    const api = reservationApi();
    const runtime = runtimeFor({ ledger, api, liveSubjects: () => new Set(['sess-1']),
      live: () => [{ serviceId: 'openai-codex', groupId: 'codex-all', decisionId: 'd-0', profileId: 'acct-a', subjectId: 'sess-1', applied: true, reason: 'initial_sampled' }] });
    await runtime.tick();
    expect(ledger.get('d-pre')).toMatchObject({ state: 'pending' });
    expect(ledger.get('d-0')).toMatchObject({ state: 'applied' });

    const custody = runtime.createSpawnCustody({ launch: 'session_runner' });
    custody.claimLaunched(['d-pre']);
    await custody.recordRunner({ pid: 8 });
    expect(ledger.get('d-pre')).toMatchObject({ state: 'applied', launchKind: 'session_runner' });
  });

  it('keeps a recorded session-runner launch when an execution run later carries the decision', async () => {
    const ledger = await newLedger();
    await record(ledger, 'd-1', 'acct-b');
    await ledger.recordSpawnCustody({ spawnDecisionIds: [], launchedDecisionIds: ['d-1'], runner: { pid: 7 }, launchKind: 'session_runner', nowMs: 2 });
    await ledger.recordSpawnCustody({ spawnDecisionIds: [], launchedDecisionIds: ['d-1'], runner: { pid: 7 }, launchKind: 'execution_run', nowMs: 3 });
    expect(ledger.get('d-1')).toMatchObject({ launchKind: 'session_runner' });
  });

  it('renews the tick\'s adoptions in its one batched renewal, not one request per adoption', async () => {
    const ledger = await newLedger();
    for (const id of ['d-1', 'd-2', 'd-3']) {
      await record(ledger, id, 'acct-b', { sessionId: `sess-${id}` });
      await ledger.recordSpawnCustody({ spawnDecisionIds: [id], launchedDecisionIds: [id], runner: { pid: 7 }, launchKind: 'session_runner', nowMs: 2 });
    }
    const api = reservationApi();
    await runtimeFor({ ledger, api }).tick();
    expect(api.renewAssignmentReservations).toHaveBeenCalledTimes(1);
    expect(renewedStates(api).sort()).toEqual([['d-1', 'applied'], ['d-2', 'applied'], ['d-3', 'applied']]);
  });
});

describe('a provider correction and a target decided before it', () => {
  it('does not block adopting the target at its session-runner launch', async () => {
    const ledger = await newLedger();
    await ledger.recordProposal({ decisionId: 'd-target', sessionId: 'sess-1', serviceId: 'openai-codex', groupId: 'codex-all', origin: 'recovery', proposal: { ...proposal('d-target', 'acct-b'), decidedAtMs: 5 }, nowMs: 5 });
    await ledger.recordProposal({ decisionId: 'd-observed', sessionId: 'sess-1', serviceId: 'openai-codex', groupId: 'codex-all', origin: 'spawn', proposal: { ...proposal('d-observed', 'acct-c'), reason: 'provider_observed', decidedAtMs: 9 }, nowMs: 9 });
    await ledger.markApplied('d-observed', 9);
    const runtime = runtimeFor({ ledger, api: reservationApi() });
    const custody = runtime.createSpawnCustody({ launch: 'session_runner' });
    custody.claimLaunched(['d-target']);
    await custody.recordRunner({ pid: 7 });
    expect(ledger.get('d-target')).toMatchObject({ state: 'applied' });
    expect(ledger.get('d-observed')).toBeNull();
  });
});
