import { Component, OnInit  } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { LocationService } from '../../services/location';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


 
@Component({
  selector: 'app-add-location',
  standalone: true,
  imports: [ ReactiveFormsModule,CommonModule],
  templateUrl: './add-location.html',
  styleUrl: './add-location.css'
})
export class AddLocation  implements OnInit{
  locationForm!: FormGroup;
  submitted = false;

 
  constructor(private fb: FormBuilder, private locationService: LocationService,private router: Router) {}
 
  ngOnInit(): void {
    this.locationForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipcode: ['', [Validators.required, Validators.pattern(/^\d{5,6}$/)]],
      venuefee: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]]
    });
  }
 
  onSubmit(): void {
    this.submitted = true;

    if (this.locationForm.valid) {
      this.locationService.addLocation(this.locationForm.value).subscribe({
        next: res => {
          alert(' Location added successfully!');
          this.router.navigate(['/super-admin-dashboard']);
          this.locationForm.reset();
          this.submitted = false;
          
        },
        error: err => {
          console.error('Error saving location:', err);
          if (err?.status === 409) {
            alert(' Location already exists.');
          } else {
            alert(' Failed to add location.');
          }
        }
      });
    } else {
      alert(' Invalid form. Please fix the errors.');
    }
  }
 
}
 
 