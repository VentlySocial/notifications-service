import dotenv from 'dotenv';

dotenv.config();

export default {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  awsRegion: process.env.AWS_REGION || 'us-west-2',
  jwtSecretKey: JSON.parse(process.env.jwt_secret_key || '{"SecretKey": "DEV"}')['SecretKey'],
  twilio_verify_service_sid: process.env.twilio_verify_service_sid,
  twilio_sms_service_sid: process.env.twilio_sms_service_sid,
  sqs_arn: process.env.sqs_arn,
  sms_sqs_arn: process.env.sms_sqs_arn
  // Add any other configuration variables you need
};