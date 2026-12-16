import { describe, expect, it, onTestFinished, vi } from 'vitest';

import type { ScmHostingProvider, ScmPullRequestSummary } from '@happier-dev/protocol';

const provider: ScmHostingProvider = {
    kind: 'github',
    name: 'GitHub',
    baseUrl: 'https://github.com',
    nameWithOwner: 'happier-dev/happier',
    remoteName: 'origin',
};

const pullRequest: ScmPullRequestSummary = {
    provider,
    number: 42,
    title: 'Ship PR support',
    url: 'https://github.com/happier-dev/happier/pull/42',
    baseBranch: 'main',
    headBranch: 'feature/pr-support',
    state: 'open',
};

describe('prStatusCache', () => {
    it('returns fresh PR status entries for the same repo/provider/head/auth profile key', async () => {
        const mod = await import('./prStatusCache').catch(() => null);
        expect(mod).not.toBeNull();
        if (!mod) throw new Error('expected PR status cache module');

        const cache = mod.createPrStatusCache({ now: () => 1_000 });
        const key = {
            repoRootPath: '/repo',
            provider,
            head: 'feature/pr-support',
            authProfileKey: 'connected:default',
        };
        cache.setSuccess(key, [pullRequest]);

        expect(cache.getFresh(key)).toEqual({
            kind: 'success',
            pullRequests: [pullRequest],
            fetchedAt: 1_000,
            expiresAt: 61_000,
        });
    });

    it('expires stale entries without returning outdated PR metadata', async () => {
        const mod = await import('./prStatusCache').catch(() => null);
        expect(mod).not.toBeNull();
        if (!mod) throw new Error('expected PR status cache module');

        let now = 1_000;
        const cache = mod.createPrStatusCache({ now: () => now });
        const key = {
            repoRootPath: '/repo',
            provider,
            head: 'feature/pr-support',
            authProfileKey: 'gh-cli',
        };
        cache.setSuccess(key, [pullRequest]);
        now = 61_001;

        expect(cache.getFresh(key)).toBeNull();
    });

    it('doubles the error lifetime after each consecutive failure, up to 60 s, and resets after a success', async () => {
        // The upper end of the jitter, so the lifetimes are exact.
        const random = vi.spyOn(Math, 'random').mockReturnValue(1);
        onTestFinished(() => random.mockRestore());
        const mod = await import('./prStatusCache');
        let now = 0;
        const cache = mod.createPrStatusCache({ now: () => now });
        const key = { repoRootPath: '/repo', provider, head: 'feature/pr-support', authProfileKey: 'gh-cli' };
        const lifetimes: number[] = [];
        for (let failure = 0; failure < 5; failure += 1) {
            cache.setError(key, { kind: 'network', message: 'synthetic network failure' });
            const entry = cache.getFresh(key);
            if (!entry) throw new Error('expected a fresh error entry');
            lifetimes.push(entry.expiresAt - entry.fetchedAt);
            now = entry.expiresAt;
            expect(cache.getFresh(key)).toBeNull();
        }
        expect(lifetimes).toEqual([10_000, 20_000, 40_000, 60_000, 60_000]);

        cache.setSuccess(key, [pullRequest]);
        cache.setError(key, { kind: 'network', message: 'synthetic network failure' });
        const afterSuccess = cache.getFresh(key);
        expect(afterSuccess && afterSuccess.expiresAt - afterSuccess.fetchedAt).toBe(10_000);
    });
});
