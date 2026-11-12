import { describe, expect, it } from 'vitest';

import { SessionPendingInputListResultV1Schema } from './sessionPendingInputListV1.js';

function resultWithStatus(deliveryStatus: unknown) {
  return {
    sessionId: 's1',
    rows: [{
      localId: 'local-1',
      position: 1,
      createdAt: 1,
      updatedAt: 2,
      status: 'queued',
      deliveryState: null,
      deliveryBlockedReason: null,
      deliveryStatus,
      messageRole: 'user',
      requestedAction: null,
      requestedActionMalformed: false,
      body: { status: 'decoded', encoding: 'encrypted', value: null },
    }],
  };
}

describe('SessionPendingInputListResultV1Schema', () => {
  it.each([
    [{ status: 'blocked', reason: 12 }, { status: 'blocked', reason: 'unknown' }],
    [{ status: 'delivering', detail: 'not-a-detail' }, { status: 'delivering' }],
    [{ status: 'blocked', reason: 'delivery_outcome_uncertain' }, { status: 'blocked', reason: 'delivery_outcome_uncertain' }],
    [{ status: 'delivering', detail: 'awaiting_acceptance' }, { status: 'delivering', detail: 'awaiting_acceptance' }],
    [{ status: 'discarded', reason: null }, { status: 'discarded', reason: null }],
    [{ status: 'queued' }, { status: 'queued' }],
  ])('returns the canonical delivery status for %j', (input, canonical) => {
    const parsed = SessionPendingInputListResultV1Schema.parse(resultWithStatus(input));
    expect(parsed.rows[0]!.deliveryStatus).toEqual(canonical);
  });

  it('rejects a delivery status the canonical parser cannot read', () => {
    expect(SessionPendingInputListResultV1Schema.safeParse(resultWithStatus({ status: 'claimed' })).success).toBe(false);
  });
});
