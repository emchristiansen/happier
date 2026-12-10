import { FeaturesResponseSchema, TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';
import { createServer } from 'node:http';
import { afterEach, describe, expect, it, onTestFinished, vi } from 'vitest';

import {
  fetchServerFeaturesSnapshot,
  observeServerFeaturesSnapshot,
  resetServerFeaturesClientForTests,
} from './serverFeaturesClient';

const payload = FeaturesResponseSchema.parse({ features: {}, capabilities: {} });

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  resetServerFeaturesClientForTests();
});

describe('fetchServerFeaturesSnapshot', () => {
  it('times out a stalled response body and permits a subsequent healthy observation', async () => {
    let shouldStall = true;
    let markStalled!: () => void;
    const stalled = new Promise<void>((resolve) => { markStalled = resolve; });
    const server = createServer((_request, response) => {
      response.writeHead(200, { 'content-type': 'application/json' });
      if (shouldStall) {
        response.write('{"features":', () => markStalled());
      } else {
        response.end(JSON.stringify(payload));
      }
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    try {
      const address = server.address();
      if (!address || typeof address === 'string') throw new Error('Expected a TCP listener');
      const serverUrl = `http://127.0.0.1:${address.port}`;
      // The attempt timeout is held at the 60 s floor (Eric, 2026-12-09), so the abort timer is faked and advanced.
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
      const observation = observeServerFeaturesSnapshot({ serverUrl, timeoutMs: TIMEOUT_FLOOR_MS });
      await stalled;
      await vi.advanceTimersByTimeAsync(TIMEOUT_FLOOR_MS);
      await expect(observation).resolves.toEqual({ status: 'error', reason: 'timeout' });
      vi.useRealTimers();
      shouldStall = false;
      await expect(observeServerFeaturesSnapshot({ serverUrl })).resolves.toMatchObject({ status: 'ready' });
    } finally {
      server.closeAllConnections();
      await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    }
  });

  it('supports a fresh bearer-authenticated public observation through an injected fetch boundary', async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify(payload), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    }));

    await expect(observeServerFeaturesSnapshot({
      serverUrl: 'https://example.test',
      token: 'home-token',
      fetchImpl,
    })).resolves.toMatchObject({ status: 'ready' });
    expect(fetchImpl).toHaveBeenCalledWith(
      'https://example.test/v1/features',
      expect.objectContaining({
        headers: { Authorization: 'Bearer home-token' },
        redirect: 'manual',
      }),
    );
  });

  it('aborts a fresh observation when the caller cancels before the attempt timeout', async () => {
    const controller = new AbortController();
    const fetchImpl = vi.fn((_url: string | URL | Request, init?: RequestInit) => new Promise<Response>((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => {
        reject(Object.assign(new Error('aborted'), { name: 'AbortError' }));
      }, { once: true });
    }));

    const pending = observeServerFeaturesSnapshot({
      serverUrl: 'https://example.test',
      fetchImpl: fetchImpl as unknown as typeof fetch,
      signal: controller.signal,
    });
    await vi.waitFor(() => expect(fetchImpl).toHaveBeenCalledOnce());
    controller.abort();

    const result = await Promise.race([
      pending,
      new Promise<'still_waiting'>((resolve) => setTimeout(() => resolve('still_waiting'), 1_000)),
    ]);
    expect(result).toMatchObject({ status: 'error' });
  });

  it('does not let one caller wait budget cancel the shared request', async () => {
    vi.useFakeTimers();
    let resolveFetch!: (response: Response) => void;
    const fetchMock = vi.fn(() => new Promise<Response>((resolve) => { resolveFetch = resolve; }));
    vi.stubGlobal('fetch', fetchMock);

    const impatient = fetchServerFeaturesSnapshot({ serverUrl: 'https://example.test', timeoutMs: 10 });
    const patient = fetchServerFeaturesSnapshot({ serverUrl: 'https://example.test', timeoutMs: 100 });
    await vi.advanceTimersByTimeAsync(10);
    await expect(impatient).resolves.toEqual({ status: 'error', reason: 'timeout' });

    resolveFetch(new Response(JSON.stringify(payload), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    }));
    await expect(patient).resolves.toMatchObject({ status: 'ready' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('preserves the last ready snapshot across a transient refresh failure', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify(payload), { status: 200 }))
      .mockRejectedValueOnce(new TypeError('offline'));
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchServerFeaturesSnapshot({ serverUrl: 'https://example.test' })).resolves.toMatchObject({ status: 'ready' });
    // Advance beyond the ready TTL to force a refresh without exposing a stale
    // negative decision when that refresh encounters a transient failure.
    vi.useFakeTimers();
    vi.setSystemTime(Date.now() + 10 * 60_000 + 1);
    await expect(fetchServerFeaturesSnapshot({ serverUrl: 'https://example.test' })).resolves.toMatchObject({ status: 'ready' });
  });

  it('preserves the last ready snapshot across a transient response status', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify(payload), { status: 200 }))
      .mockResolvedValueOnce(new Response('{}', { status: 503 }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchServerFeaturesSnapshot({ serverUrl: 'https://example.test' })).resolves.toMatchObject({ status: 'ready' });
    vi.useFakeTimers();
    vi.setSystemTime(Date.now() + 10 * 60_000 + 1);
    await expect(fetchServerFeaturesSnapshot({ serverUrl: 'https://example.test' })).resolves.toMatchObject({ status: 'ready' });
  });

  it('doubles the error lifetime after each consecutive failure, up to 60 s', async () => {
    // The upper end of the jitter, so the lifetimes are exact.
    const random = vi.spyOn(Math, 'random').mockReturnValue(1);
    onTestFinished(() => random.mockRestore());
    vi.useFakeTimers();
    vi.setSystemTime(0);
    const fetchMock = vi.fn(async () => {
      throw new TypeError('offline');
    });
    vi.stubGlobal('fetch', fetchMock);
    const read = async () => await fetchServerFeaturesSnapshot({ serverUrl: 'https://example.test' });

    let at = 0;
    await expect(read()).resolves.toMatchObject({ status: 'error' });
    for (const [index, lifetimeMs] of [5_000, 10_000, 20_000, 40_000, 60_000, 60_000].entries()) {
      vi.setSystemTime(at + lifetimeMs - 1);
      await read();
      expect(fetchMock).toHaveBeenCalledTimes(index + 1);
      at += lifetimeMs;
      vi.setSystemTime(at);
      await read();
      expect(fetchMock).toHaveBeenCalledTimes(index + 2);
    }
  });

  it('does not preserve a ready snapshot across a non-retryable response status', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify(payload), { status: 200 }))
      .mockResolvedValueOnce(new Response('{}', { status: 403 }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchServerFeaturesSnapshot({ serverUrl: 'https://example.test' })).resolves.toMatchObject({ status: 'ready' });
    vi.useFakeTimers();
    vi.setSystemTime(Date.now() + 10 * 60_000 + 1);
    await expect(fetchServerFeaturesSnapshot({ serverUrl: 'https://example.test' })).resolves.toEqual({
      status: 'error',
      reason: 'response_status',
      httpStatus: 403,
    });
  });
});
