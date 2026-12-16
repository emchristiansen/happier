import { TIMEOUT_FLOOR_MS } from "@happier-dev/protocol";

/**
 * How long a voice route waits for RevenueCat or the voice provider before aborting the request.
 * Eric, 2026-12-09: timeouts are at least 60 s. Was 10 s at each call; a timed-out call answers the client
 * with an error, and the client may try again.
 */
export const VOICE_PROVIDER_HTTP_TIMEOUT_MS = TIMEOUT_FLOOR_MS;
