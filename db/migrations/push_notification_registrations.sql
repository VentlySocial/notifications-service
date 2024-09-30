START TRANSACTION;

DROP TABLE IF EXISTS `push_notification_registrations`;

CREATE TABLE `push_notification_registrations` (
    `userId` VARCHAR(255) NOT NULL,
    `platformId` INT NOT NULL,
    `token` VARCHAR(255) NOT NULL,
    `createdAt` DATETIME NOT NULL,
    `updatedAt` DATETIME NOT NULL,
    PRIMARY KEY (`userId`, `platformId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

COMMIT;
