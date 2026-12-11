-- Move the sealed metadata and agent-state documents of every Session into SessionContent, so
-- that the hot Session writes rewrite a small row. One set-based copy; the versions stay on Session.
CREATE TABLE "SessionContent" (
    "sessionId" TEXT NOT NULL,
    "metadata" TEXT NOT NULL,
    "agentState" TEXT,

    CONSTRAINT "SessionContent_pkey" PRIMARY KEY ("sessionId")
);

ALTER TABLE "SessionContent" ADD CONSTRAINT "SessionContent_sessionId_fkey"
FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

INSERT INTO "SessionContent" ("sessionId", "metadata", "agentState")
SELECT "id", "metadata", "agentState" FROM "Session";

ALTER TABLE "Session" DROP COLUMN "metadata",
    DROP COLUMN "agentState";
