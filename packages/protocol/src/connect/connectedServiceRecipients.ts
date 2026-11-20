import { z } from 'zod';

const identity = z.string().min(1).refine(value => value.trim() === value);
export const ConnectedServiceRecipientV1Schema = z.discriminatedUnion('clientType', [
  z.object({ socketId: identity, clientType: z.literal('machine-scoped'), machineId: identity }),
  z.object({ socketId: identity, clientType: z.literal('user-scoped'), machineId: identity.nullable() }),
]);
/** Adapter discovery is point-in-time, not a census of offline consumers or an atomic fence. */
export const ConnectedServiceRecipientSnapshotV1Schema = z.object({
  v: z.literal(1),
  accountId: identity,
  observedAt: z.number().int().nonnegative(),
  coverage: z.literal('adapter-snapshot'),
  temporalScope: z.literal('point-in-time-not-a-fence'),
  recipients: z.array(ConnectedServiceRecipientV1Schema),
}).superRefine((snapshot, ctx) => {
  if (new Set(snapshot.recipients.map(recipient => recipient.socketId)).size !== snapshot.recipients.length) {
    ctx.addIssue({ code: 'custom', message: 'Duplicate socket identity' });
  }
});
export type ConnectedServiceRecipientSnapshotV1 = z.infer<typeof ConnectedServiceRecipientSnapshotV1Schema>;
