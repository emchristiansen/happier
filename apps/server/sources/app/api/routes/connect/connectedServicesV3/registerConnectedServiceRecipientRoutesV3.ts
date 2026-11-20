import { z } from 'zod';
import { ConnectedServiceRecipientSnapshotV1Schema } from '@happier-dev/protocol';
import type { Fastify } from '../../../types';
import { eventRouter } from '@/app/events/eventRouter';

export function registerConnectedServiceRecipientRoutesV3(app: Fastify): void {
    app.get('/v3/connect/recipients', {
        preHandler: app.authenticate,
        schema: { response: {
            200: ConnectedServiceRecipientSnapshotV1Schema,
            503: z.object({ error: z.literal('connected_service_recipients_unknown') }),
        } },
    }, async (request, reply) => {
        try {
            // Scope comes exclusively from the authenticated principal. No account parameter.
            const snapshot = ConnectedServiceRecipientSnapshotV1Schema.parse({
                v: 1,
                accountId: request.userId,
                observedAt: Date.now(),
                coverage: 'adapter-snapshot',
                temporalScope: 'point-in-time-not-a-fence',
                recipients: await eventRouter.getConnectedServiceRecipients(request.userId),
            });
            return snapshot;
        } catch {
            // Missing adapter, partial discovery or invalid identities cannot establish emptiness.
            return reply.code(503).send({ error: 'connected_service_recipients_unknown' });
        }
    });
}
