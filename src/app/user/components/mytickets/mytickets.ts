import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Ticket } from '../../models/Ticket';
import { MyticketService } from '../../services/mytickets';

@Component({
  selector: 'app-mytickets',
  standalone:true,
  imports: [RouterModule, CommonModule],
  templateUrl: './mytickets.html',
  styleUrls: ['./mytickets.css']
})

  export class Mytickets implements OnInit {
  tickets: Ticket[] = [];
  userId = '1'; 
  

  constructor(private ticketService: MyticketService,private router: Router) {}

  ngOnInit() {
  this.ticketService.getUserTickets(this.userId).subscribe({
    next: (data) => {
      this.tickets = data.map(ticket => ({
        ticketID: ticket.ticketID,
        eventName: ticket.eventName,
        bookingDate: ticket.bookingDate,
        status: ticket.status
      }));
    },
    error: (err) => console.error('Failed to load tickets:', err)
  });
  
}
giveFeedback(ticketID: number): void {
  this.router.navigate(['user/dashboard/feedbacks'], { queryParams: { ticketID } });
}

viewFeedback(ticketID: number): void {
  this.router.navigate(['user/dashboard/view-feedbacks'], { queryParams: { ticketID } });
}


  }


