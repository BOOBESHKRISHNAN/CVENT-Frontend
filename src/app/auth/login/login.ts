import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { jwtDecode as decodeJwt } from 'jwt-decode';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  loginImage = './assets/login1.png';

  constructor(private http: HttpClient, private router: Router) {}

  onLogin(): void {
    const payload = {
      email: this.email,
      password: this.password,
    };
  
    this.http.post<any>('https://localhost:7254/api/User/login', payload).subscribe({
      next: (res) => {
        console.log('Login response:', res);
  
        const token = res.token;
        if (!token) {
          alert('Login succeeded but token is missing.');
          return;
        }
  
        const decoded: any = decodeJwt(token);
        console.log('Decoded token:', decoded);
  
        const userId = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"];
        const role = decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
        const phone = decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/ContactNumber"];

  
        if (!userId || !role) {
          alert('Login succeeded but user ID or role is missing in token.');
          return;
        }
  
        // Store in localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('userId', userId.toString());
        localStorage.setItem('userRole', role);
        localStorage.setItem('userEmail', this.email);
        localStorage.setItem('userContactNumber', phone ? phone.toString() : '');

        // Navigate based on role
        switch (role) {
          case 'SuperAdmin':
            this.router.navigateByUrl('/refresh').then(() => {
              this.router.navigateByUrl('/super-admin-dashboard');
            });
            break;
          case 'Admin':
            this.router.navigateByUrl('/refresh').then(() => {
              this.router.navigateByUrl('/admin-dashboard');
            });
            break;
          case 'Organizer':
            this.router.navigateByUrl('/refresh').then(() => {
              this.router.navigateByUrl('/organizer-dashboard');
            });
            break;
            case 'RegisteredUser':
            this.router.navigateByUrl('/refresh').then(() => {
              this.router.navigateByUrl('/user/dashboard');
            });
            break;
          default:
            alert('Unknown role. Please contact support.');
        }
      },
      error: (err) => {
        console.error('Login failed:', err);
        alert('Invalid credentials. Please try again.');
      }
    });
  }
}
