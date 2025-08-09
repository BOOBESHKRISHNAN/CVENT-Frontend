import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Registerorganizerservice } from '../../services/register-organizer';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-register-organizer',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register-organizer.html',
  styleUrl: './register-organizer.css'
})
export class RegisterOrganizer implements OnInit {
  [x: string]: any;
  registerForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private registerorganizerservice: Registerorganizerservice,private router: Router) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      contactNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmpassword: ['', Validators.required]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(form: FormGroup) {
    const pass = form.get('password')?.value;
    const confirmPass = form.get('confirmpassword')?.value;
    return pass === confirmPass ? null : { mismatch: true };
  }

  onSubmit(): void {
    this.submitted = true;

    Object.keys(this.registerForm.controls).forEach(key => {
      const control = this.registerForm.get(key);
      console.log(`${key}: valid = ${control?.valid}, errors =`, control?.errors);
    });

    if (this.registerForm.valid) {
      console.log('Form Data:', this.registerForm.value);

      this.registerorganizerservice.registerOrganizer(this.registerForm.value).subscribe({
        next: (res: any) => {
          console.log('Organizer registered successfully:', res);
          alert('Organizer registered successfully!');
          this.registerForm.reset();
          this.submitted = false;
          this.router.navigate(['/super-admin-dashboard']);
        },
        error: (err: any) => {
          console.error('Organizer registration failed:', err);
          // this.router.navigateByUrl('super-admin-dashboard');

          if (err.status === 409) {
            alert('Registration failed: A user with this email or contact number already exists.');
          } else if (err.status === 400) {
            alert('Bad request: Please check the form data.');
          } else {
            alert('An unexpected error occurred. Please try again later.');
          }
        }
      });
    } else {
      console.log('Form is invalid');
      alert('Please correct the errors in the form before submitting.');
    }
  }
}
