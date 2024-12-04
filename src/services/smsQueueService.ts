import { SendMessageCommand } from "@aws-sdk/client-sqs";
import { SQSClient } from "@aws-sdk/client-sqs";
import config from "../config/config";
import crypto from "crypto";
import { SMSQueueEntry } from "../models/smsQueueEntry";
import { getEventRsvps } from "./eventsService";
import { getSmsConsent } from "../controllers/smsConsentController";
import smsConsentService from "./smsConsentService";
import userService from "./userService";
import { sendMessage } from "./smsService";

export class SMSQueueService {

    private sqsClient = new SQSClient({ region: config.awsRegion });

    async processNotification(notification: SMSQueueEntry) {

        console.log("PROCESSING SMS QUEUE ENTRY", notification)

        const rsvps = await getEventRsvps(notification.eventId)
        for(let i = 0; i< rsvps.length;i++) {
            try {
                const consent = await smsConsentService.getConsent(rsvps[i].uuid)
                if(consent) {
                    const user = await userService.getUser(rsvps[i].uuid)
                    sendMessage(user.phoneNumber, notification.message)
                }
            } catch (error) {
                console.error('Error processing notification for user:', rsvps[i].uuid, error);
            }
        }
    }

    async addToQueue(notification: SMSQueueEntry) {

        console.log("ADDING TO SMS QUEUE", notification)

        const queueUrl = config.sms_sqs_arn;
        
        const params = {
            MessageBody: JSON.stringify(notification),
            QueueUrl: queueUrl,
            MessageGroupId: crypto.randomUUID(),
            MessageDeduplicationId: notification.uuid
        };

        try {
            await this.sqsClient.send(new SendMessageCommand(params));
        } catch (error) {
            console.error('Error adding message to queue:', error);
            throw new Error('Failed to add message to queue');
        }
    }
}

export const smsQueueService = new SMSQueueService();