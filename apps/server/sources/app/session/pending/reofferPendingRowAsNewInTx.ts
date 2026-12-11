import { createHash, randomUUID } from "node:crypto";

import { normalizePendingDeliveryBlockedReason, PENDING_DELIVERY_REOFFER_TIER } from "@happier-dev/protocol";
import { parseSessionMessageRole } from "@/app/session/messageRole/resolveSessionMessageRole";
import { applyPendingSessionStateChange } from "@/app/session/pending/applyPendingSessionStateChange";
import {
    armPendingActivationAuthorizationInTx,
    mapPendingActivationAuthorization,
    reconcilePendingActivationAuthorizationForRemovedRequestInTx,
} from "@/app/session/pending/pendingActivationAuthorization";
import { resolvePendingTranscriptCompatibility } from "@/app/session/pending/pendingMessageTranscriptCommit";
import { reserveNextPendingQueuePosition } from "@/app/session/pending/reserveNextPendingQueuePosition";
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
    manualIdentity?: Readonly<{ replacementLocalId: string }>,
) {
    const existing = await tx.sessionPendingMessage.findUniqueOrThrow({
        where: { sessionId_localId: { sessionId, localId } },
    });
    if (existing.status !== "queued") throw new Error("pending reoffer requires a live row");
    if (!manualIdentity) {
        const retired = await retireConsumedPendingRowIfCommittedInTx(tx, sessionId, existing);
        if (retired) return retired;
    }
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
        select: {
            localId: true,
            content: true,
            messageRole: true,
            deliveryState: true,
            deliveryBlockedReason: true,
            sentAt: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    const changes: Awaited<ReturnType<typeof reofferPendingRowAsNewInTx>>[] = [];
    const delayMs = pendingReofferDelayMs();
    for (const row of rows) {
        const reason = normalizePendingDeliveryBlockedReason(row.deliveryBlockedReason) ?? "unknown";
        const tier = row.deliveryState === "delivering" ? "immediate"
            : row.deliveryState === "external_handoff" ? "delayed"
                : PENDING_DELIVERY_REOFFER_TIER[reason];
        const eligible = tier === "immediate"
            || (tier === "delayed" && params.now.getTime() - row.updatedAt.getTime() >= delayMs);
        if (!eligible) continue;
        const retired = await retireConsumedPendingRowIfCommittedInTx(params.tx, params.sessionId, row);
        if (retired) {
            changes.push(retired);
            continue;
        }
        // A delayed-tier send-as-new- row was already re-offered once automatically; do not mint a
        // replacement's replacement on turn boundaries so automatic delayed re-offer provably terminates.
        if (tier === "delayed" && row.localId.startsWith("send-as-new-")) {
            continue;
        }
        changes.push(await reofferPendingRowAsNewInTx(params.tx, params.sessionId, row.localId, params.now));
    }
    return changes;
}
