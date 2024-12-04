import { Request, Response } from 'express';
import { sendVerificationCode } from '../services/smsService';
import { AuthenticatedRequest } from '../middlewares/auth';
import { smsQueueService } from '../services/smsQueueService';
import smsConsentService from '../services/smsConsentService';
import {sendMessage as send} from '../services/smsService'
import userService from '../services/userService';
export const sendCode = async (req: AuthenticatedRequest, res: Response) => {
  const { phoneNumber, code } = req.body;

  try {
    const result = await sendVerificationCode(phoneNumber, code);
    res.status(200).json({ success: true, message: 'SMS sent successfully', data: result });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Failed to send SMS', error: error });
  }
};

export const queueSMSMessagesForEvent = async (req: AuthenticatedRequest, res: Response) => {
  const {eventId, message} = req.body;

  try {
    const result = await smsQueueService.addToQueue(
      {eventId: eventId, message: message, uuid: crypto.randomUUID()}
    )
    res.status(200).json({success: true, mesage: "Successfullly sent!"})
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Failed to send SMS', error: error });
  }
}

export const sendMessage = async (req: AuthenticatedRequest, res: Response) => {
  const {uuid, message} = req.body
  try {
    const consent = await smsConsentService.getConsent(uuid)
    if(consent) {
      const user =await userService.getUser(uuid)
      send(user.phoneNumber, message)
    }
    res.status(200).json({success: true, mesage: "Successfullly sent!"})
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Failed to send SMS', error: error });
  }
}