import { Twilio } from 'twilio';
import { twilio_sid, twilio_secret } from '../config/twilio';

class VerifyService {
  private client: Twilio;
  private serviceSid: string;

  constructor() {
    this.client = new Twilio(twilio_sid, twilio_secret);
    this.serviceSid = process.env.twilio_verify_service_sid || '';
  }

  async sendVerificationCode(phoneNumber: string): Promise<boolean> {
    try {
      const verification = await this.client.verify.v2
        .services(this.serviceSid)
        .verifications.create({ to: phoneNumber, channel: 'sms' });
      
      return verification.status === 'pending';
    } catch (error) {
      console.error('Error sending verification code:', error);
      return false;
    }
  }

  async checkVerificationCode(phoneNumber: string, code: string): Promise<boolean> {
    try {
      const verificationCheck = await this.client.verify.v2
        .services(this.serviceSid)
        .verificationChecks.create({ to: phoneNumber, code });
      
      return verificationCheck.status === 'approved';
    } catch (error) {
      console.error('Error checking verification code:', error);
      return false;
    }
  }
}

export default new VerifyService();
