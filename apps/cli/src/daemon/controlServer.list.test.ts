import { describe, expect, it } from 'vitest';

import { createDaemonControlApp } from './controlServer';

describe('daemon control server: /list', () => {
    it('reports applied binding separately from pending and unknown for every tracked runner', async () => {
        const binding = (extra: object) => ({ v: 1 as const, bindingsByServiceId: { 'claude-subscription': { source: 'connected' as const, selection: 'group' as const, groupId: 'pool', ...extra } } });
        const metadata = { path: '/', host: 'host', homeDir: '/', happyHomeDir: '/', happyLibDir: '/', happyToolsDir: '/' };
        const app = createDaemonControlApp({
            getChildren: () => [
                { startedBy: 'daemon', happySessionId: 'a', pid: 1, happySessionMetadataFromLocalWebhook: { ...metadata, connectedServices: binding({ member: { assignment: 'per_session', profileId: 'old', decisionId: 'd1', reason: 'initial_sampled', appliedAtMs: 1 }, materializedAssignment: { profileId: 'next', decisionId: 'd2', reason: 'failover', materializedAtMs: 2 } }) } },
                { startedBy: 'daemon', happySessionId: 'b', pid: 2, happySessionMetadataFromLocalWebhook: { ...metadata, connectedServices: binding({ materializedAssignment: { profileId: 'next', decisionId: 'd2', reason: 'initial_sampled', materializedAtMs: 2 } }) } },
                { startedBy: 'daemon', happySessionId: 'c', pid: 3 },
            ],
            machineId: 'machine_local', stopSession: async () => ({ status: 'not_found' as const }), spawnSession: async () => ({ type: 'success', sessionId: 'unused' }), requestShutdown: () => {}, onHappySessionWebhook: () => {}, controlToken: 'test-token',
        });
        try {
            const unauthenticated = await app.inject({ method: 'POST', url: '/connected-service-auth/group-bindings', payload: { serviceId: 'claude-subscription', groupId: 'pool' } });
            expect(unauthenticated.statusCode).toBe(401);
            const response = await app.inject({ method: 'POST', url: '/connected-service-auth/group-bindings', headers: { 'x-happier-daemon-token': 'test-token' }, payload: { serviceId: 'claude-subscription', groupId: 'pool' } });
            expect(response.statusCode).toBe(200);
            expect(response.json()).toEqual({ children: [
                { sessionId: 'a', pid: 1, currentProfileId: 'old', pendingProfileId: 'next' },
                { sessionId: 'b', pid: 2, currentProfileId: null, pendingProfileId: 'next' },
                { sessionId: 'c', pid: 3, currentProfileId: null, pendingProfileId: null },
            ] });
        } finally { await app.close(); }
    });
    it('returns only the stable tracked session fields', async () => {
        const app = createDaemonControlApp({
            getChildren: () => [
                {
                    startedBy: 'daemon',
                    happySessionId: 'sess-1',
                    pid: 111,
                    spawnOptions: { directory: '/tmp/project-a' },
                },
                {
                    startedBy: 'daemon',
                    happySessionId: 'sess-2',
                    pid: 222,
                },
            ],
            machineId: 'machine_local',
            stopSession: async () => ({ status: 'not_found' as const }),
            spawnSession: async () => ({ type: 'success', sessionId: 'happy-test-123' }),
            requestShutdown: () => {},
            onHappySessionWebhook: () => {},
            controlToken: 'test-token',
        });

        try {
            await app.ready();
            const res = await app.inject({
                method: 'POST',
                url: '/list',
                headers: { 'x-happier-daemon-token': 'test-token' },
            });

            expect(res.statusCode).toBe(200);
            expect(res.json()).toEqual({
                children: [
                    { startedBy: 'daemon', happySessionId: 'sess-1', pid: 111, status: 'runner_alive' },
                    { startedBy: 'daemon', happySessionId: 'sess-2', pid: 222, status: 'runner_alive' },
                ],
            });
        } finally {
            await app.close();
        }
    });

    it('surfaces alive runners with dead terminal hosts as a distinct status', async () => {
        const app = createDaemonControlApp({
            getChildren: () => [
                {
                    startedBy: 'daemon',
                    happySessionId: 'sess-host-dead',
                    pid: 111,
                    terminalHostHealth: {
                        status: 'host_dead',
                        sessionId: 'sess-host-dead',
                        runnerPid: 111,
                        hostKind: 'zellij',
                        zellijSessionName: 'happier-claude-unified-111',
                        observedAt: 1234,
                        reason: 'pane_dead',
                    },
                },
                {
                    startedBy: 'daemon',
                    happySessionId: 'sess-running',
                    pid: 222,
                },
            ],
            machineId: 'machine_local',
            stopSession: async () => ({ status: 'not_found' as const }),
            spawnSession: async () => ({ type: 'success', sessionId: 'happy-test-123' }),
            requestShutdown: () => {},
            onHappySessionWebhook: () => {},
            controlToken: 'test-token',
        });

        try {
            await app.ready();
            const res = await app.inject({
                method: 'POST',
                url: '/list',
                headers: { 'x-happier-daemon-token': 'test-token' },
            });

            expect(res.statusCode).toBe(200);
            expect(res.json()).toEqual({
                children: [
                    {
                        startedBy: 'daemon',
                        happySessionId: 'sess-host-dead',
                        pid: 111,
                        status: 'runner_alive_host_dead',
                        terminalHostHealth: {
                            status: 'host_dead',
                            sessionId: 'sess-host-dead',
                            runnerPid: 111,
                            hostKind: 'zellij',
                            zellijSessionName: 'happier-claude-unified-111',
                            observedAt: 1234,
                            reason: 'pane_dead',
                        },
                    },
                    { startedBy: 'daemon', happySessionId: 'sess-running', pid: 222, status: 'runner_alive' },
                ],
            });
        } finally {
            await app.close();
        }
    });
});
