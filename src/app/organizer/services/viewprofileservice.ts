import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { orgviewprofile } from '../models/orgviewprofile';
@Injectable({
  providedIn: 'root'
})
export class Viewprofileservice {
  private apiUrl = 'https://localhost:7254/api/User';

  constructor(private http: HttpClient) {}

  getUserById(id: number): Observable<orgviewprofile> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<orgviewprofile>(`${this.apiUrl}/${id}`, { headers });
  }
}
