import { Request, Response } from 'express';
import pushNotificationRegistrationService from '../services/pushNotificationRegistrationService';
import { AuthenticatedRequest } from '../middlewares/auth';

class PushNotificationRegistrationController {
    async register(req: AuthenticatedRequest, res: Response) {
        try {

            const userId = req.user!.uuid;
            const { platformId, token } = req.body;

            if (!!platformId || !token) {
                return res.status(400).json({ error: 'Missing required fields' });
            }

            await pushNotificationRegistrationService.register(userId, parseInt(platformId), token);

            res.status(200).json({ message: 'Push notification registration successful' });
        } catch (error) {
            console.error('Error registering push notification:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}

export default new PushNotificationRegistrationController();
