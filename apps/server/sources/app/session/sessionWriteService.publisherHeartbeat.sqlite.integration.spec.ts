import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createSessionPublisherPresence } from "@/app/presence/sessionPublisherPresence";
import { createSessionMessage } from "@/app/session/sessionWriteService";
import { db } from "@/storage/db";
import { materializeNextPendingMessage } from "./pending/materializeNextPendingMessage";
import { inTx } from "@/storage/inTx";
import { sqliteWriteTurns } from "@/storage/sqliteWriteTurns";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";

// The "forbidden" transcript commits of 2026-12-10: the message handler resolved the current
// publisher, then waited seconds for the SQLite write slot; a heartbeat in between moved
// session.lastActiveAt, and the write's fence compared lastActiveAt, so a current publisher's
// transcript row was refused and dropped.
describe("a transcript write fenced by its publisher (SQLite)", () => {
    let harness: LightSqliteHarness;

    beforeAll(async () => {
        harness = await createLightSqliteHarness({ tempDirPrefix: "happier-publisher-heartbeat-", initAuth: true, env: { HAPPIER_SQLITE_READ_POOL_SIZE: "2" } });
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

    it.each([false, true])("keeps session and key reads outside the writer when appending a message (publisher fence: %s)", async (fenced) => {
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
            expect(sessionOperations.slice(0, update)).toEqual([]);
            expect(statements.mock.calls.some(([name]) => name.kind === "model" && name.model === "accessKey")).toBe(false);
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

    it("gives a pending claim a turn within one batch under sustained cross-session writes", async () => {
        const { account, binding, current } = await registeredPublisher();
        await db.sessionPendingMessage.create({ data: {
            sessionId: binding.sessionId, localId: "claim", position: 1, messageRole: "user",
            content: { t: "encrypted", c: "ciphertext" }, requestedAction: { v: 1, kind: "enqueue" },
        } });
        const sessions = await Promise.all(Array.from({ length: 8 }, () => db.session.create({
            data: { accountId: account.id, tag: randomUUID(), content: { create: { metadata: "{}" } }, metadataVersion: 0 },
        })));
        const turns = vi.spyOn(sqliteWriteTurns, "run");
        const statements = vi.spyOn(sqliteWriteTurns, "timeStatement");
        try {
            const start = performance.now();
            const create = (i: number) => createSessionMessage({
                actorUserId: account.id, sessionId: sessions[i % sessions.length].id,
                ciphertext: "message", localId: String(i),
            });
            const writes = Array.from({ length: 48 }, (_, i) => create(i));
            while (statements.mock.calls.length === 0 && performance.now() - start < 5000) {
                await new Promise<void>(resolve => setImmediate(resolve));
            }
            const claim = materializeNextPendingMessage({
                actorUserId: account.id, sessionId: binding.sessionId,
                trustedPublisherFence: { ...binding, publisherGeneration: current.publisherGeneration },
            });
            for (let i = 48; i < 96; i++) {
                writes.push(create(i));
                await new Promise<void>(resolve => setImmediate(resolve));
            }
            const result = await claim;
            const results = await Promise.all(writes);
            const count = turns.mock.calls.filter(([turn]) => turn.bound.kind === "transaction-start").length - 1;
            console.info("96 creates", count, "writer turns", count * 1000 / (performance.now() - start), "turns/s");
            expect(result).toMatchObject({ ok: true, didMaterialize: true });
            expect(results.every(r => r.ok && r.didWrite)).toBe(true);
            const names = statements.mock.calls.map(([s]) => s.kind === "model" ? s.model + "." + s.operation : "");
            const firstClaim = names.findIndex(n => n.startsWith("sessionPendingMessage."));
            expect(firstClaim).toBeGreaterThan(0);
            expect(names.slice(0, firstClaim).filter(n => n === "sessionMessage.create").length).toBeLessThanOrEqual(16);
            expect(count).toBe(6);
            for (const [index, session] of sessions.entries()) {
                const rows = await db.sessionMessage.findMany({ where: { sessionId: session.id }, orderBy: { seq: "asc" } });
                expect(rows.map(r => r.localId)).toEqual(Array.from({ length: 12 }, (_, i) => String(index + i * 8)));
            }
        } finally {
            statements.mockRestore();
            turns.mockRestore();
        }
    });

    it.each(["serial", "batched"])("uses one timestamp across tables for each interleaved append (%s)", async mode => {
        const a = await registeredPublisher();
        const b = await registeredPublisher();
        const start = Date.now();
        const writes = [];
        for (const [index, { account, session }] of [a, b, a].entries()) {
            // Batched arrivals tie on the wall clock. Serial arrivals supply the expected logical times.
            const clock = vi.spyOn(Date, "now").mockReturnValue(mode === "serial" ? start + index : start);
            try {
                writes.push(createSessionMessage({
                    actorUserId: account.id, sessionId: session.id, ciphertext: "message", localId: String(index),
                }));
            } finally {
                clock.mockRestore();
            }
            if (mode === "serial") await writes[index];
        }
        const results = await Promise.all(writes);
        expect(results.every(result => result.ok && result.didWrite)).toBe(true);
        for (const [index, { account, session }] of [a, b, a].entries()) {
            const stamp = new Date(start + index);
            const message = await db.sessionMessage.findUniqueOrThrow({
                where: { sessionId_localId: { sessionId: session.id, localId: String(index) } },
            });
            expect.soft(message).toMatchObject({ createdAt: stamp, updatedAt: stamp });
            if (index === 0) continue; // A's final projection belongs to its second append.
            const current = await db.session.findUniqueOrThrow({ where: { id: session.id } });
            const owner = await db.account.findUniqueOrThrow({ where: { id: account.id } });
            const change = await db.accountChange.findUniqueOrThrow({
                where: { accountId_kind_entityId: { accountId: account.id, kind: "session", entityId: session.id } },
            });
            expect.soft([current.updatedAt, owner.updatedAt, change.changedAt]).toEqual([stamp, stamp, stamp]);
        }
    });

    it("advances timestamps for a message arriving during preparation of a full batch", async () => {
        const { account, session } = await registeredPublisher();
        const start = Date.now();
        const append = (index: number, now: number) => {
            const clock = vi.spyOn(Date, "now").mockReturnValue(now);
            try {
                return createSessionMessage({
                    actorUserId: account.id, sessionId: session.id, ciphertext: "message", localId: String(index),
                });
            } finally {
                clock.mockRestore();
            }
        };
        const writes = Array.from({ length: 16 }, (_, index) => append(index, start));
        // The drain's earlier immediate has emptied the queue and started the SQLite reads.
        await new Promise<void>(resolve => setImmediate(resolve));
        writes.push(append(16, start + 1));
        const results = await Promise.all(writes);
        expect(results.every(result => result.ok && result.didWrite)).toBe(true);

        const rows = await db.sessionMessage.findMany({ where: { sessionId: session.id }, orderBy: { seq: "asc" } });
        const current = await db.session.findUniqueOrThrow({ where: { id: session.id } });
        const owner = await db.account.findUniqueOrThrow({ where: { id: account.id } });
        const change = await db.accountChange.findUniqueOrThrow({
            where: { accountId_kind_entityId: { accountId: account.id, kind: "session", entityId: session.id } },
        });
        const next = new Date(rows[15].createdAt.getTime() + 1);
        expect(rows[16]).toMatchObject({ localId: "16", seq: 17 });
        expect([rows[16].createdAt, current.updatedAt, owner.updatedAt, change.changedAt]).toEqual([next, next, next, next]);
    });

    it.each(["same account", "different accounts", "three sessions across two accounts"])("timestamps interleaved writes in final order (%s)", async (scenario) => {
        const account = () => db.account.create({ data: { publicKey: randomUUID() } });
        const session = (accountId: string) => db.session.create({
            data: { accountId, tag: randomUUID(), content: { create: { metadata: "{}" } }, metadataVersion: 0 },
        });
        const x = await account();
        const y = scenario === "same account" ? x : await account();
        const a = await session(x.id);
        const b = await session(y.id);
        const c = scenario === "three sessions across two accounts" ? await session(x.id) : a;
        // Observe timestamp-producing writes directly, even when the clock ties within a millisecond.
        await db.$executeRawUnsafe("CREATE TABLE Recency (entity TEXT, id TEXT)");
        try {
            await db.$executeRawUnsafe("CREATE TRIGGER account_stamp AFTER UPDATE OF seq ON Account BEGIN INSERT INTO Recency VALUES ('account', NEW.id); END");
            await db.$executeRawUnsafe("CREATE TRIGGER session_stamp AFTER UPDATE OF seq ON Session BEGIN INSERT INTO Recency VALUES ('session', NEW.id); END");
            await db.$executeRawUnsafe("CREATE TRIGGER change_stamp AFTER INSERT ON AccountChange BEGIN INSERT INTO Recency VALUES ('change', NEW.entityId); END");
            const results = await Promise.all([a, b, c].map(session => createSessionMessage({
                actorUserId: session.accountId, sessionId: session.id, ciphertext: "message",
            })));
            expect(results.map(r => r.ok && r.message.seq)).toEqual([1, 1, c === a ? 2 : 1]);
            const stamps = await db.$queryRawUnsafe<{ entity: string; id: string }[]>("SELECT * FROM Recency ORDER BY rowid");
            expect.soft(stamps.filter(s => s.entity === "account").map(s => s.id)).toEqual(x === y ? [x.id] : [y.id, x.id]);
            for (const entity of ["session", "change"]) {
                expect.soft(stamps.filter(s => s.entity === entity).map(s => s.id)).toEqual(c === a ? [b.id, a.id] : [a.id, b.id, c.id]);
            }
        } finally {
            await db.$executeRawUnsafe("DROP TRIGGER IF EXISTS account_stamp");
            await db.$executeRawUnsafe("DROP TRIGGER IF EXISTS session_stamp");
            await db.$executeRawUnsafe("DROP TRIGGER IF EXISTS change_stamp");
            await db.$executeRawUnsafe("DROP TABLE Recency");
        }
    });

    it("reconciles repeated empty local IDs alongside another session", async () => {
        const { account, session } = await registeredPublisher();
        const other = await registeredPublisher();
        const common = { actorUserId: account.id, sessionId: session.id, ciphertext: "message", localId: "" };
        const [first, replay, unrelated] = await Promise.all([
            createSessionMessage(common), createSessionMessage(common),
            createSessionMessage({ actorUserId: other.account.id, sessionId: other.session.id, ciphertext: "other" }),
        ]);
        expect(first).toMatchObject({ ok: true, didWrite: true });
        expect(replay).toMatchObject({ ok: true, didWrite: false, message: { id: first.ok && first.message.id } });
        expect(unrelated).toMatchObject({ ok: true, didWrite: true });
    });

    it("preserves unrelated appends when a session disappears after preflight", async () => {
        const { account, session } = await registeredPublisher();
        const other = await registeredPublisher();
        let release!: () => void;
        const gate = new Promise<void>(resolve => { release = resolve; });
        const turns = vi.spyOn(sqliteWriteTurns, "run");
        const deletion = inTx(async tx => {
            await gate;
            await tx.accessKey.deleteMany({ where: { sessionId: session.id } });
            await tx.session.delete({ where: { id: session.id } });
        });
        const writes = Promise.all([
            createSessionMessage({ actorUserId: account.id, sessionId: session.id, ciphertext: "gone" }),
            createSessionMessage({ actorUserId: other.account.id, sessionId: other.session.id, ciphertext: "valid" }),
        ]);
        try {
            await vi.waitFor(() => {
                expect(turns.mock.calls.filter(([turn]) => turn.bound.kind === "transaction-start")).toHaveLength(2);
            });
        } finally {
            release();
            turns.mockRestore();
        }
        await deletion;
        const [gone, valid] = await writes;
        expect(gone.ok).toBe(false);
        expect(valid).toMatchObject({ ok: true, didWrite: true, message: { seq: 1 } });
    });

    it("isolates a late insert failure without duplicating or skipping adjacent appends", async () => {
        const { account, session } = await registeredPublisher();
        await db.$executeRawUnsafe("CREATE TRIGGER abort_second BEFORE INSERT ON SessionMessage WHEN NEW.localId='abort' BEGIN SELECT RAISE(ABORT, 'injected'); END");
        try {
            const results = await Promise.all(["first", "abort", "last"].map(localId => createSessionMessage({
                actorUserId: account.id, sessionId: session.id, ciphertext: "message", localId,
            })));
            expect(results.map(r => r.ok && r.message.seq)).toEqual([1, false, 2]);
            expect(await db.sessionMessage.count({ where: { sessionId: session.id } })).toBe(2);
            expect(await db.session.findUniqueOrThrow({ where: { id: session.id } })).toMatchObject({ seq: session.seq + 2 });
        } finally {
            await db.$executeRawUnsafe("DROP TRIGGER abort_second");
        }
    });

    it("allocates cursors in input order and keeps only each session's final change, including corrections", async () => {
        const { account, session } = await registeredPublisher();
        const other = await db.session.create({
            data: { accountId: account.id, tag: randomUUID(), content: { create: { metadata: "{}" } }, metadataVersion: 0 },
        });
        const before = await db.account.findUniqueOrThrow({ where: { id: account.id } });
        const write = (sessionId: string, ciphertext: string) => createSessionMessage({
            actorUserId: account.id, sessionId, ciphertext, localId: "same",
        });
        const statements = vi.spyOn(sqliteWriteTurns, "timeStatement");
        try {
            const rows = await Promise.all([
                write(session.id, "first"), write(other.id, "second"),
                write(session.id, "first"), write(session.id, "corrected"),
            ]);
            expect(rows.map(r => r.ok && r.participantCursors[0]?.cursor)).toEqual([
                before.seq + 1, before.seq + 2, undefined, before.seq + 3,
            ]);
            const changes = await db.accountChange.findMany({
                where: { accountId: account.id, kind: "session" }, orderBy: { cursor: "asc" },
            });
            expect(changes).toMatchObject([
                { entityId: other.id, cursor: before.seq + 2, hint: { lastMessageSeq: 1 } },
                { entityId: session.id, cursor: before.seq + 3, hint: { updatedMessageSeq: 1 } },
            ]);
            const operations = statements.mock.calls.map(([s]) => s.kind === "model" ? s.model + "." + s.operation : "");
            expect(operations.filter(n => n === "account.update")).toHaveLength(1);
            expect(operations.filter(n => n === "accountChange.upsert")).toHaveLength(2);
        } finally {
            statements.mockRestore();
        }
    });

    it("rechecks a revoked key after preflight and retries the unaffected append in order", async () => {
        const { account, session, binding, current } = await registeredPublisher();
        let release!: () => void;
        const gate = new Promise<void>(resolve => { release = resolve; });
        const turns = vi.spyOn(sqliteWriteTurns, "run");
        const revoke = inTx(async tx => {
            await gate;
            await tx.accessKey.deleteMany({ where: { sessionId: session.id } });
        });
        const common = { actorUserId: account.id, sessionId: session.id, ciphertext: "ciphertext" };
        const fenced = createSessionMessage({
            ...common, localId: "fenced",
            trustedPublisherFence: { ...binding, publisherGeneration: current.publisherGeneration },
        });
        const owner = createSessionMessage({ ...common, localId: "owner" });
        try {
            await vi.waitFor(() => {
                expect(turns.mock.calls.filter(([turn]) => turn.bound.kind === "transaction-start")).toHaveLength(2);
            });
        } finally {
            release();
            turns.mockRestore();
        }
        await revoke;
        expect(await fenced).toEqual({ ok: false, error: "forbidden" });
        expect(await owner).toMatchObject({ ok: true, didWrite: true, message: { seq: 1 } });
        expect(await db.sessionMessage.count({ where: { sessionId: session.id } })).toBe(1);
    });

    it("folds read, unread and ready edges in sequence within one session", async () => {
        const { account, session } = await registeredPublisher();
        const common = { actorUserId: account.id, sessionId: session.id, ciphertext: "ciphertext" };
        const quiet = { affectsUnread: false, affectsMeaningfulActivity: false };
        const results = await Promise.all([
            createSessionMessage({ ...common, trustedAttentionImpact: quiet }),
            createSessionMessage({ ...common, trustedSessionEventType: "ready",
                trustedAttentionImpact: { affectsUnread: true, affectsMeaningfulActivity: true } }),
            createSessionMessage({ ...common, trustedAttentionImpact: quiet }),
        ]);
        expect(results.map(row => row.ok && row.message.seq)).toEqual([1, 2, 3]);
        const stored = await db.session.findUniqueOrThrow({ where: { id: session.id } });
        expect(stored).toMatchObject({
            seq: 3, lastViewedSessionSeq: 1, latestReadyEventSeq: 2, unreadSince: expect.any(Date),
        });
        expect(stored.latestReadyEventAt).toEqual(stored.meaningfulActivityAt);
    });
});
