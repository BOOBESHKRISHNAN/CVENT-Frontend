import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-edit.html',
  styleUrls: ['./profile-edit.css']
})
export class EditProfile implements OnInit {
  user: any = {};
  loading = true;
  errorMessage = '';
  userId: string = '';

  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const token = localStorage.getItem('authToken');
    this.userId = this.route.snapshot.paramMap.get('id') || '';

    if (!token || !this.userId) {
      console.error('Missing auth token or user ID');
      this.router.navigate(['/login']);
      return;
    }

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http.get(`https://localhost:7254/api/User/${this.userId}`, { headers }).subscribe({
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

  updateProfile(): void {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    this.http.put(`https://localhost:7254/api/User/${this.userId}`, this.user, { headers }).subscribe({
      next: () => {
        alert('Profile updated successfully!');
        this.router.navigate(['/organizer-dashboard/organizer/view-profile']);
      },
      error: err => {
        console.error('Error updating profile:', err);
        this.errorMessage = 'Failed to update profile. Please try again.';
      }
    });
  }
}
