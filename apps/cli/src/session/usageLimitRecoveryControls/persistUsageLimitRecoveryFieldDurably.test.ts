import { describe, expect, it } from 'vitest';

import {
  cancelLatestUsageLimitRecoveryInMetadataAfterExplicitStop,
  mergeUsageLimitRecoveryFieldIntoMetadata,
  settleUsageLimitRecoveryInMetadataAfterAccountSwitch,
} from './persistUsageLimitRecoveryFieldDurably';

const key = 'sessionUsageLimitRecoveryV1';

function intent(issueFingerprint: string, overrides: Record<string, unknown> = {}) {
  return {
    v: 1,
    status: 'waiting',
    issueFingerprint,
    armedAtMs: issueFingerprint === 'new' ? 200 : 100,
    resetAtMs: 1_000,
    nextCheckAtMs: 500,
    attemptCount: 0,
    maxAttempts: 3,
    lastProbeError: null,
    resumePromptMode: 'standard',
    selectedAuth: { kind: 'native' },
    ...overrides,
  };
}

describe('mergeUsageLimitRecoveryFieldIntoMetadata', () => {
  it('recomputes a stale write against the latest terminal field', () => {
    const merged = mergeUsageLimitRecoveryFieldIntoMetadata({
      latestMetadata: { untouched: true, [key]: intent('same', { status: 'exhausted', attemptCount: 3 }) },
      baseMetadata: { [key]: intent('same') },
      candidateMetadata: { [key]: intent('same', { status: 'checking', attemptCount: 1 }) },
    });

    expect(merged).toMatchObject({
      untouched: true,
      [key]: { status: 'exhausted', attemptCount: 3 },
    });
  });

  it('retains the current runtime attempt when a distinct equal-epoch cancellation arrives', () => {
    const current = intent('same', { runtimeAuthRecoveryAttemptId: 'runtime-b' });
    const merged = mergeUsageLimitRecoveryFieldIntoMetadata({
      latestMetadata: { [key]: current },
      baseMetadata: { [key]: current },
      candidateMetadata: { [key]: intent('same', {
        status: 'cancelled',
        attemptCount: 2,
        runtimeAuthRecoveryAttemptId: 'runtime-a',
      }) },
    });

    expect(merged[key]).toEqual(current);
  });

  it('does not let a stale clear erase a superseding recovery attempt', () => {
    const merged = mergeUsageLimitRecoveryFieldIntoMetadata({
      latestMetadata: { [key]: intent('new') },
      baseMetadata: { [key]: intent('old') },
      candidateMetadata: {},
    });

    expect(merged[key]).toMatchObject({ issueFingerprint: 'new' });
  });

  it('does not let a stale clear erase a same-issue re-arm', () => {
    const merged = mergeUsageLimitRecoveryFieldIntoMetadata({
      latestMetadata: { [key]: intent('same', { armedAtMs: 200 }) },
      baseMetadata: { [key]: intent('same', { armedAtMs: 100 }) },
      candidateMetadata: {},
    });

    expect(merged[key]).toMatchObject({
      issueFingerprint: 'same',
      armedAtMs: 200,
    });
  });

  it('fails closed when the latest attempt identity is malformed', () => {
    const malformedLatest = { issueFingerprint: 'same', status: 'waiting' };
    const merged = mergeUsageLimitRecoveryFieldIntoMetadata({
      latestMetadata: { [key]: malformedLatest },
      baseMetadata: { [key]: intent('same') },
      candidateMetadata: {},
    });

    expect(merged[key]).toEqual(malformedLatest);
  });

  it('clears when the latest field still belongs to the exact base attempt', () => {
    const merged = mergeUsageLimitRecoveryFieldIntoMetadata({
      latestMetadata: { untouched: true, [key]: intent('same') },
      baseMetadata: { [key]: intent('same') },
      candidateMetadata: {},
    });

    expect(merged).toEqual({ untouched: true });
  });
});

describe('cancelLatestUsageLimitRecoveryInMetadataAfterExplicitStop', () => {
  it('cancels the latest active generation instead of preserving a replacement attempt', () => {
    const replacement = intent('new');

    expect(cancelLatestUsageLimitRecoveryInMetadataAfterExplicitStop({
      untouched: true,
      [key]: replacement,
    })).toEqual({
      untouched: true,
      [key]: {
        ...replacement,
        status: 'cancelled',
        nextCheckAtMs: null,
      },
    });
  });

  it('leaves terminal and malformed metadata unchanged', () => {
    const terminalMetadata = { [key]: intent('same', { status: 'cancelled', nextCheckAtMs: null }) };
    const malformedMetadata = { [key]: { v: 'invalid' } };

    expect(cancelLatestUsageLimitRecoveryInMetadataAfterExplicitStop(terminalMetadata)).toEqual(terminalMetadata);
    expect(cancelLatestUsageLimitRecoveryInMetadataAfterExplicitStop(malformedMetadata)).toEqual(malformedMetadata);
  });
});

describe('settleUsageLimitRecoveryInMetadataAfterAccountSwitch', () => {
  const SWITCH_STARTED_AT_MS = 150;

  it.each(['armed', 'checking', 'waiting', 'exhausted'] as const)(
    'settles a %s recovery armed before the switch as cancelled',
    (status) => {
      const recovery = intent('same', { status, runtimeAuthRecoveryAttemptId: 'previous-account' });
      const settled = settleUsageLimitRecoveryInMetadataAfterAccountSwitch({ untouched: true, [key]: recovery }, SWITCH_STARTED_AT_MS);
      const expected = { ...recovery, status: 'cancelled', nextCheckAtMs: null };
      expect(settled).toEqual({
        metadata: { untouched: true, [key]: expected },
        settlement: { kind: 'settled', settled: expected },
      });
    },
  );

  it.each([
    { name: 'a recovery armed after the switch began', metadata: { [key]: intent('new', { status: 'exhausted' }) } },
    { name: 'a paused recovery', metadata: { [key]: intent('same', { status: 'paused' }) } },
    { name: 'a cancelled recovery', metadata: { [key]: intent('same', { status: 'cancelled' }) } },
    { name: 'no recovery', metadata: { untouched: true } },
    { name: 'a malformed recovery', metadata: { [key]: { status: 'waiting' } } },
  ])('leaves $name unchanged', ({ metadata }) => {
    const settled = settleUsageLimitRecoveryInMetadataAfterAccountSwitch(metadata, SWITCH_STARTED_AT_MS);
    expect(settled.metadata).toBe(metadata);
    expect(settled.settlement).toEqual({ kind: 'nothing_to_settle' });
  });
});
