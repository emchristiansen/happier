import { describe, expect, it } from 'vitest';
import { renderSessionMessageProvenanceContextV1 } from '@happier-dev/protocol';

import { renderPendingQueueBatchEnvelope } from './pendingQueueBatchEnvelope';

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
