import SmsConsent from '../models/smsConsent';

export class SmsConsentService {
  async updateConsent(userId: string, hasConsented: boolean): Promise<SmsConsent> {
    const [consent, created] = await SmsConsent.findOrCreate({
      where: { userId },
      defaults: { hasConsented }
    });

    if (!created) {
      consent.hasConsented = hasConsented;
      await consent.save();
    }

    return consent;
  }

  async getConsent(userId: string): Promise<SmsConsent | null> {
    return await SmsConsent.findOne({
      where: { userId }
    });
  }

  async hasUserConsented(userId: string): Promise<boolean> {
    const consent = await this.getConsent(userId);
    return consent?.hasConsented ?? false;
  }
}

export default new SmsConsentService(); 