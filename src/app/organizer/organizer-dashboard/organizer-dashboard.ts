import { Component } from '@angular/core';
import { Router, RouterLink,RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-super-admin-dashboard',
  imports: [RouterLink,RouterOutlet,CommonModule],
  standalone: true,
  templateUrl: './organizer-dashboard.html',
  styleUrl: './organizer-dashboard.css',
  providers: [OrganizerDashboard]
})

export class OrganizerDashboard 
    
{

  constructor(private router: Router) {}

  addAdmin() {
    this.router.navigate(['/register-admin']);
  }
}