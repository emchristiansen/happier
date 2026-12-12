import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';
import { SESSION_RPC_METHODS } from '@happier-dev/protocol/rpc';
import type { Credentials } from '@/persistence';
import { resolveSessionTransportContext } from '@/session/services/resolveSessionTransportContext';
import { callSessionRpc } from '@/session/transport/rpc/sessionRpc';
import type { ClaudeProviderTaskState } from './claudeRefreshRestart';

export async function readClaudeProviderTaskActivity(credentials: Credentials, sessionId: string, pid: number): Promise<ClaudeProviderTaskState> {
  const transport = await resolveSessionTransportContext({ credentials, idOrPrefix: sessionId });
  if (!transport.ok || transport.sessionId !== sessionId) return 'unknown';
  const response: unknown = await callSessionRpc({
    token: credentials.token, sessionId, mode: transport.mode, ctx: transport.ctx,
    method: `${sessionId}:${SESSION_RPC_METHODS.SESSION_CLAUDE_PROVIDER_TASK_ACTIVITY}`,
    timeoutMs: TIMEOUT_FLOOR_MS, request: {},
  });
  if (!response || typeof response !== 'object' || !('pid' in response) || response.pid !== pid || !('state' in response)) return 'unknown';
  return response.state === 'idle' || response.state === 'active' ? response.state : 'unknown';
}
