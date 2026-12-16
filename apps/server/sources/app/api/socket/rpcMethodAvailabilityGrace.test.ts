import { RPC_METHODS } from "@happier-dev/protocol/rpc";
import { afterEach, describe, expect, it, vi } from "vitest";

async function importSubject() {
    vi.resetModules();
    return await import("./rpcMethodAvailabilityGrace");
}

describe("resolveRpcMethodAvailabilityGraceMs", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("waits the 60 s floor for every scoped method to register", async () => {
        vi.stubEnv("HAPPIER_RPC_METHOD_AVAILABILITY_GRACE_MS", "");
        vi.stubEnv("HAPPIER_DIRECT_SESSIONS_RPC_METHOD_AVAILABILITY_GRACE_MS", "");
        vi.stubEnv("HAPPIER_STOP_SESSION_RPC_METHOD_AVAILABILITY_GRACE_MS", "");

        const { resolveRpcMethodAvailabilityGraceMs } = await importSubject();

        expect(
            resolveRpcMethodAvailabilityGraceMs(`machine-1:${RPC_METHODS.DAEMON_DIRECT_SESSIONS_CANDIDATES_LIST}`),
        ).toBe(60_000);
        expect(resolveRpcMethodAvailabilityGraceMs(RPC_METHODS.DAEMON_DIRECT_SESSIONS_CANDIDATES_LIST)).toBe(60_000);
        expect(resolveRpcMethodAvailabilityGraceMs("daemon.externalSessions.link.ensure")).toBe(60_000);
        expect(resolveRpcMethodAvailabilityGraceMs("machine-1:daemon.externalSessions.link.ensure")).toBe(60_000);
        expect(resolveRpcMethodAvailabilityGraceMs(`machine-1:${RPC_METHODS.STOP_SESSION}`)).toBe(60_000);
        expect(resolveRpcMethodAvailabilityGraceMs("sess_1:execution.run.stream.start")).toBe(60_000);
        expect(resolveRpcMethodAvailabilityGraceMs("unscoped.method")).toBe(0);
    });

    it("raises overrides under the floor to the floor and keeps longer ones", async () => {
        vi.stubEnv("HAPPIER_RPC_METHOD_AVAILABILITY_GRACE_MS", "750");
        vi.stubEnv("HAPPIER_STOP_SESSION_RPC_METHOD_AVAILABILITY_GRACE_MS", "90000");

        const { resolveRpcMethodAvailabilityGraceMs } = await importSubject();

        expect(resolveRpcMethodAvailabilityGraceMs(`machine-1:${RPC_METHODS.STOP_SESSION}`)).toBe(90_000);
        expect(resolveRpcMethodAvailabilityGraceMs("sess_1:execution.run.stream.start")).toBe(60_000);
    });
});

describe("nextRpcMethodAvailabilityPollMs", () => {
    it("doubles the poll interval up to one second", async () => {
        const { nextRpcMethodAvailabilityPollMs } = await importSubject();

        const intervals: number[] = [];
        let pollMs = 25;
        for (let index = 0; index < 8; index += 1) {
            intervals.push(pollMs);
            pollMs = nextRpcMethodAvailabilityPollMs(pollMs);
        }

        expect(intervals).toEqual([25, 50, 100, 200, 400, 800, 1_000, 1_000]);
        expect(nextRpcMethodAvailabilityPollMs(5_000)).toBe(5_000);
    });
});
