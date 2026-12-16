-- The original send time of a re-offered Pending row (null when never re-offered),
-- and the time of its latest claim for delivery.
ALTER TABLE "SessionPendingMessage" ADD COLUMN "sentAt" TIMESTAMP(3),
    ADD COLUMN "claimedAt" TIMESTAMP(3);
