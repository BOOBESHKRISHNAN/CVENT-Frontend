import { Component } from '@angular/core';
import { Router, RouterLink,RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-super-admin-dashboard',
  imports: [RouterLink,RouterOutlet,CommonModule],
  standalone: true,
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
  providers: [AdminDashboard]
})

export class AdminDashboard 
    
{

  constructor(private router: Router) {}

  addAdmin() {
    this.router.navigate(['/register-admin']);
  }
}