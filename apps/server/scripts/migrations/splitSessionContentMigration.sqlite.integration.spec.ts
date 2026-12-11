import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { DatabaseSync } from "node:sqlite";

import { afterEach, describe, expect, it } from "vitest";

import { applySqliteMigrations } from "../prismaMigrations";

const splitMigrationName = "20261210180000_split_session_content";
const migrationsDir = join(import.meta.dirname, "..", "..", "prisma", "sqlite", "migrations");

describe("the SessionContent split migration on SQLite", () => {
    const tempDirs: string[] = [];

    afterEach(async () => {
        await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
    });

    it("copies every Session's documents into SessionContent and drops the columns", async () => {
        const tempDir = await mkdtemp(join(tmpdir(), "happier-split-session-content-"));
        tempDirs.push(tempDir);
        const databasePath = join(tempDir, "split.sqlite");
        const migrationsBeforeSplit = join(tempDir, "migrations-before-split");
        await cp(migrationsDir, migrationsBeforeSplit, {
            recursive: true,
            filter: (source) => basename(source) !== splitMigrationName,
        });

        const before = await applySqliteMigrations({ databasePath, migrationsDir: migrationsBeforeSplit });
        expect(before.applied).not.toContain(splitMigrationName);

        const metadata = JSON.stringify({ padding: "m".repeat(20_000) });
        const agentState = JSON.stringify({ padding: "a".repeat(4_000) });
        const seed = new DatabaseSync(databasePath);
        try {
            seed.prepare(`INSERT INTO "Account" ("id", "publicKey", "updatedAt") VALUES (?, ?, CURRENT_TIMESTAMP)`)
                .run("account", "pk");
            const insertSession = seed.prepare(`
                INSERT INTO "Session" ("id", "tag", "accountId", "metadata", "metadataVersion", "agentState", "agentStateVersion", "updatedAt")
                VALUES (?, ?, 'account', ?, ?, ?, ?, CURRENT_TIMESTAMP)
            `);
            insertSession.run("with-state", "t1", metadata, 3, agentState, 7);
            insertSession.run("without-state", "t2", "{}", 0, null, 0);
        } finally {
            seed.close();
        }

        const after = await applySqliteMigrations({ databasePath, migrationsDir });
        expect(after.applied).toEqual([splitMigrationName]);

        const check = new DatabaseSync(databasePath);
        try {
            const columns = check.prepare(`PRAGMA table_info("Session")`).all().map((row) => (row as { name: string }).name);
            expect(columns).not.toContain("metadata");
            expect(columns).not.toContain("agentState");
            expect(check.prepare(`
                SELECT s."id", s."metadataVersion", s."agentStateVersion", c."metadata", c."agentState"
                FROM "Session" s JOIN "SessionContent" c ON c."sessionId" = s."id"
                ORDER BY s."id"
            `).all()).toEqual([
                { id: "with-state", metadataVersion: 3, agentStateVersion: 7, metadata, agentState },
                { id: "without-state", metadataVersion: 0, agentStateVersion: 0, metadata: "{}", agentState: null },
            ]);
            expect(check.prepare(`PRAGMA foreign_key_check`).all()).toEqual([]);
        } finally {
            check.close();
        }
    });
});
