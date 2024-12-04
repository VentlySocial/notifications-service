import { SendMessageCommand } from "@aws-sdk/client-sqs";
import { SQSClient } from "@aws-sdk/client-sqs";
import config from "../config/config";
import { CohostInvitationNotification, EventCreatedNotification, NotificationQueueEntryTypes, parseNotification, VentlyNotificationActionType } from "../models/notificationQueueEntry";
import { UserRsvpNotification } from "../models/notificationQueueEntry";
import { NotificationQueueEntry } from "../models/notificationQueueEntry";
import { NewRsvpRequestNotification, RsvpRequestResponseNotification } from "../models/notificationQueueEntry";
import notificationsService from "./notificationsService";
import userService from "./userService";
import { getEvent, getEventFollowers } from "./eventsService";
import { getOrganization, getOrganizationFollowers } from "./organizationService";
import crypto from "crypto";

export class NotificationQueueService {

    private sqsClient = new SQSClient({ region: config.awsRegion });

    async processNotification(notification: NotificationQueueEntry) {

        console.log("INCOMING NOTIFICATION QUEUE ENTRY", notification)

        const parsedNotification = parseNotification(notification.type, notification.notification);
    
        switch (notification.type) {
            case NotificationQueueEntryTypes.NEW_RSVP_REQUEST:
                await this.processNewRsvpRequestNotification(parsedNotification as NewRsvpRequestNotification);
                break;
            case NotificationQueueEntryTypes.EVENT_CREATED:
                await this.processEventCreatedNotification(parsedNotification as EventCreatedNotification);
                break;
            case NotificationQueueEntryTypes.USER_RSVP:
                await this.processUserRsvpNotification(parsedNotification as UserRsvpNotification);
                break;
            case NotificationQueueEntryTypes.RSVP_REQUEST_RESPONSE:
                await this.processRsvpRequestResponseNotification(parsedNotification as RsvpRequestResponseNotification);
                break;
        }
    }

    async processUserRsvpNotification(notification: UserRsvpNotification) {
        const event = await getEvent(notification.eventId);
        if (!event) {
            console.error(`Event ${notification.eventId} not found`);
            return;
        }
        
        for (const host of event.hosts) {
            if (host.isUser) {
                await notificationsService.createNotification(
                    host.uuid,
                    `${notification.name} has RSVP'ed to "${event.name}"`,
                    VentlyNotificationActionType.NEW_RSVP,
                    notification.eventId,
                    notification.userId
                );
            }
        }
    }

    async processNewRsvpRequestNotification(notification: NewRsvpRequestNotification) {
        const event = await getEvent(notification.eventId);
        if (!event) {
            console.error(`Event ${notification.eventId} not found`);
            return;
        }

        for (const host of event.hosts) {
            if (host.isUser) {
                await notificationsService.createNotification(
                    host.uuid,
                    `${notification.name} has requested to RSVP to "${event.name}"`,
                    VentlyNotificationActionType.NEW_RSVP_REQUEST,
                    notification.eventId,
                    notification.userId
                );
            }
        }
    }

    async processEventCreatedNotification(notification: EventCreatedNotification) {
        const sent = new Set<string>();

        if (notification.creatorUserId) {
            const followers = await userService.getUserFollowers(notification.creatorUserId);
            const creator = await userService.getUser(notification.creatorUserId);
            if (followers && creator) {
                for (const follower of followers) {
                    if (follower && follower.uuid) {
                        await notificationsService.createNotification(
                        follower.uuid,
                        `${creator.firstName} ${creator.lastName} created an event: "${notification.eventName}"`,
                        VentlyNotificationActionType.FOLLOWER_EVENT_CREATED,
                        notification.eventId,
                            notification.creatorUserId
                        );
                        sent.add(follower.uuid);
                    }
                }
            }
        }

        if (notification.creatorOrganizationId) {
            const followers = await getOrganizationFollowers(notification.creatorOrganizationId);
            const organization = await getOrganization(notification.creatorOrganizationId);
            if (followers && organization) {
                for (const follower of followers) {
                    if (!sent.has(follower.uuid)) {
                        await notificationsService.createNotification(
                            follower.uuid,
                            `${organization.name} created an event: "${notification.eventName}"`,
                            VentlyNotificationActionType.FOLLOWER_EVENT_CREATED,
                            notification.eventId,
                            notification.creatorOrganizationId
                        );
                    }
                }
            }
        }
    }

    async processRsvpRequestResponseNotification(notification: RsvpRequestResponseNotification) {
        const event = await getEvent(notification.eventId);
        if (!event) {
            console.error(`Event ${notification.eventId} not found`);
            return;
        }

        const actionType = notification.response 
            ? VentlyNotificationActionType.RSVP_REQUEST_ACCEPTED 
            : VentlyNotificationActionType.RSVP_REQUEST_REJECTED;

        const message = notification.response
            ? `Your RSVP request for "${event.name}" has been accepted`
            : `Your RSVP request for "${event.name}" has been rejected`;

        await notificationsService.createNotification(
            notification.userId,
            message,
            actionType,
            notification.eventId
        );
    }

    async addToQueue(notification: NotificationQueueEntry) {

        console.log("ADDING TO NOTIFICATION QUEUE", notification)

        const queueUrl = config.sqs_arn;

        const parsedNotification = parseNotification(notification.type, notification.notification);
        const params = {
            MessageBody: JSON.stringify(notification),
            QueueUrl: queueUrl,
            MessageGroupId: crypto.randomUUID(),
            MessageDeduplicationId: parsedNotification.getDeduplicationId()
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