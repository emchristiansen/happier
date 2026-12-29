ALTER TABLE "SessionPendingMessage" ADD COLUMN "originalLocalId" TEXT;
ALTER TABLE "Session" ADD COLUMN "pendingPublisherIncarnationId" TEXT;
