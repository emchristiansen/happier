import { describe, expect, it } from 'vitest';
import { renderSessionMessageProvenanceContextV1 } from '@happier-dev/protocol';

import {
  formatPendingQueueSentAt,
  renderPendingQueueBatchEnvelope,
  renderPendingQueueLateDeliveryLine,
  withPendingQueueLateDeliveryLine,
} from './pendingQueueBatchEnvelope';
import { PENDING_QUEUE_LATE_DELIVERY_AFTER_MS } from './pendingQueueBatchConstants';

const SENT_AT_MS = Date.UTC(2026, 11, 9, 18, 30, 0);
const provenance = { happierProvenanceV1: { v: 1, kind: 'happierSession', sourceSessionId: 'sender-session', via: 'mcp' } };

describe('renderPendingQueueBatchEnvelope', () => {
  it('keeps a batch of one as the message text, unchanged', () => {
    expect(renderPendingQueueBatchEnvelope([
      { text: 'only message\nsecond line', localId: 'local-0', sentAtMs: SENT_AT_MS, meta: provenance },
    ])).toBe('only message\nsecond line');
  });

  it('gives each message of a larger batch a header with position, count, localId, send time and sender', () => {
    const text = renderPendingQueueBatchEnvelope([
      { text: 'first', localId: 'local-0', sentAtMs: SENT_AT_MS, meta: undefined },
      { text: 'second', localId: 'local-1', sentAtMs: null, meta: provenance },
    ]);
    expect(text).toBe([
      '<happier_queued_messages count="2">',
      'These 2 messages were queued for you and are delivered together, oldest first. Each is a separate message; answer each one.',
      '<happier_queued_message index="0" count="2" local_id="local-0" sent_at="2026-12-09T18:30:00.000Z">',
      'first',
      '</happier_queued_message>',
      '<happier_queued_message index="1" count="2" local_id="local-1" source_session_id="sender-session">',
      renderSessionMessageProvenanceContextV1(provenance, 'second'),
      '</happier_queued_message>',
      '</happier_queued_messages>',
    ].join('\n'));
  });

  it('encodes header values so they cannot close a tag', () => {
    const text = renderPendingQueueBatchEnvelope([
      { text: 'a', localId: 'x"><b', sentAtMs: null, meta: undefined },
      { text: 'b', localId: 'local-1', sentAtMs: null, meta: undefined },
    ]);
    expect(text).toContain('local_id="x\\"\\u003e\\u003cb"');
  });

  it('refuses an empty batch', () => {
    expect(() => renderPendingQueueBatchEnvelope([])).toThrow();
  });
});

describe('late-delivery line', () => {
  const late = SENT_AT_MS + 47 * 60_000;

  it('formats a send time as local wall-clock time with its zone', () => {
    expect(formatPendingQueueSentAt(SENT_AT_MS, 'America/Los_Angeles')).toBe('2026-12-09 10:30 PST');
  });

  it('names the send time and lateness, and tells the recipient what to do', () => {
    expect(renderPendingQueueLateDeliveryLine(SENT_AT_MS, late, 'America/Los_Angeles')).toBe(
      'Sent 2026-12-09 10:30 PST, delivered 47 min late. '
      + 'You are running behind: push back on senders, batch your replies, and detach long tool calls or use subagents.',
    );
    expect(renderPendingQueueLateDeliveryLine(SENT_AT_MS, SENT_AT_MS + 221 * 60_000, 'UTC'))
      .toContain('delivered 3 h 41 min late');
  });

  it('adds the line past three minutes, Eric\'s limit', () => {
    expect(PENDING_QUEUE_LATE_DELIVERY_AFTER_MS).toBe(3 * 60_000);
    expect(renderPendingQueueLateDeliveryLine(SENT_AT_MS, SENT_AT_MS + 4 * 60_000, 'UTC'))
      .toContain('delivered 4 min late');
  });

  it('adds nothing at or under the threshold, or without a send time', () => {
    expect(renderPendingQueueLateDeliveryLine(SENT_AT_MS, SENT_AT_MS + PENDING_QUEUE_LATE_DELIVERY_AFTER_MS)).toBeNull();
    expect(renderPendingQueueLateDeliveryLine(null, late)).toBeNull();
  });

  it('puts the line and a blank line ahead of a late message, and leaves others unchanged', () => {
    const line = renderPendingQueueLateDeliveryLine(SENT_AT_MS, late)!;
    expect(withPendingQueueLateDeliveryLine('late text', SENT_AT_MS, late)).toBe(`${line}\n\nlate text`);
    expect(withPendingQueueLateDeliveryLine('on time', SENT_AT_MS, SENT_AT_MS + 60_000)).toBe('on time');
    expect(withPendingQueueLateDeliveryLine('no send time', null, late)).toBe('no send time');
    expect(withPendingQueueLateDeliveryLine('no claim time', SENT_AT_MS, null)).toBe('no claim time');
  });

  it('leaves a slash command in command position', () => {
    expect(withPendingQueueLateDeliveryLine(' /compact', SENT_AT_MS, late)).toBe(' /compact');
  });
});
