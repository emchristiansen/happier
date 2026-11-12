import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createServer, type Server } from 'node:http';
import { createEnvKeyScope } from '@/testkit/env/envScope';
import { createTempDir, removeTempDir } from '@/testkit/fs/tempDir';
import { captureConsoleJsonOutput } from '@/testkit/logger/captureOutput';

import {
  deriveBoxPublicKeyFromSeed,
  sealEncryptedDataKeyEnvelopeV1,
} from '@happier-dev/protocol';

const SESSION_ID = '00000000-0000-4000-8000-0000000017a1';
const MACHINE_KEY_SEED = new Uint8Array(32).fill(8);

function dataKeyCredentials() {
  return {
    token: 'token_test',
    encryption: {
      type: 'dataKey' as const,
      publicKey: deriveBoxPublicKeyFromSeed(MACHINE_KEY_SEED),
      machineKey: MACHINE_KEY_SEED,
    },
  };
}

describe('happier session pending list (integration)', () => {
  const envKeys = ['HAPPIER_SERVER_URL', 'HAPPIER_WEBAPP_URL', 'HAPPIER_HOME_DIR', 'HAPPIER_ACTIONS_SETTINGS_V1'] as const;
  let envScope = createEnvKeyScope(envKeys);
  let server: Server | null = null;
  let happyHomeDir = '';
  let requests: Array<{ method: string; path: string }> = [];

  beforeEach(async () => {
    happyHomeDir = await createTempDir('happier-cli-session-pending-');
    requests = [];

    const dek = new Uint8Array(32).fill(3);
    const envelope = sealEncryptedDataKeyEnvelopeV1({
      dataKey: dek,
      recipientPublicKey: deriveBoxPublicKeyFromSeed(MACHINE_KEY_SEED),
      randomBytes: (length) => new Uint8Array(length).fill(5),
    });

    const { encodeBase64, encryptWithDataKey } = await import('@/api/encryption');
    const encrypt = (value: unknown) => encodeBase64(encryptWithDataKey(value, dek), 'base64');

    const sessionRow = {
      id: SESSION_ID,
      seq: 1,
      createdAt: 1,
      updatedAt: 2,
      active: false,
      activeAt: 0,
      archivedAt: null,
      metadata: encrypt({ path: '/tmp/happier-session-pending-integration', flavor: 'claude' }),
      metadataVersion: 0,
      agentState: null,
      agentStateVersion: 0,
      pendingCount: 3,
      pendingVersion: 7,
      dataEncryptionKey: encodeBase64(envelope, 'base64'),
      share: null,
    };

    // Rows exactly as the server's GET /v2/sessions/:id/pending serializes them.
    const pending = [
      {
        localId: 'pending-local-0001',
        messageRole: 'user',
        content: {
          t: 'encrypted',
          c: encrypt({ role: 'user', content: { type: 'text', text: 'first queued prompt' }, meta: { sentFrom: 'cli' } }),
        },
        requestedAction: { v: 1, kind: 'steer_if_active' },
        status: 'queued',
        deliveryStatus: { status: 'queued' },
        position: 1,
        createdAt: 1_700_000_000_000,
        updatedAt: 1_700_000_000_100,
        discardedAt: null,
        discardedReason: null,
        authorAccountId: 'acct-1',
      },
      {
        localId: 'pending-local-0002',
        messageRole: 'user',
        content: {
          t: 'encrypted',
          c: encrypt({ role: 'user', content: { type: 'text', text: 'second, blocked prompt' } }),
        },
        status: 'queued',
        deliveryState: 'blocked',
        deliveryBlockedReason: 'delivery_outcome_uncertain',
        deliveryStatus: { status: 'blocked', reason: 'delivery_outcome_uncertain' },
        position: 2,
        createdAt: 1_700_000_001_000,
        updatedAt: 1_700_000_002_000,
        discardedAt: null,
        discardedReason: null,
        authorAccountId: 'acct-1',
      },
      {
        localId: 'pending-local-0003',
        messageRole: 'user',
        content: { t: 'encrypted', c: Buffer.from('not a sealed payload at all').toString('base64') },
        status: 'queued',
        deliveryStatus: { status: 'queued' },
        position: 3,
        createdAt: 1_700_000_003_000,
        updatedAt: 1_700_000_003_000,
        discardedAt: null,
        discardedReason: null,
        authorAccountId: 'acct-1',
      },
      {
        localId: 'pending-local-0004',
        messageRole: 'user',
        content: { t: 'encrypted', c: encrypt(null) },
        status: 'queued',
        deliveryStatus: { status: 'queued' },
        position: 4,
        createdAt: 1_700_000_004_000,
        updatedAt: 1_700_000_004_000,
        discardedAt: null,
        discardedReason: null,
        authorAccountId: 'acct-1',
      },
    ];

    server = createServer((req, res) => {
      const url = new URL(req.url ?? '/', `http://${req.headers.host ?? '127.0.0.1'}`);
      requests.push({ method: req.method ?? '', path: url.pathname });
      const sendJson = (body: unknown) => {
        res.statusCode = 200;
        res.setHeader('content-type', 'application/json');
        res.end(JSON.stringify(body));
      };
      if (req.method === 'GET' && url.pathname === '/v2/sessions') {
        sendJson({ sessions: [sessionRow], nextCursor: null, hasNext: false });
        return;
      }
      if (req.method === 'GET' && url.pathname === '/v2/sessions/archived') {
        sendJson({ sessions: [], nextCursor: null, hasNext: false });
        return;
      }
      if (req.method === 'GET' && url.pathname === `/v2/sessions/${SESSION_ID}`) {
        sendJson({ session: sessionRow });
        return;
      }
      if (req.method === 'GET' && url.pathname === `/v2/sessions/${SESSION_ID}/pending`) {
        sendJson({ pending });
        return;
      }
      res.statusCode = 404;
      res.end();
    });

    await new Promise<void>((resolve) => {
      server!.listen(0, '127.0.0.1', () => resolve());
    });
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Failed to resolve pending list integration test server address');
    }
    process.env.HAPPIER_SERVER_URL = `http://127.0.0.1:${address.port}`;
    process.env.HAPPIER_WEBAPP_URL = 'http://127.0.0.1:3000';
    process.env.HAPPIER_HOME_DIR = happyHomeDir;

    const { reloadConfiguration } = await import('@/configuration');
    reloadConfiguration();
  });

  afterEach(async () => {
    if (server) {
      await new Promise<void>((resolve, reject) => {
        server!.close((error) => (error ? reject(error) : resolve()));
      });
    }
    server = null;
    if (happyHomeDir) {
      await removeTempDir(happyHomeDir);
      happyHomeDir = '';
    }

    envScope.restore();
    envScope = createEnvKeyScope(envKeys);

    const { reloadConfiguration } = await import('@/configuration');
    reloadConfiguration();
  });

  it('lists every pending row with its delivery state and decrypted body using only GET requests', async () => {
    const { handleSessionCommand } = await import('./index');
    const output = captureConsoleJsonOutput();

    try {
      await handleSessionCommand(['pending', 'list', SESSION_ID, '--json'], {
        readCredentialsFn: async () => dataKeyCredentials(),
      });

      const parsed = output.json();
      expect(parsed).toEqual(expect.objectContaining({ ok: true, kind: 'session_pending_list' }));
      expect(parsed.data.sessionId).toBe(SESSION_ID);
      expect(parsed.data.rows).toEqual([
        {
          localId: 'pending-local-0001',
          position: 1,
          createdAt: 1_700_000_000_000,
          updatedAt: 1_700_000_000_100,
          status: 'queued',
          deliveryState: null,
          deliveryBlockedReason: null,
          deliveryStatus: { status: 'queued' },
          messageRole: 'user',
          requestedAction: { v: 1, kind: 'steer_if_active' },
          requestedActionMalformed: false,
          body: {
            status: 'decoded',
            encoding: 'encrypted',
            value: { role: 'user', content: { type: 'text', text: 'first queued prompt' }, meta: { sentFrom: 'cli' } },
          },
        },
        {
          localId: 'pending-local-0002',
          position: 2,
          createdAt: 1_700_000_001_000,
          updatedAt: 1_700_000_002_000,
          status: 'queued',
          deliveryState: 'blocked',
          deliveryBlockedReason: 'delivery_outcome_uncertain',
          deliveryStatus: { status: 'blocked', reason: 'delivery_outcome_uncertain' },
          messageRole: 'user',
          requestedAction: null,
          requestedActionMalformed: false,
          body: {
            status: 'decoded',
            encoding: 'encrypted',
            value: { role: 'user', content: { type: 'text', text: 'second, blocked prompt' } },
          },
        },
        {
          localId: 'pending-local-0003',
          position: 3,
          createdAt: 1_700_000_003_000,
          updatedAt: 1_700_000_003_000,
          status: 'queued',
          deliveryState: null,
          deliveryBlockedReason: null,
          deliveryStatus: { status: 'queued' },
          messageRole: 'user',
          requestedAction: null,
          requestedActionMalformed: false,
          body: { status: 'undecryptable', reason: 'decrypt_failed' },
        },
        {
          localId: 'pending-local-0004',
          position: 4,
          createdAt: 1_700_000_004_000,
          updatedAt: 1_700_000_004_000,
          status: 'queued',
          deliveryState: null,
          deliveryBlockedReason: null,
          deliveryStatus: { status: 'queued' },
          messageRole: 'user',
          requestedAction: null,
          requestedActionMalformed: false,
          body: { status: 'decoded', encoding: 'encrypted', value: null },
        },
      ]);

      // Read-only: the pending list was read, and nothing was claimed, materialized, marked or written.
      expect(requests.some((request) => request.path === `/v2/sessions/${SESSION_ID}/pending`)).toBe(true);
      expect(requests.filter((request) => request.method !== 'GET')).toEqual([]);
    } finally {
      output.restore();
    }
  });

  it('refuses an approval-required read with no POST or other write request', async () => {
    process.env.HAPPIER_ACTIONS_SETTINGS_V1 = JSON.stringify({
      v: 1,
      actions: {
        'session.pendingInput.list': {
          enabled: true,
          disabledSurfaces: [],
          disabledPlacements: [],
          approvalRequiredSurfaces: ['cli'],
        },
      },
    });
    const { handleSessionCommand } = await import('./index');
    const output = captureConsoleJsonOutput();

    try {
      await handleSessionCommand(['pending', 'list', SESSION_ID, '--json'], {
        readCredentialsFn: async () => dataKeyCredentials(),
      });

      expect(output.json()).toEqual(expect.objectContaining({
        ok: false,
        kind: 'session_pending_list',
        error: expect.objectContaining({ code: 'approval_required_refused' }),
      }));
      expect(requests.filter((request) => request.method !== 'GET')).toEqual([]);
      expect(requests.some((request) => request.path.endsWith('/pending'))).toBe(false);
    } finally {
      output.restore();
    }
  });

  it('reports a session that cannot be resolved without reading any pending queue', async () => {
    const { handleSessionCommand } = await import('./index');
    const output = captureConsoleJsonOutput();

    try {
      await handleSessionCommand(['pending', 'list', 'zzzz-no-such-session', '--json'], {
        readCredentialsFn: async () => dataKeyCredentials(),
      });

      expect(output.json()).toEqual(expect.objectContaining({
        ok: false,
        kind: 'session_pending_list',
        error: expect.objectContaining({ code: 'session_not_found' }),
      }));
      expect(requests.some((request) => request.path.endsWith('/pending'))).toBe(false);
      expect(requests.filter((request) => request.method !== 'GET')).toEqual([]);
    } finally {
      output.restore();
    }
  });
});
