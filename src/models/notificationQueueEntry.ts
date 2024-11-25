import crypto from 'crypto';

export enum NotificationQueueEntryTypes {
    USER_RSVP = "USER_RSVP",
    EVENT_CREATED = "EVENT_CREATED",
    EVENT_UPDATED = "EVENT_UPDATED",
    NEW_RSVP_REQUEST = "NEW_RSVP_REQUEST",
    RSVP_REQUEST_RESPONSE = "RSVP_REQUEST_RESPONSE",
    COHOST_INVITATION = "COHOST_INVITATION"
}

export function parseNotification(type: NotificationQueueEntryTypes, json: any): BaseNotification {
    switch (type) {
        case NotificationQueueEntryTypes.USER_RSVP:
            const userRsvp = new UserRsvpNotification();
            userRsvp.userId = json.userId;
            userRsvp.eventId = json.eventId; 
            userRsvp.name = json.name;
            return userRsvp;

        case NotificationQueueEntryTypes.EVENT_CREATED:
            const eventCreated = new EventCreatedNotification();
            eventCreated.eventId = json.eventId;
            eventCreated.eventName = json.eventName;
            eventCreated.creatorUserId = json.creatorUserId;
            eventCreated.creatorOrganizationId = json.creatorOrganizationId;
            return eventCreated;

        case NotificationQueueEntryTypes.EVENT_UPDATED:
            const eventUpdated = new EventUpdatedNotification();
            eventUpdated.eventId = json.eventId;
            return eventUpdated;

        case NotificationQueueEntryTypes.NEW_RSVP_REQUEST:
            const newRsvpRequest = new NewRsvpRequestNotification();
            newRsvpRequest.eventId = json.eventId;
            newRsvpRequest.userId = json.userId;
            newRsvpRequest.name = json.name;
            return newRsvpRequest;

        case NotificationQueueEntryTypes.RSVP_REQUEST_RESPONSE:
            const rsvpResponse = new RsvpRequestResponseNotification();
            rsvpResponse.eventId = json.eventId;
            rsvpResponse.userId = json.userId;
            rsvpResponse.response = json.response;
            return rsvpResponse;

        case NotificationQueueEntryTypes.COHOST_INVITATION:
            const cohostInvite = new CohostInvitationNotification();
            cohostInvite.eventId = json.eventId;
            cohostInvite.userId = json.userId;
            return cohostInvite;

        default:
            throw new Error(`Unknown notification type: ${type}`);
    }
}


export interface NotificationQueueEntry {
    type: NotificationQueueEntryTypes;
    notification: BaseNotification;
}

export class BaseNotification {
    public getDeduplicationId(): string {
        return "Unknown-" +crypto.randomUUID();
    }
}

export class UserRsvpNotification extends BaseNotification {
    userId: string = "";
    eventId: string = "";
    name: string = "";

    public getDeduplicationId(): string {
        return `UserRsvp-${this.userId}-${this.eventId}`;
    }
}

export class EventCreatedNotification extends BaseNotification {
    eventId: string = "";
    eventName: string = "";
    creatorUserId?: string;
    creatorOrganizationId?: string;

    public getDeduplicationId(): string {
        return `EventCreated-${this.eventId}-${this.creatorUserId || this.creatorOrganizationId}`;
    }
}

export class EventUpdatedNotification extends BaseNotification {
    eventId: string = "";

    public getDeduplicationId(): string {
        return `EventUpdated-${this.eventId}`;
    }
}

export class NewRsvpRequestNotification extends BaseNotification {
    eventId: string = "";
    userId: string = "";
    name: string = "";

    public getDeduplicationId(): string {
        return `NewRsvpRequest-${this.eventId}-${this.userId}`;
    }
}

export class RsvpRequestResponseNotification extends BaseNotification {
    eventId: string = "";
    userId: string = "";
    response: boolean = false;

    public getDeduplicationId(): string {
        return `RsvpRequestResponse-${this.eventId}-${this.userId}`;
    }
}

export class CohostInvitationNotification extends BaseNotification {
    eventId: string = "";
    eventName: string = "";
    userId: string = "";
    inviterName: string = "";

    public getDeduplicationId(): string {
        return `CohostInvitation-${this.eventId}-${this.userId}`;
    }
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
    INVITE = 11,
    COHOST_INVITATION = 12,
    OWNER_INVITATION = 13
}
