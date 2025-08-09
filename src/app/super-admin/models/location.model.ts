// export interface EventModel {
//   id: number;
//   title: string;
//   description: string;
//   startDate: string;
//   endDate: string;
//   location: {
//     name: string;
//   };
//   organizerName: string;
  
// }

// export interface LocationModel  {
//   id: number;
//   name: string;
//   address: string;
//   city: string;
//   state: string;
//   zipCode: string;
//   venueFee: number;
//   events?: EventModel[]; // Optional: array of events held at this location
// }

export interface Event {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: {
    name: string;
  };
  organizerName: string;
  attendees: string[];
  imageUrl: string;
}

export interface Location  {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  venueFee: number;
  events: Event[];
}

export interface CreateEventLocation  {
  id: number;
  name: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  venueFee?: number;
  events?: Event[];
}

// export interface LocationModel {
//   id: string;
//   name: string;
//   address: string;
//   city: string;
//   state: string;
//   zipCode: string;
//   venueFee: number;
//   events: Event[]; // or AppEvent[] if needed
// }




