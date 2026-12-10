import { describe, expect, it, vi } from 'vitest';

import type { AcpTurnOutcome } from '@/agent/acp/backend/turn/_types';
import { createSessionTurnLifecycle } from '@/agent/runtime/session/turn/lifecycle';
import { createFakeAcpRuntimeBackend } from '@/testkit/backends/acpRuntimeBackend';
import { createTestAcpRuntime as createAcpRuntime } from '@/testkit/backends/acpRuntime';
import { createApprovedPermissionHandler } from '@/testkit/backends/permissionHandler';
import { createBasicSessionClientWithOverrides } from '@/testkit/backends/sessionFixtures';
import { MessageBuffer } from '@/ui/ink/messageBuffer';

/**
 * A turn that ends on the backend's own stall timer (`timed_out`) proves no provider stop: the
 * provider or a background tool may still be working. Its settlement (`acp_turn_settled`) would let
 * the daemon clear the active turn and release a restart deferred to the turn boundary, so a
 * timed-out turn publishes none. A genuine terminal settlement of the same turn publishes it once.
 */
describe('createAcpRuntime timed-out turn settlement', () => {
  function setup(waitForResponseComplete?: () => Promise<AcpTurnOutcome | void>) {
    const backend = createFakeAcpRuntimeBackend(waitForResponseComplete ? { waitForResponseComplete } : undefined);
    const lifecycle = createSessionTurnLifecycle({ sessionId: 'timed-out-session', enqueueSessionTurn: async () => {} });
    const reportAcpTurnSettlement = vi.fn();
    const runtime = createAcpRuntime({
      provider: 'customAcp', directory: '/tmp', messageBuffer: new MessageBuffer(), mcpServers: {},
      permissionHandler: createApprovedPermissionHandler(), onThinkingChange: () => {}, ensureBackend: async () => backend,
      session: createBasicSessionClientWithOverrides({
        sessionTurnLifecycle: lifecycle,
        reportAcpTurnSettlement,
        sendAgentMessage: (provider, body) => {
          void lifecycle.observeAcpLifecycleMarker({ provider, body }).pendingWrite;
        },
      }),
    });
    return { backend, lifecycle, reportAcpTurnSettlement, runtime };
  }

  it('publishes no settlement for a timed-out idle, then exactly one for the genuine terminal', async () => {
    // As AcpBackend does: the completion waiter resolves with each turn's own outcome.
    const outcomes: AcpTurnOutcome[] = [{ kind: 'timed_out', capMs: 100 }, { kind: 'completed', stopReason: 'end_turn' }];
    const { backend, lifecycle, reportAcpTurnSettlement, runtime } = setup(async () => outcomes.shift());
    try {
      await runtime.startOrLoad({});
      runtime.beginTurn();
      backend.emit({ type: 'status', status: 'running' });
      await expect.poll(() => lifecycle.hasActiveTurn()).toBe(true);

      backend.emit({ type: 'status', status: 'idle', turnFinished: true, turnTimedOut: true });
      await runtime.flushTurn();
      await new Promise((resolve) => setTimeout(resolve, 20));
      expect(reportAcpTurnSettlement).not.toHaveBeenCalled();

      backend.emit({ type: 'status', status: 'running' });
      await expect.poll(() => lifecycle.hasActiveTurn()).toBe(true);
      const turnId = lifecycle.getActiveTurnId();
      backend.emit({ type: 'status', status: 'idle', turnFinished: true, acpPromptStopReason: 'end_turn' });
      await runtime.flushTurn();
      await expect.poll(() => reportAcpTurnSettlement.mock.calls.length).toBe(1);
      expect(reportAcpTurnSettlement.mock.calls).toEqual([[turnId, 'end_turn']]);
    } finally {
      await runtime.reset();
      await lifecycle.endSession();
    }
  });

  it('publishes no settlement when only the completion waiter resolves timed out', async () => {
    const { backend, lifecycle, reportAcpTurnSettlement, runtime } = setup(
      async () => ({ kind: 'timed_out', capMs: 100 }),
    );
    try {
      await runtime.startOrLoad({});
      runtime.beginTurn();
      backend.emit({ type: 'status', status: 'running' });
      await expect.poll(() => lifecycle.hasActiveTurn()).toBe(true);
      await runtime.sendPrompt('hello').catch(() => {});
      await runtime.flushTurn();
      await new Promise((resolve) => setTimeout(resolve, 20));
      expect(reportAcpTurnSettlement).not.toHaveBeenCalled();
    } finally {
      await runtime.reset();
      await lifecycle.endSession();
    }
  });
});
