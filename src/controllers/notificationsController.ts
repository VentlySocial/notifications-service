import { Response } from 'express';
import { AuthenticatedRequest } from '../middlewares/auth';
import notificationsService from '../services/notificationsService';
import { QueryStringParser, QueryValueType } from '../utils/queryStringParser';

export const getNotifications = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.uuid;

    if (!userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    const queryStringParser = new QueryStringParser(req.query);
    const limit = queryStringParser.getAsWithDefault<number>("limit", QueryValueType.NUMBER, 10);
    const offset = queryStringParser.getAsWithDefault<number>("offset", QueryValueType.NUMBER, 0);  

    const notifications = await notificationsService.getNotifications(userId, limit, offset);

    res.status(200).json({ success: true, data: notifications });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch notifications' });
  }
};

export const deleteNotification = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.uuid;
    const notificationId = req.params.notificationId;



    const doesNotificationBelongToUser = await notificationsService.doesNotificationBelongToUser(notificationId, userId!);

    if (!doesNotificationBelongToUser) {
      return res.status(403).json({ success: false, message: 'Notification does not belong to user' });
    }

    await notificationsService.deleteNotification(notificationId);

    res.status(200).json({ success: true, message: 'Notification deleted' });
  } catch (error) {
    console.error('Error deleting notification:', error);
    res.status(500).json({ success: false, message: 'Failed to delete notification' });
  }
};