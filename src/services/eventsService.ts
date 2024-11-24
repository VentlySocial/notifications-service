import axios from 'axios';
import { SimpleUser } from '../models/simpleUser';
import { Event } from '../models/event';

export async function getEvent(eventId: string): Promise<Event> {
  try {
    const response = await axios.get(`${process.env.EVENTS_SERVICE_URL}/events/${eventId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching event with ID ${eventId}:`, error);
    throw new Error('Failed to fetch event');
  }
}

export async function getEventRsvps(eventId: string): Promise<SimpleUser[]> {
  try{
    const response = await axios.get(`${process.env.EVENTS_SERVICE_URL}/events/${eventId}/rsvps`);
    return response.data;
  } catch(error) {
    console.error(`Error fetching event rsvps for event ID ${eventId}:`, error);
    throw new Error('Failed to fetch event rsvps');
  }
}

export async function getEventFollowers(eventId: string): Promise<SimpleUser[]> {
  try {
    const response = await axios.get(`${process.env.EVENTS_SERVICE_URL}/events/${eventId}/followers`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching event followers for event ID ${eventId}:`, error);
    throw new Error('Failed to fetch event followers');
  }
}