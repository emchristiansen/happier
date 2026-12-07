import { ConnectedServiceIdSchema } from '@happier-dev/protocol';
import { z } from 'zod';

const identifier = z.string().trim().min(1);
export const SessionSwitchAccountRequestSchema = z.object({
  sessionId: identifier,
  serviceId: ConnectedServiceIdSchema,
  target: z.discriminatedUnion('selection', [
    z.object({ selection: z.literal('profile'), profileId: identifier }).strict(),
    z.object({ selection: z.literal('group'), groupId: identifier }).strict(),
  ]),
}).strict();
export type SessionSwitchAccountRequest = z.infer<typeof SessionSwitchAccountRequestSchema>;

export const SessionSwitchAccountResultSchema = z.discriminatedUnion('ok', [
  z.object({ ok: z.literal(true), profileId: identifier }),
  z.object({ ok: z.literal(false), errorCode: identifier }),
]);
