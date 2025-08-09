import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, HttpClientModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  contactNumber: string = '';
  password: string = '';
  confirmPassword: string = '';
  registerImage = './assets/register2.png';

 

  constructor(private http: HttpClient, private router: Router) {}

  postMethod(): void {
    const payload = {
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      contactNumber: this.contactNumber,
      password: this.password,
      confirmPassword: this.confirmPassword
    };

    this.http.post('https://localhost:7254/api/User/register-User', payload).subscribe({
      next: () => {

        if (this.password !== this.confirmPassword) {
          alert('Passwords do not match.');
          return;
        }        

        alert('User registered successfully!');
        this.router.navigate(['/login']); 
      },
      error: err => {
        console.error(err);
        alert(err.error ?? 'Registration failed.');
      }
    });
  }
}
