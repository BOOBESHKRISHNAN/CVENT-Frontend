import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-user-dashboard-home',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './user-dashboard-home.html',
  styleUrls: ['./user-dashboard-home.css']
})
export class UserDashboardHome {

}

