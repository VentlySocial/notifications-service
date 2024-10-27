import { Request, Response } from 'express';
import { sendVerificationCode } from '../services/smsService';
import { AuthenticatedRequest } from '../middlewares/auth';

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