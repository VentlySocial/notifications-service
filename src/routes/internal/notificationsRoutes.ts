import express from 'express';
import { internalAuth } from '../../middlewares/internalAuth';
import { authenticate } from '../../middlewares/auth';
import { createNotificationQueueEntry, deleteNotification } from '../../controllers/internalNotificationsController';
import { createNotification } from '../../controllers/internalNotificationsController';

const router = express.Router();

router.post('/internal/notifications', authenticate, internalAuth, createNotification);
router.post('/internal/queues/notifications', authenticate, internalAuth, createNotificationQueueEntry);
router.delete('/internal/notifications/:uuid', authenticate, internalAuth, deleteNotification);

export default router;