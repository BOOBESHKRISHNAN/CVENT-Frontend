import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Totaleventsbyorg {
  constructor() {}

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  decodeToken(): any {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = token.split('.')[1];
      const decodedPayload = atob(payload);
      return JSON.parse(decodedPayload);
    } catch (error) {
      console.error('Invalid token format', error);
      return null;
    }
  }

  getOrganizerId(): number {
    const decoded = this.decodeToken();
    return decoded?.user_id ? parseInt(decoded.user_id) : 0;
  }
}
