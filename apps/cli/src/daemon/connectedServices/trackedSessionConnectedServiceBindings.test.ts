import { describe, expect, it } from 'vitest';

import type { TrackedSession } from '@/daemon/types';

import {
  hasTrackedConnectedServiceGroupBinding,
  mergeReportedSessionMetadata,
  readLiveConnectedServiceBinding,
  resolveLaunchConnectedServicesStamp,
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

describe('the stamp a launch copy carries', () => {
  const pool = { v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'group', groupId: 'codex-all' } } };
  const drawn = { v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'group', groupId: 'codex-all',
    materializedAssignment: { profileId: 'acct-b', decisionId: 'd-1', reason: 'initial_sampled', materializedAtMs: 5 } } } };

  it('keeps the read record\'s stamp when the launch only re-resolves it (a respawn), so a later stored write stays newer', () => {
    const reordered = { bindingsByServiceId: { 'openai-codex': { groupId: 'codex-all', selection: 'group', source: 'connected' } }, v: 1 };
    expect(resolveLaunchConnectedServicesStamp({ read: { connectedServices: pool, connectedServicesUpdatedAt: 1000 }, launched: reordered, stored: { connectedServicesUpdatedAt: 2000 }, nowMs: 5000 })).toBe(1000);
    expect(resolveLaunchConnectedServicesStamp({ read: { connectedServices: pool }, launched: pool, stored: null, nowMs: 5000 })).toBeNull();
  });

  it('keeps the stamp when resolution drops evidence fields a spawn does not carry (a resume of an applied member)', () => {
    const applied = { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all',
      profileId: 'acct-a', appliedProfileId: 'acct-a',
      member: { assignment: 'per_session', profileId: 'acct-a', decisionId: 'd-a', reason: 'initial_sampled', appliedAtMs: 1 } } } };
    const canonical = { v: 1, bindingsByServiceId: { 'claude-subscription': { source: 'connected', selection: 'group', groupId: 'claude-all',
      member: applied.bindingsByServiceId['claude-subscription'].member } } };
    expect(resolveLaunchConnectedServicesStamp({ read: { connectedServices: applied, connectedServicesUpdatedAt: 1000 }, launched: canonical, stored: { connectedServicesUpdatedAt: 2000 }, nowMs: 5000 })).toBe(1000);
  });

  it('stamps a new choice after every stamp it was chosen over, even from a stored clock ahead of this one', () => {
    expect(resolveLaunchConnectedServicesStamp({ read: { connectedServices: pool, connectedServicesUpdatedAt: 1000 }, launched: drawn, stored: { connectedServicesUpdatedAt: 2000 }, nowMs: 5000 })).toBe(5000);
    expect(resolveLaunchConnectedServicesStamp({ read: { connectedServices: pool, connectedServicesUpdatedAt: 1000 }, launched: drawn, stored: { connectedServicesUpdatedAt: 9000 }, nowMs: 5000 })).toBe(9001);
  });
});

describe('a runner report merged into the daemon\'s copy', () => {
  const stale = { v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'group', groupId: 'codex-all',
    materializedAssignment: { profileId: 'acct-b', decisionId: 'd-1', reason: 'initial_sampled', materializedAtMs: 5 } } } };
  const adopted = { v: 1, bindingsByServiceId: { 'openai-codex': { source: 'connected', selection: 'group', groupId: 'codex-all',
    member: { assignment: 'per_session', profileId: 'acct-b', decisionId: 'd-1', reason: 'initial_sampled', appliedAtMs: 50 } } } };

  it('keeps a newer daemon write over a report built from an earlier snapshot, and takes the rest of the report', () => {
    const merged = mergeReportedSessionMetadata<Record<string, unknown>>(
      { path: '/old', connectedServices: adopted, connectedServicesUpdatedAt: 60 },
      { path: '/new', connectedServices: stale, connectedServicesUpdatedAt: 10 },
    );
    expect(merged).toEqual({ path: '/new', connectedServices: adopted, connectedServicesUpdatedAt: 60 });
  });

  it('takes the report\'s bindings when they are not older', () => {
    const report = { path: '/new', connectedServices: stale, connectedServicesUpdatedAt: 60 };
    expect(mergeReportedSessionMetadata<Record<string, unknown>>({ path: '/old', connectedServices: adopted, connectedServicesUpdatedAt: 60 }, report)).toBe(report);
    expect(mergeReportedSessionMetadata(null, report)).toBe(report);
  });
});
