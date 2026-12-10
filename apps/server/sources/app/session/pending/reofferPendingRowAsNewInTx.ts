import { createHash, randomUUID } from "node:crypto";

import { normalizePendingDeliveryBlockedReason, PENDING_DELIVERY_REOFFER_TIER } from "@happier-dev/protocol";
import { applyPendingSessionStateChange } from "@/app/session/pending/applyPendingSessionStateChange";
import { armPendingActivationAuthorizationInTx, mapPendingActivationAuthorization } from "@/app/session/pending/pendingActivationAuthorization";
import { reserveNextPendingQueuePosition } from "@/app/session/pending/reserveNextPendingQueuePosition";
import { afterTx, type Tx } from "@/storage/inTx";
import { logger } from "@/utils/logging/log";

export function derivePendingSendAsNewLocalId(sessionId: string, localId: string): string {
    const digest = createHash("sha256")
        .update(`happier.pending.send-as-new.v1\0${sessionId}\0${localId}`, "utf8")
        .digest("hex");
    return `send-as-new-${digest}`;
}

/**
 * Replaces one live row atomically. Manual send-as-new pins its guarded deterministic identity;
 * automatic recovery picks an unoccupied identity rather than letting client-owned IDs hold input.
 */
export async function reofferPendingRowAsNewInTx(
    tx: Tx,
    sessionId: string,
    localId: string,
    now: Date,
    manualIdentity?: Readonly<{ replacementLocalId: string }>,
) {
    const existing = await tx.sessionPendingMessage.findUniqueOrThrow({
        where: { sessionId_localId: { sessionId, localId } },
    });
    if (existing.status !== "queued") throw new Error("pending reoffer requires a live row");
    // Reserving a position locks the Session row before the identity check, as enqueue and
    // transcript writers do. No concurrent ingress can occupy the checked ID before creation.
    const position = await reserveNextPendingQueuePosition(tx, sessionId);
    let replacementLocalId = manualIdentity?.replacementLocalId ?? derivePendingSendAsNewLocalId(sessionId, localId);
    if (!manualIdentity) {
        while (
            await tx.sessionPendingMessage.findUnique({
                where: { sessionId_localId: { sessionId, localId: replacementLocalId } }, select: { id: true },
            })
            || await tx.sessionMessage.findUnique({
                where: { sessionId_localId: { sessionId, localId: replacementLocalId } }, select: { id: true },
            })
        ) {
            replacementLocalId = `send-as-new-${randomUUID()}`;
        }
    }
    await tx.sessionPendingMessage.create({
        data: {
            sessionId,
            localId: replacementLocalId,
            messageRole: existing.messageRole,
            content: existing.content as PrismaJson.SessionPendingMessageContent,
            requestedAction: { v: 1, kind: "enqueue" },
            status: "queued",
            deliveryState: null,
            providerAction: null,
            position,
            authorAccountId: existing.authorAccountId,
            // The reader is told when the message was first sent; position and createdAt order it.
            sentAt: existing.sentAt ?? existing.createdAt,
            createdAt: now,
            updatedAt: now,
        },
    });
    await tx.sessionPendingMessage.update({
        where: { sessionId_localId: { sessionId, localId } },
        data: {
            status: "discarded",
            deliveryState: null,
            deliveryBlockedReason: null,
            discardedAt: now,
            discardedReason: "resent_as_new",
        },
    });
    const authorization = await tx.session.findUniqueOrThrow({
        where: { id: sessionId },
        select: {
            lastActiveAt: true,
            pendingActivationRequestId: true,
            pendingActivationRequestedAt: true,
            pendingActivationStatus: true,
            pendingActivationFailureCode: true,
        },
    });
    const activationTarget = authorization.pendingActivationRequestId === localId
        && mapPendingActivationAuthorization(authorization)
        ? await armPendingActivationAuthorizationInTx({
            tx, sessionId, requestId: replacementLocalId, now, resumeWhenAvailable: true,
        })
        : undefined;
    const state = await applyPendingSessionStateChange({
        tx, sessionId,
        pendingBlockedCountDelta: existing.deliveryState === "blocked" ? -1 : 0,
        activationTarget,
    });
    // At-least-once re-offer, intended (Eric, 2026-11-30); see the block above reofferRecoverablePendingRowsInTx and docs/pending-delivery.md.
    afterTx(tx, () => logger.info({ module: "session-pending", sessionId, localId, replacementLocalId }, "session.pending.reoffer"));
    return { ...state, ...(activationTarget ? { activationTarget } : {}) };
}

function pendingReofferDelayMs(): number {
    const raw = process.env.HAPPIER_PENDING_REOFFER_DELAY_MS;
    if (raw === undefined || raw.trim() === "") return 60_000;
    const value = Number(raw);
    return Number.isSafeInteger(value) && value >= 0 ? value : 60_000;
}

// DELIVERY IS AT LEAST ONCE, BY INTENT (Eric, 2026-11-30).
// "The rule is every message delivered at least once ... ensuring exactly once delivery has been
// extremely difficult and always results in deadlocks. And so instead, the semantics are at least once."
// A message may therefore be delivered more than once: when the first copy did land, a re-offered copy
// arrives about 60-130 s later. That is intended, not a bug. The re-offer exists so that no message whose
// outcome is unknown is lost (runner death, relay or daemon restart, account hop, unechoed steer, refused
// provider). Receivers must tolerate copies. Do NOT "fix" duplicates here by consuming, dropping or
// skipping a re-offer. Exactly-once was tried (attempt_v1; strict custody, fork PRs 9, 19, 24, 25) and
// deadlocked (fork PR 32); at-least-once was chosen in fork PRs 59 and 60 (2026-10-24).
// Full reasoning: docs/pending-delivery.md, "Delivery is at least once, by intent".
/** Turnover also recovers inherited claims. Ordinary materialization never steals live custody. */
export async function reofferRecoverablePendingRowsInTx(params: Readonly<{
    tx: Tx;
    sessionId: string;
    now: Date;
    includeInheritedClaims?: boolean;
}>) {
    const rows = await params.tx.sessionPendingMessage.findMany({
        where: {
            sessionId: params.sessionId,
            status: "queued",
            deliveryState: { in: params.includeInheritedClaims ? ["delivering", "blocked", "external_handoff"] : ["blocked", "external_handoff"] },
        },
        orderBy: [{ position: "asc" }, { createdAt: "asc" }, { localId: "asc" }],
        select: { localId: true, deliveryState: true, deliveryBlockedReason: true, updatedAt: true },
    });
    const changes: Awaited<ReturnType<typeof reofferPendingRowAsNewInTx>>[] = [];
    const delayMs = pendingReofferDelayMs();
    for (const row of rows) {
        const reason = normalizePendingDeliveryBlockedReason(row.deliveryBlockedReason) ?? "unknown";
        const tier = row.deliveryState === "delivering" ? "immediate"
            : row.deliveryState === "external_handoff" ? "delayed"
                : PENDING_DELIVERY_REOFFER_TIER[reason];
        if (tier === "immediate" || (tier === "delayed" && params.now.getTime() - row.updatedAt.getTime() >= delayMs)) {
            changes.push(await reofferPendingRowAsNewInTx(params.tx, params.sessionId, row.localId, params.now));
        }
    }
    return changes;
}
