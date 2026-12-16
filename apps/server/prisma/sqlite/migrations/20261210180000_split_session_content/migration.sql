-- Move the sealed metadata and agent-state documents of every Session into SessionContent, so
-- that the hot Session writes rewrite a small row. One set-based copy; the versions stay on Session.
CREATE TABLE "SessionContent" (
    "sessionId" TEXT NOT NULL PRIMARY KEY,
    "metadata" TEXT NOT NULL,
    "agentState" TEXT,
    CONSTRAINT "SessionContent_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

INSERT INTO "SessionContent" ("sessionId", "metadata", "agentState")
SELECT "id", "metadata", "agentState" FROM "Session";

-- Each DROP COLUMN rewrites every Session row; the larger column goes first so the second
-- rewrite walks rows that are already small.
ALTER TABLE "Session" DROP COLUMN "metadata";
ALTER TABLE "Session" DROP COLUMN "agentState";
