import { Component, OnInit } from '@angular/core';
import { Myeventservice } from '../../services/myeventservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-myevents',
  imports: [CommonModule],
  templateUrl: './myevents.html',
  styleUrl: './myevents.css'
})
export class Myevents implements OnInit{
  events: any[] = [];
  organizerId: number | null = null;

  constructor(private eventService: Myeventservice) {}

  ngOnInit(): void {
    const storedId = localStorage.getItem('userId');
    this.organizerId = storedId ? +storedId : null;

    if (this.organizerId !== null) {
      this.eventService.getEventsByOrganizerId(this.organizerId).subscribe({
        next: (data) => {
          this.events = data;
        },
        error: (err) => {
          console.error('Failed to fetch events:', err);
        }
      });
    }
  }
}
