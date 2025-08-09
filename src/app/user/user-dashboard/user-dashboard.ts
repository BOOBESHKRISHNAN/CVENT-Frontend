import { Component } from '@angular/core';
import { Router, RouterLink,RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-super-admin-dashboard',
  imports: [RouterLink,RouterOutlet,CommonModule],
  standalone: true,
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css',
  providers: [UserDashboard]
})

export class UserDashboard 
{
  constructor(private router: Router) {}

}