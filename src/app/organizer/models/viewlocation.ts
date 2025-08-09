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
    id: number;
    name: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    venueFee: number;
    events: Event[];
  }