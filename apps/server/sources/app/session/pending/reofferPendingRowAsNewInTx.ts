import { createHash, randomUUID } from "node:crypto";

import { PendingRequestedActionV1Schema, normalizePendingDeliveryBlockedReason, PENDING_DELIVERY_REOFFER_TIER } from "@happier-dev/protocol";
import { parseSessionMessageRole } from "@/app/session/messageRole/resolveSessionMessageRole";
import { applyPendingSessionStateChange } from "@/app/session/pending/applyPendingSessionStateChange";
import {
    armPendingActivationAuthorizationInTx,
    mapPendingActivationAuthorization,
    reconcilePendingActivationAuthorizationForRemovedRequestInTx,
} from "@/app/session/pending/pendingActivationAuthorization";
import { resolvePendingTranscriptCompatibility } from "@/app/session/pending/pendingMessageTranscriptCommit";
import { afterTx, type Tx } from "@/storage/inTx";
import { logger } from "@/utils/logging/log";

/**
 * How many of a Session's newest messages are searched for an earlier committed copy of a `send-as-new-` row.
 *
 * The search runs inside the write turn, so it must be bounded. A copy older than these messages is not found,
 * and the row is offered again: a duplicate, which is harmless (Eric, 2026-12-10); delivery stays at least once.
 * 200: a re-offered message is normally the Session's latest input, and its copy, if one was committed, lies
 * among the messages of the turn that followed it; 200 rows covers a long turn's messages while one indexed
 * read of 200 rows with content stays in milliseconds. Chosen by the runtime engineer on 2026-12-10 after the
 * unbounded search held the relay's write turn for 39 s (sessionMessage.findMany, relay image a4316162). Before
 * changing it, measure how far back committed copies are found on the relay.
 */
export const SEND_AS_NEW_COMMITTED_COPY_SCAN_LIMIT = 200;

/**
 * Retires a queued pending row when a compatible transcript row already exists for `(sessionId, localId)`,
 * or (for a `send-as-new-` replacement) when an earlier copy with compatible content and role was already
 * committed to the session's transcript at or after the message's original send time.
 * Keeps transcript collisions (incompatible content or role at the same localId) eligible for re-offer.
 */
