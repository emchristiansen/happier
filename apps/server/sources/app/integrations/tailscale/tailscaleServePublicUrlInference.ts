import { execFile } from "node:child_process";
import { promisify } from "node:util";

import { tailscaleServeHttpsUrlForInternalServerUrlFromStatus } from "@happier-dev/cli-common/tailscale";

import { TIMEOUT_FLOOR_MS } from "@happier-dev/protocol";

import { parseBooleanEnv, parseIntEnv } from "@/config/env";

// Eric, 2026-12-09: timeouts are at least 60 s. The default was 750 ms with a 10 s ceiling; startup waits this
// long only if `tailscale serve status` hangs, and on expiry inference is skipped.
const TAILSCALE_SERVE_STATUS_TIMEOUT_DEFAULT_MS = TIMEOUT_FLOOR_MS;
// The longest override accepted: twice the floor, so an override can lengthen the wait but not hold startup for long.
const TAILSCALE_SERVE_STATUS_TIMEOUT_MAX_MS = 2 * TIMEOUT_FLOOR_MS;

type TailscaleServeStatusRunner = (params: Readonly<{
    timeoutMs: number;
    env: NodeJS.ProcessEnv;
    tailscaleBin?: string;
}>) => Promise<string>;

const execFileAsync = promisify(execFile);

async function runLocalTailscaleServeStatus(params: Readonly<{
    timeoutMs: number;
    env: NodeJS.ProcessEnv;
    tailscaleBin?: string;
}>): Promise<string> {
    const command = String(params.tailscaleBin ?? params.env.HAPPIER_TAILSCALE_BIN ?? "tailscale").trim() || "tailscale";
    const timeoutMs = Math.max(TIMEOUT_FLOOR_MS, Math.min(TAILSCALE_SERVE_STATUS_TIMEOUT_MAX_MS, Math.trunc(params.timeoutMs)));
    const mergedEnv = { ...process.env, ...params.env };
    const result = await execFileAsync(command, ["serve", "status"], {
        env: mergedEnv,
        timeout: timeoutMs,
        maxBuffer: 2 * 1024 * 1024,
    });
    return String(result.stdout ?? "");
}

function resolveTailscaleServeStatusTimeoutMs(env: NodeJS.ProcessEnv): number {
    const raw = String(env.HAPPIER_TAILSCALE_SERVE_STATUS_TIMEOUT_MS ?? "").trim();
    return parseIntEnv(raw, TAILSCALE_SERVE_STATUS_TIMEOUT_DEFAULT_MS, {
        min: TIMEOUT_FLOOR_MS,
        max: TAILSCALE_SERVE_STATUS_TIMEOUT_MAX_MS,
    });
}

function resolveApiPort(env: NodeJS.ProcessEnv): number {
    const raw = String(env.PORT ?? "").trim();
    return parseIntEnv(raw, 3005, { min: 1, max: 65_535 });
}

function resolveInternalServerUrl(port: number): string {
    return `http://127.0.0.1:${port}`;
}

function shouldInferFromEnv(env: NodeJS.ProcessEnv): boolean {
    return parseBooleanEnv(env.HAPPIER_TAILSCALE_INFER_PUBLIC_URL, true);
}

export async function inferAndApplyTailscaleServePublicServerUrl(
    env: NodeJS.ProcessEnv,
    deps?: Readonly<{ runTailscaleServeStatus?: TailscaleServeStatusRunner }>,
): Promise<string | null> {
    if (String(env.HAPPIER_PUBLIC_SERVER_URL ?? "").trim()) return null;
    if (!shouldInferFromEnv(env)) return null;

    const port = resolveApiPort(env);
    const statusTimeoutMs = resolveTailscaleServeStatusTimeoutMs(env);

    try {
        const status = await (deps?.runTailscaleServeStatus ?? runLocalTailscaleServeStatus)({
            timeoutMs: statusTimeoutMs,
            env,
        });
        const inferred = tailscaleServeHttpsUrlForInternalServerUrlFromStatus(
            status,
            resolveInternalServerUrl(port),
        );
        if (!inferred) return null;
        if (String(env.HAPPIER_PUBLIC_SERVER_URL ?? "").trim()) return null;
        env.HAPPIER_PUBLIC_SERVER_URL = inferred;
        return inferred;
    } catch {
        return null;
    }
}
