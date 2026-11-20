import Fastify from 'fastify';
import { describe, it, expect, vi } from 'vitest';
import { io as client } from 'socket.io-client';
import { validatorCompiler, serializerCompiler } from 'fastify-type-provider-zod';
import { startSocket } from './socket';
import { enableAuthentication } from './utils/enableAuthentication';
import { registerConnectedServiceRecipientRoutesV3 } from './routes/connect/connectedServicesV3/registerConnectedServiceRecipientRoutesV3';
import { eventRouter } from '@/app/events/eventRouter';
const state = vi.hoisted(() => ({ closers: [] as Array<() => Promise<void>> }));
vi.mock('@/app/auth/auth', () => ({ auth: { verifyToken: async (t: string) => t === 'a-token' ? { userId: 'a' } : t === 'b-token' ? { userId: 'b' } : null } }));
vi.mock('@/app/auth/enforceLoginEligibility', () => ({ enforceLoginEligibility: async () => ({ ok: true }) }));
vi.mock('@/storage/db', () => ({ db: { machine: { findFirst: async ({where}: any) => where.accountId === 'a' && where.id === 'm' ? { id: 'm', revokedAt: null, replacedByMachineId: null } : null, findMany: async () => [] } } }));
vi.mock('@/storage/redis/redis', () => ({ getRedisClient: () => { throw new Error('external redis forbidden'); } }));
vi.mock('@/utils/process/shutdown', () => ({ onShutdown: (_name: string, cb: () => Promise<void>) => state.closers.push(cb) }));
vi.mock('@/app/monitoring/metrics2', () => ({ incrementWebSocketConnection: () => {}, decrementWebSocketConnection: () => {}, websocketEventsCounter: { inc: () => {} }, socketEmissionPayloadBytesHistogram: { observe: () => {} }, socketEmissionsCounter: { inc: () => {} } }));
describe('reviewer actual socket producer to authenticated recipient route', () => {
  it('includes a default user alongside an explicit machine while preserving principal isolation', async () => {
    process.env.SOCKET_ADAPTER = 'memory';
    const app: any = Fastify({ logger: false });
    app.setValidatorCompiler(validatorCompiler); app.setSerializerCompiler(serializerCompiler);
    enableAuthentication(app); registerConnectedServiceRecipientRoutesV3(app); startSocket(app);
    await app.listen({ port: 0, host: '127.0.0.1' });
    const port = (app.server.address() as any).port;
    const sockets: ReturnType<typeof client>[] = [];
    async function connect(auth: object) {
      const socket = client(`http://127.0.0.1:${port}`, { path: '/v1/updates', transports: ['websocket'], reconnection: false, autoConnect: false, auth });
      sockets.push(socket);
      await new Promise<void>((resolve, reject) => { socket.once('connect', resolve); socket.once('connect_error', reject); socket.connect(); });
      return socket;
    }
    const read = () => app.inject({ method: 'GET', url: '/v3/connect/recipients?accountId=b', headers: { authorization: 'Bearer a-token' } });
    try {
      const user = await connect({ token: 'a-token', clientType: 'user-scoped' });
      const machine = await connect({ token: 'a-token', clientType: 'machine-scoped', machineId: 'm' });
      await connect({ token: 'b-token', clientType: 'user-scoped' });
      const explicit = await read();
      expect(explicit.statusCode).toBe(200);
      expect(explicit.json().recipients.map((r: any) => r.socketId).sort()).toEqual([user.id, machine.id].sort());
      const defaultUser = await connect({ token: 'a-token' });
      const defaultResponse = await read();
      expect(defaultUser.connected).toBe(true);
      // The independent contract expects the accepted default user to be discoverable.
      expect(defaultResponse.statusCode).toBe(200);
      expect(defaultResponse.json().recipients.map((r: any) => r.socketId).sort()).toEqual([user.id, machine.id, defaultUser.id].sort());
    } finally {
      for (const s of sockets) s.close();
      for (const close of state.closers) await close();
      await app.close(); eventRouter.clearIo();
    }
  });
});
