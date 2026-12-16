import { BackgroundTaskKindV1Schema, TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';
import { SESSION_RPC_METHODS } from '@happier-dev/protocol/rpc';
import { consumeClaudeProviderIdleGrant } from '@/backends/claude/providerActivity/claudeProviderIdleGrant';
import type { ClaudeProviderActivityKind } from '@/backends/claude/providerActivity/createClaudeProviderActivityLedger';
import type { Credentials } from '@/persistence';
import { resolveSessionTransportContext } from '@/session/services/resolveSessionTransportContext';
import { callSessionRpc } from '@/session/transport/rpc/sessionRpc';
import type { ClaudeProviderTaskState } from './claudeRefreshRestart';

export function createClaudeProviderTaskProbe(credentials: Credentials, sessionId: string, pid: number, directory: string) {
  let grant: string | null = null;
  let kinds: ClaudeProviderActivityKind[] = ['unknown'];
  return {
    taskKinds: () => kinds,
    async read(arm: boolean): Promise<ClaudeProviderTaskState> {
      grant = null;
      kinds = ['unknown'];
      const transport = await resolveSessionTransportContext({ credentials, idOrPrefix: sessionId });
      if (!transport.ok || transport.sessionId !== sessionId) return 'unknown';
      const response: unknown = await callSessionRpc({
        token: credentials.token, sessionId, mode: transport.mode, ctx: transport.ctx,
        method: `${sessionId}:${SESSION_RPC_METHODS.SESSION_CLAUDE_PROVIDER_TASK_ACTIVITY}`,
        timeoutMs: TIMEOUT_FLOOR_MS, request: { arm },
      });
      if (!response || typeof response !== 'object' || !('pid' in response) || response.pid !== pid || !('state' in response)) return 'unknown';
      if (response.state !== 'idle') {
        if ('taskKinds' in response && Array.isArray(response.taskKinds)) {
          const reported = response.taskKinds.filter((kind: unknown): kind is ClaudeProviderActivityKind =>
            kind === 'foreground' || kind === 'agent' || BackgroundTaskKindV1Schema.safeParse(kind).success);
          if (reported.length) kinds = reported;
        }
        return response.state === 'active' ? 'active' : 'unknown';
      }
      kinds = [];
      if (arm) {
        if (!('grant' in response) || typeof response.grant !== 'string') return 'unknown';
        grant = response.grant;
      }
      return 'idle';
    },
    consumeIdle(): boolean {
      const id = grant;
      grant = null;
      return id !== null && consumeClaudeProviderIdleGrant(directory, pid, id);
    },
  };
}
