import express from 'express';
import { authenticate } from '../middlewares/auth';
import { getNotifications } from '../controllers/notificationsController';

const router = express.Router();

router.get('/notifications', authenticate, getNotifications);

export default router;