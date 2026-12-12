import { describe, expect, it } from 'vitest';

import type { TrackedSession } from '@/daemon/types';

import {
  hasTrackedConnectedServiceGroupBinding,
  readLiveConnectedServiceBinding,
  resolveTrackedConnectedServiceBindingsRaw,
} from './trackedSessionConnectedServiceBindings';

function trackedSession(overrides: Partial<TrackedSession> = {}): TrackedSession {
  return {
    startedBy: 'daemon',
    happySessionId: 'sess_1',
    pid: 123,
    spawnOptions: {
      directory: '/tmp/project',
    },
    ...overrides,
  };
}

describe('trackedSessionConnectedServiceBindings', () => {
  it('falls back to webhook metadata when spawn options do not carry connected-service bindings', () => {
    const metadataBindings = {
      v: 1 as const,
      bindingsByServiceId: {
        anthropic: {
          source: 'connected' as const,
          selection: 'group' as const,
          profileId: 'profile_1',
          groupId: 'work',
        },
      },
    };
    const tracked = trackedSession({
      happySessionMetadataFromLocalWebhook: {
        path: '/tmp/project',
        host: 'test-host',
        homeDir: '/tmp/home',
        happyHomeDir: '/tmp/home/.happier',
        happyLibDir: '/tmp/home/.happier/lib',
        happyToolsDir: '/tmp/home/.happier/tools',
        connectedServices: metadataBindings,
      },
    });

    expect(resolveTrackedConnectedServiceBindingsRaw(tracked)).toBe(metadataBindings);
    expect(hasTrackedConnectedServiceGroupBinding({
      tracked,
      serviceId: 'anthropic',
      groupId: 'work',
    })).toBe(true);
  });

  it('prefers the launch copy over webhook metadata that is not newer', () => {
    const tracked = trackedSession({
      spawnOptions: {
        directory: '/tmp/project',
        connectedServicesUpdatedAt: 200,
        connectedServices: {
          v: 1,
          bindingsByServiceId: {
            anthropic: {
              source: 'connected',
              selection: 'group',
              profileId: 'profile_live',
              groupId: 'live',
            },
          },
        },
      },
      happySessionMetadataFromLocalWebhook: {
        path: '/tmp/project',
        host: 'test-host',
        homeDir: '/tmp/home',
        happyHomeDir: '/tmp/home/.happier',
        happyLibDir: '/tmp/home/.happier/lib',
        connectedServicesUpdatedAt: 100,
        happyToolsDir: '/tmp/home/.happier/tools',
        connectedServices: {
          v: 1,
          bindingsByServiceId: {
            anthropic: {
              source: 'connected',
              selection: 'group',
              profileId: 'profile_stale',
              groupId: 'stale',
            },
          },
        },
      },
    });

    expect(hasTrackedConnectedServiceGroupBinding({
      tracked,
      serviceId: 'anthropic',
      groupId: 'live',
    })).toBe(true);
    expect(hasTrackedConnectedServiceGroupBinding({
      tracked,
      serviceId: 'anthropic',
      groupId: 'stale',
    })).toBe(false);
  });
});

describe('the session binding record holding the latest adoption (12-12 08:10)', () => {
  // A Claude session on member acct-a whose recovery moved it to acct-b: the runner was launched with
  // acct-a applied and acct-b pending; the adoption of acct-b was then written to its metadata.
  const launchCopy = {
    v: 1 as const,
    bindingsByServiceId: {
      'claude-subscription': {
        source: 'connected' as const, selection: 'group' as const, groupId: 'claude-all',
        member: { assignment: 'per_session' as const, profileId: 'acct-a', decisionId: 'd-a', reason: 'initial_sampled' as const, appliedAtMs: 1 },
        materializedAssignment: { profileId: 'acct-b', decisionId: 'd-b', reason: 'failover' as const, fromProfileId: 'acct-a', materializedAtMs: 900 },
      },
    },
  };
  const adopted = {
    v: 1 as const,
    bindingsByServiceId: {
      'claude-subscription': {
        source: 'connected' as const, selection: 'group' as const, groupId: 'claude-all', appliedProfileId: 'acct-b',
        member: { assignment: 'per_session' as const, profileId: 'acct-b', decisionId: 'd-b', reason: 'failover' as const, fromProfileId: 'acct-a', appliedAtMs: 1500 },
      },
    },
  };
  const tracked = trackedSession({
    spawnOptions: { directory: '/tmp/project', connectedServices: launchCopy, connectedServicesUpdatedAt: 1000 },
    happySessionMetadataFromLocalWebhook: {
      path: '/tmp/project', host: 'test-host', homeDir: '/tmp/home', happyHomeDir: '/tmp/home/.happier',
      happyLibDir: '/tmp/home/.happier/lib', happyToolsDir: '/tmp/home/.happier/tools',
      connectedServices: adopted, connectedServicesUpdatedAt: 2000,
    },
  });

  it('reads the member and pending target from the newer stored record, never the superseded launch copy', () => {
    expect(resolveTrackedConnectedServiceBindingsRaw(tracked)).toBe(adopted);
    expect(readLiveConnectedServiceBinding(tracked, 'claude-subscription')).toMatchObject({ member: { decisionId: 'd-b', profileId: 'acct-b' } });
    expect(readLiveConnectedServiceBinding(tracked, 'claude-subscription')).not.toHaveProperty('materializedAssignment');
  });

  it('reads a launch copy a later switch stamped after the stored record', () => {
    const switched = trackedSession({
      ...tracked,
      spawnOptions: { directory: '/tmp/project', connectedServices: launchCopy, connectedServicesUpdatedAt: 3000 },
    });
    expect(resolveTrackedConnectedServiceBindingsRaw(switched)).toBe(launchCopy);
  });
});
