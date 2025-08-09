export interface OrgEvent {
    id: number;
    title: string;
    description: string;
    startDate: string;      // ISO 8601 format (e.g., "2025-08-07T16:33:10.349Z")
    endDate: string;        // ISO 8601 format
    locationId: number;
    ticketPrice: number;
  }