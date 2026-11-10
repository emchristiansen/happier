import { createServer, type IncomingMessage, type Server } from 'node:http';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { deriveBoxPublicKeyFromSeed, PromptDocBodyV1Schema } from '@happier-dev/protocol';

import { configuration, reloadConfiguration } from '@/configuration';
import { sealArtifactDataEncryptionKey } from '@/api/artifacts/artifactRecords';
import { decodeBase64, decryptWithDataKey, encodeBase64, encryptWithDataKey, getRandomBytes } from '@/api/encryption';
import { writeCredentialsDataKey, type Credentials } from '@/persistence';
import { commandRegistry } from '@/cli/commandRegistry';
import { createEnvKeyScope } from '@/testkit/env/envScope';
import { createTempDir, removeTempDir } from '@/testkit/fs/tempDir';
import { captureStdout } from '@/testkit/logger/captureOutput';

// The Happier API is the only mocked boundary: a loopback HTTP server holding one artifact with the real server's
// GET /v1/artifacts/:id shape and POST /v1/artifacts/:id compare-and-set rules. Credentials are synthetic and are
// loaded by the CLI's own credential reader from a temporary Happier home.

const ARTIFACT_ID = 'prompt-doc-under-test';
const TOKEN = 'synthetic-token-not-a-credential';
const MACHINE_KEY = new Uint8Array(32).fill(9);
const PUBLIC_KEY = deriveBoxPublicKeyFromSeed(MACHINE_KEY);
const DATA_KEY_CREDENTIALS: Credentials = {
  token: TOKEN,
  encryption: { type: 'dataKey', publicKey: PUBLIC_KEY, machineKey: MACHINE_KEY },
};
const HEADER = { v: 1, kind: 'prompt_doc.v2', title: 'Claude Worker', folderId: null, tags: ['roles'], origin: 'user', locked: false };
const STORED_MARKDOWN = '\n\n  # Claude Worker\n\nRole body.  \n\n';

type StoredArtifact = {
  header: string;
  headerVersion: number;
  body: string;
  bodyVersion: number;
  dataEncryptionKey: string;
  seq: number;
};

type LoggedRequest = Readonly<{ method: string; url: string; authorization: string | null; body: unknown }>;

const envKeys = ['HAPPIER_HOME_DIR', 'HAPPIER_SERVER_URL', 'HAPPIER_WEBAPP_URL', 'HAPPIER_ACTIVE_SERVER_ID'] as const;
let envScope = createEnvKeyScope(envKeys);
let home = '';
let server: Server | null = null;
let serverUrl = '';
let stored: StoredArtifact;
let dataKey: Uint8Array;
let requests: LoggedRequest[] = [];
let getResponse: ((stored: StoredArtifact) => Readonly<{ status: number; json: unknown }>) | null = null;
let beforeUpdate: (() => void) | null = null;
let prevExitCode: typeof process.exitCode;

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  let raw = '';
  req.setEncoding('utf8');
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : null;
}

function encryptDoc(markdown: string, key: Uint8Array): string {
  const doc = { v: 1, markdown, createdAtMs: 1_000, updatedAtMs: 2_000 };
  return encodeBase64(encryptWithDataKey({ body: JSON.stringify(doc) }, key), 'base64');
}

function decryptStoredDoc(): unknown {
  const plaintext = decryptWithDataKey(decodeBase64(stored.body), dataKey) as { body: string };
  return PromptDocBodyV1Schema.parse(JSON.parse(plaintext.body));
}

async function seedArtifact(): Promise<void> {
  dataKey = getRandomBytes(32);
  stored = {
    header: encodeBase64(encryptWithDataKey(HEADER, dataKey), 'base64'),
    headerVersion: 3,
    body: encryptDoc(STORED_MARKDOWN, dataKey),
    bodyVersion: 7,
    dataEncryptionKey: await sealArtifactDataEncryptionKey({ credentials: DATA_KEY_CREDENTIALS, dataEncryptionKey: dataKey }),
    seq: 11,
  };
}

