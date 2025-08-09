import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminModel } from '../../../super-admin/models/admin.model';
import { UserService } from '../../../super-admin/services/view-admin';



@Component({
  selector: 'app-view-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-admin.html',
  styleUrl: './view-admin.css'
})
export class ViewAdmin implements OnInit {
  adminUsers: AdminModel[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getAdmins().subscribe((data: AdminModel[]) => {
      this.adminUsers = data;
    });
  }

  editUser(user: AdminModel): void {
    console.log('Edit clicked for user:', user);
    // Add routing or modal logic here
  }
}
