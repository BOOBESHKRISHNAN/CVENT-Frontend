import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { EventService } from '../../services/event.service';
import { AppEvent, EventDTO } from '../../models/event.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, DatePipe, ],
  templateUrl: './view-events.html',
  styleUrl: './view-events.css'
})
export class Events implements OnInit {
  events: AppEvent[] = [];
  loading = true;
  

  constructor(private eventService: EventService,private router: Router) {}

  ngOnInit(): void {
    this.fetchEvents();
  }

  /** Fetch and transform event data */
  fetchEvents(): void {
    this.eventService.getAllEvents().subscribe({
      next: (data: EventDTO[]) => {
        this.events = data.map(dto => ({
          id: Number(dto.id),
          title: dto.title,
          description: dto.description,
          startDate: dto.startDate,
          endDate: dto.endDate,
          locationId: Number(dto.locationId),
          ticketPrice: dto.ticketPrice,
          organizerName: dto.organizerName,
          location: { name: dto.location.name }
        }));
        this.loading = false;
        console.log('Loaded events:', this.events);
      },
      error: (err: any) => {
        console.error('Error fetching events:', err);
        this.loading = false;
      }
    });
  }


  editEvent(event: AppEvent): void {
      console.log('Edit clicked for event:', event);
      this.router.navigate(['/super-admin-dashboard/events/edit', event.id]);
  
    }
}
