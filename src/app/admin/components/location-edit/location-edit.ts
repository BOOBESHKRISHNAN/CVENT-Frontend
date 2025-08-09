import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LocationService } from '../../../super-admin/services/location';

@Component({
  selector: 'app-location-edit',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './location-edit.html',
  styleUrls: ['./location-edit.css']
})
export class LocationEdit implements OnInit {
  locationForm!: FormGroup;
  locationId!: number;
  submitted = false;

  constructor(
    private route: ActivatedRoute,
    private locationService: LocationService,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.locationId = +this.route.snapshot.paramMap.get('id')!;
    this.locationForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', Validators.required],
      venueFee: [0, [Validators.required, Validators.min(0)]]
    });

    this.locationService.getLocationById(this.locationId).subscribe({
      next: (data: { [key: string]: any }) => this.locationForm.patchValue(data),
      error: (err: any) => console.error('Failed to load location', err)
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.locationForm.valid) {
      const confirmed = window.confirm('Are you sure you want to update this location?');
      if (confirmed) {
        const payload = {
          id: this.locationId,
          ...this.locationForm.value
        };

        this.locationService.updateLocation(this.locationId, payload).subscribe({
          next: (res: any) => {
            alert('Location updated successfully!');
            this.router.navigate(['/admin-dashboard/admin-view-locations']);
          },
          error: (err: any) => {
            console.error('Failed to update location', err);
            alert('Update failed. Please try again.');
          }
        });
      }
    }
  }
}
