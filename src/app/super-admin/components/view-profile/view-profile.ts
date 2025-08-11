import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-superadmin-view-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-profile.html',
  styleUrls: ['./view-profile.css']
})
export class ViewProfile implements OnInit {
  user: any = {};
  loading = true;
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    const token = localStorage.getItem('authToken');
    const userId = localStorage.getItem('userId');

    if (!token || !userId) {
      console.error('Missing auth token or user ID');
      this.router.navigate(['/login']);
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.get(`https://localhost:7254/api/User/${userId}`, { headers }).subscribe({
      next: (data: any) => {
        this.user = data;
        this.loading = false;
      },
      error: err => {
        console.error('Error fetching user profile:', err);
        this.errorMessage = 'Failed to load profile. Please try again.';
        this.loading = false;
      }
    });
  }

  navigateToEdit(): void {
    const userId = localStorage.getItem('userId');
    if (userId) {
      this.router.navigate([`/super-admin-dashboard/edit-profile`, userId]);
    }
  }
}
