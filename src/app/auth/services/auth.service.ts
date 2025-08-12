import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor() {}

  // Simulate role retrieval (replace with real logic)
  getUserRole(): string {
    // Example: return from localStorage or JWT
    return localStorage.getItem('userRole') || 'Guest';
  }

  // Optional: Set role for testing
  setUserRole(role: string) {
    localStorage.setItem('userRole', role);
  }
}
