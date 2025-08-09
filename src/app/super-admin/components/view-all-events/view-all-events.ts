import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { EventService } from '../../services/event.service';
import { AppEvent, EventDTO } from '../../models/event.model';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, DatePipe, ],
  templateUrl:  './view-all-events.html',
  styleUrls: ['./view-all-events.css']
})
// export class ViewAllEvents implements OnInit {
//   events: AppEvent[] = [];
//   loading = true;

//   constructor(private eventService: EventService) {}

//   ngOnInit(): void {
//     this.fetchEvents();
//   }

//   /** Fetch and transform event data */
//   fetchEvents(): void {
//     this.eventService.getAllEvents().subscribe({
//       next: (data: EventDTO[]) => {
//         this.events = data.map(dto => ({
//           id: Number(dto.id),
//           title: dto.title,
//           description: dto.description,
//           startDate: dto.startDate,
//           endDate: dto.endDate,
//           locationId: Number(dto.locationId),
//           ticketPrice: dto.ticketPrice,
//           organizerName: dto.organizerName,
//           location: { name: dto.location.name }
//         }));
//         this.loading = false;
//         console.log('Loaded events:', this.events);
//       },
//       error: (err: any) => {
//         console.error('Error fetching events:', err);
//         this.loading = false;
//       }
//     });
//   }
  


//   editEvent(event: AppEvent): void {
//     console.log('Edit clicked for event:', event);
    
//   }
// }


export class ViewAllEvents implements OnInit {
  events: AppEvent[] = [];
  upcomingEvents: AppEvent[] = [];
  completedEvents: AppEvent[] = [];
  loading = true;

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.fetchEvents();
  }

  fetchEvents(): void {
    this.eventService.getAllEvents().subscribe({
      next: (data: EventDTO[]) => {
        const now = new Date();
  
        this.events = data.map(dto => ({
          id: Number(dto.id),
          title: dto.title,
          description: dto.description,
          startDate: dto.startDate, // keep as string
          endDate: dto.endDate,     // keep as string
          locationId: Number(dto.locationId),
          ticketPrice: dto.ticketPrice,
          organizerName: dto.organizerName,
          location: { name: dto.location.name }
        }));
  
        this.upcomingEvents = this.events.filter(event => new Date(event.endDate) >= now);
        this.completedEvents = this.events.filter(event => new Date(event.endDate) < now);
  
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error fetching events:', err);
        this.loading = false;
      }
    });
  }
  

  
}

