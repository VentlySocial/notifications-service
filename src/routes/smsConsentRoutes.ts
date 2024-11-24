import express from 'express';
import { authenticate } from '../middlewares/auth';
import { updateSmsConsent, getSmsConsent } from '../controllers/smsConsentController';

const router = express.Router();

router.use(authenticate);

// Get current SMS consent status
router.get('/sms-consent', getSmsConsent);

// Update SMS consent status
router.put('/sms-consent', updateSmsConsent);

export default router; 