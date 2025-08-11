import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { AppEvent, EventDTO } from '../../../super-admin/models/event.model';
// import { EditEventService } from '../../services/event.service';
import { Router, RouterModule } from '@angular/router';
import { EditEventService } from '../../services/edit-event';
// import { EventService } from '../../services/event.service';
// import { AppEvent, EventDTO} from '../../../super-admin/models/event.model';


@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, DatePipe,RouterModule ],
  templateUrl:  './view-all-events.html',
  styleUrls: ['./view-all-events.css']
})

export class ViewAllEvents implements OnInit {
  events: AppEvent[] = [];
  upcomingEvents: AppEvent[] = [];
  completedEvents: AppEvent[] = [];
  loading = true;


  constructor(private eventService: EditEventService ,private router: Router) {}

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
  editEvent(event: AppEvent): void {
    console.log('Edit clicked for event:', event);
    this.router.navigate(['/admin-dashboard/admin/event/edit', event.id]);
  }

  deleteEvent(id: number): void {
    if (confirm('Are you sure you want to delete this event?')) {
      this.eventService.deleteEventById(id).subscribe({
        next: () => {
          alert('Event deleted successfully!');
          this.fetchEvents(); // Refresh list
        },
        error: (err: any) => {
          console.error('Failed to delete event:', err);
          alert('Failed to delete event.');
        }
      });
    }
  }

  
}

