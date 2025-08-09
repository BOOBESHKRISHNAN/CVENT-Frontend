import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegisterpocService } from '../../services/register-admin';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-register-admin',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register-admin.html',
  styleUrl: './register-admin.css'
})
export class RegisterAdmin implements OnInit {
  [x: string]: any;
  registerForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private registerpocService: RegisterpocService,private router: Router) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      contactNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      location: ['', Validators.required],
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

      this.registerpocService.registerAdmin(this.registerForm.value).subscribe({
        next: (res: any) => {
          console.log('Admin registered successfully:', res);
          alert('Admin registered successfully!');
          this.registerForm.reset();
          this.submitted = false;
          this.router.navigate(['/super-admin-dashboard']);
        },
        error: (err: any) => {
          console.error('Admin registration failed:', err);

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
