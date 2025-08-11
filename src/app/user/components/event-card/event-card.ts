
import { Component, OnInit } from '@angular/core';
import { EventService } from '../../services/event';
import { CommonModule } from '@angular/common';
import { Event } from '../../models/Event';
// import { Bookticket } from '../../services/bookticket';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BookingConfirm } from '../../services/booking-confirm';
import { Bookticket } from '../../services/bookticket';
// import { BookingConfirm } from '../../services/booking-confirm';
 
@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [CommonModule,FormsModule ],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css'
})
export class EventCard implements OnInit {
  events: Event[] = [];
 
  loading = true;
  expandedEventId: number | null = null;
 
 
   bookingEventId: number | null = null;
  ticketCount: number = 1;
  bookingSuccess: boolean = false;
  //const headers = new HttpHeaders().set('Authorization', 'Bearer your-token-here');
  constructor(private eventService: EventService, private ticketService: Bookticket, private router: Router,
  private bookingConfirm: BookingConfirm) {}
 
  ngOnInit(): void {
    this.eventService.getAllEvents().subscribe({
      next: (data: Event[]) => {
        this.events = data.map(dto => ({
          id: dto.id,
          title: dto.title,
          description: dto.description,
          startDate: dto.startDate,
          endDate: dto.endDate,
          // locationId: dto.locationId,
           ticketPrice: dto.ticketPrice,
          organizerName: dto.organizerName,
          // location: { name: dto.location }
        }) );
        this.loading = false;
        console.log('Loaded events:', this.events);
      },
      error: (err: any) => {
        console.error('Error fetching events:', err);
        this.loading = false;
      }
    });
  }
 
  toggleEventDetails(eventId: number): void {
    this.expandedEventId = this.expandedEventId === eventId ? null : eventId;
  }
   bookTicket(eventId: number): void {
    this.bookingEventId = eventId;
    this.ticketCount = 1;
    this.bookingSuccess = false;
  }
  confirmBooking(eventId: number): void {
  const payload = {
    eventID: eventId,
    numberOfTickets: this.ticketCount
  };
 
  const selectedEvent = this.events.find(e => e.id === eventId);
 
  this.ticketService.bookTicket(payload).subscribe({
    next: (res) => {
      this.bookingSuccess = true;
      console.log('Ticket booked successfully', res);
 
      //  Store booking data
      this.bookingConfirm.setBooking({
        ticketCount: this.ticketCount,
        eventDetails: selectedEvent,
        ticketID: res.ticketID
      });
 
      //  Navigate to confirmation page
      this.router.navigate(['/user/dashboard/user/tickets', eventId],{
        queryParams: {
          ticketCount: this.ticketCount,
          ticketID: res.ticketID
        }
      });


    },
    error: (err) => {
      console.error('Booking failed:', err);
    }
  });
}
}
 
 
 