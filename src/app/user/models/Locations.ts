import { Event } from './Event';

export interface Locations {
  city: string;
  state?: string;
  events: Event[];
}