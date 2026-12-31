import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { MachineSessionRunnerExitedRequestSchema, PENDING_DELIVERY_BLOCKED_REASONS } from "@happier-dev/protocol";

import { createSessionPublisherPresence } from "@/app/presence/sessionPublisherPresence";
import { db } from "@/storage/db";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";
import { derivePendingSendAsNewLocalId } from "./reofferPendingRowAsNewInTx";
import { blockPendingDelivery, discardPendingMessage, enqueuePendingMessage, materializeNextPendingMessageForCurrentPublisher, resolveAcceptedPendingDelivery } from "./pendingMessageService";

const immediateReasons = new Set<string>([
    "delivery_outcome_uncertain", "ambiguous_terminal_delivery", "unknown",
    "runtime_disposed_before_delivery", "attempt_expired_before_write", "steering_unavailable",
]);

describe("materialization never holds later input behind a held head (SQLite)", () => {
    let harness: LightSqliteHarness;

    beforeAll(async () => {
        harness = await createLightSqliteHarness({ tempDirPrefix: "happier-held-head-", initAuth: true });
    }, 120_000);
    beforeEach(() => { harness.resetEnv(); });
    afterAll(async () => { await harness.close(); });

    async function fixture(incarnation?: string) {
        const account = await db.account.create({ data: { publicKey: `pk-${randomUUID()}` } });
        const session = await db.session.create({
            data: { accountId: account.id, tag: randomUUID(), content: { create: { metadata: "{}" } }, metadataVersion: 0 },
        });
        const machineId = randomUUID();
        await db.machine.create({ data: { id: machineId, accountId: account.id, metadata: "{}" } });
        await db.accessKey.create({ data: { accountId: account.id, machineId, sessionId: session.id, data: "encrypted" } });
        const presence = createSessionPublisherPresence();
        const binding = { accountId: account.id, machineId, sessionId: session.id };
        const socket = {};
        if (incarnation) presence.bindPublisherIncarnation({ socket, publisherIncarnationId: incarnation });
        const registered = await presence.registerPublisher({
            socket, binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
        });
        if (registered.status !== "registered") throw new Error(`registration failed: ${registered.status}`);
        const common = { actorUserId: account.id, sessionId: session.id };
        const trustedPublisherFence = { ...binding, publisherGeneration: registered.publisherGeneration };
        const enqueue = async (localId: string) => {
            await expect(enqueuePendingMessage({
                ...common, localId, ciphertext: `cipher-${localId}`, messageRole: "user",
                requestedAction: { v: 1, kind: "enqueue" },
            })).resolves.toMatchObject({ ok: true });
        };
        const materialize = (heldLocalIds?: string[]) => {
            const params = {
                ...common, trustedPublisherFence, deliveryTiming: "after_foreground_ready" as const,
                foregroundState: "ready" as const, ...(heldLocalIds === undefined ? {} : { heldLocalIds }),
            };
            return materializeNextPendingMessageForCurrentPublisher(params);
        };
        return { session, common, binding, trustedPublisherFence, enqueue, materialize, presence, socket };
    }
    // The combined Buck lane feeds the actual runner receipts into a fresh relay.
    // Only the generated session ID and database clock differ between the two fixtures.
    const traces = process.env.HAPPIER_TEST_CUSTODY_TRACES;
    if (traces) {
        it.each(readdirSync(traces))("recovers %s after relay restart without replay", async file => {
            const report = MachineSessionRunnerExitedRequestSchema.parse(JSON.parse(readFileSync(join(traces, file), "utf8")));
            const f = await fixture(report.publisherIncarnationId);
            const receipt = report.accepted![0];
            await f.enqueue(receipt.localId);
            await expect(f.materialize()).resolves.toMatchObject({ didMaterialize: true });
            await db.sessionPendingMessage.update({
                where: { sessionId_localId: { sessionId: f.session.id, localId: receipt.localId } },
                data: { claimedAt: new Date(receipt.attemptId) },
            });
            if (file.endsWith("-close.json")) await f.presence.closePublisher({ socket: f.socket });
            const restarted = createSessionPublisherPresence();
            const exit = { binding: f.binding, publisherIncarnationId: report.publisherIncarnationId, accepted: report.accepted };
            await restarted.retireExitedPublisher(exit);
            await restarted.retireExitedPublisher(exit);
            expect(await db.sessionPendingMessage.count({ where: { sessionId: f.session.id } })).toBe(0);
            expect(await db.sessionMessage.count({ where: { sessionId: f.session.id, localId: receipt.localId } })).toBe(1);
        });
    }

    it("accepts machine proof after relay restart before the producer reconnects", async () => {
        const publisherIncarnationId = randomUUID();
        const f = await fixture(publisherIncarnationId);
        await f.enqueue("live");
        await expect(f.materialize()).resolves.toMatchObject({ didMaterialize: true });
        const restarted = createSessionPublisherPresence();
        const otherMachine = { ...f.binding, machineId: randomUUID() };
        await expect(restarted.retireExitedPublisher({ binding: otherMachine, publisherIncarnationId }))
            .resolves.toMatchObject({ status: "rejected", reason: "machine_control_unavailable" });
        await expect(restarted.retireExitedPublisher({ binding: f.binding, publisherIncarnationId }))
            .resolves.toMatchObject({ status: "closed" });
        await expect(restarted.registerPublisher({
            socket: {}, binding: f.binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
        })).resolves.toMatchObject({ status: "registered" });
    });

    it.each(["active", "closed"] as const)("settles exact receipts on %s publisher exit after relay restart", async state => {
        const publisherIncarnationId = randomUUID();
        const f = await fixture(publisherIncarnationId);
        await f.enqueue("accepted");
        await f.enqueue("uncertain");
        await f.materialize();
        await f.materialize(["accepted"]);
        const rows = await db.sessionPendingMessage.findMany({ where: { sessionId: f.session.id } });
        const accepted = rows.map(row => ({ localId: row.localId, attemptId: row.claimedAt!.getTime() + (row.localId === "uncertain" ? 1 : 0) }));
        const report = { binding: f.binding, publisherIncarnationId, accepted };
        if (state === "closed") await f.presence.closePublisher({ socket: f.socket });
        await expect(createSessionPublisherPresence().retireExitedPublisher(report)).resolves.toMatchObject({ status: state === "closed" ? "already_inactive" : "closed" });
        expect(await db.sessionPendingMessage.findMany({ where: { sessionId: f.session.id, status: "queued" } }))
            .toMatchObject([{ originalLocalId: "uncertain" }]);
        expect(await db.sessionMessage.count({ where: { sessionId: f.session.id, localId: "accepted" } })).toBe(1);
    });

    it("denies a live successor even when it advertises no held IDs", async () => {
        const incarnation = randomUUID();
        const f = await fixture(incarnation);
        await f.enqueue("live");
        await expect(f.materialize([])).resolves.toMatchObject({ didMaterialize: true });
        const successor = createSessionPublisherPresence();
        const socket = {};
        successor.bindPublisherIncarnation({ socket, publisherIncarnationId: randomUUID() });
        const register = () => successor.registerPublisher({
            socket, binding: f.binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
        });
        const result = await register();
        if (result.status === "registered") {
            await expect(materializeNextPendingMessageForCurrentPublisher({
                ...f.common, trustedPublisherFence: { ...f.binding, publisherGeneration: result.publisherGeneration },
                foregroundState: "ready", deliveryTiming: "after_foreground_ready", heldLocalIds: [],
            })).resolves.toMatchObject({ didMaterialize: false });
        }
        await expect(f.presence.retireExitedPublisher({ binding: f.binding, publisherIncarnationId: incarnation }))
            .resolves.toMatchObject({ status: "closed" });
        await expect(register()).resolves.toMatchObject({ status: "registered" });
    });

    it.each(["legacy", "adopt", "missing"])("keeps live custody on %s registration across relay restart", async (mode) => {
        const incarnation = randomUUID();
        const f = await fixture(mode === "missing" ? incarnation : undefined);
        await f.enqueue("live");
        await expect(f.materialize()).resolves.toMatchObject({ didMaterialize: true });
        for (let i = 0; i < 2; i++) {
            const presence = createSessionPublisherPresence();
            const socket = {};
            if (mode === "adopt") presence.bindPublisherIncarnation({ socket, publisherIncarnationId: incarnation });
            await expect(presence.registerPublisher({
                socket, binding: f.binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
            })).resolves.toMatchObject({ status: "rejected", reason: "contention" });
            expect(await db.sessionPendingMessage.findMany({ where: { sessionId: f.session.id } }))
                .toMatchObject([{ localId: "live", deliveryState: "delivering" }]);
        }
        expect((await db.session.findUniqueOrThrow({ where: { id: f.session.id } }))
            .pendingPublisherIncarnationId).toBe(mode === "missing" ? incarnation : null);
    });

    it("keeps a live claim through registration and recovers only on confirmed runner exit", async () => {
        const incarnation = randomUUID();
        const f = await fixture(incarnation);
        await f.enqueue("live");
        await expect(f.materialize()).resolves.toMatchObject({ didMaterialize: true });
        const register = async (publisherIncarnationId: string) => {
            const presence = createSessionPublisherPresence();
            const socket = {};
            presence.bindPublisherIncarnation({ socket, publisherIncarnationId });
            await expect(presence.registerPublisher({
                socket, binding: f.binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
            })).resolves.toMatchObject({ status: "registered" });
            return presence;
        };
        const queued = () => db.sessionPendingMessage.findMany({
            where: { sessionId: f.session.id, status: "queued" },
            select: { localId: true, originalLocalId: true, deliveryState: true },
        });
        const current = await register(incarnation);
        expect(await queued()).toEqual([{ localId: "live", originalLocalId: null, deliveryState: "delivering" }]);
        await expect(current.retireExitedPublisher({ binding: f.binding, publisherIncarnationId: incarnation }))
            .resolves.toMatchObject({ status: "closed" });
        await register(randomUUID());
        expect(await queued()).toEqual([{
            localId: derivePendingSendAsNewLocalId(f.session.id, "live"), originalLocalId: "live", deliveryState: null,
        }]);
    });


    it.each(["publisher turnover", "unwritten release"] as const)("preserves FIFO through %s after two claims", async (recovery) => {
        const incarnation = randomUUID();
        const f = await fixture(incarnation);
        await f.enqueue("A");
        await f.enqueue("B");
        await expect(f.materialize()).resolves.toMatchObject({ message: { localId: "A" } });
        await expect(f.materialize(["A"])).resolves.toMatchObject({ message: { localId: "B" } });
        await f.enqueue("C");
        let trustedPublisherFence = f.trustedPublisherFence;
        if (recovery === "publisher turnover") {
            await expect(f.presence.retireExitedPublisher({ binding: f.binding, publisherIncarnationId: incarnation }))
                .resolves.toMatchObject({ status: "closed" });
            const registered = await createSessionPublisherPresence().registerPublisher({
                socket: {}, binding: f.binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
            });
            if (registered.status !== "registered") throw new Error("expected successor registration");
            trustedPublisherFence = { ...f.binding, publisherGeneration: registered.publisherGeneration };
        } else {
            for (const localId of ["B", "A"]) {
                await expect(blockPendingDelivery({ ...f.common, localId, reason: "runtime_disposed_before_delivery" }))
                    .resolves.toMatchObject({ ok: true });
            }
        }
        for (const id of ["A", "B", "C"]) {
            const claim = await materializeNextPendingMessageForCurrentPublisher({
                ...f.common, trustedPublisherFence, foregroundState: "ready", deliveryTiming: "after_foreground_ready",
            });
            if (!claim.ok || !claim.didMaterialize) throw new Error("missing claim");
            expect(claim.message.content).toEqual({ t: "encrypted", c: `cipher-${id}` });
            await expect(resolveAcceptedPendingDelivery({
                ...f.common, trustedPublisherFence, localId: claim.message.localId,
            })).resolves.toMatchObject({ ok: true, didResolve: true });
        }
    });

    it.each(PENDING_DELIVERY_BLOCKED_REASONS)("preserves FIFO for a recoverable %s head and skips a held head", async (reason) => {
        const f = await fixture();
        await f.enqueue("held");
        await f.enqueue("later");
        // Seed historical persisted state, including the settlement-only conditional-steer reason.
        await db.sessionPendingMessage.update({
            where: { sessionId_localId: { sessionId: f.session.id, localId: "held" } },
            data: { deliveryState: "blocked", deliveryBlockedReason: reason },
        });
        await db.session.update({ where: { id: f.session.id }, data: { pendingBlockedCount: 1 } });

        if (immediateReasons.has(reason)) {
            const first = await f.materialize();
            if (!first.ok || !first.didMaterialize) throw new Error("expected recovered claim");
            expect(first.message).toMatchObject({ content: { t: "encrypted", c: "cipher-held" }, providerAction: "send" });
            await expect(resolveAcceptedPendingDelivery({
                ...f.common, trustedPublisherFence: f.trustedPublisherFence, localId: first.message.localId,
            })).resolves.toMatchObject({ ok: true, didResolve: true });
        }
        await expect(f.materialize()).resolves.toMatchObject({ didMaterialize: true, message: { localId: "later" } });
    });

    it("skips an outstanding external handoff head", async () => {
        const f = await fixture();
        await expect(enqueuePendingMessage({
            ...f.common, localId: "external", ciphertext: "external-cipher", messageRole: "user",
            requestedAction: { v: 1, kind: "enqueue" }, deliveryMode: "external_handoff",
        })).resolves.toMatchObject({ ok: true });
        await f.enqueue("later");
        await expect(f.materialize()).resolves.toMatchObject({
            ok: true, didMaterialize: true, message: { localId: "later", providerAction: "send" },
        });
        await expect(db.sessionPendingMessage.findUniqueOrThrow({
            where: { sessionId_localId: { sessionId: f.session.id, localId: "external" } },
        })).resolves.toMatchObject({ status: "queued", deliveryState: "external_handoff" });
    });

    it.each(["malformed action", "storage-policy refusal"])("parks a %s head and continues in the same transaction", async (kind) => {
        const f = await fixture();
        await f.enqueue("invalid");
        await f.enqueue("later");
        await db.sessionPendingMessage.update({
            where: { sessionId_localId: { sessionId: f.session.id, localId: "invalid" } },
            data: kind === "malformed action"
                ? { requestedAction: { v: 99, kind: "unsupported" } }
                : { content: { t: "plain", v: { role: "user", content: { type: "text", text: "plaintext in an e2ee session" } } } },
        });
        await expect(f.materialize()).resolves.toMatchObject({
            ok: true, didMaterialize: true, pendingCount: 2, pendingBlockedCount: 1,
            message: { localId: "later" },
        });
        await expect(db.sessionPendingMessage.findUniqueOrThrow({
            where: { sessionId_localId: { sessionId: f.session.id, localId: "invalid" } },
        })).resolves.toMatchObject({ status: "queued", deliveryState: "blocked", deliveryBlockedReason: "unsupported_action" });
    });

    it("repairs a transcript collision in place before later input", async () => {
        const f = await fixture();
        await f.enqueue("collision");
        await f.enqueue("later");
        await db.session.update({ where: { id: f.session.id }, data: { seq: 1 } });
        await db.sessionMessage.create({ data: {
            sessionId: f.session.id, seq: 1, localId: "collision", messageRole: "user",
            content: { t: "encrypted", c: "different-transcript-cipher" },
        } });
        const first = await f.materialize();
        await expect(db.sessionPendingMessage.findUniqueOrThrow({
            where: { sessionId_localId: { sessionId: f.session.id, localId: "collision" } },
        })).resolves.toMatchObject({ status: "discarded", discardedReason: "resent_as_new" });
        const replacement = await db.sessionPendingMessage.findFirstOrThrow({
            where: { sessionId: f.session.id, status: "queued", localId: { not: "later" } },
        });
        expect(replacement).toMatchObject({ content: { t: "encrypted", c: "cipher-collision" }, requestedAction: { v: 1, kind: "enqueue" } });
        expect(replacement.localId).not.toBe("collision");
        expect(first).toMatchObject({ message: { localId: replacement.localId } });
        await expect(resolveAcceptedPendingDelivery({ ...f.common, trustedPublisherFence: f.trustedPublisherFence, localId: replacement.localId }))
            .resolves.toMatchObject({ ok: true, didResolve: true });
        await expect(f.materialize()).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: "later" } });
    });

    it.each([
        ["materialize", "pending"], ["turnover", "pending"],
        ["materialize", "discarded"], ["turnover", "discarded"],
        ["materialize", "transcript"], ["turnover", "transcript"],
    ] as const)("%s recovers around an occupied replacement identity in %s without holding later input", async (recovery, occupiedIn) => {
        const f = await fixture();
        await f.enqueue("original");
        const occupiedLocalId = derivePendingSendAsNewLocalId(f.session.id, "original");
        if (occupiedIn !== "transcript") {
            await f.enqueue(occupiedLocalId);
            if (occupiedIn === "discarded") {
                await expect(discardPendingMessage({ ...f.common, localId: occupiedLocalId }))
                    .resolves.toMatchObject({ ok: true });
            }
        } else {
            await db.session.update({ where: { id: f.session.id }, data: { seq: 1 } });
            await db.sessionMessage.create({ data: {
                sessionId: f.session.id, seq: 1, localId: occupiedLocalId,
                messageRole: "user", content: { t: "encrypted", c: "existing-transcript" },
            } });
        }
        await f.enqueue("later");
        await expect(blockPendingDelivery({ ...f.common, localId: "original", reason: "delivery_outcome_uncertain" }))
            .resolves.toMatchObject({ ok: true });
        let fence = f.trustedPublisherFence;
        if (recovery === "turnover") {
            const registered = await createSessionPublisherPresence().registerPublisher({
                socket: {}, binding: f.binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
            });
            expect(registered.status).toBe("registered");
            if (registered.status !== "registered") throw new Error("expected successor registration");
            fence = { ...f.binding, publisherGeneration: registered.publisherGeneration };
        }
        const materialize = () => materializeNextPendingMessageForCurrentPublisher({
            ...f.common, trustedPublisherFence: fence, foregroundState: "ready", deliveryTiming: "after_foreground_ready",
        });
        const first = await materialize();
        if (!first.ok || !first.didMaterialize) throw new Error("expected recovered claim");
        expect(first.message.localId).not.toBe(occupiedLocalId);
        expect(first.message).toMatchObject({ requestedAction: { v: 1, kind: "enqueue" }, content: { t: "encrypted", c: "cipher-original" } });
        await expect(resolveAcceptedPendingDelivery({ ...f.common, trustedPublisherFence: fence, localId: first.message.localId }))
            .resolves.toMatchObject({ ok: true, didResolve: true });
        if (occupiedIn === "pending") {
            await expect(materialize()).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: occupiedLocalId, content: { t: "encrypted", c: `cipher-${occupiedLocalId}` } } });
            await expect(resolveAcceptedPendingDelivery({ ...f.common, trustedPublisherFence: fence, localId: occupiedLocalId }))
                .resolves.toMatchObject({ ok: true, didResolve: true });
        }
        await expect(materialize()).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: "later" } });
        await expect(db.sessionPendingMessage.findUniqueOrThrow({ where: { sessionId_localId: { sessionId: f.session.id, localId: "original" } } }))
            .resolves.toMatchObject({ status: "discarded", discardedReason: "resent_as_new" });
        if (occupiedIn === "discarded") {
            await expect(db.sessionPendingMessage.findUniqueOrThrow({ where: { sessionId_localId: { sessionId: f.session.id, localId: occupiedLocalId } } }))
                .resolves.toMatchObject({ status: "discarded", content: { t: "encrypted", c: `cipher-${occupiedLocalId}` } });
        }
        if (occupiedIn === "transcript") {
            await expect(db.sessionMessage.findFirstOrThrow({ where: { sessionId: f.session.id, localId: occupiedLocalId } }))
                .resolves.toMatchObject({ content: { t: "encrypted", c: "existing-transcript" } });
        }
    });

    it("fences a delayed release when the same producer rejoins an unheld claim", async () => {
        const f = await fixture(randomUUID());
        await f.enqueue("released");
        const first = await f.materialize([]);
        const retry = await f.materialize([]);
        if (!first.ok || !first.didMaterialize || !retry.ok || !retry.didMaterialize) throw new Error("missing claim");
        const attemptId = first.message.claimedAt.getTime();
        expect(retry.message.claimedAt.getTime()).toBeGreaterThan(attemptId);
        await expect(blockPendingDelivery({
            ...f.common, localId: "released", attemptId, reason: "runtime_disposed_before_delivery",
        })).resolves.toMatchObject({ ok: false });
        await expect(resolveAcceptedPendingDelivery({
            ...f.common, trustedPublisherFence: f.trustedPublisherFence, localId: "released",
            attemptId: retry.message.claimedAt.getTime(),
        })).resolves.toMatchObject({ ok: true, didResolve: true });
    });

    it("skips claims named by the runner's heldLocalIds", async () => {
        const f = await fixture();
        await f.enqueue("held");
        await f.enqueue("later");
        await expect(f.materialize()).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: "held" } });
        await expect(f.materialize(["held"])).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: "later" } });
        await expect(db.sessionPendingMessage.count({ where: { sessionId: f.session.id, deliveryState: "delivering" } })).resolves.toBe(2);
    });

    it("preserves the b4c01896 client's rejoin behavior when heldLocalIds is omitted", async () => {
        const f = await fixture();
        await f.enqueue("held");
        await f.enqueue("later");
        await expect(f.materialize()).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: "held" } });
        await expect(f.materialize()).resolves.toMatchObject({ ok: true, didMaterialize: true, message: { localId: "held" } });
        await expect(db.sessionPendingMessage.findUniqueOrThrow({
            where: { sessionId_localId: { sessionId: f.session.id, localId: "later" } },
        })).resolves.toMatchObject({ deliveryState: null });
    });
});
