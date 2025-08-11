// dashboard-home.ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EventCount } from '../../models/event.model';
import { Rolecount } from '../../services/role-count';

@Component({
  selector: 'app-dashboard-home',
  imports: [CommonModule,],
  standalone: true,
  templateUrl: './dashboard-home.html',
  styleUrls: ['./dashboard-home.css']
})
export class DashboardHome {
  eventsList: EventCount[] = [
    { title: 'Annual Meetup', date: '2025-08-20' },
    { title: 'System Upgrade', date: '2025-09-01' },
    { title: 'Quarterly Review', date: '2025-08-25' }
  ];

  applyFilter() {
    this.eventsList = this.eventsList.filter(event => event.date.startsWith('2025-08'));
  }
  roleCounts = {
    admins: 0,
    organizers: 0,
    registeredUsers: 0
  };

  constructor(private userService: Rolecount) {}

  ngOnInit(): void {
    this.userService.getRoleCounts().subscribe(data => {
      this.roleCounts = data;
    });
  }

}

