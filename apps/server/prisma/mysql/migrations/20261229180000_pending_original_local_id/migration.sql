ALTER TABLE `SessionPendingMessage` ADD COLUMN `originalLocalId` VARCHAR(191) NULL;
ALTER TABLE `Session` ADD COLUMN `pendingPublisherIncarnationId` VARCHAR(191) NULL;
