import { describe, expect, it, vi } from 'vitest';

import {
  createClaudeRemotePromptSettlementTracker,
  readClaudeRemoteProviderPromptAcceptance,
} from './providerPromptAcceptance';

describe('readClaudeRemoteProviderPromptAcceptance', () => {
  it('preserves and dedupes Happier local ids by exact bytes', () => {
    expect(readClaudeRemoteProviderPromptAcceptance({
      message: 'hello',
      mode: {} as never,
      maxUserMessageSeq: 7,
      userMessageLocalIds: ['local-1', ' local-1\n', 'local-1', '   '],
    })).toEqual({
      maxUserMessageSeq: 7,
      userMessageLocalIds: ['local-1', ' local-1\n'],
    });
  });

  it('does not infer a running model from requested prompt settings', () => {
    expect(readClaudeRemoteProviderPromptAcceptance({
      message: 'new turn',
      mode: { model: 'claude-opus-4-6' } as never,
      userMessageLocalIds: ['new-turn-local'],
      pendingProviderAction: 'send',
    })).not.toHaveProperty('appliedModelId');
    expect(readClaudeRemoteProviderPromptAcceptance({
      message: 'steer',
      mode: { model: 'claude-opus-4-6' } as never,
      userMessageLocalIds: ['steer-local'],
      pendingProviderAction: 'steer',
    })).not.toHaveProperty('appliedModelId');
  });
});

