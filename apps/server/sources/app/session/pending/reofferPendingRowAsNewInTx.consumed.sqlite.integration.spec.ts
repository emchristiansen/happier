import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { createSessionPublisherPresence } from "@/app/presence/sessionPublisherPresence";
import { db } from "@/storage/db";
import { inTx } from "@/storage/inTx";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";
import {
    enqueuePendingMessage,
    materializeNextPendingMessageForCurrentPublisher,
    resolveAcceptedPendingDelivery,
} from "./pendingMessageService";
import { reofferInheritedProviderDeliveryClaims } from "./providerDeliveryClaimStaleness";
import {
    derivePendingSendAsNewLocalId,
    reofferRecoverablePendingRowsInTx,
} from "./reofferPendingRowAsNewInTx";

describe("consumed pending rows are never re-offered (SQLite)", () => {
    let harness: LightSqliteHarness;

    beforeAll(async () => {
        harness = await createLightSqliteHarness({ tempDirPrefix: "happier-no-reoffer-consumed-", initAuth: true });
    }, 120_000);
    beforeEach(() => { harness.resetEnv(); });
    afterAll(async () => { await harness.close(); });

    async function setupSession() {
        const account = await db.account.create({ data: { publicKey: `pk-${randomUUID()}` } });
        const session = await db.session.create({
            data: { accountId: account.id, tag: randomUUID(), content: { create: { metadata: "{}" } }, metadataVersion: 0 },
        });
        const machineId = randomUUID();
        await db.machine.create({ data: { id: machineId, accountId: account.id, metadata: "{}" } });
        await db.accessKey.create({ data: { accountId: account.id, machineId, sessionId: session.id, data: "encrypted" } });
        const presence = createSessionPublisherPresence();
        const binding = { accountId: account.id, machineId, sessionId: session.id };
        const registered = await presence.registerPublisher({
            socket: {}, binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
        });
        if (registered.status !== "registered") throw new Error(`registration failed: ${registered.status}`);
        const trustedPublisherFence = { ...binding, committedFence: registered.committedFence };
        return { account, session, trustedPublisherFence };
    }

    it("does not re-offer a consumed row when the re-offer window elapses", async () => {
        const { account, session, trustedPublisherFence } = await setupSession();
        const localId = `consumed-window-${randomUUID()}`;
        await expect(enqueuePendingMessage({
            actorUserId: account.id, sessionId: session.id, localId, ciphertext: "cipher-consumed",
            messageRole: "user", requestedAction: { v: 1, kind: "enqueue" },
        })).resolves.toMatchObject({ ok: true });

        // Row sits in external_handoff past the re-offer window while the transcript already holds it.
        const past = new Date(Date.now() - 120_000);
        await db.sessionPendingMessage.update({
            where: { sessionId_localId: { sessionId: session.id, localId } },
            data: { deliveryState: "external_handoff", updatedAt: past },
        });
        await db.session.update({ where: { id: session.id }, data: { seq: 1 } });
        await db.sessionMessage.create({
            data: {
                sessionId: session.id, seq: 1, localId, messageRole: "user",
                content: { t: "encrypted", c: "cipher-consumed" },
            },
        });

        await inTx(async (tx) => {
            await reofferRecoverablePendingRowsInTx({ tx, sessionId: session.id, now: new Date() });
        });

        await expect(db.sessionPendingMessage.count({ where: { sessionId: session.id } })).resolves.toBe(0);
        await expect(db.session.findUniqueOrThrow({
            where: { id: session.id }, select: { pendingCount: true, pendingBlockedCount: true },
        })).resolves.toEqual({ pendingCount: 0, pendingBlockedCount: 0 });
        await expect(materializeNextPendingMessageForCurrentPublisher({
            actorUserId: account.id, sessionId: session.id, trustedPublisherFence,
            deliveryTiming: "after_foreground_ready", foregroundState: "ready",
        })).resolves.toMatchObject({ ok: true, didMaterialize: false, pendingCount: 0 });
    });

    it("re-offers an undelivered row once while preserving at-least-once delivery", async () => {
        const { account, session } = await setupSession();
        const localId = `undelivered-${randomUUID()}`;
        await expect(enqueuePendingMessage({
            actorUserId: account.id, sessionId: session.id, localId, ciphertext: "cipher-undelivered",
            messageRole: "user", requestedAction: { v: 1, kind: "enqueue" },
        })).resolves.toMatchObject({ ok: true });

        const past = new Date(Date.now() - 120_000);
        await db.sessionPendingMessage.update({
            where: { sessionId_localId: { sessionId: session.id, localId } },
            data: { deliveryState: "external_handoff", updatedAt: past },
        });

        await inTx(async (tx) => {
            await reofferRecoverablePendingRowsInTx({ tx, sessionId: session.id, now: new Date() });
        });

        const expectedReplacement = derivePendingSendAsNewLocalId(session.id, localId);
        await expect(db.sessionPendingMessage.findUniqueOrThrow({
            where: { sessionId_localId: { sessionId: session.id, localId } },
            select: { status: true, discardedReason: true },
        })).resolves.toEqual({ status: "discarded", discardedReason: "resent_as_new" });
        await expect(db.sessionPendingMessage.findMany({
            where: { sessionId: session.id, status: "queued" },
            select: { localId: true, deliveryState: true },
        })).resolves.toEqual([{ localId: expectedReplacement, deliveryState: null }]);
    });

    it("does not duplicate a message when a write fails between transcript commit and pending-row retirement", async () => {
        const { account, session, trustedPublisherFence } = await setupSession();
        const firstId = `committed-first-${randomUUID()}`;
        const secondId = `undelivered-second-${randomUUID()}`;

        await expect(enqueuePendingMessage({
            actorUserId: account.id, sessionId: session.id, localId: firstId, ciphertext: "cipher-first",
            messageRole: "user", requestedAction: { v: 1, kind: "enqueue" },
        })).resolves.toMatchObject({ ok: true });
        await expect(enqueuePendingMessage({
            actorUserId: account.id, sessionId: session.id, localId: secondId, ciphertext: "cipher-second",
            messageRole: "user", requestedAction: { v: 1, kind: "enqueue" },
        })).resolves.toMatchObject({ ok: true });

        // First row is claimed as delivering.
        await expect(materializeNextPendingMessageForCurrentPublisher({
            actorUserId: account.id, sessionId: session.id, trustedPublisherFence,
            deliveryTiming: "after_foreground_ready", foregroundState: "ready",
        })).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: firstId } });

        // Simulate delivery committing the transcript row while pending-row retirement failed.
        await db.session.update({ where: { id: session.id }, data: { seq: 1 } });
        await db.sessionMessage.create({
            data: {
                sessionId: session.id, seq: 1, localId: firstId, messageRole: "user",
                content: { t: "encrypted", c: "cipher-first" },
            },
        });

        // Publisher turnover must retire the consumed claim without creating a send-as-new duplicate.
        await inTx(async (tx) => {
            await reofferInheritedProviderDeliveryClaims({ tx, sessionId: session.id, now: new Date() });
        });
        await expect(db.sessionPendingMessage.findUnique({
            where: { sessionId_localId: { sessionId: session.id, localId: firstId } },
        })).resolves.toBeNull();
        await expect(db.sessionPendingMessage.findUnique({
            where: { sessionId_localId: { sessionId: session.id, localId: derivePendingSendAsNewLocalId(session.id, firstId) } },
        })).resolves.toBeNull();

        // Next materialization claims only the truly undelivered second message.
        await expect(materializeNextPendingMessageForCurrentPublisher({
            actorUserId: account.id, sessionId: session.id, trustedPublisherFence,
            deliveryTiming: "after_foreground_ready", foregroundState: "ready",
        })).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: secondId } });

        // A late settlement retry for the first message remains idempotent.
        await expect(resolveAcceptedPendingDelivery({
            actorUserId: account.id, sessionId: session.id, localId: firstId, trustedPublisherFence,
        })).resolves.toMatchObject({ ok: true, didResolve: false, message: { localId: firstId } });
    });

    it("retires a consumed delivering claim on rejoin and advances to the next undelivered row", async () => {
        const { account, session, trustedPublisherFence } = await setupSession();
        const firstId = `rejoin-consumed-${randomUUID()}`;
        const secondId = `rejoin-next-${randomUUID()}`;

        await expect(enqueuePendingMessage({
            actorUserId: account.id, sessionId: session.id, localId: firstId, ciphertext: "cipher-rejoin-1",
            messageRole: "user", requestedAction: { v: 1, kind: "enqueue" },
        })).resolves.toMatchObject({ ok: true });
        await expect(enqueuePendingMessage({
            actorUserId: account.id, sessionId: session.id, localId: secondId, ciphertext: "cipher-rejoin-2",
            messageRole: "user", requestedAction: { v: 1, kind: "enqueue" },
        })).resolves.toMatchObject({ ok: true });

        await expect(materializeNextPendingMessageForCurrentPublisher({
            actorUserId: account.id, sessionId: session.id, trustedPublisherFence,
            deliveryTiming: "after_foreground_ready", foregroundState: "ready",
        })).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: firstId } });

        await db.session.update({ where: { id: session.id }, data: { seq: 1 } });
        await db.sessionMessage.create({
            data: {
                sessionId: session.id, seq: 1, localId: firstId, messageRole: "user",
                content: { t: "encrypted", c: "cipher-rejoin-1" },
            },
        });

        // Re-materializing on the same publisher skips the already-consumed claim and claims the second row.
        await expect(materializeNextPendingMessageForCurrentPublisher({
            actorUserId: account.id, sessionId: session.id, trustedPublisherFence,
            deliveryTiming: "after_foreground_ready", foregroundState: "ready",
        })).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: secondId } });
        await expect(db.sessionPendingMessage.findUnique({
            where: { sessionId_localId: { sessionId: session.id, localId: firstId } },
        })).resolves.toBeNull();
    });

    it("still re-offers a transcript collision whose content differs", async () => {
        const { account, session } = await setupSession();
        const localId = `collision-${randomUUID()}`;
        await expect(enqueuePendingMessage({
            actorUserId: account.id, sessionId: session.id, localId, ciphertext: "cipher-pending-new",
            messageRole: "user", requestedAction: { v: 1, kind: "enqueue" },
        })).resolves.toMatchObject({ ok: true });

        await db.session.update({ where: { id: session.id }, data: { seq: 1 } });
        await db.sessionMessage.create({
            data: {
                sessionId: session.id, seq: 1, localId, messageRole: "user",
                content: { t: "encrypted", c: "cipher-different-message" },
            },
        });
        await db.sessionPendingMessage.update({
            where: { sessionId_localId: { sessionId: session.id, localId } },
            data: { deliveryState: "delivering" },
        });

        await inTx(async (tx) => {
            await reofferInheritedProviderDeliveryClaims({ tx, sessionId: session.id, now: new Date() });
        });

        const expectedReplacement = derivePendingSendAsNewLocalId(session.id, localId);
        await expect(db.sessionPendingMessage.findUniqueOrThrow({
            where: { sessionId_localId: { sessionId: session.id, localId: expectedReplacement } },
            select: { status: true, content: true },
        })).resolves.toEqual({ status: "queued", content: { t: "encrypted", c: "cipher-pending-new" } });
    });

    it("terminates the re-offer loop once a replacement row or its predecessor is consumed", async () => {
        const { account, session, trustedPublisherFence } = await setupSession();
        const originalId = `loop-origin-${randomUUID()}`;
        await expect(enqueuePendingMessage({
            actorUserId: account.id, sessionId: session.id, localId: originalId, ciphertext: "cipher-loop-msg",
            messageRole: "user", requestedAction: { v: 1, kind: "enqueue" },
        })).resolves.toMatchObject({ ok: true });

        // First re-offer: original row times out in external_handoff and becomes replacement L1.
        const past = new Date(Date.now() - 120_000);
        await db.sessionPendingMessage.update({
            where: { sessionId_localId: { sessionId: session.id, localId: originalId } },
            data: { deliveryState: "external_handoff", updatedAt: past },
        });
        await inTx(async (tx) => {
            await reofferRecoverablePendingRowsInTx({ tx, sessionId: session.id, now: new Date() });
        });
        const replacementId = derivePendingSendAsNewLocalId(session.id, originalId);
        await expect(db.sessionPendingMessage.findUniqueOrThrow({
            where: { sessionId_localId: { sessionId: session.id, localId: replacementId } },
            select: { status: true },
        })).resolves.toEqual({ status: "queued" });

        // The session consumes the message (transcript holds the original localId from late acceptance).
        await db.session.update({ where: { id: session.id }, data: { seq: 1 } });
        await db.sessionMessage.create({
            data: {
                sessionId: session.id, seq: 1, localId: originalId, messageRole: "user",
                content: { t: "encrypted", c: "cipher-loop-msg" },
            },
        });

        // Replacement L1 later enters a re-offer window (e.g. external_handoff or publisher turnover):
        // it must be retired rather than re-offered as L2.
        await db.sessionPendingMessage.update({
            where: { sessionId_localId: { sessionId: session.id, localId: replacementId } },
            data: { deliveryState: "external_handoff", updatedAt: past },
        });
        await inTx(async (tx) => {
            await reofferRecoverablePendingRowsInTx({ tx, sessionId: session.id, now: new Date() });
        });

        const secondReplacementId = derivePendingSendAsNewLocalId(session.id, replacementId);
        await expect(db.sessionPendingMessage.findUnique({
            where: { sessionId_localId: { sessionId: session.id, localId: replacementId } },
        })).resolves.toBeNull();
        await expect(db.sessionPendingMessage.findUnique({
            where: { sessionId_localId: { sessionId: session.id, localId: secondReplacementId } },
        })).resolves.toBeNull();
        await expect(materializeNextPendingMessageForCurrentPublisher({
            actorUserId: account.id, sessionId: session.id, trustedPublisherFence,
            deliveryTiming: "after_foreground_ready", foregroundState: "ready",
        })).resolves.toMatchObject({ ok: true, didMaterialize: false, pendingCount: 0 });
    });
});
