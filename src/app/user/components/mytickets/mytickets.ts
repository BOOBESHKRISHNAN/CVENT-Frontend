import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MyticketService } from '../../services/mytickets';
import { Ticket } from '../../models/Ticket';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mytickets',
  standalone:true,
  imports: [RouterModule, CommonModule,],
  templateUrl: './mytickets.html',
  styleUrls: ['./mytickets.css']
})

  export class Mytickets implements OnInit {
  tickets: Ticket[] = [];
  userId = '1'; 

  constructor(private ticketService: MyticketService) {}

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

  }


