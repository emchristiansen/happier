import { expect, vi } from 'vitest';
import { PendingInputCustody } from '@/agent/runtime/sessionInput/pendingInputCustody';
import type { SessionProviderInputOutcome } from '@/api/session/sessionClient';

export type CustodyProbe = {
    claim: PendingInputCustody;
    observe: (outcome: SessionProviderInputOutcome) => void;
    stop: AbortController;
};

/** Run once to discover suspension points, then fail each one with a new launch and claim. */
export async function checkLauncherCustody(run: (probe: CustodyProbe) => Promise<void>) {
    const points = new Set<string>();
    async function launch(target?: string) {
        const stop = new AbortController();
        const release = vi.fn();
        const claim = new PendingInputCustody('local-1', release, () => {}, 123);
        let accepted = false;
        const observe = (outcome: SessionProviderInputOutcome) => {
            if (outcome.localId !== claim.localId || outcome.kind !== 'accepted') return;
            accepted = true;
            claim.settle('accepted');
        };
        let injected = false;
        const fault = new Error('launcher suspension failure');
        vi.stubGlobal('__pendingAwait', (site: string) => {
            if (!claim.held || injected) return;
            points.add(site);
            if (site !== target) return;
            injected = true;
            stop.abort();
            throw fault;
        });
        try {
            await run({ claim, observe, stop });
        } catch (error) {
            if (error !== fault) throw error;
        } finally {
            vi.unstubAllGlobals();
        }
        expect(claim.held, target).toBe(false);
        expect(claim.outcome, target).toBeDefined();
        expect(release, target).toHaveBeenCalledTimes(accepted ? 0 : 1);
        if (target) expect(injected, target).toBe(true);
        else expect(accepted).toBe(true);
    }
    await launch();
    expect(points.size).toBeGreaterThan(0);
    const covered = [...points];
    for (const point of covered) await launch(point);
    console.info('Custody suspension points', covered.map(point => point.split(':').slice(0, 2).join(':')).join(', '));
}
