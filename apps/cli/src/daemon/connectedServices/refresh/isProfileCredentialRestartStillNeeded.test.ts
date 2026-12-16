import { describe, expect, it } from 'vitest';

import { isProfileCredentialRestartStillNeeded } from './isProfileCredentialRestartStillNeeded';

describe('isProfileCredentialRestartStillNeeded', () => {
  it('restarts when the required revision is still current', () => {
    expect(isProfileCredentialRestartStillNeeded({
      requiredRevision: 'csr_new', currentRevision: 'csr_new', runningRevision: 'csr_old',
    })).toBe(true);
  });

  it('still restarts when a newer revision superseded the required one while the runner runs an older one', () => {
    // build-master, 2026-12-10: the restart for the 09:10 revision was refused at 09:15 because the
    // revision had moved on, and nothing restarted the runner, which kept a revoked credential.
    expect(isProfileCredentialRestartStillNeeded({
      requiredRevision: 'csr_required', currentRevision: 'csr_newer', runningRevision: 'csr_old',
    })).toBe(true);
  });

  it('does not restart a runner already running the current revision', () => {
    expect(isProfileCredentialRestartStillNeeded({
      requiredRevision: 'csr_required', currentRevision: 'csr_running', runningRevision: 'csr_running',
    })).toBe(false);
  });

  it('does not restart when the profile no longer has a credential', () => {
    expect(isProfileCredentialRestartStillNeeded({
      requiredRevision: 'csr_required', currentRevision: null, runningRevision: 'csr_old',
    })).toBe(false);
  });

  it('restarts when the runner recorded no revision and the profile has a credential', () => {
    expect(isProfileCredentialRestartStillNeeded({
      requiredRevision: 'csr_required', currentRevision: 'csr_newer', runningRevision: null,
    })).toBe(true);
  });
});
