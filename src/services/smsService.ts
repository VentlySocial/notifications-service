import twilio from 'twilio';
import {twilio_account_sid, twilio_secret, twilio_sid, twilio_sms_sid, twilio_verify_sid } from '../config/twilio';
import { normalizePhoneNumber } from '../utils/phoneNumber';

const client = twilio(twilio_sid, twilio_secret, { accountSid: twilio_account_sid });

export const sendVerificationCode = async (to: string, code: string) => {
  console.log("SENDING VERIFICATION CODE", to, code)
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

export const sendMessage = async (to:string, message: string) => {
  console.log("SENDING MESSAGE", to, message)
  try {
    const normalizedPhoneNumber = normalizePhoneNumber(to);

    const response = await client.messages
      .create({
        to: normalizedPhoneNumber,
        messagingServiceSid: twilio_sms_sid,
        body: message
      })
      .then((message) => {
        console.log(message.status);
      });
    return response;
  } catch (error) {
    console.error(`Error sending message: ${error} `)
  }
}