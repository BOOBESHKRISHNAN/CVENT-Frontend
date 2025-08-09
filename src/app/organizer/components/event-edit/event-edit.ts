import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { LocationService } from '../../../super-admin/services/location';
import { EventService } from '../../services/editevents';

@Component({
  selector: 'app-event-edit',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './event-edit.html',
  styleUrl: './event-edit.css'
})
export class EventEdit implements OnInit{
  eventForm!: FormGroup;
  eventId!: number;
  locations: { id: number; name: string }[] = [];

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
    private fb: FormBuilder,
    private router: Router,
    private locationService: LocationService
  ) {}

  

  ngOnInit(): void {
    this.eventId = +this.route.snapshot.paramMap.get('id')!;
    this.eventForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      locationId: [null, Validators.required],
      ticketPrice: [0, [Validators.required, Validators.min(0)]]
    });

    this.eventService.getEventById(this.eventId).subscribe({
      next: (data: { [key: string]: any; }) => this.eventForm.patchValue(data),
      error: (err: any) => console.error('Failed to load event', err)
    });

    this.locationService.getLocations().subscribe({
      next: (data) => {
        this.locations = data.map(loc => ({
          id: Number(loc.id),
          name: loc.name
        }));
      },
      error: (err) => console.error('Failed to load locations', err)
    });
  }

  onSubmit(): void {
    if (this.eventForm.valid) {
      const confirmed = window.confirm('Are you sure you want to update this event?');
      if (confirmed) {
        const payload = {
          id: this.eventId,
          ...this.eventForm.value
        };

        this.eventService.updateEvent(this.eventId, payload).subscribe({
          next: () => {
            alert('Event updated successfully!');
            // this.router.navigate(['organizer/view-events']); 
            this.router.navigate(['organizer-dashboard/organizer/view-events']);

          },
          error: (err: any) => {
            console.error('Failed to update event', err);
          }
        });
      }
    }
  }
}
