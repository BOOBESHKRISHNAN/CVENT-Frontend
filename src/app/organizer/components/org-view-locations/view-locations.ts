import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Location } from '../../models/viewlocation';
import { Router } from '@angular/router';
import { Orgviewlocationservice } from '../../services/orgviewlocation';

@Component({
  selector: 'app-view-locations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-locations.html',
  styleUrl: './view-locations.css'
})
export class OrgViewLocations implements OnInit {
  locations: Location[] = [];
  loading = true;
  locationForm: any;

  constructor(private router: Router, private locationService: Orgviewlocationservice) {}

  ngOnInit(): void {
    this.locationService.getLocations().subscribe({
      next: data => {
        console.log('Fetched locations:', data);
        this.locations = data;
        this.loading = false;
      },
      error: err => {
        console.error('Error fetching locations:', err);
        this.loading = false;
      }
    });
  }
}
