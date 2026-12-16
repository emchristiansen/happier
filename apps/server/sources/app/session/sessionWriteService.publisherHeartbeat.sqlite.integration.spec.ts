import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createSessionPublisherPresence } from "@/app/presence/sessionPublisherPresence";
import { createSessionMessage } from "@/app/session/sessionWriteService";
import { db } from "@/storage/db";
import { sqliteWriteTurns } from "@/storage/sqliteWriteTurns";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";

// The "forbidden" transcript commits of 2026-12-10: the message handler resolved the current
// publisher, then waited seconds for the SQLite write slot; a heartbeat in between moved
// session.lastActiveAt, and the write's fence compared lastActiveAt, so a current publisher's
// transcript row was refused and dropped.
describe("a transcript write fenced by its publisher (SQLite)", () => {
    let harness: LightSqliteHarness;

    beforeAll(async () => {
        harness = await createLightSqliteHarness({ tempDirPrefix: "happier-publisher-heartbeat-", initAuth: true });
    }, 120_000);
    beforeEach(() => { harness.resetEnv(); });
    afterAll(async () => { await harness.close(); });

    async function registeredPublisher() {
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
        const registered = await presence.registerPublisher({
            socket, binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
        });
        if (registered.status !== "registered") throw new Error(`registration failed: ${registered.status}`);
        const current = await presence.resolveCurrentPublisher({ socket, binding });
        if (current.status !== "current") throw new Error(`publisher not current: ${current.status}`);
        return { account, session, presence, binding, socket, current };
    }

    it.each([false, true])("reads the session once before appending a message (publisher fence: %s)", async (fenced) => {
        const { account, session, binding, current } = await registeredPublisher();
        const statements = vi.spyOn(sqliteWriteTurns, "timeStatement");
        try {
            const result = await createSessionMessage({
                actorUserId: account.id,
                sessionId: session.id,
                ciphertext: "ciphertext",
                ...(fenced ? { trustedPublisherFence: { ...binding, publisherGeneration: current.publisherGeneration } } : {}),
            });
            expect(result).toMatchObject({ ok: true, didWrite: true });
            const sessionOperations = statements.mock.calls.flatMap(([name]) =>
                name.kind === "model" && name.model === "session" ? [name.operation] : [],
            );
            const update = sessionOperations.indexOf("update");
            expect(update).toBeGreaterThanOrEqual(0);
            expect(sessionOperations.slice(0, update)).toEqual(["findUnique"]);
        } finally {
            statements.mockRestore();
        }
    });

    it("accepts a current publisher's write after a heartbeat moved the session's fence", async () => {
        const { account, session, presence, binding, socket, current } = await registeredPublisher();
        // The heartbeat lands between the publisher check and the write transaction.
        const touched = await presence.touchPublisher({
            socket, observedAt: new Date(current.committedFence.getTime() + 5_000),
        });
        expect(touched.status).toBe("touched");
        const moved = await db.session.findUniqueOrThrow({ where: { id: session.id }, select: { lastActiveAt: true } });
        expect(moved.lastActiveAt.getTime()).not.toBe(current.committedFence.getTime());

        const result = await createSessionMessage({
            actorUserId: account.id,
            sessionId: session.id,
            ciphertext: "ciphertext",
            localId: "assistant-after-heartbeat",
            trustedPublisherFence: { ...binding, publisherGeneration: current.publisherGeneration },
        });
        expect(result).toMatchObject({ ok: true });
    });

    it("refuses the write once a newer registration replaced the publisher", async () => {
        const { account, session, presence, binding, current } = await registeredPublisher();
        const replacement = await presence.registerPublisher({
            socket: {}, binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
        });
        expect(replacement.status).toBe("registered");

        const result = await createSessionMessage({
            actorUserId: account.id,
            sessionId: session.id,
            ciphertext: "ciphertext",
            localId: "assistant-after-replacement",
            trustedPublisherFence: { ...binding, publisherGeneration: current.publisherGeneration },
        });
        expect(result).toEqual({ ok: false, error: "forbidden" });
    });
});
