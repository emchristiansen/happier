import { createPendingRunnerRestarts, type BoundaryResult, type RestartAttempt } from '@/daemon/plannedRunnerRestart/requestPlannedRunnerRestart';
import { CLAUDE_REFRESH_WAIT_LOG_INTERVAL_MS } from './constants';

export type ClaudeProviderTaskState = 'idle' | 'active' | 'unknown';
export type ClaudeRefreshRestartDecision = 'defer' | 'provider_idle' | 'auth_failed' | 'superseded';

// Object identity ties a rejection to one recovery even when the provider omits its revision.
export type ClaudeRefreshRejection = Readonly<{ credentialRevision: string | null }>;

export function createClaudeRefreshRestartGate(pending = createPendingRunnerRestarts()) {
  let rejected = new WeakMap<object, { profileId: string; cause: ClaudeRefreshRejection }>();
  const providers = new Map<object, {
    profileId?: string;
    launchRevision?: string | null;
    failed: boolean;
    interrupt: () => void;
  }>();
  function forget(owner: object) {
    rejected.delete(owner);
    if (providers.delete(owner)) pending.forget(owner);
  }
  return {
    authFailed(owner: object, profileId: string, cause?: ClaudeRefreshRejection) {
      if (!profileId) return false;
      const provider = providers.get(owner);
      if (provider?.profileId === profileId) {
        if (!provider.failed) {
          provider.failed = true;
          provider.interrupt();
          pending.revisit(owner);
        }
        return true;
      }
      if (cause) rejected.set(owner, { profileId, cause });
      return false;
    },
    matchesLaunch(owner: object, profileId: string, revision: string) {
      const provider = providers.get(owner);
      return provider?.profileId === profileId && Boolean(revision) && provider.launchRevision === revision;
    },
    revisit: pending.revisit,
    forget,
    hotApplied(owner: object, services: readonly string[]) {
      if (services.includes('claude-subscription')) forget(owner);
    },
    stop() {
      rejected = new WeakMap();
      for (const owner of providers.keys()) forget(owner);
    },

    async run<T extends { signaled: boolean } & BoundaryResult>(input: {
      owner: object;
      profileId?: string;
      launchRevision?: string | null;
      authFailed?: boolean;
      rejection?: ClaudeRefreshRejection;
      stuck?: () => void;
      read: (arm: boolean) => Promise<ClaudeProviderTaskState>;
      consumeIdle: () => boolean;
      turnInProgress: () => boolean;
      request: (probe: () => Promise<ClaudeRefreshRestartDecision>, atSignal: () => ClaudeRefreshRestartDecision, attempt: RestartAttempt) => Promise<T>;
      superseded: T;
      log: (reason: ClaudeRefreshRestartDecision | 'restart_not_signaled') => void;
    }): Promise<T> {
      const previous = providers.get(input.owner);
      const early = rejected.get(input.owner);
      const matches = early && early.profileId === input.profileId && early.cause === input.rejection;
      if (matches || input.authFailed) rejected.delete(input.owner);
      let interrupt!: () => void;
      const interrupted = new Promise<'unknown'>((resolve) => { interrupt = () => resolve('unknown'); });
      const provider = {
        profileId: input.profileId, launchRevision: input.launchRevision, interrupt,
        failed: input.authFailed === true || matches === true
          || Boolean(input.profileId && previous?.failed && previous.profileId === input.profileId),
      };
      providers.set(input.owner, provider);
      let deferred = false;
      let nextReport = Date.now() + CLAUDE_REFRESH_WAIT_LOG_INTERVAL_MS;
      try {
        return await pending.run<T>({
          owner: input.owner,
          superseded: input.superseded,
          onCancel: interrupt,
          providerCheckMs: CLAUDE_REFRESH_WAIT_LOG_INTERVAL_MS,
          attempt: async (attempt) => {
            let idle = false;
            let refused = false;
            function decision(): ClaudeRefreshRestartDecision {
              if (!attempt.current()) return 'superseded';
              if (provider.failed) return 'auth_failed';
              if (idle && !attempt.changed() && !input.turnInProgress()) return 'provider_idle';
              refused = true;
              if (!deferred) input.log('defer');
              deferred = true;
              return 'defer';
            }
            async function probe(arm: boolean) {
              if (attempt.current() && !provider.failed) {
                const state = await Promise.race([input.read(arm).catch(() => 'unknown' as const), interrupted]);
                idle = state === 'idle';
              }
              return decision();
            }
            const ready = await probe(false);
            if (ready === 'superseded') return input.superseded;
            if (ready === 'defer') {
              if (!attempt.changed() && Date.now() >= nextReport) {
                input.stuck?.();
                nextReport = Date.now() + CLAUDE_REFRESH_WAIT_LOG_INTERVAL_MS;
              }
              return 'provider';
            }
            const result = await input.request(() => probe(true), () => {
              const reason = decision();
              if (reason !== 'provider_idle' || input.consumeIdle()) return reason;
              idle = false;
              return decision();
            }, attempt);
            if (result.waitFor) return result.waitFor;
            if (!result.signaled && refused) return 'provider';
            if (deferred || provider.failed) input.log(result.signaled ? (provider.failed ? 'auth_failed' : 'provider_idle') : 'restart_not_signaled');
            return result;
          },
        });
      } finally {
        if (providers.get(input.owner) === provider) providers.delete(input.owner);
      }
    },
  };
}
