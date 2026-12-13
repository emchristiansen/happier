export type ClaudeProviderTaskState = 'idle' | 'active' | 'unknown';
export type ClaudeRefreshRestartDecision = 'defer' | 'provider_idle' | 'superseded';

export function createClaudeRefreshRestartGate() {
  const pending = new Map<object, { wake: () => void; cancel: () => void }>();
  return {
    revisit(owner: object) { pending.get(owner)?.wake(); },
    forget(owner: object) { pending.get(owner)?.cancel(); },
    stop() { for (const request of pending.values()) request.cancel(); },

    async run<T extends { signaled: boolean }>(input: {
      owner: object;
      read: (arm: boolean) => Promise<ClaudeProviderTaskState>;
      consumeIdle: () => boolean;
      turnInProgress: () => boolean;
      request: (probe: () => Promise<ClaudeRefreshRestartDecision>, atSignal: () => ClaudeRefreshRestartDecision) => Promise<T>;
      superseded: T;
      log: (reason: ClaudeRefreshRestartDecision | 'restart_not_signaled') => void;
    }): Promise<T> {
      // Expiry cannot prove idleness or extend the provider's grant.
      // A later rotation replaces the waiter, but still needs a fresh idle observation.
      pending.get(input.owner)?.cancel();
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
      const owner = { wake, cancel() { current = false; interrupt(); wake(); } };
      pending.set(input.owner, owner);
      let deferred = false;
      let refused = false;
      function decision(): ClaudeRefreshRestartDecision {
        if (!current) return 'superseded';
        if (idleGeneration === generation && !input.turnInProgress()) return 'provider_idle';
        refused = true;
        if (!deferred) input.log('defer');
        deferred = true;
        return 'defer';
      }
      async function probe(arm: boolean) {
        if (current) {
          const observed = generation;
          const state = await Promise.race([input.read(arm).catch(() => 'unknown' as const), interrupted]);
          idleGeneration = state === 'idle' ? observed : null;
        }
        return decision();
      }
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
          if (deferred) input.log(result.signaled ? 'provider_idle' : 'restart_not_signaled');
          return result;
        }
      } finally {
        if (pending.get(input.owner) === owner) pending.delete(input.owner);
      }
    },
  };
}
