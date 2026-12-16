import type { ScmHostingProvider, ScmPullRequestSummary } from '@happier-dev/protocol';
import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';
import { cappedExponentialJitterDelay } from '@/utils/time';

export type PrStatusCacheKey = Readonly<{
    repoRootPath: string;
    provider: ScmHostingProvider;
    head: string;
    authProfileKey: string;
}>;

export type PrStatusCacheSuccessEntry = Readonly<{
    kind: 'success';
    pullRequests: readonly ScmPullRequestSummary[];
    fetchedAt: number;
    expiresAt: number;
}>;

export type PrStatusCacheErrorKind = 'auth' | 'not-found' | 'network';

export type PrStatusCacheErrorEntry = Readonly<{
    kind: 'error';
    errorKind: PrStatusCacheErrorKind;
    error: string;
    fetchedAt: number;
    expiresAt: number;
}>;

export type PrStatusCacheEntry = PrStatusCacheSuccessEntry | PrStatusCacheErrorEntry;

export type PrStatusCache = Readonly<{
    getFresh(key: PrStatusCacheKey): PrStatusCacheEntry | null;
    setSuccess(key: PrStatusCacheKey, pullRequests: readonly ScmPullRequestSummary[]): void;
    setError(key: PrStatusCacheKey, error: Readonly<{ kind: PrStatusCacheErrorKind; message: string }>): void;
    invalidate(key: Partial<Pick<PrStatusCacheKey, 'repoRootPath' | 'head'>>): void;
}>;

const SUCCESS_TTL_MS = 60_000;
const AUTH_ERROR_TTL_MS = 30_000;
const NOT_FOUND_TTL_MS = 30_000;
const NETWORK_ERROR_TTL_MS = 10_000;
// The error lifetimes above are the first retry delay after a failure; each further consecutive failure for the same
// key doubles it, up to MAX_ERROR_TTL_MS. Eric, 2026-12-09: retries must never multiply load. Before, a network error
// (a gh timeout included) was retried every 10 s per pull request for as long as it lasted.
const MAX_ERROR_TTL_MS = TIMEOUT_FLOOR_MS;

function buildKey(input: PrStatusCacheKey): string {
    return JSON.stringify({
        repoRootPath: input.repoRootPath,
        providerKind: input.provider.kind,
        providerBaseUrl: input.provider.baseUrl,
        nameWithOwner: input.provider.nameWithOwner,
        head: input.head,
        authProfileKey: input.authProfileKey,
    });
}

function resolveFirstErrorTtlMs(kind: PrStatusCacheErrorKind): number {
    switch (kind) {
        case 'auth':
            return AUTH_ERROR_TTL_MS;
        case 'not-found':
            return NOT_FOUND_TTL_MS;
        case 'network':
            return NETWORK_ERROR_TTL_MS;
    }
}

export function createPrStatusCache(params?: Readonly<{
    now?: () => number;
}>): PrStatusCache {
    const now = params?.now ?? Date.now;
    const entries = new Map<string, PrStatusCacheEntry>();
    /** Consecutive errors for each key since its last success or invalidation. */
    const consecutiveErrors = new Map<string, number>();

    return {
        getFresh(key) {
            const entry = entries.get(buildKey(key));
            if (!entry) return null;
            if (entry.expiresAt <= now()) {
                entries.delete(buildKey(key));
                return null;
            }
            return entry;
        },
        setSuccess(key, pullRequests) {
            const fetchedAt = now();
            consecutiveErrors.delete(buildKey(key));
            entries.set(buildKey(key), {
                kind: 'success',
                pullRequests: [...pullRequests],
                fetchedAt,
                expiresAt: fetchedAt + SUCCESS_TTL_MS,
            });
        },
        setError(key, error) {
            const fetchedAt = now();
            const rawKey = buildKey(key);
            const errorCount = (consecutiveErrors.get(rawKey) ?? 0) + 1;
            consecutiveErrors.set(rawKey, errorCount);
            // Jittered so that pull requests that failed together do not all refetch in the same instant.
            const ttlMs = cappedExponentialJitterDelay(errorCount, resolveFirstErrorTtlMs(error.kind), MAX_ERROR_TTL_MS);
            entries.set(buildKey(key), {
                kind: 'error',
                errorKind: error.kind,
                error: error.message,
                fetchedAt,
                expiresAt: fetchedAt + ttlMs,
            });
        },
        invalidate(partial) {
            for (const rawKey of new Set([...entries.keys(), ...consecutiveErrors.keys()])) {
                const parsed = JSON.parse(rawKey) as Partial<PrStatusCacheKey>;
                if (partial.repoRootPath && parsed.repoRootPath !== partial.repoRootPath) continue;
                if (partial.head && parsed.head !== partial.head) continue;
                entries.delete(rawKey);
                consecutiveErrors.delete(rawKey);
            }
        },
    };
}

export const defaultPrStatusCache = createPrStatusCache();
