import { V2SessionRecordSchema } from '@happier-dev/protocol';
import { beforeEach, expect, it, vi } from 'vitest';

import { resumeRebootRunner } from './resumeRebootRunner';

const network = vi.hoisted(() => ({ fetch: vi.fn(), enqueue: vi.fn() }));
vi.mock('@/session/transport/http/sessionsHttp', () => ({
  fetchSessionByIdCompat: network.fetch, fetchSessionById: network.fetch,
}));
vi.mock('@/api/session/pendingQueueV2Transport', () => ({
  enqueuePendingQueueV2MessageViaHttp: network.enqueue,
  listQueuedPendingQueueV2RequestedActionsFromServer: async () => [],
}));
vi.mock('@/session/transport/rpc/sessionRpc', () => ({ callSessionRpc: async () => ({ ok: true }) }));

const sessionId = 'c123456789012345678901234';
const group = { source: 'connected', selection: 'group', groupId: 'team' };
const raw = V2SessionRecordSchema.parse({
  id: sessionId, seq: 12, createdAt: 1, updatedAt: 2, active: true, activeAt: 2,
  encryptionMode: 'plain', metadataVersion: 1, agentState: null, agentStateVersion: 0, dataEncryptionKey: null,
  metadata: JSON.stringify({
    machineId: 'machine', path: '/repo', flavor: 'claude', claudeSessionId: 'native',
    connectedServices: { v: 1, bindingsByServiceId: { 'claude-subscription': group } },
  }),
  latestTurnId: 'turn',
});

const input = {
  entry: { sessionId, turnId: 'turn' },
  credentials: { token: 'token', encryption: { type: 'legacy' as const, secret: new Uint8Array(32) } },
  resolveSpawn: async () => ({ status: 'success' as const, sessionId }),
  machineId: 'machine', current: () => true, present: async () => true,
  spawn: vi.fn(async () => ({ type: 'success' as const, sessionId })),
};

beforeEach(() => {
  vi.clearAllMocks();
  network.fetch.mockResolvedValue(raw);
  network.enqueue.mockResolvedValue({ didWrite: true, terminal: false });
});

it('restores the native thread with its pool and offers the interrupted turn under a stable Pending ID', async () => {
  await expect(resumeRebootRunner(input)).resolves.toBe('restored');
  expect(input.spawn).toHaveBeenCalledWith(expect.objectContaining({
    existingSessionId: sessionId, resume: 'native', initialTranscriptAfterSeq: 12,
    connectedServices: { v: 1, bindingsByServiceId: { 'claude-subscription': group } },
  }));
  await resumeRebootRunner(input);
  expect(network.enqueue).toHaveBeenCalledTimes(2);
  expect(network.enqueue.mock.calls[0]![0].body.localId).toEqual(network.enqueue.mock.calls[1]![0].body.localId);
});

it('does not acknowledge a missing runner or prompt over newer work', async () => {
  expect(await resumeRebootRunner({ ...input, present: async () => false })).toBe('retry');
  network.fetch.mockResolvedValue({ ...raw, latestTurnId: 'next' });
  expect(await resumeRebootRunner(input)).toBe('restored');
  expect(network.enqueue).not.toHaveBeenCalled();
});

it('leaves archived and relocated sessions alone', async () => {
  expect(await resumeRebootRunner({ ...input, machineId: 'other' })).toBe('retired');
  network.fetch.mockResolvedValue({ ...raw, archivedAt: 3 });
  expect(await resumeRebootRunner(input)).toBe('retired');
  expect(input.spawn).not.toHaveBeenCalled();
});

it('retains an accepted launch whose webhook failed before readiness', async () => {
  const result = await resumeRebootRunner({
    ...input,
    resolveSpawn: async () => ({ status: 'error', errorCode: 'SPAWN_FAILED', errorMessage: 'child exited' }),
  });
  expect(result).toBe('retry');
  expect(network.enqueue).not.toHaveBeenCalled();
});
