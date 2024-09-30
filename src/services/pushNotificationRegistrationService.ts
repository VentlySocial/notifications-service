import { Op } from 'sequelize';
import PushNotificationRegistration from '../models/pushNotificationRegistration';

class PushNotificationRegistrationService {
  async register(userId: string, platformId: number, token: string) {
    await PushNotificationRegistration.upsert({
      userId,
      platformId,
      token
    });
  }
}

export default new PushNotificationRegistrationService();
