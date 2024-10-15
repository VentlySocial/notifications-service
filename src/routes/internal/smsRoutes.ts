import express from 'express';
import { sendCode } from '../../controllers/smsController';
import { internalAuth } from '../../middlewares/internalAuth';
import { authenticate } from '../../middlewares/auth';

const router = express.Router();

router.post('/internal/send-verification-code', authenticate, internalAuth, sendCode);

export default router;