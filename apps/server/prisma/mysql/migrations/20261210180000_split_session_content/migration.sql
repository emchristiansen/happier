-- Move the sealed metadata and agent-state documents of every Session into SessionContent, so
-- that the hot Session writes rewrite a small row. One set-based copy; the versions stay on Session.
CREATE TABLE `SessionContent` (
    `sessionId` VARCHAR(191) NOT NULL,
    `metadata` LONGTEXT NOT NULL,
    `agentState` LONGTEXT NULL,

    PRIMARY KEY (`sessionId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `SessionContent` ADD CONSTRAINT `SessionContent_sessionId_fkey`
FOREIGN KEY (`sessionId`) REFERENCES `Session`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

INSERT INTO `SessionContent` (`sessionId`, `metadata`, `agentState`)
SELECT `id`, `metadata`, `agentState` FROM `Session`;

ALTER TABLE `Session` DROP COLUMN `metadata`,
    DROP COLUMN `agentState`;
