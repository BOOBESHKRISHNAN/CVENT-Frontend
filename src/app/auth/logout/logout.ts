import { Component } from '@angular/core';
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-logout',
  imports: [],
  template: '',
})
export class Logout {
  constructor(private router: Router) {
    // Clear session or token
    localStorage.removeItem('authToken'); // or sessionStorage, etc.
 
    alert('Logout successful');
   
    // Redirect to login
    this.router.navigate(['/login']);
  }
}
 
 