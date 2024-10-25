import crypto from 'crypto';

export enum NotificationQueueEntryTypes {
    USER_RSVP = "USER_RSVP",
    EVENT_CREATED = "EVENT_CREATED",
    EVENT_UPDATED = "EVENT_UPDATED",
    NEW_RSVP_REQUEST = "NEW_RSVP_REQUEST",
    RSVP_REQUEST_RESPONSE = "RSVP_REQUEST_RESPONSE",
    COHOST_INVITATION = "COHOST_INVITATION"
}

export interface NotificationQueueEntry {
    type: NotificationQueueEntryTypes;
    notification: BaseNotification;
}

export class BaseNotification {
}

export interface UserRsvpNotification extends BaseNotification {
    userId: string;
    eventId: string;
    name: string;
}

export interface EventCreatedNotification extends BaseNotification {
    eventId: string;
    eventName: string;
    creatorUserId?: string;
    creatorOrganizationId?: string;
}

export interface EventUpdatedNotification extends BaseNotification {
    eventId: string;
}

export interface NewRsvpRequestNotification extends BaseNotification {
    eventId: string;
    userId: string;
    name: string;
}

export interface RsvpRequestResponseNotification extends BaseNotification {
    eventId: string;
    userId: string;
    response: boolean;
}

export interface CohostInvitationNotification extends BaseNotification {
    eventId: string;
    eventName: string;
    userId: string;
    inviterName: string;
}

export enum VentlyNotificationActionType {
    NEW_FOLLOW = 1,
    NEW_RSVP = 2,
    NEW_RSVP_REQUEST = 3,
    RSVP_REQUEST_ACCEPTED = 4,
    RSVP_REQUEST_REJECTED = 5,
    EVENT_UPDATED = 6,
    FOLLOWER_EVENT_CREATED = 8,
    FOLLOWER_RSVP = 9,
    GENERAL_MESSAGE = 10,
    INVITE = 11
}