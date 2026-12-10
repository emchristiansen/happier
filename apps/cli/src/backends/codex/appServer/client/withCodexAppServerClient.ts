import type { DiscoveryLifetime } from '@/capabilities/probes/catalogProbeLifecycle';
import { createCodexAppServerClient, type CodexAppServerClient, type CodexAppServerRequestOptions } from './createCodexAppServerClient';
import { logger } from '@/ui/logger';
import type { CodexSqliteLaunch } from '../../connectedServices/codexStateFileNames';

/**
 * A client is cancelled by `signal`, keeping each request's own timer, or runs under a discovery
 * `lifetime`: then initialize and every request `run` makes wait on the lifetime alone.
 */
export type CodexAppServerClientLifecycle =
    | Readonly<{ signal?: AbortSignal; lifetime?: undefined }>
    | Readonly<{ lifetime: DiscoveryLifetime; signal?: undefined }>;

export async function withCodexAppServerClient<T>(params: Readonly<{
    processEnv?: NodeJS.ProcessEnv;
    cwd?: string;
    runtimeStore?: CodexSqliteLaunch;
    onCleanup?: (cleanup: () => Promise<void>) => void;
    run: (client: CodexAppServerClient) => Promise<T>;
}> & CodexAppServerClientLifecycle): Promise<T> {
    const signal = params.lifetime?.signal ?? params.signal;
    const lifetimeRequest: CodexAppServerRequestOptions | undefined = params.lifetime
        ? { signal: params.lifetime.signal, timeoutMs: null }
        : undefined;
    const initializeRequestOptions = lifetimeRequest ?? (signal ? { signal } : undefined);
    const client = await createCodexAppServerClient({
        processEnv: params.processEnv,
        cwd: params.cwd,
        runtimeStore: params.runtimeStore,
        ...(initializeRequestOptions ? { initializeRequestOptions } : {}),
        onCleanup: params.onCleanup,
    });
    const onAbort = () => {
        void client.dispose().catch(() => logger.infoFile('[codex] Catalog cancellation cleanup failed'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });
    try {
        signal?.throwIfAborted();
        const lifetime = params.lifetime;
        const runClient: CodexAppServerClient = lifetime
            ? { ...client, request: (method, requestParams, options) => client.request(method, requestParams, {
                timeoutMs: null,
                signal: options?.signal ? AbortSignal.any([options.signal, lifetime.signal]) : lifetime.signal,
            }) }
            : client;
        return await params.run(runClient);
    } finally {
        signal?.removeEventListener('abort', onAbort);
        await client.dispose();
    }
}
