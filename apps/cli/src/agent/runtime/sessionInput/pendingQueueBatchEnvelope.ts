import {
  readSessionMessageProvenanceV1,
  renderSessionMessageProvenanceContextV1,
} from '@happier-dev/protocol';

/**
 * One claimed Pending row inside a batch, as the envelope renders it.
 * `meta` is the row's own message metadata; its provenance, when present, names the sender.
 */
export type PendingQueueBatchEnvelopeEntry = Readonly<{
  text: string;
  localId: string;
  /** The row's server creation time (ms since epoch), when the transport supplied one. */
  sentAtMs: number | null;
  meta: unknown;
}>;

function encodeAttributeValue(value: string): string {
  // A JSON string with angle brackets escaped: values are data and cannot close a tag.
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
}

function renderEntryHeader(entry: PendingQueueBatchEnvelopeEntry, index: number, count: number): string {
  const provenance = readSessionMessageProvenanceV1(entry.meta);
  const attributes = [
    `index="${index}"`,
    `count="${count}"`,
    `local_id=${encodeAttributeValue(entry.localId)}`,
    ...(entry.sentAtMs === null ? [] : [`sent_at=${encodeAttributeValue(new Date(entry.sentAtMs).toISOString())}`]),
    ...(provenance ? [`source_session_id=${encodeAttributeValue(provenance.sourceSessionId)}`] : []),
  ];
  return `<happier_queued_message ${attributes.join(' ')}>`;
}

function renderEntryBody(entry: PendingQueueBatchEnvelopeEntry): string {
  // A message from another session keeps its own sender context block, exactly as the prompt
  // finalizer renders it for a single message; the batch's finalizer metadata carries none.
  return renderSessionMessageProvenanceContextV1(entry.meta, entry.text) ?? entry.text;
}

/**
 * Render claimed Pending rows as the text of one provider input.
 *
 * A batch of one is the message's own text, unchanged, so a single delivery reads exactly as it
 * did before batching. A larger batch says that it holds several queued messages, then gives
 * each one a header (its position counted from 0, the count, its localId, its send time and its
 * sender when provenance names one) followed by its text.
 */
export function renderPendingQueueBatchEnvelope(entries: readonly PendingQueueBatchEnvelopeEntry[]): string {
  if (entries.length === 0) throw new Error('renderPendingQueueBatchEnvelope: empty batch');
  if (entries.length === 1) return entries[0].text;
  const count = entries.length;
  const blocks = entries.map((entry, index) => [
    renderEntryHeader(entry, index, count),
    renderEntryBody(entry),
    '</happier_queued_message>',
  ].join('\n'));
  return [
    `<happier_queued_messages count="${count}">`,
    `These ${count} messages were queued for you and are delivered together, oldest first. Each is a separate message; answer each one.`,
    ...blocks,
    '</happier_queued_messages>',
  ].join('\n');
}
