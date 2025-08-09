import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrganizerService } from '../../../super-admin/services/organizer';
import { OrganizerModel } from '../../../super-admin/models/organizer.model';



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

  constructor(private userService: OrganizerService) {}

  ngOnInit(): void {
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
    console.log('Edit clicked for organizer:', user);
    // Add routing or modal logic here
  }
}
