-- The original send time of a re-offered Pending row (null when never re-offered),
-- and the time of its latest claim for delivery.
ALTER TABLE "SessionPendingMessage" ADD COLUMN "sentAt" DATETIME;
ALTER TABLE "SessionPendingMessage" ADD COLUMN "claimedAt" DATETIME;
