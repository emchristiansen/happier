-- The original send time of a re-offered Pending row (null when never re-offered).
ALTER TABLE `SessionPendingMessage` ADD COLUMN `sentAt` DATETIME(3) NULL;
