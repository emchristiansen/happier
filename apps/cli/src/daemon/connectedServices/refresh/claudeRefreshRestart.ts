import { CLAUDE_SUBSCRIPTION_RESTART_RESERVE_MS } from './constants';

export type ClaudeProviderTaskState = 'idle' | 'active' | 'unknown';
export type ClaudeRefreshRestartDecision = 'defer' | 'provider_idle' | 'old_token_expiry_deadline' | 'superseded';

export function createClaudeRefreshRestartGate() {
  const pending = new Map<object, { wake: () => void; cancel: () => void }>();
  const retiring = new WeakMap<object, { binding: string; deadline: number }>();
  return {
    revisit(owner: object) { pending.get(owner)?.wake(); },
    forget(owner: object) { retiring.delete(owner); pending.get(owner)?.cancel(); },
    stop() { for (const request of pending.values()) request.cancel(); },

    async run<T extends { signaled: boolean }>(input: {
      owner: object;
      expiresAt: number;
      binding: string;
      read: (arm: boolean) => Promise<ClaudeProviderTaskState>;
      consumeIdle: () => boolean;
      turnInProgress: () => boolean;
      request: (probe: () => Promise<ClaudeRefreshRestartDecision>, atSignal: () => ClaudeRefreshRestartDecision) => Promise<T>;
      superseded: T;
      log: (reason: ClaudeRefreshRestartDecision | 'restart_not_signaled') => void;
    }): Promise<T> {
      // Later rotations change the intended revision, but the runner still has its first credential.
      const previous = retiring.get(input.owner);
      const deadline = Math.min(previous?.binding === input.binding ? previous.deadline : Infinity,
        input.expiresAt - CLAUDE_SUBSCRIPTION_RESTART_RESERVE_MS);
      retiring.set(input.owner, { binding: input.binding, deadline });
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
      const timer = setTimeout(() => { interrupt(); wake(); }, Math.max(0, deadline - Date.now()));
      timer.unref?.();
      let deferred = false;
      let refused = false;
      function decision(): ClaudeRefreshRestartDecision {
        if (!current) return 'superseded';
        if (Date.now() >= deadline) return 'old_token_expiry_deadline';
        if (idleGeneration === generation && !input.turnInProgress()) return 'provider_idle';
        refused = true;
        if (!deferred) input.log('defer');
        deferred = true;
        return 'defer';
      }
      async function probe(arm: boolean) {
        if (current && Date.now() < deadline) {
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
          let atSignal = ready;
          const result = await input.request(() => probe(true), () => {
            let reason = decision();
            if (reason === 'provider_idle' && !input.consumeIdle()) {
              wake();
              reason = decision();
            }
            if (reason === 'provider_idle' || reason === 'old_token_expiry_deadline') atSignal = reason;
            return reason;
          });
          if (!result.signaled && refused) { await next; continue; }
          if (deferred || atSignal === 'old_token_expiry_deadline') input.log(result.signaled ? atSignal : 'restart_not_signaled');
          return result;
        }
      } finally {
        clearTimeout(timer);
        if (pending.get(input.owner) === owner) pending.delete(input.owner);
      }
    },
  };
}
