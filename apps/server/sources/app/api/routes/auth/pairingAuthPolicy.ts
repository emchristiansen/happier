import { TIMEOUT_FLOOR_SECONDS } from "@happier-dev/protocol";

export type PairingAuthPolicy = Readonly<{
    ttlMs: number;
}>;

function clampNumber(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
}

export function resolvePairingAuthPolicyFromEnv(env: NodeJS.ProcessEnv): PairingAuthPolicy {
    const ttlSecondsRaw = Number(env.AUTH_PAIRING_TTL_SECONDS ?? "");
    const ttlSecondsCandidate = Number.isFinite(ttlSecondsRaw) && ttlSecondsRaw > 0 ? ttlSecondsRaw : 120;
    // Eric, 2026-12-09: timeouts are at least 60 s. The shortest pairing expiry was 30 s.
    const ttlSeconds = clampNumber(ttlSecondsCandidate, TIMEOUT_FLOOR_SECONDS, 600);
    return { ttlMs: Math.floor(ttlSeconds * 1000) };
}