function artifactJson(): Record<string, unknown> {
  return { id: ARTIFACT_ID, ...stored, createdAt: 100, updatedAt: 200 };
}

async function startServer(): Promise<void> {
  server = createServer(async (req, res) => {
    const body = await readJsonBody(req);
    requests.push({ method: req.method ?? '', url: req.url ?? '', authorization: req.headers.authorization ?? null, body });
    const send = (status: number, json: unknown) => {
      res.writeHead(status, { 'content-type': 'application/json' });
      res.end(JSON.stringify(json));
    };
    const path = `/v1/artifacts/${ARTIFACT_ID}`;
    if (req.method === 'GET' && req.url === path) {
      const custom = getResponse?.(stored);
      return custom ? send(custom.status, custom.json) : send(200, artifactJson());
    }
    if (req.method === 'POST' && req.url === path) {
      beforeUpdate?.();
      const update = body as { header?: string; expectedHeaderVersion?: number; body?: string; expectedBodyVersion?: number };
      if (update.body === undefined || update.expectedBodyVersion === undefined) return send(400, { error: 'Invalid parameters' });
      if (update.expectedBodyVersion !== stored.bodyVersion) {
        return send(200, { success: false, error: 'version-mismatch', currentBodyVersion: stored.bodyVersion, currentBody: stored.body });
      }
      stored.body = update.body;
      stored.bodyVersion += 1;
      stored.seq += 1;
      return send(200, { success: true, bodyVersion: stored.bodyVersion });
    }
    return send(404, { error: 'not served by this test server' });
  });
  await new Promise<void>((resolve) => server!.listen(0, '127.0.0.1', () => resolve()));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('test server has no address');
  serverUrl = `http://127.0.0.1:${address.port}`;
}

async function runPromptDoc(args: string[]): Promise<Readonly<{ stdout: string; json: any }>> {
  const handler = commandRegistry['prompt-doc'];
  expect(handler).toBeTypeOf('function');
  const output = captureStdout();
  try {
    await handler!({ args: ['prompt-doc', ...args], rawArgv: ['prompt-doc', ...args], terminalRuntime: null });
  } finally {
    output.restore();
  }
  const stdout = output.text();
  let json: any = null;
  try {
    json = JSON.parse(stdout);
  } catch {
    json = null;
  }
  return { stdout, json };
}

function artifactRequests(): string[] {
  return requests.map((request) => `${request.method} ${request.url}`);
}

beforeEach(async () => {
  prevExitCode = process.exitCode;
  process.exitCode = undefined;
  home = await createTempDir('happier-prompt-doc-');
  requests = [];
  getResponse = null;
  beforeUpdate = null;
  await startServer();
  envScope.patch({ HAPPIER_HOME_DIR: home, HAPPIER_SERVER_URL: serverUrl, HAPPIER_WEBAPP_URL: serverUrl, HAPPIER_ACTIVE_SERVER_ID: undefined });
  reloadConfiguration();
  await writeCredentialsDataKey({ token: TOKEN, publicKey: PUBLIC_KEY, machineKey: MACHINE_KEY });
  await seedArtifact();
});

afterEach(async () => {
  if (server) await new Promise<void>((resolve) => server!.close(() => resolve()));
  server = null;
  envScope.restore();
  envScope = createEnvKeyScope(envKeys);
  reloadConfiguration();
  await removeTempDir(home);
  process.exitCode = prevExitCode;
});

