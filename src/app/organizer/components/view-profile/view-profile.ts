import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Viewprofileservice } from '../../services/viewprofileservice';
import { orgviewprofile } from '../../models/orgviewprofile';



@Component({
  selector: 'app-view-profile',
  imports: [RouterModule, CommonModule],
  templateUrl: './view-profile.html',
  styleUrl: './view-profile.css'
})
export class UserViewProfile  implements OnInit {
  user: orgviewprofile | null = null;

  constructor(private userService: Viewprofileservice) {}

  ngOnInit(): void {
    const userId = localStorage.getItem('userId');
    if (userId) {
      this.userService.getUserById(+userId).subscribe({
        next: (data) => {
          this.user = {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email
          };
        },
        error: (err) => {
          console.error('Failed to fetch user profile:', err);
        }
      });
    }
  }
}
