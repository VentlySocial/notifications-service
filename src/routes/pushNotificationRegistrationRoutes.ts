import express from 'express';
import { authenticate } from '../middlewares/auth';
import pushNotificationRegistrationController from '../controllers/pushNotificationRegistrationController';

const router = express.Router();

router.post('/push/register', authenticate, pushNotificationRegistrationController.register);

export default router;