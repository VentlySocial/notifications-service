START TRANSACTION;

CREATE TABLE `push_notification_registrations` (
    `userId` VARCHAR(255) NOT NULL,
    `platformId` INT NOT NULL,
    `token` VARCHAR(255) NOT NULL,
    `createdAt` DATETIME NOT NULL,
    `updatedAt` DATETIME NOT NULL,
    PRIMARY KEY (`userId`, `platformId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `notifications` (
  `id` int NOT NULL AUTO_INCREMENT,
  `uuid` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `userId` varchar(255) NOT NULL,
  `message` varchar(255) NOT NULL,
  `notificationTimestamp` datetime NOT NULL,
  `actionTypeId` int DEFAULT NULL,
  `actionEntityId` varchar(255) DEFAULT NULL,
  `secondaryActionEntityId` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `notifications_user_id` (`userId`),
  KEY `notifications_uuid` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `last_read_notifications` (
  `userId` varchar(255) NOT NULL,
  `lastReadTimestamp` datetime NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

COMMIT;
