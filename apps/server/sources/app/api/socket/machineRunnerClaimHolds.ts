import type { Socket } from "socket.io";
import {
    MACHINE_SESSION_RUNNER_CLAIMS_EVENT,
    MachineSessionRunnerClaimsRequestSchema,
    type MachineSessionRunnerClaimsAck,
} from "@happier-dev/protocol";
import type { createSessionPublisherPresence } from "@/app/presence/sessionPublisherPresence";
import { warn } from "@/utils/logging/log";

export function registerMachineRunnerClaimHolds(
    socket: Socket,
    presence: ReturnType<typeof createSessionPublisherPresence>,
    accountId: string,
    machineId: string,
): void {
    const holds = new Map<string, { id: string; controller: AbortController }>();
    socket.once("disconnect", () => {
        for (const { controller } of holds.values()) controller.abort();
        holds.clear();
    });
    socket.on(MACHINE_SESSION_RUNNER_CLAIMS_EVENT, async (value: unknown, ack?: (result: MachineSessionRunnerClaimsAck) => void) => {
        if (ack !== undefined && typeof ack !== "function") return;
        const request = MachineSessionRunnerClaimsRequestSchema.safeParse(value);
        if (!request.success || !socket.connected) return ack?.({ status: "rejected" });
        const { sessionId, action, publisherIncarnationId, holdId } = request.data;
        const existing = holds.get(sessionId);
        if (action === "release") {
            if (existing?.id === holdId) {
                existing.controller.abort();
                holds.delete(sessionId);
            }
            return ack?.({ status: "released" });
        }
        if (existing || typeof ack !== "function") return ack?.({ status: "rejected" });
        const controller = new AbortController();
        holds.set(sessionId, { id: holdId, controller });
        try {
            const incarnation = await presence.holdPublisherClaims(
                { accountId, machineId, sessionId }, publisherIncarnationId, controller.signal, request.data.restoredTurnId,
            );
            if (incarnation && !controller.signal.aborted) {
                return ack({ status: "held", sessionId, publisherIncarnationId: incarnation });
            }
        } catch {
            warn({ module: "machine-runner-claims", sessionId }, "Failed to hold publisher claims");
        }
        controller.abort();
        if (holds.get(sessionId)?.controller === controller) holds.delete(sessionId);
        ack({ status: "rejected" });
    });
}
