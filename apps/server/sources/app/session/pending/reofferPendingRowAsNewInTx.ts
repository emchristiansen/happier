import { createHash, randomUUID } from "node:crypto";

import { normalizePendingDeliveryBlockedReason, PENDING_DELIVERY_REOFFER_TIER } from "@happier-dev/protocol";
import { applyPendingSessionStateChange } from "@/app/session/pending/applyPendingSessionStateChange";
import { armPendingActivationAuthorizationInTx, mapPendingActivationAuthorization } from "@/app/session/pending/pendingActivationAuthorization";
import { reserveNextPendingQueuePosition } from "@/app/session/pending/reserveNextPendingQueuePosition";
import { afterTx, type Tx } from "@/storage/inTx";
import { resolvePendingTranscriptCompatibility } from "@/app/session/pending/pendingMessageTranscriptCommit";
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
    afterTx(tx, () => logger.info({ module: "session-pending", sessionId, localId, replacementLocalId }, "session.pending.reoffer"));
    return { ...state, ...(activationTarget ? { activationTarget } : {}) };
}

function pendingReofferDelayMs(): number {
    const raw = process.env.HAPPIER_PENDING_REOFFER_DELAY_MS;
    if (raw === undefined || raw.trim() === "") return 60_000;
    const value = Number(raw);
    return Number.isSafeInteger(value) && value >= 0 ? value : 60_000;
}

/**
 * Marks a live row consumed because its message is already in the transcript under its own id. Delivery
 * of one pending message happens once: a later re-offer must not materialize it again.
 */
async function consumeAlreadyDeliveredPendingRowInTx(tx: Tx, sessionId: string, localId: string, deliveryState: string | null, now: Date) {
    await tx.sessionPendingMessage.update({
        where: { sessionId_localId: { sessionId, localId } },
        data: { status: "discarded", deliveryState: null, deliveryBlockedReason: null, discardedAt: now, discardedReason: "already_delivered" },
    });
    const state = await applyPendingSessionStateChange({
        tx, sessionId,
        pendingCountDelta: -1,
        pendingBlockedCountDelta: deliveryState === "blocked" ? -1 : 0,
    });
    afterTx(tx, () => logger.info({ module: "session-pending", sessionId, localId }, "session.pending.reoffer_skipped_already_delivered"));
    return state;
}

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
        select: { localId: true, deliveryState: true, deliveryBlockedReason: true, updatedAt: true, content: true, messageRole: true },
    });
    const session = await params.tx.session.findUniqueOrThrow({ where: { id: params.sessionId }, select: { runtimeActivityState: true } });
    // A replacement carries the identity of the row it replaced (derivePendingSendAsNewLocalId), so the
    // lineage of a re-offered row is recoverable: any ancestor already in the transcript means delivered.
    const replacedBy = new Map<string, string>();
    if (rows.some((row) => row.localId.startsWith("send-as-new-"))) {
        const resent = await params.tx.sessionPendingMessage.findMany({
            where: { sessionId: params.sessionId, status: "discarded", discardedReason: "resent_as_new" }, select: { localId: true },
        });
        for (const old of resent) replacedBy.set(derivePendingSendAsNewLocalId(params.sessionId, old.localId), old.localId);
    }
    const lineageOf = (localId: string): string[] => {
        const ids = [localId];
        for (let at = replacedBy.get(localId); at !== undefined && !ids.includes(at); at = replacedBy.get(at)) ids.push(at);
        return ids;
    };
    const changes: Awaited<ReturnType<typeof reofferPendingRowAsNewInTx>>[] = [];
    const delayMs = pendingReofferDelayMs();
    for (const row of rows) {
        const reason = normalizePendingDeliveryBlockedReason(row.deliveryBlockedReason) ?? "unknown";
        const tier = row.deliveryState === "delivering" ? "immediate"
            : row.deliveryState === "external_handoff" ? "delayed"
                : PENDING_DELIVERY_REOFFER_TIER[reason];
        const due = tier === "immediate" || (tier === "delayed" && params.now.getTime() - row.updatedAt.getTime() >= delayMs);
        if (!due) continue;
        // One pending message is delivered once. If its own id is already in the transcript with the same
        // content, it was delivered: consume the row instead of materializing a copy.
        const delivered = await params.tx.sessionMessage.findFirst({
            where: { sessionId: params.sessionId, localId: { in: lineageOf(row.localId) } }, select: { content: true, messageRole: true },
        });
        // A live provider claim is settled by the acceptance path, never consumed here.
        if (row.deliveryState !== "delivering" && delivered && resolvePendingTranscriptCompatibility({
            existing: delivered,
            pending: { content: row.content as PrismaJson.SessionMessageContent, messageRole: (row.messageRole ?? null) as never },
        }).ok) {
            changes.push(await consumeAlreadyDeliveredPendingRowInTx(params.tx, params.sessionId, row.localId, row.deliveryState, params.now));
            continue;
        }
        // A handed-off message may still be queued in a busy provider: re-offering it then delivers it again.
        // A daemon that died mid-turn does not strand this: losing the publisher (stop proof or disconnect)
        // writes observer loss (writeSessionRuntimeActivityObserverLossInTx), which turns a non-idle state into "unknown".
        if (row.deliveryState === "external_handoff" && session.runtimeActivityState === "active") continue;
        changes.push(await reofferPendingRowAsNewInTx(params.tx, params.sessionId, row.localId, params.now));
    }
    return changes;
}
