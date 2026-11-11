import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { inspect } from 'node:util';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const serverUrl = vi.hoisted(() => ({ value: 'http://127.0.0.1:1' }));

vi.mock('./client/serverHttpBaseUrl', () => ({
  resolveServerHttpBaseUrl: () => serverUrl.value,
}));

vi.mock('@/ui/logger', () => ({
  logger: {
    debug: vi.fn(),
  },
}));

import { ApiClient } from './api';
import {
  ConnectedServiceAuthGroupCreateError,
  type ConnectedServiceAuthGroupCreateRequest,
} from './connectedServices/connectedServiceCredentialApi';

const TOKEN = 'happy-token-create-group-secret';

type RecordedRequest = Readonly<{
  method: string | undefined;
  url: string | undefined;
  headers: IncomingMessage['headers'];
  body: string;
}>;

type Responder = (request: RecordedRequest, response: ServerResponse) => void;

type LoopbackServer = Readonly<{
  url: string;
  requests: RecordedRequest[];
  close: () => Promise<void>;
}>;

const openServers: LoopbackServer[] = [];

async function startServer(responder: Responder): Promise<LoopbackServer> {
  const requests: RecordedRequest[] = [];
  const server: Server = createServer((request, response) => {
    const chunks: Buffer[] = [];
    request.on('data', (chunk: Buffer) => chunks.push(chunk));
    request.on('end', () => {
      const recorded = {
        method: request.method,
        url: request.url,
        headers: request.headers,
        body: Buffer.concat(chunks).toString('utf8'),
      };
      requests.push(recorded);
      responder(recorded, response);
    });
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  const loopback: LoopbackServer = {
    url: `http://127.0.0.1:${port}`,
    requests,
    close: () => new Promise<void>((resolve) => {
      server.closeAllConnections();
      server.close(() => resolve());
    }),
  };
  openServers.push(loopback);
  return loopback;
}

function sendJson(response: ServerResponse, status: number, body: unknown): void {
  response.writeHead(status, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
}

function createdGroup() {
  return {
    v: 1,
    serviceId: 'claude-subscription',
    groupId: 'pool-a',
    displayName: 'Pool A',
    policy: { v: 1, autoSwitch: true },
    activeProfileId: 'work',
    generation: 0,
    runtimeStateRevision: 0,
    state: { v: 1 },
    members: [
      {
        v: 1,
        serviceId: 'claude-subscription',
        groupId: 'pool-a',
        profileId: 'work',
        enabled: true,
        priority: 10,
        state: { v: 1 },
        createdAt: 1,
        updatedAt: 1,
      },
    ],
    createdAt: 1,
    updatedAt: 1,
  };
}

const createRequest: ConnectedServiceAuthGroupCreateRequest = {
  groupId: 'pool-a',
  displayName: 'Pool A',
  members: [{ profileId: 'work', priority: 10, enabled: true }],
  activeProfileId: 'work',
  policy: { autoSwitch: true },
};

async function createApi(): Promise<ApiClient> {
  return await ApiClient.create({
    token: TOKEN,
    encryption: { type: 'legacy' as const, secret: new Uint8Array(32) },
  } as any);
}

async function captureCreateError(promise: Promise<unknown>): Promise<ConnectedServiceAuthGroupCreateError> {
  const error = await promise.then(
    () => { throw new Error('expected group create to fail'); },
    (caught: unknown) => caught,
  );
  expect(error).toBeInstanceOf(ConnectedServiceAuthGroupCreateError);
  return error as ConnectedServiceAuthGroupCreateError;
}

describe('ApiClient.createConnectedServiceAuthGroup (POST /v3/connect/:serviceId/groups)', () => {
  beforeEach(() => {
    serverUrl.value = 'http://127.0.0.1:1';
  });

  afterEach(async () => {
    await Promise.all(openServers.splice(0).map((server) => server.close()));
  });

  it('posts the validated create request once with native auth and reader capabilities, returning the validated group', async () => {
    const server = await startServer((_request, response) => sendJson(response, 200, { group: createdGroup() }));
    serverUrl.value = server.url;
    const api = await createApi();

    const group = await api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest });

    expect(group).toMatchObject({
      serviceId: 'claude-subscription',
      groupId: 'pool-a',
      activeProfileId: 'work',
      generation: 0,
      policy: { autoSwitch: true },
      members: [expect.objectContaining({ profileId: 'work', priority: 10, enabled: true })],
    });
    expect(server.requests).toHaveLength(1);
    const [request] = server.requests;
    expect(request.method).toBe('POST');
    expect(request.url).toBe(
      '/v3/connect/claude-subscription/groups?happierAutoDisablePlanInvalidAccounts=1&happierPoolQuotaLimitSelection=1&happierPoolExpiryFirst=1',
    );
    expect(request.headers.authorization).toBe(`Bearer ${TOKEN}`);
    expect(request.headers.accept).toBe('application/json; happier-connected-service-auto-quota-reset=1');
    expect(request.headers['content-type']).toContain('application/json');
    expect(JSON.parse(request.body)).toEqual({
      groupId: 'pool-a',
      displayName: 'Pool A',
      members: [{ profileId: 'work', priority: 10, enabled: true }],
      activeProfileId: 'work',
      policy: { autoSwitch: true },
    });
  });

  it('rejects an invalid create request locally without contacting the server', async () => {
    const server = await startServer((_request, response) => sendJson(response, 200, { group: createdGroup() }));
    serverUrl.value = server.url;
    const api = await createApi();

    await expect(api.createConnectedServiceAuthGroup({
      serviceId: 'claude-subscription',
      request: { ...createRequest, unexpected: true } as any,
    })).rejects.toThrow();
    expect(server.requests).toHaveLength(0);
  });

  it('reports an existing group as a definite already_exists conflict', async () => {
    const server = await startServer((_request, response) => sendJson(response, 409, { error: 'connect_group_already_exists' }));
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(error.failure).toEqual({ outcome: 'already_exists', status: 409, code: 'connect_group_already_exists' });
    expect(server.requests).toHaveLength(1);
  });

  it('reports a server validation refusal as rejected with the server error code', async () => {
    const server = await startServer((_request, response) => sendJson(response, 400, { error: 'connect_group_member_profile_not_found' }));
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(error.failure).toEqual({ outcome: 'rejected', status: 400, code: 'connect_group_member_profile_not_found' });
    expect(server.requests).toHaveLength(1);
  });

  it('reports a server failure as an unknown outcome and never replays the POST', async () => {
    const server = await startServer((_request, response) => sendJson(response, 503, { error: 'unavailable' }));
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(error.failure).toEqual({ outcome: 'unknown', status: 503 });
    expect(server.requests).toHaveLength(1);
  });

  it('reports a dropped connection as an unknown outcome and never replays the POST', async () => {
    const server = await startServer((_request, response) => response.socket?.destroy());
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(error.failure).toEqual({ outcome: 'unknown', status: null });
    expect(server.requests).toHaveLength(1);
  });

  it('does not follow a redirect, so neither the POST nor the credential reaches the redirect target', async () => {
    const target = await startServer((_request, response) => sendJson(response, 200, { group: createdGroup() }));
    const server = await startServer((_request, response) => {
      response.writeHead(307, { location: `${target.url}/v3/connect/claude-subscription/groups` });
      response.end();
    });
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(error.failure).toEqual({ outcome: 'unknown', status: 307 });
    expect(server.requests).toHaveLength(1);
    expect(target.requests).toHaveLength(0);
  });

  it('reports an unparseable success body as an unknown outcome', async () => {
    const server = await startServer((_request, response) => sendJson(response, 200, { group: { groupId: 'pool-a' } }));
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(error.failure).toEqual({ outcome: 'unknown', status: 200 });
    expect(server.requests).toHaveLength(1);
  });

  it('reports a missing route (no group error code) as rejected', async () => {
    const server = await startServer((_request, response) => sendJson(response, 404, { message: 'Route not found', error: 'Not Found', statusCode: 404 }));
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(error.failure).toEqual({ outcome: 'rejected', status: 404, code: null });
  });

  it('reports the post-commit read-back 404 as an unknown outcome, not a rejection', async () => {
    const server = await startServer((_request, response) => sendJson(response, 404, { error: 'connect_group_not_found' }));
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(error.failure).toEqual({ outcome: 'unknown', status: 404 });
    expect(server.requests).toHaveLength(1);
  });

  it('reports a success body for a different group as an unknown outcome', async () => {
    const server = await startServer((_request, response) => sendJson(response, 200, { group: { ...createdGroup(), groupId: 'pool-b' } }));
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(error.failure).toEqual({ outcome: 'unknown', status: 200 });
  });

  it('reports a success body for a different service as an unknown outcome', async () => {
    const server = await startServer((_request, response) => sendJson(response, 200, { group: { ...createdGroup(), serviceId: 'openai-codex' } }));
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(error.failure).toEqual({ outcome: 'unknown', status: 200 });
  });

  it('keeps the credential out of the thrown failure', async () => {
    const server = await startServer((_request, response) => sendJson(response, 503, { error: 'unavailable' }));
    serverUrl.value = server.url;
    const api = await createApi();

    const error = await captureCreateError(api.createConnectedServiceAuthGroup({ serviceId: 'claude-subscription', request: createRequest }));

    expect(inspect(error, { depth: 10 })).not.toContain(TOKEN);
  });
});
