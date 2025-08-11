import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingConfirm } from '../../services/booking-confirm';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-ticket-confirmation',
  imports:[CommonModule],
  standalone: true,
  templateUrl: './ticket-confirmation.html',
  styleUrls: ['./ticket-confirmation.css']
})
export class TicketConfirmation implements OnInit {
  eventId: number = 0;
  ticketCount: number = 1;
  eventDetails: any = null;
  ticketPrice: number = 0;
  totalAmount: number = 0;
  ticketID: number = 0;
  message: string = '';
  showPaymentModal = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private bookingConfirm: BookingConfirm
  ) {}

  ngOnInit(): void {
    this.eventId = Number(this.route.snapshot.paramMap.get('eventId') ?? 0);

    const booking = this.bookingConfirm.getBooking();

    if (!booking || !booking.eventDetails) {
      console.warn('No booking data found. Redirecting...');
      this.router.navigate(['/user/events']);
      return;
    }

    this.ticketCount = booking.ticketCount;
    this.eventDetails = booking.eventDetails;
    this.ticketPrice = this.eventDetails.ticketPrice ?? 0;
    this.totalAmount = this.ticketCount * this.ticketPrice;
    this.ticketID = booking.ticketID;
  }

  cancelBooking(): void {
    if (!this.ticketID) {
    console.error('No ticket ID found for cancellation.');
    this.message = ' Unable to cancel ticket.';
    return;
  }

  this.bookingConfirm.cancelTicket(this.ticketID).subscribe({
    next: (res) => {
      this.message = 'Ticket cancelled successfully.';
      this.eventDetails = null; // Hide ticket details
      this.bookingConfirm.clearBooking(); // Clear stored booking
       setTimeout(() => {
        this.router.navigate(['user/dashboard/user/events']);
      }, 7000);
    },
    error: (err) => {
      console.error('Cancellation failed:', err);
      this.message = ' Failed to cancel ticket.';
    }
  });
}

  openPaymentModal(): void {
    this.showPaymentModal = true;
  }

  closePaymentModal(): void {
    this.showPaymentModal = false;
  }

  confirmPayment(): void {
    this.bookingConfirm.makePayment(this.ticketID).subscribe({
      next: () => {
        this.setMessage('Payment done successfully.');
        this.showPaymentModal = false;
      },
      error: () => {
        this.setMessage(' Payment failed. Please try again.');
        this.showPaymentModal = false;
      }
    });
  }

  private setMessage(msg: string): void {
    this.message = msg;
    setTimeout(() => {
      this.message = '';
    }, 5000);
  }
}

