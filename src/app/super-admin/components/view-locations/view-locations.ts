import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LocationService } from '../../../super-admin/services/location';
import { Location } from '../../../super-admin/models/location.model';

@Component({
  selector: 'app-view-locations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-locations.html',
  styleUrls: ['./view-locations.css']
})
export class ViewLocations implements OnInit {
  locations: Location[] = [];
  loading = true;

  constructor(
    private locationService: LocationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchLocations();
  }

  fetchLocations(): void {
    this.locationService.getLocations().subscribe({
      next: (data: Location[]) => {
        this.locations = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error fetching locations:', err);
        this.loading = false;
      }
    });
  }

  editLocation(loc: Location): void {
    if (loc.events && loc.events.length > 0) {
      alert('You can’t edit this location because there is an event registered.');
      return;
    }

    this.router.navigate(['/super-admin-dashboard/location/edit', loc.id]);
  }

  deleteLocation(id: number): void {
    if (confirm('Are you sure you want to delete this event?')) {
      this.locationService.deleteLocation(id).subscribe({
        next: () => {
          alert('Event deleted successfully!');
          this.loadEvents(); // Refresh list
        },
        error: (err) => {
          console.error('Failed to delete event:', err);
          alert('Failed to delete event.');
        }
      });
    }
  }
  loadEvents() {
    throw new Error('Method not implemented.');
  }
}
