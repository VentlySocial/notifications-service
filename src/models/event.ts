import { Point } from "./point.js";
import { SimpleCohost } from "./simpleCohost.js";
import { Photo } from "./photo.js";
import { SimpleTicketTier } from "./simpleTicketTier.js";

export interface Event {
    id: string;
    shortUrl: string;
    userId: string;
    organizationId: string;
    name: string;
    location: Point;
    locationLabel: string;
    description: string;
    photoId: string;
    photoBlurhash: string;
    eventInvitationTypeId: number;
    start: Date;
    end: Date;
    visibility: number;
    language: string;
    categoryId: number;
    rsvp: number;
    hasUserRsvpd: boolean;
    hosts: SimpleCohost[];
    rsvpPhotos: Photo[];
    ticketTiers: SimpleTicketTier[];
}