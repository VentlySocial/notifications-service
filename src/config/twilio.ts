import config from "./config";

const twilio_credentials = JSON.parse(process.env.twilio_key || '{}');

export const twilio_sid = twilio_credentials.SID;
export const twilio_secret = twilio_credentials.Secret;
export const twilio_sms_sid = config.twilio_sms_service_sid;
export const twilio_verify_sid = config.twilio_verify_service_sid;
export const twilio_account_sid = twilio_credentials.AccountSid;