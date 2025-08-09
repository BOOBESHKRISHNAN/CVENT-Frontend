import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OrganizerService } from '../../services/edit-Organizer';


@Component({
  selector: 'app-edit-organizer',
  templateUrl: './organizer-edit.html',
  styleUrls: ['./organizer-edit.css'],
  imports: [CommonModule,ReactiveFormsModule ]
})
export class EditOrganizerComponent implements OnInit {
  organizerForm!: FormGroup;
  submitted = false;
  organizerId!: number;
  

  constructor(
    private fb: FormBuilder,
    private organizerService: OrganizerService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.organizerId = +this.route.snapshot.paramMap.get('id')!;
    this.organizerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required]
    });

    this.organizerService.getOrganizerById(this.organizerId).subscribe(data => {
      this.organizerForm.patchValue(data);
    });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.organizerForm.invalid) return;

    this.organizerService.updateOrganizer(this.organizerId, this.organizerForm.value).subscribe(() => {
      this.router.navigate(['/organizers']);
    });
  }
}
