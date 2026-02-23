/*
  Warnings:

  - You are about to drop the column `candidateName` on the `Application` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `Application` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Application` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[applicantId,jobId]` on the table `Application` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `applicantId` to the `Application` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Application` DROP COLUMN `candidateName`,
    DROP COLUMN `email`,
    DROP COLUMN `phone`,
    ADD COLUMN `applicantId` VARCHAR(191) NOT NULL,
    ADD COLUMN `status` VARCHAR(191) NULL DEFAULT 'pending',
    MODIFY `analysis` JSON NULL;

-- AlterTable
ALTER TABLE `Job` ADD COLUMN `recruiterId` VARCHAR(191) NULL;

-- CreateTable
CREATE TABLE `User` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NULL,
    `fullName` VARCHAR(191) NULL,
    `phone` VARCHAR(191) NULL,
    `role` ENUM('APPLICANT', 'RECRUITER', 'ADMIN') NOT NULL DEFAULT 'APPLICANT',
    `provider` VARCHAR(191) NULL,
    `providerId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    INDEX `User_email_idx`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `Application_applicantId_idx` ON `Application`(`applicantId`);

-- CreateIndex
CREATE UNIQUE INDEX `Application_applicantId_jobId_key` ON `Application`(`applicantId`, `jobId`);

-- AddForeignKey
ALTER TABLE `Job` ADD CONSTRAINT `Job_recruiterId_fkey` FOREIGN KEY (`recruiterId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Application` ADD CONSTRAINT `Application_applicantId_fkey` FOREIGN KEY (`applicantId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
