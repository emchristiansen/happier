import { lazySchema, ConnectedServiceIdSchema } from '@happier-dev/protocol';
import { z } from 'zod';

const identifier = lazySchema(() => z.string().trim().min(1));
export const SessionSwitchAccountRequestSchema = lazySchema(() => z.object({
  sessionId: identifier,
  serviceId: ConnectedServiceIdSchema,
  // A session is only ever bound to its provider's account pool, never to a single account
  // (Eric, 2026-12-08), so the only target is a pool.
  target: z.object({ selection: z.literal('group'), groupId: identifier }).strict(),
}).strict());
export type SessionSwitchAccountRequest = z.infer<typeof SessionSwitchAccountRequestSchema>;

export const SessionSwitchAccountResultSchema = lazySchema(() => z.union([
  z.object({ ok: z.literal(true), profileId: identifier }),
  z.object({ ok: z.literal(true), profileId: z.null(), groupId: identifier }),
  z.object({ ok: z.literal(false), errorCode: identifier }),
]));
