import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Rolecount {
  constructor(private http: HttpClient) {}
  
  getRoleCounts(): Observable<{ admins: number, organizers: number, registeredUsers: number }> {
    return this.http.get<{ admins: number, organizers: number, registeredUsers: number }>(
      'https://localhost:7254/api/User/role-counts'
    );
  }
}
