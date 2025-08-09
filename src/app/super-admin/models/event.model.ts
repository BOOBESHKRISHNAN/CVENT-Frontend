// export interface Location {
//     name: string;
//   }
  
//   export interface AppEvent {
//     title: string;
//     startDate: string; // ISO string
//     location: Location;
//     organizerName: string;
//   }


  
//   /** DTO from backend */
//   export interface EventDTO {
//     title: string;
//     startDate: string;
//     location: {
//       name: string;
//     };
//     organizerName: string;
//   }
  
//   export interface Event {
//     title: string;
//     startDate: string;
//     organizerName: string;
//   }
  
//   export interface EditEventDTO {
//     id: number;
//     title: string;
//     startDate: string;
//     endDate: string;
//     location: {
//       id: number;
//       name: string;
//     };
//     organizerName: string;
//   }
  
export interface EventWithLocationsDTO {
  name: string;
}

export interface EventCount {
  title: string;
  date: string;
}

export interface Event {
  id: any;
  title: string;
  startDate: string;
  location: {
    name: string;
  };
  organizerName: string;
}

// export interface EventDTO {
//   id: any;
//   title: string;
//   startDate: string;
//   location: string;
//   organizerName: string;
// }

export interface EventDTO {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  locationId: string;
  ticketPrice: number;
  organizerName: string;
  location: { name: string };
}


export interface AppEvent {
  id: number;
  title: string;
  description: string;
  startDate: string;      // ISO 8601 format (e.g., "2025-08-07T16:33:10.349Z")
  endDate: string;        // ISO 8601 format
  locationId: number;
  ticketPrice: number;
  organizerName: string; 
  location: { name: string };
}





  