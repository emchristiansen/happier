import {
  readSessionMessageProvenanceV1,
  renderSessionMessageProvenanceContextV1,
} from '@happier-dev/protocol';

import { PENDING_QUEUE_LATE_DELIVERY_AFTER_MS } from './pendingQueueBatchConstants';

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

/** A send time as the reader's local wall clock, for example `2026-12-09 09:12 PST`. */
export function formatPendingQueueSentAt(sentAtMs: number, timeZone?: string): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    timeZoneName: 'short',
    ...(timeZone ? { timeZone } : {}),
  }).formatToParts(new Date(sentAtMs));
  const part = (type: Intl.DateTimeFormatPartTypes): string => parts.find((entry) => entry.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')} ${part('hour')}:${part('minute')} ${part('timeZoneName')}`;
}

function formatLateness(lateMs: number): string {
  const totalMinutes = Math.floor(lateMs / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours} h ${minutes} min` : `${minutes} min`;
}

/**
 * The line a message carries when it reaches the provider more than
 * `PENDING_QUEUE_LATE_DELIVERY_AFTER_MS` after it was sent, or null when it is on time or its
 * send time is unknown.
 */
export function renderPendingQueueLateDeliveryLine(
  sentAtMs: number | null,
  deliveredAtMs: number,
  timeZone?: string,
): string | null {
  if (sentAtMs === null) return null;
  const lateMs = deliveredAtMs - sentAtMs;
  if (lateMs <= PENDING_QUEUE_LATE_DELIVERY_AFTER_MS) return null;
  return `Sent ${formatPendingQueueSentAt(sentAtMs, timeZone)}, delivered ${formatLateness(lateMs)} late. `
    + 'You are running behind: push back on senders, batch your replies, and detach long tool calls or use subagents.';
}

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
 * A message delivered late (`renderPendingQueueLateDeliveryLine`) carries the late line first:
 * ahead of its text when alone, right after its header in a batch.
 */
export function renderPendingQueueBatchEnvelope(
  entries: readonly PendingQueueBatchEnvelopeEntry[],
  deliveredAtMs: number,
  timeZone?: string,
): string {
  if (entries.length === 0) throw new Error('renderPendingQueueBatchEnvelope: empty batch');
  const lateLine = (entry: PendingQueueBatchEnvelopeEntry) =>
    renderPendingQueueLateDeliveryLine(entry.sentAtMs, deliveredAtMs, timeZone);
  if (entries.length === 1) {
    const late = lateLine(entries[0]);
    return late ? `${late}\n\n${entries[0].text}` : entries[0].text;
  }
  const count = entries.length;
  const blocks = entries.map((entry, index) => [
    renderEntryHeader(entry, index, count),
    ...[lateLine(entry)].filter((line): line is string => line !== null),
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