describe('happier prompt-doc get', () => {
  it('returns the exact stored markdown and record versions from one exact artifact request', async () => {
    const { json } = await runPromptDoc(['get', ARTIFACT_ID, '--json']);

    expect(json).toMatchObject({
      ok: true,
      kind: 'prompt_doc_get',
      data: {
        artifactId: ARTIFACT_ID,
        header: HEADER,
        headerVersion: 3,
        bodyVersion: 7,
        seq: 11,
        doc: { v: 1, markdown: STORED_MARKDOWN, createdAtMs: 1_000, updatedAtMs: 2_000 },
      },
    });
    expect(process.exitCode).toBe(0);
    expect(requests).toEqual([{ method: 'GET', url: `/v1/artifacts/${ARTIFACT_ID}`, authorization: `Bearer ${TOKEN}`, body: null }]);
  });

  it('writes exactly the stored markdown bytes to stdout without --json', async () => {
    const { stdout } = await runPromptDoc(['get', ARTIFACT_ID]);

    expect(stdout).toBe(STORED_MARKDOWN);
    expect(artifactRequests()).toEqual([`GET /v1/artifacts/${ARTIFACT_ID}`]);
  });

  it.each([
    ['not_found', () => ({ status: 404, json: { error: 'Artifact not found' } }), { code: 'not_found' }],
    ['http_status', () => ({ status: 500, json: { error: 'Failed to get artifact' } }), { code: 'http_status', status: 500 }],
    ['invalid_response', () => ({ status: 200, json: { id: ARTIFACT_ID } }), { code: 'invalid_response' }],
    ['data_key_unavailable', () => ({
      status: 200,
      json: { ...artifactJson(), dataEncryptionKey: encodeBase64(new Uint8Array([0, ...getRandomBytes(80)]), 'base64') },
    }), { code: 'data_key_unavailable' }],
    ['header_invalid', () => ({
      status: 200,
      json: { ...artifactJson(), header: encodeBase64(encryptWithDataKey({ v: 1, kind: 'approval_request.v1', title: 'x' }, dataKey), 'base64') },
    }), { code: 'header_invalid' }],
    ['body_decrypt_failed', (s: StoredArtifact) => {
      const corrupt = decodeBase64(s.body);
      corrupt[20] ^= 0xff;
      return { status: 200, json: { ...artifactJson(), body: encodeBase64(corrupt, 'base64') } };
    }, { code: 'body_decrypt_failed' }],
    ['body_invalid', () => ({
      status: 200,
      json: { ...artifactJson(), body: encodeBase64(encryptWithDataKey({ body: JSON.stringify({ v: 2, text: 'x' }) }, dataKey), 'base64') },
    }), { code: 'body_invalid' }],
  ] as const)('classifies %s without inventing an empty document', async (_name, response, error) => {
    getResponse = response;

    const { json } = await runPromptDoc(['get', ARTIFACT_ID, '--json']);

    expect(json).toMatchObject({ ok: false, kind: 'prompt_doc_get', error });
    expect(json.data).toBeUndefined();
    expect(process.exitCode).toBe(1);
    expect(artifactRequests()).toEqual([`GET /v1/artifacts/${ARTIFACT_ID}`]);
  });

  it('classifies an unreachable server as a network failure', async () => {
    await new Promise<void>((resolve) => server!.close(() => resolve()));
    server = null;

    const { json } = await runPromptDoc(['get', ARTIFACT_ID, '--json']);

    expect(json).toMatchObject({ ok: false, kind: 'prompt_doc_get', error: { code: 'network' } });
  });

  it('reports missing credentials and missing account key material without any request', async () => {
    await removeTempDir(home);
    const missing = await runPromptDoc(['get', ARTIFACT_ID, '--json']);
    expect(missing.json).toMatchObject({ ok: false, error: { code: 'not_authenticated' } });

    // The stored shape of a token-only sign-in (no account key material), as the credential reader parses it.
    await mkdir(dirname(configuration.privateKeyFile), { recursive: true });
    await writeFile(configuration.privateKeyFile, JSON.stringify({ token: TOKEN, encryption: null }), { mode: 0o600 });
    const tokenOnly = await runPromptDoc(['get', ARTIFACT_ID, '--json']);
    expect(tokenOnly.json).toMatchObject({ ok: false, error: { code: 'encryption_key_required' } });

    expect(requests).toEqual([]);
  });
});

