import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { LocationService } from '../../../super-admin/services/location';
import { Location } from '../../../super-admin/models/location.model';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-view-locations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-locations.html',
  styleUrls: ['./view-locations.css'] // ✅ Use plural for consistency
})
export class ViewLocations implements OnInit { // ✅ Renamed for clarity
  locations: Location[] = [];
  loading = true;
  locationForm: any; // ✅ Consider using FormGroup if you're using reactive forms
  

  constructor(private locationService: LocationService,private router: Router) {}

  ngOnInit(): void {
    this.fetchLocations();
  }

  fetchLocations(): void {
    this.locationService.getLocations().subscribe({
      next: (data: Location[]) => {
        console.log('Fetched locations:', data);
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

    
    
    console.log('Edit clicked for location:', loc);
    this.router.navigate(['/admin-dashboard/admin/location/edit', loc.id]);
  }
  deleteLocation(id: number,): void {

    if (confirm('Are you sure you want to delete this event?')) {
      this.locationService.deleteLocation(id).subscribe({
        next: () => {
          alert('Event deleted successfully!');
          this.fetchLocations(); // Refresh list
        },
        error: (err) => {
          console.error('Failed to delete event:', err);
          alert('Failed to delete event.');
        }
      });
    }
  }
  
}

