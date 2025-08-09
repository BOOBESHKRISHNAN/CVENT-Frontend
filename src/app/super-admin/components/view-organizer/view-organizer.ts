import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { OrganizerModel } from '../../models/organizer.model';
import { OrganizerService } from '../../services/organizer';

 
@Component({
  selector: 'app-view-organizer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-organizer.html',
  styleUrl: './view-organizer.css'
})
export class ViewOrganizer implements OnInit {
  organizers: OrganizerModel[] = [];
  loading = true;
  userId!: number;

  constructor(
    private userService: OrganizerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userId = Number(localStorage.getItem('userId')) || 0;

    if (!this.userId) {
      console.error('User ID not found.');
      this.loading = false;
      return;
    }

    this.userService.getOrganizers().subscribe({
      next: (data: OrganizerModel[]) => {
        this.organizers = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error fetching organizers:', err);
        this.loading = false;
      }
    });
  }

  editOrganizer(user: OrganizerModel): void {
    this.router.navigate(['/super-admin-dashboard/organizer/edit', user.id], {
      queryParams: { userId: this.userId }
    });
  }
}

 
 