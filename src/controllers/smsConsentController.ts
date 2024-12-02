import { Response } from 'express';
import { AuthenticatedRequest } from '../middlewares/auth';
import smsConsentService from '../services/smsConsentService';

export const updateSmsConsent = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.uuid;
    const { hasConsented } = req.body;

    if (!userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    if (typeof hasConsented !== 'boolean') {
      return res.status(400).json({ success: false, message: 'hasConsented must be a boolean value' });
    }

    const consent = await smsConsentService.updateConsent(userId, hasConsented);
    
    res.status(200).json({ 
      success: true, 
      data: consent,
      message: `SMS notifications ${hasConsented ? 'enabled' : 'disabled'} successfully`
    });
  } catch (error) {
    console.error('Error updating SMS consent:', error);
    res.status(500).json({ success: false, message: 'Failed to update SMS consent' });
  }
};

export const updateSmsConsentInternal = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { hasConsented, userId } = req.body;

    if (!userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    if (typeof hasConsented !== 'boolean') {
      return res.status(400).json({ success: false, message: 'hasConsented must be a boolean value' });
    }

    const consent = await smsConsentService.updateConsent(userId, hasConsented);
    
    res.status(200).json({ 
      success: true, 
      data: consent,
      message: `SMS notifications ${hasConsented ? 'enabled' : 'disabled'} successfully`
    });
  } catch (error) {
    console.error('Error updating SMS consent:', error);
    res.status(500).json({ success: false, message: 'Failed to update SMS consent' });
  }
};

export const getSmsConsent = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.uuid;

    if (!userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    const consent = await smsConsentService.getConsent(userId);
    
    res.status(200).json({ 
      success: true, 
      data: {
        hasConsented: consent?.hasConsented ?? false
      }
    });
  } catch (error) {
    console.error('Error fetching SMS consent:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch SMS consent status' });
  }
}; 