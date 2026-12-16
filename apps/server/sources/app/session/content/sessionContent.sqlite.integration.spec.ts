import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { db } from "@/storage/db";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";

import {
    applySessionTurnMutation,
    patchSession,
    updateSessionAgentState,
    updateSessionMetadata,
} from "../sessionWriteService";

describe("the sealed Session documents live outside the Session row on SQLite", () => {
    let harness: LightSqliteHarness;

    beforeAll(async () => {
        harness = await createLightSqliteHarness({
            tempDirPrefix: "happier-session-content-",
            initAuth: false,
            initEncrypt: false,
            initFiles: false,
        });
    }, 120_000);

    beforeEach(() => harness.resetEnv());
    afterAll(async () => harness.close());

    // About the relay's average Session row before the split (24 kB, 2026-12-10).
    const largeMetadata = JSON.stringify({ path: "/p", padding: "m".repeat(20_000) });
    const largeAgentState = JSON.stringify({ requests: "a".repeat(4_000) });

    async function seed() {
        const account = await db.account.create({ data: { publicKey: `pk-${randomUUID()}` } });
        const session = await db.session.create({
            data: {
                accountId: account.id,
                tag: `tag-${randomUUID()}`,
                encryptionMode: "plain",
                content: { create: { metadata: largeMetadata, agentState: largeAgentState } },
            },
        });
        return { accountId: account.id, sessionId: session.id };
    }

    it("has no document columns on Session, so a hot write rewrites only the small row", async () => {
        const columns = await db.$queryRawUnsafe<Array<{ name: string }>>(`PRAGMA table_info("Session")`);
        const names = columns.map((column) => column.name);
        expect(names).not.toContain("metadata");
        expect(names).not.toContain("agentState");
        expect(names).toContain("metadataVersion");
        expect(names).toContain("agentStateVersion");

        const { accountId, sessionId } = await seed();
        const before = await db.sessionContent.findUniqueOrThrow({ where: { sessionId } });

        await expect(applySessionTurnMutation({
            actorUserId: accountId,
            mutation: {
                v: 1,
                sessionId,
                mutationId: `begin-${randomUUID()}`,
                action: "begin",
                turnId: `turn-${randomUUID()}`,
                observedAt: 100,
            },
        })).resolves.toMatchObject({ ok: true, didApply: true, latestTurnStatus: "in_progress" });

        const session = await db.session.findUniqueOrThrow({ where: { id: sessionId } });
        expect(session.latestTurnStatus).toBe("in_progress");
        expect(session).not.toHaveProperty("metadata");
        expect(session).not.toHaveProperty("agentState");
        await expect(db.sessionContent.findUniqueOrThrow({ where: { sessionId } })).resolves.toEqual(before);
    });

    it("writes each document to SessionContent and its version to Session, and reads them back", async () => {
        const { accountId, sessionId } = await seed();
        const nextMetadata = JSON.stringify({ path: "/q", padding: "n".repeat(20_000) });
        const nextAgentState = JSON.stringify({ requests: "b".repeat(4_000) });

        await expect(updateSessionMetadata({
            actorUserId: accountId,
            sessionId,
            expectedVersion: 0,
            metadataCiphertext: nextMetadata,
        })).resolves.toMatchObject({ ok: true, version: 1, metadata: nextMetadata });
        await expect(updateSessionAgentState({
            actorUserId: accountId,
            sessionId,
            expectedVersion: 0,
            agentStateCiphertext: nextAgentState,
        })).resolves.toMatchObject({ ok: true, version: 1, agentState: nextAgentState });

        await expect(db.session.findUniqueOrThrow({
            where: { id: sessionId },
            select: { metadataVersion: true, agentStateVersion: true },
        })).resolves.toEqual({ metadataVersion: 1, agentStateVersion: 1 });
        await expect(db.sessionContent.findUniqueOrThrow({
            where: { sessionId },
            select: { metadata: true, agentState: true },
        })).resolves.toEqual({ metadata: nextMetadata, agentState: nextAgentState });

        // A stale writer is refused with the current documents, read from SessionContent.
        await expect(updateSessionMetadata({
            actorUserId: accountId,
            sessionId,
            expectedVersion: 0,
            metadataCiphertext: "stale",
        })).resolves.toEqual({ ok: false, error: "version-mismatch", current: { version: 1, metadata: nextMetadata } });
        await expect(updateSessionAgentState({
            actorUserId: accountId,
            sessionId,
            expectedVersion: 0,
            agentStateCiphertext: "stale",
        })).resolves.toEqual({ ok: false, error: "version-mismatch", current: { version: 1, agentState: nextAgentState } });

        await expect(patchSession({
            actorUserId: accountId,
            sessionId,
            metadata: { ciphertext: largeMetadata, expectedVersion: 1 },
            agentState: { ciphertext: null, expectedVersion: 1 },
        })).resolves.toMatchObject({
            ok: true,
            metadata: { version: 2, value: largeMetadata },
            agentState: { version: 2, value: null },
        });
        await expect(db.sessionContent.findUniqueOrThrow({
            where: { sessionId },
            select: { metadata: true, agentState: true },
        })).resolves.toEqual({ metadata: largeMetadata, agentState: null });
    });

    it("removes the documents with their Session", async () => {
        const { sessionId } = await seed();
        await db.session.delete({ where: { id: sessionId } });
        await expect(db.sessionContent.findUnique({ where: { sessionId } })).resolves.toBeNull();
    });
});
