import express from 'express';
import { authenticate } from '../middlewares/auth';
import { getNotifications, deleteNotification } from '../controllers/notificationsController';

const router = express.Router();

router.get('/notifications', authenticate, getNotifications);
router.delete('/notifications/:notificationId', authenticate, deleteNotification);

export default router;