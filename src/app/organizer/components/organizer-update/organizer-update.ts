import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Updateprofile } from '../../services/updateprofile';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-organizer-update',
  imports: [ReactiveFormsModule],
  templateUrl: './organizer-update.html',
  styleUrl: './organizer-update.css'
})
export class OrganizerUpdate implements OnInit{
  organizerForm!: FormGroup;
  organizerId!: number;

  constructor(
    private route: ActivatedRoute,
    private organizerService: Updateprofile,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.organizerId = +this.route.snapshot.paramMap.get('id')!;
    this.organizerForm = this.fb.group({
      name: [''],
      email: [''],
      phone: [''],
      organization: ['']
    });

    this.organizerService.getOrganizerById(this.organizerId).subscribe({
      next: (data) => this.organizerForm.patchValue(data),
      error: (err) => console.error('Failed to load organizer', err)
    });
  }

  onSubmit(): void {
    if (this.organizerForm.valid) {
      this.organizerService.updateOrganizer(this.organizerId, this.organizerForm.value).subscribe({
        next: () => this.router.navigate(['/dashboard']),
        error: (err) => console.error('Failed to update organizer', err)
      });
    }
  }
}
