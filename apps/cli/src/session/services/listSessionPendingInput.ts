import type { SessionPendingInputBodyV1, SessionPendingInputListResultV1 } from '@happier-dev/protocol';

import { readPendingQueueV2ListedRowsFromServer } from '@/api/session/pendingQueueV2Transport';
import type { Credentials } from '@/persistence';
import type { SessionEncryptionContext } from '@/session/transport/encryption/sessionEncryptionContext';

import { resolveSessionTransportContext, type ResolveSessionTransportContextResult } from './resolveSessionTransportContext';
import { decodeStoredSessionMessageContent } from './transcript/transcriptHistoryRows';

export type ListSessionPendingInputResult =
  | Readonly<{ ok: true } & SessionPendingInputListResultV1>
  | Readonly<{
    ok: false;
    code: Extract<ResolveSessionTransportContextResult, { ok: false }>['code'];
    candidates?: string[];
  }>;

function readBody(content: unknown, ctx: SessionEncryptionContext): SessionPendingInputBodyV1 {
  const decoded = decodeStoredSessionMessageContent({ content, ctx });
  return decoded.ok
    ? { status: 'decoded', encoding: decoded.encoding, value: decoded.value }
    : { status: 'undecryptable', reason: decoded.reason };
}

/**
 * Lists one session's pending-input queue with each row's decrypted body, using this CLI's own
 * credentials and session key. Every request is a GET: the server's pending list only reads, and no
 * row is claimed, materialized, marked, discarded or steered. A body this client cannot read is
 * reported as undecryptable rather than dropped.
 */
export async function listSessionPendingInput(params: Readonly<{
  credentials: Credentials;
  idOrPrefix: string;
}>): Promise<ListSessionPendingInputResult> {
  const target = await resolveSessionTransportContext({
    credentials: params.credentials,
    idOrPrefix: params.idOrPrefix,
  });
  if (!target.ok) {
    return { ok: false, code: target.code, ...(target.candidates ? { candidates: target.candidates } : {}) };
  }

  const rows = await readPendingQueueV2ListedRowsFromServer({
    token: params.credentials.token,
    sessionId: target.sessionId,
  });

  return {
    ok: true,
    sessionId: target.sessionId,
    rows: rows.map((row) => ({
      localId: row.localId,
      position: row.position,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      status: row.status,
      deliveryState: row.deliveryState,
      deliveryBlockedReason: row.deliveryBlockedReason,
      deliveryStatus: row.deliveryStatus,
      messageRole: row.messageRole,
      requestedAction: row.requestedAction,
      requestedActionMalformed: row.requestedActionMalformed,
      body: readBody(row.content, target.ctx),
    })),
  };
}
