import axios from 'axios';
import { ConnectedServiceRecipientSnapshotV1Schema, type ConnectedServiceRecipientSnapshotV1 } from '@happier-dev/protocol';
import { resolveServerHttpBaseUrl } from '@/api/client/serverHttpBaseUrl';
import { validateStoredAuthTokenAgainstServer } from '@/auth/validateStoredAuthTokenAgainstActiveServer';
import { resolveConnectedServicesServerApiTimeoutMs } from './serverApiTimeout';

export type ConnectedServiceRecipientRead =
  | { status: 'observed'; serverUrl: string; snapshot: ConnectedServiceRecipientSnapshotV1 }
  | { status: 'unknown'; serverUrl: string; accountId: string; reason: 'unsupported' };

/** Read only through the canonical authenticated server. No private RPC or raw-auth fallback. */
export async function readConnectedServiceRecipients(params: { token: string }): Promise<ConnectedServiceRecipientRead> {
  const serverUrl = resolveServerHttpBaseUrl();
  const identity = await validateStoredAuthTokenAgainstServer({
    token: params.token, serverUrl, timeoutMs: resolveConnectedServicesServerApiTimeoutMs(),
  });
  if (identity.state !== 'valid') throw new Error('Connected-service recipient account identity is unknown');
  const response = await axios.get(`${serverUrl}/v3/connect/recipients`, {
    headers: { Authorization: `Bearer ${params.token}` },
    timeout: resolveConnectedServicesServerApiTimeoutMs(),
    maxRedirects: 0,
    validateStatus: () => true,
  });
  if (response.status === 404) return { status: 'unknown', serverUrl, accountId: identity.accountId, reason: 'unsupported' };
  if (response.status !== 200) throw new Error(`Connected-service recipient read failed (${response.status})`);
  const parsed = ConnectedServiceRecipientSnapshotV1Schema.safeParse(response.data);
  if (!parsed.success || parsed.data.accountId !== identity.accountId) {
    throw new Error('Connected-service recipient response identity or coverage is invalid');
  }
  return { status: 'observed', serverUrl, snapshot: parsed.data };
}
