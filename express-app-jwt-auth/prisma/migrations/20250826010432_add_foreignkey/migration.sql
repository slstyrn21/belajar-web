-- AlterTable
ALTER TABLE `category` ADD COLUMN `userId` INTEGER NULL;

-- AlterTable
ALTER TABLE `movie` ADD COLUMN `userId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `category` ADD CONSTRAINT `category_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `movie` ADD CONSTRAINT `movie_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
