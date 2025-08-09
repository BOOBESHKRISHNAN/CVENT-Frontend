import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class Logout {
  private logoutUrl = 'https://localhost:7254/api/User/Logout';
 
  constructor(private http: HttpClient, private router: Router) {}
 
  logout(): void {
    this.http.post(this.logoutUrl, {}, { withCredentials: true }).subscribe({
      next: () => {
        // Clear any local/session storage if needed
        localStorage.clear();
        sessionStorage.clear();
 
        // Redirect to login page
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Logout failed:', err);
        // Optionally show a message or retry
      }
    });
  }
}