import { onTestFinished, vi } from 'vitest';

import { codexAppServerRpcClock } from '../client/codexAppServerRpcTimeout';

/** Advance native request deadlines without advancing filesystem or subprocess work. */
export function controlCodexRpcClock() {
    let now = 0;
    const pending = new Map<() => void, number>();
    const schedule = vi.spyOn(codexAppServerRpcClock, 'schedule').mockImplementation((expire, delay) => {
        pending.set(expire, now + delay);
        return () => { pending.delete(expire); };
    });
    onTestFinished(() => { schedule.mockRestore(); });
    return (elapsed: number) => {
        now += elapsed;
        for (const [expire, deadline] of pending) {
            if (deadline <= now) {
                pending.delete(expire);
                expire();
            }
        }
    };
}
