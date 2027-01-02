import { afterEach, describe, expect, it, vi } from 'vitest';

import type { Machine } from '@/api/types';

import { ApiMachineClient } from './apiMachine';

// Wire name shared with the relay server's machine-scoped socket handler.
const MACHINE_SESSION_RUNNER_EXITED_EVENT = 'machine-session-runner-exited';

function createClient(socket: unknown): ApiMachineClient {
    const machine: Machine = {
        id: 'machine-runner-exit',
        encryptionKey: new Uint8Array(32).fill(7),
        encryptionVariant: 'legacy',
        metadata: null,
        metadataVersion: 0,
        daemonState: null,
        daemonStateVersion: 0,
    };
    const client = new ApiMachineClient('token', machine);
    Reflect.set(client, 'socket', socket);
    return client;
}

describe('ApiMachineClient session runner exit report', () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it('releases the exact version refresh hold and invalidates it on reconnect', async () => {
        const publisher = { sessionId: 'session', publisherIncarnationId: 'publisher' };
        const emitWithAck = vi.fn(async (_event: string, _request: { holdId: string }) => ({ ...publisher, status: 'held' }));
        const socket = { id: 'first', connected: true, timeout: () => ({ emitWithAck }), emitWithAck, emit: vi.fn() };
        const hold = await createClient(socket).holdSessionRunnerClaims(publisher);
        expect(hold?.current()).toBe(true);
        expect(emitWithAck).toHaveBeenCalledWith('machine-session-runner-claims', {
            ...publisher, action: 'hold', holdId: expect.any(String),
        });
        hold?.release();
        expect(socket.emit).toHaveBeenCalledWith('machine-session-runner-claims', {
            ...publisher, action: 'release', holdId: emitWithAck.mock.calls[0]![1].holdId,
        });
        socket.id = 'reconnected';
        expect(hold?.current()).toBe(false);
    });

    it('reports the exited session over the machine socket and returns the server acknowledgement', async () => {
        const emitWithAck = vi.fn(async () => ({ status: 'closed', sessionId: 'session-exited' }));
        const client = createClient({ connected: true, timeout: () => ({ emitWithAck }), emitWithAck });

        await expect(client.reportSessionRunnerExited({
            sessionId: 'session-exited',
            publisherIncarnationId: 'incarnation-a',
        })).resolves.toEqual({
            kind: 'acknowledged',
            ack: { status: 'closed', sessionId: 'session-exited' },
        });
        expect(emitWithAck).toHaveBeenCalledWith(MACHINE_SESSION_RUNNER_EXITED_EVENT, {
            sessionId: 'session-exited',
            publisherIncarnationId: 'incarnation-a',
        });
    });

    it('settles as not delivered when the server never acknowledges the report', async () => {
        // A relay that predates the report (e.g. a357c655) silently ignores the unknown event.
        vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
        const emitWithAck = vi.fn(() => new Promise<unknown>(() => {}));
        const client = createClient({ connected: true, timeout: () => ({ emitWithAck }), emitWithAck });

        const outcome = client.reportSessionRunnerExited({
            sessionId: 'session-old-server',
            publisherIncarnationId: 'incarnation-a',
        });
        await vi.advanceTimersByTimeAsync(60_000);

        await expect(outcome).resolves.toEqual({ kind: 'not_delivered', reason: 'unacknowledged' });
    });

    it('retries an observed exit when the machine reconnects', async () => {
        const emitWithAck = vi.fn(async () => ({ status: 'closed', sessionId: 'session-offline' }));
        vi.useFakeTimers();
        const socket = { connected: false, timeout: () => ({ emitWithAck }), emitWithAck };
        const client = createClient(socket);

        await expect(client.reportSessionRunnerExited({
            sessionId: 'session-offline',
            publisherIncarnationId: 'incarnation-a',
        })).resolves.toEqual({
            kind: 'not_delivered',
            reason: 'socket_not_connected',
        });
        expect(emitWithAck).not.toHaveBeenCalled();
        socket.connected = true;
        await vi.advanceTimersByTimeAsync(60_000);
        expect(emitWithAck).toHaveBeenCalledOnce();
    });
});
