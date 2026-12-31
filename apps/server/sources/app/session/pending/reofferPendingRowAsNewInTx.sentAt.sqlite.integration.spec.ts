import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { createSessionPublisherPresence } from "@/app/presence/sessionPublisherPresence";
import { db } from "@/storage/db";
import { inTx } from "@/storage/inTx";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";
import { enqueuePendingMessage, materializeNextPendingMessageForCurrentPublisher } from "./pendingMessageService";
import { reofferPendingRowAsNewInTx } from "./reofferPendingRowAsNewInTx";

describe("a re-offered Pending row keeps its original send time (SQLite)", () => {
    let harness: LightSqliteHarness;

    beforeAll(async () => {
        harness = await createLightSqliteHarness({ tempDirPrefix: "happier-sent-at-", initAuth: true });
    }, 120_000);
    beforeEach(() => { harness.resetEnv(); });
    afterAll(async () => { await harness.close(); });

    it("reports the first send time on claim while preserving position through repeated uncertainty", async () => {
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

        await expect(enqueuePendingMessage({
            actorUserId: account.id, sessionId: session.id, localId: "original", ciphertext: "cipher",
            messageRole: "user", requestedAction: { v: 1, kind: "enqueue" },
        })).resolves.toMatchObject({ ok: true });
        const original = await db.sessionPendingMessage.findUniqueOrThrow({
            where: { sessionId_localId: { sessionId: session.id, localId: "original" } },
        });
        expect(original.sentAt).toBeNull();

        const firstReofferAt = new Date(original.createdAt.getTime() + 10 * 60_000);
        await inTx(async (tx) => { await reofferPendingRowAsNewInTx(tx, session.id, "original", firstReofferAt); });
        const first = await db.sessionPendingMessage.findFirstOrThrow({
            where: { sessionId: session.id, status: "queued" },
        });
        expect(first.createdAt).toEqual(firstReofferAt);
        expect(first.sentAt).toEqual(original.createdAt);

        const claimed = await materializeNextPendingMessageForCurrentPublisher({
            actorUserId: account.id, sessionId: session.id,
            trustedPublisherFence: { ...binding, publisherGeneration: registered.publisherGeneration },
            deliveryTiming: "after_foreground_ready", foregroundState: "ready",
        });
        expect(claimed).toMatchObject({ ok: true, didMaterialize: true, message: { localId: first.localId } });
        if (!claimed.ok || !claimed.didMaterialize) throw new Error("expected a claim");
        expect(claimed.message.createdAt).toEqual(original.createdAt);
        // The claim records and reports its own time.
        const claimedRow = await db.sessionPendingMessage.findUniqueOrThrow({
            where: { sessionId_localId: { sessionId: session.id, localId: first.localId } },
        });
        expect(claimedRow.claimedAt).not.toBeNull();
        expect(claimed.message.claimedAt).toEqual(claimedRow.claimedAt);

        // A later write to the row (here a role backfill) does not move the claim time a rejoin reports.
        await db.sessionPendingMessage.update({
            where: { sessionId_localId: { sessionId: session.id, localId: first.localId } },
            data: { messageRole: "user", updatedAt: new Date(claimedRow.claimedAt!.getTime() + 60 * 60_000) },
        });
        const rejoined = await materializeNextPendingMessageForCurrentPublisher({
            actorUserId: account.id, sessionId: session.id,
            trustedPublisherFence: { ...binding, publisherGeneration: registered.publisherGeneration },
            deliveryTiming: "after_foreground_ready", foregroundState: "ready",
        });
        expect(rejoined).toMatchObject({ ok: true, didMaterialize: true, message: { localId: first.localId } });
        if (!rejoined.ok || !rejoined.didMaterialize) throw new Error("expected a rejoin");
        expect(rejoined.message.claimedAt).toEqual(claimedRow.claimedAt);
        expect(rejoined.message.createdAt).toEqual(original.createdAt);
        await inTx(async tx => { await reofferPendingRowAsNewInTx(tx, session.id, first.localId, new Date()); });
        expect(await db.sessionPendingMessage.findFirstOrThrow({
            where: { sessionId: session.id, status: "queued" },
        })).toMatchObject({ originalLocalId: first.localId, deliveryState: null, position: original.position, sentAt: original.createdAt });
    });

    it("reports a claim time twelve minutes after the send time of a row left untouched", async () => {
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
        await expect(enqueuePendingMessage({
            actorUserId: account.id, sessionId: session.id, localId: "waited", ciphertext: "cipher",
            messageRole: "user", requestedAction: { v: 1, kind: "enqueue" },
        })).resolves.toMatchObject({ ok: true });
        const sentAt = new Date(Date.now() - 12 * 60_000);
        await db.sessionPendingMessage.update({
            where: { sessionId_localId: { sessionId: session.id, localId: "waited" } },
            data: { createdAt: sentAt, updatedAt: sentAt },
        });
        const claimed = await materializeNextPendingMessageForCurrentPublisher({
            actorUserId: account.id, sessionId: session.id,
            trustedPublisherFence: { ...binding, publisherGeneration: registered.publisherGeneration },
            deliveryTiming: "after_foreground_ready", foregroundState: "ready",
        });
        if (!claimed.ok || !claimed.didMaterialize) throw new Error("expected a claim");
        expect(claimed.message.createdAt).toEqual(sentAt);
        expect(claimed.message.claimedAt.getTime() - sentAt.getTime()).toBeGreaterThanOrEqual(12 * 60_000);
    });
});
