import express from 'express';
import { queueSMSMessagesForEvent, sendCode, sendMessage } from '../../controllers/smsController';
import { internalAuth } from '../../middlewares/internalAuth';
import { authenticate } from '../../middlewares/auth';

const router = express.Router();

router.post('/internal/send-verification-code', authenticate, internalAuth, sendCode);
router.post('/internal/sms-queue', authenticate, internalAuth, queueSMSMessagesForEvent)
router.post('/internal/send-sms-message', authenticate, internalAuth, sendMessage)
export default router;