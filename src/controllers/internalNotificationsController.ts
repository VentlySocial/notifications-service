import { Request, Response } from 'express';
import notificationsService from '../services/notificationsService';
import { notificationQueueService } from '../services/notificationQueueService';
import { AuthenticatedRequest } from '../middlewares/auth';
import { NotificationQueueEntry } from '../models/notificationQueueEntry';

export const createNotification = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { userId, message, actionTypeId, actionEntityId, secondaryActionEntityId } = req.body;

    if (!userId || !message) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const notification = await notificationsService.createNotification(
      userId,
      message,
      actionTypeId,
      actionEntityId,
      secondaryActionEntityId
    );

    res.status(201).json({ success: true, data: notification });
  } catch (error) {
    console.error('Error creating notification:', error);
    res.status(500).json({ success: false, message: 'Failed to create notification' });
  }
};

export const deleteNotification = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { uuid } = req.params;

    if (!uuid) {
      return res.status(400).json({ success: false, message: 'Missing notification ID' });
    }

    await notificationsService.deleteNotificationInternal(uuid);
    res.status(200).json({ success: true, message: 'Notification deleted successfully' });
  } catch (error) {
    if (error instanceof Error && error.message === 'Notification not found') {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }
    console.error('Error deleting notification:', error);
    res.status(500).json({ success: false, message: 'Failed to delete notification' });
  }
};

export const createNotificationQueueEntry = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const notification = req.body as NotificationQueueEntry;

    if (!notification || !notification.type) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    await notificationQueueService.addToQueue(notification);

    res.status(201).json({ success: true, message: 'Notification queue entry created successfully' });
  } catch (error) {
    console.error('Error creating notification queue entry:', error);
    res.status(500).json({ success: false, message: 'Failed to create notification queue entry' });
  }
};
