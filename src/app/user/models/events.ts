export interface EventWithLocationsDTO {
  name: string;
}

export interface EventCount {
  title: string;
  date: string;
}

export interface Event {
  title: string;
  startDate: string;
  location: {
    name: string;
  };
  organizerName: string;
}

export interface EventDTO {
  title: string;
  startDate: string;
  location: string;
  organizerName: string;

}


