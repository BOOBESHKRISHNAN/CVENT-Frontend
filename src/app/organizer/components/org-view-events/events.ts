import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common'; // <-- Ensure DatePipe is imported here
import { Orgvieweventsservice } from '../../services/orgviewevents';
import { Router } from '@angular/router';
import { Event as AppEvent, EventDTO } from '../../../super-admin/models/event.model';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, DatePipe], // <-- Add DatePipe here
  templateUrl: './events.html',
  styleUrl: './events.css'
})
export class OrgViewEvents implements OnInit {
  events: AppEvent[] = [];
  loading = true;

  constructor(private router: Router, private eventService: Orgvieweventsservice) {}

  ngOnInit(): void {
    this.fetchEvents();
  }

  
  fetchEvents(): void {
    this.eventService.getAllEvents().subscribe({
      next: (data: EventDTO[]) => {
        
        this.events = data.map(dto => ({
          id: dto.id,
          title: dto.title,
          startDate: dto.startDate,
          // location: { name: dto.location },
          location: dto.location,

          organizerName: dto.organizerName
        }));
        this.loading = false;
        console.log('Loaded events:', this.events);
        console.log('First event location:', this.events[0].location);
      },
      error: (err: any) => {
        console.error('Error fetching events:', err);
        this.loading = false;
      }
    });
  }

  editEvent(event: AppEvent): void {
    console.log('Edit clicked for event:', event);
    this.router.navigate(['/organizer-dashboard/organizer/event/edit', event.id]);

  }
  deleteEvent(id: number): void {
    if (confirm('Are you sure you want to delete this event?')) {
      this.eventService.deleteEventById(id).subscribe({
        next: () => {
          alert('Event deleted successfully!');
          this.fetchEvents(); // Refresh list
        },
        error: (err) => {
          console.error('Failed to delete event:', err);
          alert('Failed to delete event.');
        }
      });
    }
  }
}
