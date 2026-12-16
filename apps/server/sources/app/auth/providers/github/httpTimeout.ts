import { TIMEOUT_FLOOR_SECONDS } from "@happier-dev/protocol";

import { parseIntEnv } from "@/config/env";

// Eric, 2026-12-09: timeouts are at least 60 s. The default was 10 s and the override floor 1 s; a timed-out
// GitHub login or membership check fails and the user retries.
const GITHUB_HTTP_TIMEOUT_DEFAULT_SECONDS = TIMEOUT_FLOOR_SECONDS;
const GITHUB_HTTP_TIMEOUT_MAX_SECONDS = 120;

export function resolveGitHubHttpTimeoutMs(env: NodeJS.ProcessEnv): number {
    const seconds = parseIntEnv(env.GITHUB_HTTP_TIMEOUT_SECONDS, GITHUB_HTTP_TIMEOUT_DEFAULT_SECONDS, {
        min: TIMEOUT_FLOOR_SECONDS,
        max: GITHUB_HTTP_TIMEOUT_MAX_SECONDS,
    });
    return seconds * 1000;
}
