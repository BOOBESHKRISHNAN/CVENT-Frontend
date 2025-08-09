import { Component, OnInit } from '@angular/core';
import { Myeventservice } from '../../services/myeventservice';
import { Totaleventsbyorg } from '../../services/totaleventsbyorg';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-organizer-dashboard-home',
  imports: [CommonModule,RouterModule],
  templateUrl: './organizer-dashboard-home.html',
  styleUrl: './organizer-dashboard-home.css'
})
  export class OrganizerDashboardHome  implements OnInit{
    numberOfEvents: number = 0;
    totalRevenue: number = 0;
  
    constructor(
      private eventService: Myeventservice,
      private tokenService: Totaleventsbyorg,
      private router: Router
    ) {}
  
    ngOnInit(): void {
      this.loadOrganizerEvents();
      this.loadOrganizerRevenue();
    }
  
    loadOrganizerEvents(): void {
      const organizerId = this.tokenService.getOrganizerId();
      if (organizerId > 0) {
        this.eventService.getEventsByOrganizerId(organizerId).subscribe({
          next: (events) => {
            this.numberOfEvents = events.length;
          },
          error: (err) => {
            console.error('Failed to fetch events:', err);
          }
        });
      } else {
        console.warn('Organizer ID not found in token');
      }
    }
  
    loadOrganizerRevenue(): void {
      const organizerId = this.tokenService.getOrganizerId();
      if (organizerId > 0) {
        this.eventService.getTotalRevenueByOrganizer(organizerId).subscribe({
          next: (revenue) => {
            this.totalRevenue = revenue;
          },
          error: (err) => {
            console.error('Failed to fetch revenue:', err);
          }
        });
      } else {
        console.warn('Organizer ID not found in token');
      }
    }
  }

