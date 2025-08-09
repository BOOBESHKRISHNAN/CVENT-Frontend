import { Component } from '@angular/core';
import { Router, RouterLink,RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-super-admin-dashboard',
  imports: [RouterLink,RouterOutlet,CommonModule],
  standalone: true,
  templateUrl: './super-admin-dashboard.html',
  styleUrl: './super-admin-dashboard.css',
  providers: [SuperAdminDashboard]
})

export class SuperAdminDashboard 
{
  constructor(private router: Router) {}

}