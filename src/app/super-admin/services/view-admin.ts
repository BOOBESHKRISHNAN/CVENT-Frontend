import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AdminModel } from '../models/admin.model';


@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://localhost:7254/api/User/admins';

  constructor(private http: HttpClient) {}

  getAdmins(): Observable<AdminModel[]> {
    const token = localStorage.getItem('authToken'); // Make sure this is set during login

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<AdminModel[]>(this.apiUrl, { headers });
    
  }
}

 
 