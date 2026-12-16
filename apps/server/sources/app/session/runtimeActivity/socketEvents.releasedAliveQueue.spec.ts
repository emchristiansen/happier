import { afterEach, describe, expect, it, vi } from 'vitest';

import type { createSessionPublisherPresence } from '@/app/presence/sessionPublisherPresence';

import { registerSessionRuntimeActivitySnapshotSocketEvent } from './socketEvents';

vi.mock('@/utils/logging/log', () => ({ warn: vi.fn(), log: vi.fn() }));

type Handler = (value: unknown, acknowledge?: (value: unknown) => void) => unknown;
type Presence = ReturnType<typeof createSessionPublisherPresence>;
type TouchResult = Awaited<ReturnType<Presence['touchPublisher']>>;

function fakeSocket() {
    const handlers = new Map<string, Handler>();
    return {
        handlers,
        socket: { on: (event: string, handler: Handler) => { handlers.set(event, handler); } },
    };
}

function touched(atMs: number): TouchResult {
    return { status: 'touched', committedFence: new Date(atMs), activeAt: new Date(atMs), participantCursors: [] };
}

/** A presence owner whose heartbeat writes the test settles by hand, one per call, in call order. */
function presenceWithHeldTouches() {
    const pending: Array<{ socket: object; settle: (result: TouchResult) => void }> = [];
    const touchPublisher = vi.fn((params: Readonly<{ socket: object }>) => new Promise<TouchResult>((resolve) => {
        pending.push({ socket: params.socket, settle: resolve });
    }));
    const presence = { touchPublisher, bindPublisherIncarnation: vi.fn() } as unknown as Presence;
    return { presence, touchPublisher, pending };
}

function register(presence: Presence, sessionId: string) {
    const { socket, handlers } = fakeSocket();
    registerSessionRuntimeActivitySnapshotSocketEvent({
        socket,
        presence,
        binding: { accountId: 'account', machineId: 'machine', sessionId },
        publish: async () => {},
        nowMs: () => Date.now(),
    });
    const alive = handlers.get('session-alive');
    if (!alive) throw new Error('expected the released alive handler');
    return { socket, sendAlive: () => alive({ sid: sessionId, time: Date.now(), thinking: false, mode: 'remote' }) };
}

afterEach(() => {
    vi.clearAllMocks();
});

describe('released heartbeat persistence queue', () => {
    it("never holds one session's heartbeat behind another session's slow write", async () => {
        const { presence, touchPublisher, pending } = presenceWithHeldTouches();
        const slow = register(presence, 'session-slow');
        const healthy = register(presence, 'session-healthy');

        const slowAlive = slow.sendAlive();
        await vi.waitFor(() => expect(touchPublisher).toHaveBeenCalledTimes(1));
        const healthyAlive = healthy.sendAlive();

        // The slow session's write is still outstanding; the healthy one is admitted regardless.
        await vi.waitFor(() => expect(touchPublisher).toHaveBeenCalledTimes(2));
        expect(pending.map((entry) => entry.socket)).toEqual([slow.socket, healthy.socket]);
        pending[1]?.settle(touched(Date.now()));
        await healthyAlive;

        pending[0]?.settle(touched(Date.now()));
        await slowAlive;
    });

    it("keeps one session's heartbeat and close work in arrival order across its sockets", async () => {
        const { presence, touchPublisher, pending } = presenceWithHeldTouches();
        const first = register(presence, 'session-shared');
        const second = register(presence, 'session-shared');

        const firstAlive = first.sendAlive();
        await vi.waitFor(() => expect(touchPublisher).toHaveBeenCalledTimes(1));
        const secondAlive = second.sendAlive();
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(touchPublisher).toHaveBeenCalledTimes(1);

        pending[0]?.settle(touched(Date.now()));
        await firstAlive;
        await vi.waitFor(() => expect(touchPublisher).toHaveBeenCalledTimes(2));
        expect(pending[1]?.socket).toBe(second.socket);
        pending[1]?.settle(touched(Date.now()));
        await secondAlive;
    });
});