describe('happier prompt-doc update', () => {
  async function markdownFile(markdown: string): Promise<string> {
    const path = join(home, 'replacement.md');
    await writeFile(path, markdown, 'utf8');
    return path;
  }

  it('replaces only the markdown at the expected body version, keeping header, key and document metadata', async () => {
    const replacement = '\n# Claude Worker\n\nRole body.\n\nCorporate paragraph.\n\n';
    const before = { header: stored.header, headerVersion: stored.headerVersion, dataEncryptionKey: stored.dataEncryptionKey };

    const { json } = await runPromptDoc(['update', ARTIFACT_ID, '--expected-body-version', '7', '--markdown-file', await markdownFile(replacement), '--json']);

    expect(json).toMatchObject({ ok: true, kind: 'prompt_doc_update', data: { artifactId: ARTIFACT_ID, previousBodyVersion: 7, bodyVersion: 8 } });
    expect(artifactRequests()).toEqual([`GET /v1/artifacts/${ARTIFACT_ID}`, `POST /v1/artifacts/${ARTIFACT_ID}`]);
    expect(Object.keys(requests[1].body as object).sort()).toEqual(['body', 'expectedBodyVersion']);
    expect(requests[1].body).toMatchObject({ expectedBodyVersion: 7 });
    expect({ header: stored.header, headerVersion: stored.headerVersion, dataEncryptionKey: stored.dataEncryptionKey }).toEqual(before);
    const doc = decryptStoredDoc() as { markdown: string; createdAtMs: number; updatedAtMs: number };
    expect(doc.markdown).toBe(replacement);
    expect(doc.createdAtMs).toBe(1_000);
    expect(doc.updatedAtMs).toBeGreaterThan(2_000);

    requests = [];
    const readback = await runPromptDoc(['get', ARTIFACT_ID, '--json']);
    expect(readback.json.data).toMatchObject({ header: HEADER, headerVersion: 3, bodyVersion: 8, doc: { markdown: replacement } });
  });

  it('refuses a stale expected version without writing', async () => {
    const original = stored.body;

    const { json } = await runPromptDoc(['update', ARTIFACT_ID, '--expected-body-version', '6', '--markdown-file', await markdownFile('new'), '--json']);

    expect(json).toMatchObject({ ok: false, kind: 'prompt_doc_update', error: { code: 'version_mismatch', expectedBodyVersion: 6, currentBodyVersion: 7 } });
    expect(process.exitCode).toBe(1);
    expect(artifactRequests()).toEqual([`GET /v1/artifacts/${ARTIFACT_ID}`]);
    expect(stored.body).toBe(original);
    expect(stored.bodyVersion).toBe(7);
  });

  it('reports a concurrent change rejected by the server compare-and-set and does not retry over it', async () => {
    const concurrentBody = encryptDoc('concurrent edit', dataKey);
    beforeUpdate = () => {
      stored.body = concurrentBody;
      stored.bodyVersion = 8;
      beforeUpdate = null;
    };

    const { json } = await runPromptDoc(['update', ARTIFACT_ID, '--expected-body-version', '7', '--markdown-file', await markdownFile('mine'), '--json']);

    expect(json).toMatchObject({ ok: false, kind: 'prompt_doc_update', error: { code: 'version_mismatch', expectedBodyVersion: 7, currentBodyVersion: 8 } });
    expect(artifactRequests()).toEqual([`GET /v1/artifacts/${ARTIFACT_ID}`, `POST /v1/artifacts/${ARTIFACT_ID}`]);
    expect(stored.body).toBe(concurrentBody);
    expect((decryptStoredDoc() as { markdown: string }).markdown).toBe('concurrent edit');
  });

  it('does not write when the current document cannot be read', async () => {
    getResponse = () => ({ status: 404, json: { error: 'Artifact not found' } });

    const { json } = await runPromptDoc(['update', ARTIFACT_ID, '--expected-body-version', '7', '--markdown-file', await markdownFile('new'), '--json']);

    expect(json).toMatchObject({ ok: false, kind: 'prompt_doc_update', error: { code: 'not_found' } });
    expect(artifactRequests()).toEqual([`GET /v1/artifacts/${ARTIFACT_ID}`]);
  });
});
