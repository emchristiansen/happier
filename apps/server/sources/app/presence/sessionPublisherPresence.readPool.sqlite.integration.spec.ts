import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { clearSessionRelayAuthorizationCache } from "@/app/api/socket/sessionRelayAuthCache";
import { db } from "@/storage/db";
import { inTx } from "@/storage/inTx";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";

import { createSessionPublisherPresence } from "./sessionPublisherPresence";

// How long a check that needs no write may take while another transaction holds the write connection.
// Generous for a loaded test host; the holder keeps the connection far longer.
const READ_ONLY_CHECK_BUDGET_MS = 5_000;

function settlesWithin<T>(promise: Promise<T>, ms: number): Promise<"settled" | "pending"> {
    return Promise.race([
        promise.then(() => "settled" as const, () => "settled" as const),
        new Promise<"pending">((resolve) => setTimeout(() => resolve("pending"), ms)),
    ]);
}

describe("session publisher presence resolves a current publisher without the write connection", () => {
    let harness: LightSqliteHarness;
    beforeAll(async () => {
        harness = await createLightSqliteHarness({
            tempDirPrefix: "happier-session-publisher-presence-read-pool-",
            initAuth: false,
            initEncrypt: false,
            initFiles: false,
            env: { HAPPIER_SQLITE_READ_POOL_SIZE: "3" },
        });
    }, 120_000);
    beforeEach(() => {
        harness.resetEnv();
        clearSessionRelayAuthorizationCache();
    });
    afterAll(async () => await harness.close());

    async function seedRegistered() {
        const owner = await db.account.create({ data: { publicKey: `pk-${randomUUID()}` }, select: { id: true } });
        const machineId = `machine-${randomUUID()}`;
        await db.machine.create({ data: { id: machineId, accountId: owner.id, metadata: "{}" } });
        const session = await db.session.create({
            data: {
                accountId: owner.id,
                tag: `session-${randomUUID()}`,
                content: { create: { metadata: "{}" } },
                active: false,
                lastActiveAt: new Date("2026-07-13T12:00:00.000Z"),
                runtimeActivityState: "unknown",
                runtimeActivityActiveCount: 0,
                runtimeActivityRevision: 0n,
            },
            select: { id: true },
        });
        await db.accessKey.create({ data: { accountId: owner.id, machineId, sessionId: session.id, data: "encrypted" } });
        const binding = { accountId: owner.id, machineId, sessionId: session.id };
        const presence = createSessionPublisherPresence();
        const socket = {};
        const registered = await presence.registerPublisher({
            socket,
            binding,
            completeActivitySnapshot: { state: "idle", activeCount: 0 },
        });
        if (registered.status !== "registered") throw new Error("expected registration");
        return { presence, socket, binding };
    }

    async function holdWriteConnection(): Promise<Readonly<{ release: () => void; done: Promise<void> }>> {
        let entered!: () => void;
        const enteredPromise = new Promise<void>((resolve) => { entered = resolve; });
        let release!: () => void;
        const released = new Promise<void>((resolve) => { release = resolve; });
        const done = inTx(async () => {
            entered();
            await released;
        });
        await enteredPromise;
        return { release, done };
    }

    it("answers an active session's current publisher while another transaction holds the write connection", async () => {
        const { presence, socket, binding } = await seedRegistered();
        await expect(db.session.findUniqueOrThrow({ where: { id: binding.sessionId }, select: { active: true } }))
            .resolves.toEqual({ active: true });

        const holder = await holdWriteConnection();
        try {
            const resolved = presence.resolveCurrentPublisher({ socket, binding });
            expect(await settlesWithin(resolved, READ_ONLY_CHECK_BUDGET_MS)).toBe("settled");
            await expect(resolved).resolves.toMatchObject({ status: "current" });
        } finally {
            holder.release();
            await holder.done;
        }
    }, 60_000);

    it("still reactivates a session the presence timeout made inactive, through a write once the connection is free", async () => {
        const { presence, socket, binding } = await seedRegistered();
        await db.session.update({ where: { id: binding.sessionId }, data: { active: false } });

        const holder = await holdWriteConnection();
        const resolved = presence.resolveCurrentPublisher({ socket, binding });
        try {
            // Reactivating is a write: it waits for the connection.
            expect(await settlesWithin(resolved, 500)).toBe("pending");
        } finally {
            holder.release();
            await holder.done;
        }
        await expect(resolved).resolves.toMatchObject({ status: "current" });
        await expect(db.session.findUniqueOrThrow({ where: { id: binding.sessionId }, select: { active: true } }))
            .resolves.toEqual({ active: true });
    }, 60_000);

    it("refuses a socket whose registration another publisher replaced, from the read alone", async () => {
        const { presence, socket, binding } = await seedRegistered();
        const successor = {};
        await expect(presence.registerPublisher({
            socket: successor,
            binding,
            completeActivitySnapshot: { state: "idle", activeCount: 0 },
        })).resolves.toMatchObject({ status: "registered" });

        const holder = await holdWriteConnection();
        try {
            const resolved = presence.resolveCurrentPublisher({ socket, binding });
            expect(await settlesWithin(resolved, READ_ONLY_CHECK_BUDGET_MS)).toBe("settled");
            await expect(resolved).resolves.toEqual({ status: "superseded" });
        } finally {
            holder.release();
            await holder.done;
        }
    }, 60_000);
});
