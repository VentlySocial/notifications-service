import LastReadNotification from '../models/lastReadNotification';
import Notification from '../models/notification';
import { VentlyNotificationActionType } from '../models/notificationQueueEntry';
import { transformNotification } from '../models/notificationResponse';
export class NotificationsService {
    async getNotifications(userId: string, limit: number, offset: number) {
        const notifications = await Notification.findAll({
            limit,
            offset,
            where: { userId },
            order: [['notificationTimestamp', 'DESC']],
        });

        const lastRead = await this.getLastReadDate(userId);

        await this.markNotificationsAsRead(userId);

        return notifications.map(notification => transformNotification(notification, lastRead));
    }

    async markNotificationsAsRead(userId: string) {

        await LastReadNotification.upsert({ userId, lastReadTimestamp: Date.now() })
    }

    async getLastReadDate(userId: string) {
        const lastRead = await LastReadNotification.findOne({
            where: { userId },
        });

        return lastRead?.lastReadTimestamp || new Date(0);
    }

    async deleteNotificationInternal(notificationId: string) {
        const notification = await Notification.findOne({
            where: { uuid: notificationId },
        });

        if (!notification) {
            throw new Error('Notification not found');
        }

        await notification.destroy();
    }

    async deleteNotification(notificationId: string, userId: string) {
        const notification = await Notification.findOne({
            where: { uuid: notificationId, userId },
        });

        if (!notification) {
            throw new Error('Notification not found');
        }

        await notification.destroy();
    }

    async createNotification(
        userId: string,
        message: string,
        actionTypeId?: VentlyNotificationActionType,
        actionEntityId?: string,
        secondaryActionEntityId?: string
    ) {
        const notification = await Notification.create({
            userId,
            message,
            notificationTimestamp: new Date(),
            actionTypeId,
            actionEntityId,
            secondaryActionEntityId
        });

        return notification;
    }
}

export default new NotificationsService();
