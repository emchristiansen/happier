import type { PendingRunnerRestart } from '@/daemon/plannedRunnerRestart/requestPlannedRunnerRestart';
import { CLAUDE_REFRESH_WAIT_LOG_INTERVAL_MS } from './constants';

export type ClaudeProviderTaskState = 'idle' | 'active' | 'unknown';
export type ClaudeRefreshRestartDecision = 'defer' | 'provider_idle' | 'auth_failed' | 'superseded';

// Object identity ties a rejection to one recovery even when the provider omits its revision.
export type ClaudeRefreshRejection = Readonly<{ credentialRevision: string | null }>;

export function createClaudeRefreshRestartGate(parked?: ReadonlySet<PendingRunnerRestart>) {
  let rejected = new WeakMap<object, { profileId: string; cause: ClaudeRefreshRejection }>();
  const pending = new Map<object, {
    matchesLaunch: (profileId: string, revision: string) => boolean;
    wake: () => void;
    cancel: () => void;
    fail: (profileId: string) => boolean;
    rejectedProfile: () => string | undefined;
  }>();
  function forget(owner: object) {
    rejected.delete(owner);
    pending.get(owner)?.cancel();
  }
  return {
    authFailed(owner: object, profileId: string, cause?: ClaudeRefreshRejection) {
      if (!profileId) return false;
      if (pending.get(owner)?.fail(profileId)) return true;
      if (cause) rejected.set(owner, { profileId, cause });
      // No waiter took over, so the caller must still perform recovery.
      return false;
    },
    matchesLaunch(owner: object, profileId: string, revision: string) {
      return pending.get(owner)?.matchesLaunch(profileId, revision) ?? false;
    },
    revisit(owner: object) { pending.get(owner)?.wake(); },
    forget,
    hotApplied(owner: object, services: readonly string[]) {
      if (services.includes('claude-subscription')) forget(owner);
    },
    stop() {
      rejected = new WeakMap();
      for (const request of pending.values()) request.cancel();
    },

    async run<T extends { signaled: boolean }>(input: {
      owner: object;
      profileId?: string;
      launchRevision?: string | null;
      authFailed?: boolean;
      rejection?: ClaudeRefreshRejection;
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
      const early = rejected.get(input.owner);
      const matches = early && early.profileId === input.profileId && early.cause === input.rejection;
      if (matches || input.authFailed) rejected.delete(input.owner);
      let failed = input.authFailed === true || matches === true
        || Boolean(input.profileId && previous?.rejectedProfile() === input.profileId);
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
        wake() {
          wake();
          // Live events must reach the inner boundary wait too. The log timer only wakes this gate.
          if (!parked) return;
          for (const entry of parked) {
            if (entry.tracked === input.owner) entry.wake();
          }
        },
        matchesLaunch: (profileId: string, revision: string) =>
          current && input.profileId === profileId && Boolean(revision) && input.launchRevision === revision,
        rejectedProfile: () => current && failed ? input.profileId : undefined,
        cancel() { current = false; interrupt(); wake(); },
        fail(profileId: string) {
          if (!current || !profileId || input.profileId !== profileId) return false;
          if (!failed) {
            failed = true;
            interrupt();
            owner.wake();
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
      let reportWait = false;
      const timer = setInterval(() => {
        if (!current || failed) return;
        reportWait = true;
        wake();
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
          if (ready === 'defer') {
            // If a wake overtook this read, the next probe owns the report.
            if (reportWait && next === changed) {
              reportWait = false;
              input.stuck?.();
            }
            await next;
            continue;
          }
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
