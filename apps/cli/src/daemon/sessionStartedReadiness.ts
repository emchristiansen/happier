import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';

/**
 * Runner/daemon contract for `POST /session-started` while startup readiness settles.
 *
 * A daemon-started runner's readiness waits on the daemon's server account check
 * (GET /v1/account/profile, apps/cli/src/api/accountProfile.ts; at least the 60 s floor once that area is raised). The daemon holds a readiness answer for
 * at most this long, then answers 503 `session_startup_reconciliation_pending`; the runner's
 * next attempt joins the same check instead of starting another. The bound exceeds the
 * account-profile timeout so a check that fails on its own still reports that failure.
 *
 * Eric, 2026-12-09: timeouts are at least 60 s. Was 20 s, against a 15 s account-profile timeout; each cycle
 * was a 20 s hold plus a runner retry. Now the floor plus a 10 s margin, so it still exceeds an account-profile
 * timeout raised to the floor. The runner attempt (DAEMON_STARTED_REPORT_ATTEMPT_TIMEOUT_MS) derives from it.
 */
export const SESSION_STARTED_READINESS_ANSWER_TIMEOUT_MS = TIMEOUT_FLOOR_MS + 10_000;

/** 503 error codes with which a live daemon answers that the runner's readiness has not settled yet. */
export const SESSION_STARTED_READINESS_NOT_READY_ERROR_CODES = [
    'session_startup_reconciliation_failed',
    'session_startup_reconciliation_pending',
] as const;

export type SessionStartedReadinessNotReadyErrorCode = (typeof SESSION_STARTED_READINESS_NOT_READY_ERROR_CODES)[number];

export function isSessionStartedReadinessNotReadyErrorCode(value: unknown): value is SessionStartedReadinessNotReadyErrorCode {
    return SESSION_STARTED_READINESS_NOT_READY_ERROR_CODES.some((code) => code === value);
}

/** What a runner's `/session-started` report says about the runner itself, beyond session metadata. */
export type SessionStartedRunnerReport = Readonly<{
    /** The reporting runner's publisher incarnation; absent from runners that predate it. */
    publisherIncarnationId?: string;
}>;
