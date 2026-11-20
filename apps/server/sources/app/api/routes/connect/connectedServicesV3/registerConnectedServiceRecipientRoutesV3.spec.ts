import fastify from 'fastify';
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Fastify } from '../../../types';
import { enableAuthentication } from '../../../utils/enableAuthentication';
import { eventRouter } from '@/app/events/eventRouter';
import { registerConnectedServiceRecipientRoutesV3 } from './registerConnectedServiceRecipientRoutesV3';

// Real authentication decorator, token verifier and eligibility storage are external boundaries.
vi.mock('@/app/auth/auth', () => ({ auth: { verifyToken: async (token: string) => token === 'account-a-token' ? { userId: 'account-a' } : null } }));
vi.mock('@/app/auth/enforceLoginEligibility', () => ({ enforceLoginEligibility: async () => ({ ok: true }) }));
vi.mock('@/app/monitoring/metrics2', () => ({ socketEmissionPayloadBytesHistogram: { observe: vi.fn() }, socketEmissionsCounter: { inc: vi.fn() } }));

describe('authenticated connected-service recipient reader', () => {
    afterEach(() => eventRouter.clearIo());
    async function app() {
        const app = fastify().withTypeProvider<import('fastify-type-provider-zod').ZodTypeProvider>() as Fastify;
        app.setValidatorCompiler(validatorCompiler);
        app.setSerializerCompiler(serializerCompiler);
        enableAuthentication(app);
        registerConnectedServiceRecipientRoutesV3(app);
        await app.ready();
        return app;
    }
    it('rejects missing and invalid credentials before adapter access', async () => {
        const server = await app();
        try {
            for (const headers of [{}, { authorization: 'Bearer invalid' }]) {
                const res = await server.inject({ method: 'GET', url: '/v3/connect/recipients', headers });
                expect(res.statusCode).toBe(401);
            }
        } finally { await server.close(); }
    });
    it('derives scope from the verified principal, never the query account', async () => {
        const rooms: unknown[] = [];
        eventRouter.setIo({ in: (room: unknown) => { rooms.push(room); return { fetchSockets: async () => [
            { id: 'machine-socket', data: { userId: 'account-a', clientType: 'machine-scoped', machineId: 'machine-a' } },
            { id: 'ui-socket', data: { userId: 'account-a', clientType: 'user-scoped' } },
        ] }; } } as never);
        const server = await app();
        try {
            const res = await server.inject({ method: 'GET', url: '/v3/connect/recipients?accountId=account-b', headers: { authorization: 'Bearer account-a-token' } });
            expect(res.statusCode).toBe(200);
            expect(rooms).toEqual([['user-scoped:account-a', 'user-machines:account-a']]);
            expect(res.json()).toMatchObject({ v: 1, accountId: 'account-a', coverage: 'adapter-snapshot', temporalScope: 'point-in-time-not-a-fence', recipients: [
                { socketId: 'machine-socket', clientType: 'machine-scoped', machineId: 'machine-a' },
                { socketId: 'ui-socket', clientType: 'user-scoped', machineId: null },
            ] });
        } finally { await server.close(); }
    });
    it.each(['adapter', 'wrong-account', 'malformed'] as const)('reports unknown rather than empty on %s failure', async (kind) => {
        eventRouter.setIo({ in: () => ({ fetchSockets: async () => {
            if (kind === 'adapter') throw new Error('adapter unavailable');
            return [{ id: kind === 'malformed' ? '' : 's', data: { userId: kind === 'wrong-account' ? 'account-b' : 'account-a', clientType: 'machine-scoped', machineId: 'm' } }];
        } }) } as never);
        const server = await app();
        try {
            const res = await server.inject({ method: 'GET', url: '/v3/connect/recipients', headers: { authorization: 'Bearer account-a-token' } });
            expect(res.statusCode).toBe(503);
            expect(res.json()).toEqual({ error: 'connected_service_recipients_unknown' });
        } finally { await server.close(); }
    });
});
