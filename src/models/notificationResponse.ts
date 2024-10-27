import { Notification as VentlyNotification } from "./notification";

export interface NotificationResponse {
    id: string;
    message: string;
    isRead: boolean;
    notificationTimestamp: Date;
    actionTypeId?: number;
    actionEntityId?: string;
    secondaryActionEntityId?: string;
}

export function transformNotification(notification: VentlyNotification, lastRead: Date): NotificationResponse {
    return {
        id: notification.uuid,
        message: notification.message,
        isRead: lastRead >= notification.notificationTimestamp,
        notificationTimestamp: notification.notificationTimestamp,
        actionTypeId: notification.actionTypeId,
        actionEntityId: notification.actionEntityId,
        secondaryActionEntityId: notification.secondaryActionEntityId
    }
}