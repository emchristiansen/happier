import { z } from 'zod';

import { lazySchema } from '../lazySchema.js';
import { parsePendingDeliveryStatusV1, type PendingDeliveryStatusV1 } from '../sessionMessages/pendingDeliveryStatusV1.js';
import { PendingRequestedActionV1Schema } from '../sessionMessages/pendingRequestedActionV1.js';
import { SessionMessageRoleSchema } from '../sessionMessages/sessionMessageRole.js';
import { SessionPendingInputRowSnapshotV1Schema } from './sessionPendingInputMarkHandledV1.js';

export const SessionPendingInputListRequestV1Schema = lazySchema(() => z
  .object({
    sessionId: z.string().trim().min(1),
  })
  .strict());
export type SessionPendingInputListRequestV1 = z.infer<typeof SessionPendingInputListRequestV1Schema>;

/**
 * A pending row's stored body as this client could read it. An encrypted body this client cannot
 * open, or a body that is not a stored session message envelope, is reported rather than dropped.
 */
export const SessionPendingInputBodyV1Schema = lazySchema(() => z.discriminatedUnion('status', [
  z.object({
    status: z.literal('decoded'),
    encoding: z.enum(['encrypted', 'plain']),
    value: z.unknown(),
  }).strict(),
  z.object({
    status: z.literal('undecryptable'),
    reason: z.enum(['invalid_content', 'decrypt_failed']),
  }).strict(),
]));
export type SessionPendingInputBodyV1 = z.infer<typeof SessionPendingInputBodyV1Schema>;

/** One pending row as the server's pending list reported it, with its body read by this client. */
export const SessionPendingInputListedRowV1Schema = lazySchema(() => SessionPendingInputRowSnapshotV1Schema
  .extend({
    createdAt: z.number().int().nullable(),
    updatedAt: z.number().int().nullable(),
    /** The server's typed delivery status, returned as the shared pending-status parser's canonical value. */
    deliveryStatus: z.unknown().transform((value, ctx): PendingDeliveryStatusV1 => {
      const status = parsePendingDeliveryStatusV1(value);
      if (status === null) {
        ctx.addIssue({ code: 'custom', message: 'Unreadable pending delivery status' });
        return z.NEVER;
      }
      return status;
    }),
    messageRole: SessionMessageRoleSchema.nullable(),
    requestedAction: PendingRequestedActionV1Schema.nullable(),
    requestedActionMalformed: z.boolean(),
    body: SessionPendingInputBodyV1Schema,
  })
  .strict());
export type SessionPendingInputListedRowV1 = z.infer<typeof SessionPendingInputListedRowV1Schema>;

/** The read-only listing. It never claims, materializes, marks, discards or steers a row. */
export const SessionPendingInputListResultV1Schema = lazySchema(() => z
  .object({
    sessionId: z.string().min(1),
    rows: z.array(SessionPendingInputListedRowV1Schema),
  })
  .strict());
export type SessionPendingInputListResultV1 = z.infer<typeof SessionPendingInputListResultV1Schema>;