describe('createClaudeRemotePromptSettlementTracker', () => {
  it('fences a blocked prompt after asynchronous qualification and before UUID submission', () => {
    const onHostPromptSubmitted = vi.fn();
    const tracker = createClaudeRemotePromptSettlementTracker({ onHostPromptSubmitted });
    let eligible = true;
    const prompt = {
      message: 'recovered', mode: { permissionMode: 'default' as const },
      userMessageLocalIds: ['original'], providerAcceptancePending: true, canSubmit: () => eligible,
    };
    tracker.track(prompt);
    eligible = false;
    expect(tracker.submit(prompt)).toBeNull();
    expect(onHostPromptSubmitted).not.toHaveBeenCalled();
  });

  it('keeps a later steer echo out of an earlier legacy result during read-ahead', () => {
    const onAccepted = vi.fn();
    const tracker = createClaudeRemotePromptSettlementTracker({ onAccepted });
    const [a, b] = ['A', 'B'].map(id => {
      const prompt = { message: id, mode: {} as never, userMessageLocalIds: [id] };
      tracker.track(prompt);
      return tracker.submit(prompt);
    });
    const earlier = { type: 'result', queued_turn_count: 0 };
    tracker.observeProviderMessage({ type: 'user', uuid: a });
    tracker.observeProviderMessage(earlier);
    tracker.observeProviderMessage({ type: 'user', uuid: b });
    expect(tracker.admitResult(earlier).retainForeground).toBe(true);
    const later = { type: 'result', user_message_uuid: b, queued_turn_count: 0 };
    tracker.observeProviderMessage(later);
    expect(tracker.admitResult(later).ownsForeground).toBe(true);
    expect(onAccepted.mock.calls.map(([prompt]) => prompt.userMessageLocalIds)).toEqual([['A'], ['B']]);
  });

  it('retains unanswered steers, tolerates truncated attribution, and fences the next submission from late results', () => {
    const tracker = createClaudeRemotePromptSettlementTracker({});
    const submit = (message: string) => {
      const prompt = { message, mode: {} as never };
      tracker.track(prompt);
      return tracker.submit(prompt);
    };
    // Claude's result list has at most 64 UUIDs; do not treat it as an exhaustive queue snapshot.
    const uuids = Array.from({ length: 65 }, (_, i) => submit(`steer ${i}`));
    expect(tracker.shouldRetainForegroundForResult({
      type: 'result', user_message_uuids: uuids.slice(1), queued_turn_count: 1,
    })).toBe(true);
    // The latest submitted prompt has an outcome. Preserve the existing empty-queue closeout
    // for older IDs omitted from that list, without claiming their delivery was acknowledged.
    expect(tracker.shouldRetainForegroundForResult({
      type: 'result', user_message_uuid: 'other-native-send', queued_turn_count: 0,
    })).toBe(false);
    const next = submit('next prompt');
    expect(tracker.shouldRetainForegroundForResult({
      type: 'result', user_message_uuid: uuids[64], queued_turn_count: 0,
    })).toBe(true);
    expect(tracker.shouldRetainForegroundForResult({
      type: 'result', user_message_uuid: next, queued_turn_count: 1,
    })).toBe(false);
    submit('older-native prompt');
    expect(tracker.shouldRetainForegroundForResult({ type: 'result', queued_turn_count: 0 })).toBe(false);
    const following = submit('following prompt');
    expect(tracker.shouldRetainForegroundForResult({
      type: 'result', user_message_uuid: following, queued_turn_count: 1,
    })).toBe(false);
  });

  it('admits a result as the foreground outcome unless it answers only earlier submissions', () => {
    const tracker = createClaudeRemotePromptSettlementTracker({});
    const submit = (message: string) => {
      const prompt = { message, mode: {} as never };
      tracker.track(prompt);
      return tracker.submit(prompt);
    };
    const a = submit('A');
    expect(tracker.admitResult({ type: 'result', user_message_uuid: a, queued_turn_count: 0 }))
      .toMatchObject({ replayed: false, forLatestPrompt: true, retainForeground: false, ownsForeground: true });
    // Nothing awaits a result now. A provider-injected turn (an id this runner never submitted)
    // keeps the legacy queue boundary: it is the foreground outcome.
    expect(tracker.admitResult({ type: 'result', user_message_uuid: 'provider-injected-turn', queued_turn_count: 0 }))
      .toMatchObject({ forLatestPrompt: false, retainForeground: false, ownsForeground: true });
    const b = submit('B');
    // B's own frame (e.g. a retryable auth error) consumes B's pending-result state...
    expect(tracker.admitResult({ type: 'result', user_message_uuid: b, queued_turn_count: 0 }))
      .toMatchObject({ forLatestPrompt: true, ownsForeground: true });
    // ...so retention can no longer tell: a late result for A is still earlier work, never B's outcome.
    expect(tracker.admitResult({ type: 'result', user_message_uuid: a, queued_turn_count: 0 }))
      .toMatchObject({ forLatestPrompt: false, retainForeground: false, ownsForeground: false });
    // B's own later result still owns the foreground.
    expect(tracker.admitResult({ type: 'result', user_message_uuid: b, queued_turn_count: 0 }))
      .toMatchObject({ forLatestPrompt: true, ownsForeground: true });
    // A merged turn naming both earlier and latest prompts is the latest prompt's outcome.
    const c = submit('C');
    expect(tracker.admitResult({ type: 'result', user_message_uuids: [b, c], queued_turn_count: 0 }))
      .toMatchObject({ forLatestPrompt: true, ownsForeground: true });
    // Unattributed (older native producer) results keep the legacy boundary.
    expect(tracker.admitResult({ type: 'result', queued_turn_count: 0 })).toMatchObject({ ownsForeground: true });
    // A replayed result is decided without touching settlement state.
    expect(tracker.admitResult({ type: 'result', user_message_uuid: c, isReplay: true }))
      .toMatchObject({ replayed: true, ownsForeground: false });
  });

  it('acknowledges only submitted UUIDs consumed by a result, without confusing idle or backlog with delivery', () => {
    const onAccepted = vi.fn();
    const onTransportFailure = vi.fn();
    const tracker = createClaudeRemotePromptSettlementTracker({ onAccepted, onTransportFailure });
    const prompts = ['first', 'second', 'unanswered'].map((id) => ({
      message: id, mode: {} as never, userMessageLocalIds: [id],
    }));
    const uuids = prompts.map((prompt) => {
      tracker.track(prompt);
      return tracker.submit(prompt);
    });
    expect(tracker.observeProviderMessage({ type: 'system', subtype: 'session_state_changed', state: 'idle' })).toBe(false);
    expect(tracker.observeProviderMessage({ type: 'result', user_message_uuid: 'foreign' })).toBe(false);
    expect(tracker.observeProviderMessage({ type: 'result', parent_tool_use_id: 'child', user_message_uuid: uuids[0] })).toBe(false);
    expect(onAccepted).not.toHaveBeenCalled();
    const result = { type: 'result', user_message_uuids: ['foreign', uuids[0], uuids[1]], queued_turn_count: 1 };
    expect(tracker.observeProviderMessage(result)).toBe(false);
    expect(tracker.observeProviderMessage(result)).toBe(false);
    tracker.settleUnresolved();
    expect(onAccepted.mock.calls.map(([accepted]) => accepted.userMessageLocalIds)).toEqual([['first'], ['second']]);
    expect(onTransportFailure).toHaveBeenCalledExactlyOnceWith({
      kind: 'effect_may_have_occurred', maxUserMessageSeq: null, userMessageLocalIds: ['unanswered'],
    });
  });

  it('accepts only the exact main-chain acknowledgment and leaves an unacknowledged send ambiguous', () => {
    const onAccepted = vi.fn();
    const onTransportFailure = vi.fn();
    const tracker = createClaudeRemotePromptSettlementTracker({ onAccepted, onTransportFailure });
    const first = { message: 'same text', mode: { permissionMode: 'default' as const }, userMessageLocalIds: ['first'] };
    const second = { message: 'same text', mode: { permissionMode: 'default' as const }, userMessageLocalIds: ['second'] };
    tracker.track(first);
    tracker.track(second);
    const firstUuid = tracker.submit(first);
    const secondUuid = tracker.submit(second);
    const echo = { type: 'user', uuid: firstUuid, parent_tool_use_id: null };
    expect(tracker.observeProviderMessage({ ...echo, uuid: 'historical' })).toBe(false);
    expect(tracker.observeProviderMessage({ ...echo, type: 'assistant' })).toBe(false);
    expect(tracker.observeProviderMessage({ ...echo, isSynthetic: true })).toBe(false);
    expect(tracker.observeProviderMessage({ ...echo, parent_tool_use_id: 'child' })).toBe(false);
    expect(onAccepted).not.toHaveBeenCalled();
    expect(tracker.observeProviderMessage({ ...echo, uuid: secondUuid })).toBe(true);
    expect(tracker.observeProviderMessage({ ...echo, uuid: secondUuid })).toBe(false);
    tracker.settleUnresolved();
    expect(onAccepted).toHaveBeenCalledExactlyOnceWith({ maxUserMessageSeq: null, userMessageLocalIds: ['second'] });
    expect(onTransportFailure).toHaveBeenCalledExactlyOnceWith({
      kind: 'effect_may_have_occurred', maxUserMessageSeq: null, userMessageLocalIds: ['first'],
    });
  });

  it('rejects every claimed prompt that never reached the provider API boundary', () => {
    const onAccepted = vi.fn();
    const onTransportFailure = vi.fn();
    const tracker = createClaudeRemotePromptSettlementTracker({
      onAccepted,
      onTransportFailure,
    });
    const first = {
      message: 'preflight failure',
      mode: {} as never,
      userMessageLocalIds: ['preflight-local'],
    };
    const second = {
      message: 'another preflight failure',
      mode: {} as never,
      userMessageLocalIds: ['attempted-local'],
    };

    tracker.track(first);
    tracker.track(second);
    tracker.settleUnresolved();

    expect(onAccepted).not.toHaveBeenCalled();
    expect(onTransportFailure.mock.calls.map(([outcome]) => outcome)).toEqual([
      {
        kind: 'rejected_before_effect',
        maxUserMessageSeq: null,
        userMessageLocalIds: ['preflight-local'],
      },
      {
        kind: 'rejected_before_effect',
        maxUserMessageSeq: null,
        userMessageLocalIds: ['attempted-local'],
      },
    ]);
  });

  it('publishes one terminal outcome per tracked prompt', () => {
    const onAccepted = vi.fn();
    const onTransportFailure = vi.fn();
    const tracker = createClaudeRemotePromptSettlementTracker({
      onAccepted,
      onTransportFailure,
    });
    const prompt = {
      message: 'hello',
      mode: {} as never,
      maxUserMessageSeq: 8,
      userMessageLocalIds: ['local-8'],
    };

    tracker.track(prompt);
    tracker.accept(prompt);
    tracker.rejectBeforeEffect(prompt);
    tracker.settleUnresolved();

    expect(onAccepted).toHaveBeenCalledExactlyOnceWith({
      maxUserMessageSeq: 8,
      userMessageLocalIds: ['local-8'],
    });
    expect(onTransportFailure).not.toHaveBeenCalled();
  });
});
