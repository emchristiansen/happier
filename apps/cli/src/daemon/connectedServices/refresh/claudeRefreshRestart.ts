import { CLAUDE_REFRESH_WAIT_LOG_INTERVAL_MS } from './constants';

export type ClaudeProviderTaskState = 'idle' | 'active' | 'unknown';
export type ClaudeRefreshRestartDecision = 'defer' | 'provider_idle' | 'auth_failed' | 'superseded';

export function createClaudeRefreshRestartGate() {
  const pending = new Map<object, {
    wake: () => void;
    cancel: () => void;
    fail: (profileId: string) => boolean;
    rejectedProfile: () => string | undefined;
  }>();
  return {
    authFailed(owner: object, profileId: string) { return pending.get(owner)?.fail(profileId) ?? false; },
    revisit(owner: object) { pending.get(owner)?.wake(); },
    forget(owner: object) { pending.get(owner)?.cancel(); },
    stop() { for (const request of pending.values()) request.cancel(); },

    async run<T extends { signaled: boolean }>(input: {
      owner: object;
      profileId?: string;
      authFailed?: boolean;
      stuck?: () => void;
      read: (arm: boolean) => Promise<ClaudeProviderTaskState>;
      consumeIdle: () => boolean;
      turnInProgress: () => boolean;
      request: (probe: () => Promise<ClaudeRefreshRestartDecision>, atSignal: () => ClaudeRefreshRestartDecision) => Promise<T>;
      superseded: T;
      log: (reason: ClaudeRefreshRestartDecision | 'restart_not_signaled') => void;
    }): Promise<T> {
      // Expiry cannot prove idleness or extend the provider's grant.
      // A rotation replaces the waiter, but cannot repair the credential still in this runner.
      const previous = pending.get(input.owner);
      let failed = input.authFailed === true || Boolean(input.profileId && previous?.rejectedProfile() === input.profileId);
      previous?.cancel();
      let current = true;
      let generation = 0;
      let idleGeneration: number | null = null;
      let notify!: () => void;
      let changed = new Promise<void>((resolve) => { notify = resolve; });
      const wake = () => {
        generation++;
        notify();
        changed = new Promise<void>((resolve) => { notify = resolve; });
      };
      let interrupt!: () => void;
      const interrupted = new Promise<'unknown'>((resolve) => { interrupt = () => resolve('unknown'); });
      const owner = {
        wake,
        rejectedProfile: () => current && failed ? input.profileId : undefined,
        cancel() { current = false; interrupt(); wake(); },
        fail(profileId: string) {
          if (!current || !profileId || input.profileId !== profileId) return false;
          if (!failed) {
            failed = true;
            interrupt();
            wake();
          }
          return true;
        },
      };
      pending.set(input.owner, owner);
      let deferred = false;
      let refused = false;
      function decision(): ClaudeRefreshRestartDecision {
        if (!current) return 'superseded';
        if (failed) return 'auth_failed';
        if (idleGeneration === generation && !input.turnInProgress()) return 'provider_idle';
        refused = true;
        if (!deferred) input.log('defer');
        deferred = true;
        return 'defer';
      }
      async function probe(arm: boolean) {
        if (current && !failed) {
          const observed = generation;
          const state = await Promise.race([input.read(arm).catch(() => 'unknown' as const), interrupted]);
          idleGeneration = state === 'idle' ? observed : null;
        }
        return decision();
      }
      const timer = setInterval(() => {
        if (current && !failed) input.stuck?.();
      }, CLAUDE_REFRESH_WAIT_LOG_INTERVAL_MS);
      timer.unref?.();
      try {
        for (;;) {
          const next = changed;
          const ready = await probe(false);
          if (ready === 'superseded') {
            if (deferred) input.log(ready);
            return input.superseded;
          }
          if (ready === 'defer') { await next; continue; }
          refused = false;
          const result = await input.request(() => probe(true), () => {
            let reason = decision();
            if (reason === 'provider_idle' && !input.consumeIdle()) {
              wake();
              reason = decision();
            }
            return reason;
          });
          if (!result.signaled && refused) { await next; continue; }
          if (deferred || failed) input.log(result.signaled ? (failed ? 'auth_failed' : 'provider_idle') : 'restart_not_signaled');
          return result;
        }
      } finally {
        clearInterval(timer);
        if (pending.get(input.owner) === owner) pending.delete(input.owner);
      }
    },
  };
}
