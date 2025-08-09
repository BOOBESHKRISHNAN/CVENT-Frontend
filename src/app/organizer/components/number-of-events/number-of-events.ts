import { Component, OnInit } from '@angular/core';
import { Totaleventsbyorg } from '../../services/totaleventsbyorg';
import { Myeventservice } from '../../services/myeventservice';

@Component({
  selector: 'app-number-of-events',
  imports: [],
  templateUrl: './number-of-events.html',
  styleUrl: './number-of-events.css'
})
export class NumberOfEvents implements OnInit {
  organizerId!: number;
  events: Event[] = [];

  constructor(
    private eventService: Myeventservice,
    private userService: Totaleventsbyorg
  ) {}

  ngOnInit(): void {
    this.organizerId = this.userService.getOrganizerId();

    if (this.organizerId) {
      this.eventService.getEventsByOrganizerId(this.organizerId).subscribe({
        next: (data) => this.events = data,
        error: (err) => console.error('Error fetching events', err)
      });
    } else {
      console.warn('Organizer ID not found in token.');
    }
  }

  get totalEvents(): number {
    return this.events.length;
  }
}
