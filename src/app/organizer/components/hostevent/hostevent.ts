import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Hosteventservice } from '../../services/hosteventservice';
import {Event} from '../../models/createevent';
import { LocationService, Location } from '../../../super-admin/services/location';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-hostevent',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule,RouterModule ],
  templateUrl: './hostevent.html',
  styleUrls: ['./hostevent.css']
})
export class Hostevent implements OnInit{
  event: Event = {
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    locationId: 0,
    ticketPrice: 0
  };
 
  locations: Location[] = [];
  successMessage = '';
 
  constructor(
    private eventService: Hosteventservice,
    private locationService: LocationService,
    private router: Router
  ) {}
 
  ngOnInit(): void {
    this.locationService.getLocations().subscribe(data => {
      this.locations = data;
    });
  }

  submitEvent(): void {
    this.eventService.createEvent(this.event).subscribe({
      next: () => {
        this.successMessage = 'Event hosted successfully!';
        alert(this.successMessage);
      
        this.event = {
          title: '',
          description: '',
          startDate: '',
          endDate: '',
          locationId: 0,
          ticketPrice: 0
        };
        this.successMessage = 'Event hosted successfully!';
         alert(this.successMessage);
         this.router.navigate(['/organizer-dashboard']);

      // setTimeout(() => {
      //   this.router.navigate(['/organizer-dashboard']);
      // }, 500); // 1 second delay

      },
      
      error: (err) => {
        console.error('Error hosting event:', err);
        this.successMessage = 'Failed to host event. Please try again.';
      }
    });
  }
}