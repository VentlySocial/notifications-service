import { SendMessageCommand } from "@aws-sdk/client-sqs";
import { SQSClient } from "@aws-sdk/client-sqs";
import config from "../config/config";
import { EventCreatedNotification, NotificationQueueEntryTypes, VentlyNotificationActionType } from "../models/notificationQueueEntry";
import { UserRsvpNotification } from "../models/notificationQueueEntry";
import { NotificationQueueEntry } from "../models/notificationQueueEntry";
import { NewRsvpRequestNotification, RsvpRequestResponseNotification } from "../models/notificationQueueEntry";
import notificationsService from "./notificationsService";
import userService from "./userService";
import { getEvent, getEventFollowers } from "./eventsService";
import { getOrganizationFollowers } from "./organizationService";
import crypto from "crypto";

export class NotificationQueueService {

    private sqsClient = new SQSClient({ region: config.awsRegion });

    async processNotification(notification: NotificationQueueEntry) {
        switch (notification.type) {
            case NotificationQueueEntryTypes.NEW_RSVP_REQUEST:
                this.processNewRsvpRequestNotification(notification.notification as NewRsvpRequestNotification);
                break;
            case NotificationQueueEntryTypes.EVENT_CREATED:
                this.processEventCreatedNotification(notification.notification as EventCreatedNotification);
                break;
            case NotificationQueueEntryTypes.USER_RSVP:
                this.processUserRsvpNotification(notification.notification as UserRsvpNotification);
                break;
        }
    }

    async processUserRsvpNotification(notification: UserRsvpNotification) {
        const event = await getEvent(notification.eventId)
        if (!event) {
            console.error(`Event ${notification.eventId} not found`);
            return;
        }

        for (const host of event.hosts) {
            if (host.isUser) {
                notificationsService.createNotification(host.uuid, `${notification.name} has requested to RSVP to ${event.name}`, VentlyNotificationActionType.NEW_RSVP, notification.userId, notification.eventId);
            }
        }
    }

    async processNewRsvpRequestNotification(notification: NewRsvpRequestNotification) {
        const event = await getEvent(notification.eventId)
        if (!event) {
            console.error(`Event ${notification.eventId} not found`);
            return;
        }

        for (const host of event.hosts) {
            if (host.isUser) {
                notificationsService.createNotification(host.uuid, `${notification.name} has requested to RSVP to ${event.name}`, VentlyNotificationActionType.NEW_RSVP_REQUEST, notification.eventId, notification.userId);
            }
        }
    }

    async processEventCreatedNotification(notification: EventCreatedNotification) {

        const sent = [];

        if (notification.creatorUserId) {
            const followers = await userService.getUserFollowers(notification.creatorUserId);
            if (followers) {
                for (const follower of followers) {
                    notificationsService.createNotification(follower.uuid, `Someone you follow created an event: ${notification.eventName}`, VentlyNotificationActionType.FOLLOWER_EVENT_CREATED, notification.eventId, notification.creatorUserId);
                    sent.push(follower.uuid)
                }
            }
        }

        if (notification.creatorOrganizationId) {
            const followers = await getOrganizationFollowers(notification.creatorOrganizationId);
            if (followers) {
                for (const follower of followers) {
                    if (!sent.includes(follower.uuid)) {
                        notificationsService.createNotification(follower.uuid, `A community you follow created an event: ${notification.eventName}`, VentlyNotificationActionType.FOLLOWER_EVENT_CREATED, notification.creatorUserId, notification.eventId);
                    }
                }
            }
        }
    }

    async addToQueue(notification: NotificationQueueEntry) {
        const queueUrl = config.sqs_arn;
        const params = {
            MessageBody: JSON.stringify(notification),
            QueueUrl: queueUrl,
            MessageGroupId: crypto.randomUUID(),
            MessageDeduplicationId: crypto.randomUUID()
        };

        try {
            await this.sqsClient.send(new SendMessageCommand(params));
        } catch (error) {
            console.error('Error adding message to queue:', error);
            throw new Error('Failed to add message to queue');
        }
    }
}

export const notificationQueueService = new NotificationQueueService();