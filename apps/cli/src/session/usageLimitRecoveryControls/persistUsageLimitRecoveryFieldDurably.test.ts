import { describe, expect, it } from 'vitest';

import {
  cancelLatestUsageLimitRecoveryInMetadataAfterExplicitStop,
  mergeUsageLimitRecoveryFieldIntoMetadata,
  readPreSwitchUsageLimitRecovery,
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
  // The recovery read before the switch began: fingerprint 'same', armed at 100.
  const preSwitch = readPreSwitchUsageLimitRecovery({ [key]: intent('same', { runtimeAuthRecoveryAttemptId: 'previous-account' }) });
  const preSwitchIdentity = preSwitch.kind === 'present' ? preSwitch.identity : null;

  it('reads the identity of the recovery present before the switch', () => {
    expect(preSwitch).toEqual({ kind: 'present', identity: { issueFingerprint: 'same', armedAtMs: 100,
      runtimeAuthRecoveryAttemptId: 'previous-account' } });
    expect(readPreSwitchUsageLimitRecovery({ untouched: true })).toEqual({ kind: 'none' });
  });

  it.each(['armed', 'checking', 'waiting', 'exhausted'] as const)(
    'settles the pre-switch recovery in status %s as cancelled',
    (status) => {
      const recovery = intent('same', { status, runtimeAuthRecoveryAttemptId: 'previous-account' });
      const settled = settleUsageLimitRecoveryInMetadataAfterAccountSwitch({ untouched: true, [key]: recovery }, preSwitchIdentity!);
      const expected = { ...recovery, status: 'cancelled', nextCheckAtMs: null };
      expect(settled).toEqual({
        metadata: { untouched: true, [key]: expected },
        settlement: { kind: 'settled', settled: expected },
      });
    },
  );

  it.each([
    { name: 'a recovery armed later', metadata: { [key]: intent('new', { status: 'exhausted' }) } },
    // Armed in the same millisecond as the pre-switch recovery, but a different recovery.
    { name: 'a same-timestamp replacement with another fingerprint',
      metadata: { [key]: intent('other', { armedAtMs: 100, runtimeAuthRecoveryAttemptId: 'previous-account' }) } },
    { name: 'a same-timestamp replacement with another attempt',
      metadata: { [key]: intent('same', { runtimeAuthRecoveryAttemptId: 'new-account' }) } },
    { name: 'a paused recovery', metadata: { [key]: intent('same', { status: 'paused', runtimeAuthRecoveryAttemptId: 'previous-account' }) } },
    { name: 'a cancelled recovery', metadata: { [key]: intent('same', { status: 'cancelled', runtimeAuthRecoveryAttemptId: 'previous-account' }) } },
    { name: 'no recovery', metadata: { untouched: true } },
    { name: 'a malformed recovery', metadata: { [key]: { status: 'waiting' } } },
  ])('leaves $name unchanged', ({ metadata }) => {
    const settled = settleUsageLimitRecoveryInMetadataAfterAccountSwitch(metadata, preSwitchIdentity!);
    expect(settled.metadata).toBe(metadata);
    expect(settled.settlement).toEqual({ kind: 'nothing_to_settle' });
  });
});
