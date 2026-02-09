-- AlterTable
ALTER TABLE `Job` ADD COLUMN `department` VARCHAR(191) NULL,
    ADD COLUMN `experience` VARCHAR(191) NULL,
    ADD COLUMN `location` VARCHAR(191) NOT NULL DEFAULT 'Remote',
    ADD COLUMN `skills` TEXT NULL,
    ADD COLUMN `type` VARCHAR(191) NOT NULL DEFAULT 'Full-time';