export async function retireConsumedPendingRowIfCommittedInTx(
    tx: Tx,
    sessionId: string,
    row: Readonly<{
        localId: string;
        content: unknown;
        messageRole: unknown;
        deliveryState: string | null;
        sentAt?: Date | null;
        originalLocalId?: string | null;
        createdAt?: Date;
    }>,
) {
    const pendingContent = row.content as PrismaJson.SessionMessageContent;
    const pendingRole = parseSessionMessageRole(row.messageRole);
    let committed = await tx.sessionMessage.findFirst({
        where: { sessionId, localId: row.localId },
        select: { id: true, content: true, messageRole: true },
    });
    if (committed) {
        const compatibility = resolvePendingTranscriptCompatibility({
            existing: committed,
            pending: { content: pendingContent, messageRole: pendingRole },
        });
        if (!compatibility.ok) return null;
    } else if (row.originalLocalId) {
        // A late receipt can be arbitrarily far back. New replays know their exact source.
        committed = await tx.sessionMessage.findFirst({
            where: { sessionId, localId: row.originalLocalId },
            select: { id: true, content: true, messageRole: true },
        });
        if (!committed || !resolvePendingTranscriptCompatibility({
            existing: committed, pending: { content: pendingContent, messageRole: pendingRole },
        }).ok) return null;
    } else if (row.localId.startsWith("send-as-new-")) {
        const since = row.sentAt ?? row.createdAt;
        // Scan through the (sessionId, messageRole, seq) index rather than all roles: a busy turn can
        // emit >200 agent messages after a user input, which would otherwise crowd out every user row
        // from a role-unfiltered scan. Check the expected non-agent role first, then legacy null-role rows.
        const rolesToScan: readonly (string | null)[] = pendingRole !== null
            ? [pendingRole, null]
            : ["user", null];
        for (const messageRole of rolesToScan) {
            const newest = await tx.sessionMessage.findMany({
                where: { sessionId, messageRole },
                orderBy: [{ seq: "desc" }],
                take: SEND_AS_NEW_COMMITTED_COPY_SCAN_LIMIT,
                select: { id: true, content: true, messageRole: true, createdAt: true },
            });
            const candidates = since ? newest.filter((candidate) => candidate.createdAt >= since) : newest;
            committed = candidates.find((candidate) => resolvePendingTranscriptCompatibility({
                existing: candidate,
                pending: { content: pendingContent, messageRole: pendingRole },
            }).ok) ?? null;
            if (committed) break;
        }
        if (!committed) return null;
    } else {
        return null;
    }

    if (committed.messageRole === null && pendingRole !== null) {
        await tx.sessionMessage.update({
            where: { id: committed.id },
            data: {
                messageRole: pendingRole,
                rowRevision: { increment: 1 },
            },
        });
    }

    await tx.sessionPendingMessage.delete({
        where: { sessionId_localId: { sessionId, localId: row.localId } },
    });
    const activationTarget = await reconcilePendingActivationAuthorizationForRemovedRequestInTx({
        tx,
        sessionId,
        requestId: row.localId,
    });
    const state = await applyPendingSessionStateChange({
        tx,
        sessionId,
        pendingCountDelta: -1,
        pendingBlockedCountDelta: row.deliveryState === "blocked" ? -1 : 0,
        activationTarget,
    });
    afterTx(tx, () => logger.info({ module: "session-pending", sessionId, localId: row.localId }, "session.pending.consumed_retired"));
    return { ...state, ...(activationTarget ? { activationTarget } : {}) };
}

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
    mode?: Readonly<{ replacementLocalId: string }> | "transcript_collision",
    expectedUpdatedAt?: Date,
) {
    const collision = mode === "transcript_collision";
    const manualIdentity = typeof mode === "object" ? mode : undefined;
    const existing = await tx.sessionPendingMessage.findUniqueOrThrow({
        where: { sessionId_localId: { sessionId, localId } },
    });
    if (expectedUpdatedAt && existing.updatedAt.getTime() !== expectedUpdatedAt.getTime()) throw new Error("pending reoffer lost custody");
    if (existing.status !== "queued") throw new Error("pending reoffer requires a live row");
    if (!manualIdentity) {
        const retired = await retireConsumedPendingRowIfCommittedInTx(tx, sessionId, existing);
        if (retired) return retired;
    }
    // Serialize identity selection with enqueue and transcript writers without
    // advancing the queue sequence. The replacement inherits this exact slot.
    await tx.session.update({
        where: { id: sessionId },
        data: { pendingQueueSeq: { increment: 0 } },
        select: { id: true },
    });
    let replacementLocalId = collision ? `pending-repaired-${randomUUID()}`
        : manualIdentity?.replacementLocalId ?? derivePendingSendAsNewLocalId(sessionId, localId);
    if (!manualIdentity) {
        while (
            await tx.sessionPendingMessage.findUnique({
                where: { sessionId_localId: { sessionId, localId: replacementLocalId } }, select: { id: true },
            })
            || await tx.sessionMessage.findUnique({
                where: { sessionId_localId: { sessionId, localId: replacementLocalId } }, select: { id: true },
            })
        ) {
            replacementLocalId = collision ? `pending-repaired-${randomUUID()}` : `send-as-new-${randomUUID()}`;
        }
    }
    // Only the transaction that retires this exact live row may publish a replacement.
    const retired = await tx.sessionPendingMessage.updateMany({
        where: { id: existing.id, status: "queued", updatedAt: existing.updatedAt },
        data: { status: "discarded", deliveryState: null, deliveryBlockedReason: null,
            discardedAt: now, discardedReason: "resent_as_new" },
    });
    if (retired.count !== 1) throw new Error("pending reoffer lost custody");
    await tx.sessionPendingMessage.create({
        data: {
            sessionId,
            localId: replacementLocalId,
            messageRole: existing.messageRole,
            content: existing.content as PrismaJson.SessionPendingMessageContent,
            requestedAction: PendingRequestedActionV1Schema.parse(existing.requestedAction),
            originalLocalId: collision ? existing.originalLocalId : existing.localId,
            status: "queued",
            deliveryState: null,
            providerAction: null,
            position: existing.position,
            authorAccountId: existing.authorAccountId,
            // Preserve the first send time through any number of independent losses.
            sentAt: collision ? existing.sentAt : existing.sentAt ?? existing.createdAt,
            createdAt: collision ? existing.createdAt : now,
            updatedAt: now,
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
    return Number.isSafeInteger(value) && value >= 60_000 ? value : 60_000;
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
        select: {
            localId: true,
            content: true,
            messageRole: true,
            deliveryState: true,
            deliveryBlockedReason: true,
            sentAt: true,
            originalLocalId: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    const changes: Awaited<ReturnType<typeof reofferPendingRowAsNewInTx>>[] = [];
    const delayMs = pendingReofferDelayMs();
    for (const row of rows) {
        // A runner change says nothing about the external producer. Only retire proven echoes.
        if (row.deliveryState === "external_handoff") {
            const retired = await retireConsumedPendingRowIfCommittedInTx(params.tx, params.sessionId, row);
            if (retired) changes.push(retired);
            continue;
        }
        const reason = normalizePendingDeliveryBlockedReason(row.deliveryBlockedReason) ?? "unknown";
        const tier = row.deliveryState === "delivering" ? "immediate"
            : PENDING_DELIVERY_REOFFER_TIER[reason];
        const eligible = tier === "immediate"
            || (tier === "delayed" && params.now.getTime() - row.updatedAt.getTime() >= delayMs);
        if (!eligible) continue;
        const retired = await retireConsumedPendingRowIfCommittedInTx(params.tx, params.sessionId, row);
        if (retired) {
            changes.push(retired);
            continue;
        }
        if (row.deliveryState === "blocked" && (tier === "delayed" || isUnwrittenPendingRelease(reason))) {
            changes.push(await releasePendingRowInTx(params.tx, params.sessionId, row.localId, row.updatedAt, true));
        } else {
            changes.push(await reofferPendingRowAsNewInTx(params.tx, params.sessionId, row.localId, params.now));
        }
    }
    return changes;
}

export function isUnwrittenPendingRelease(reason: string): boolean {
    return reason === "runtime_disposed_before_delivery" || reason === "attempt_expired_before_write" || reason === "steering_unavailable";
}

/** An unwritten input keeps its identity, position, action and replay allowance. */
export async function releasePendingRowInTx(tx: Tx, sessionId: string, localId: string, updatedAt: Date, blocked: boolean) {
    const released = await tx.sessionPendingMessage.updateMany({
        where: { sessionId, localId, status: "queued", updatedAt },
        data: {
            deliveryState: null, deliveryBlockedReason: null, providerAction: null, claimedAt: null,
            updatedAt: new Date(Math.max(Date.now(), updatedAt.getTime() + 1)),
        },
    });
    if (released.count !== 1) throw new Error("pending release lost custody");
    return await applyPendingSessionStateChange({ tx, sessionId, pendingBlockedCountDelta: blocked ? -1 : 0 });
}
