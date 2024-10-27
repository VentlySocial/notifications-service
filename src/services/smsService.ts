import twilio from 'twilio';
import {twilio_account_sid, twilio_secret, twilio_sid, twilio_verify_sid } from '../config/twilio';
import { normalizePhoneNumber } from '../utils/phoneNumber';

const client = twilio(twilio_sid, twilio_secret, { accountSid: twilio_account_sid });

export const sendVerificationCode = async (to: string, code: string) => {
  try {

    const normalizedPhoneNumber = normalizePhoneNumber(to);

    const response = await client.verify.v2.services(twilio_verify_sid!)
    .verifications.create({ to: normalizedPhoneNumber, channel: "sms", customCode: code })
    .then((verification) => {
      console.log(verification.status);
    });
    return response;
  } catch (error) {
    throw error;
  }
};
