import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class Registerorganizerservice {
  private apiUrl = 'https://localhost:7254/api/User/register-Organizer-by-SuperAdmin';
 
  constructor(private http: HttpClient) {}

  registerOrganizer(data: any): Observable<any> {
    const token = localStorage.getItem('authToken'); 

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.post(this.apiUrl, data, {
      headers,
      responseType: 'text'
    });
  }
}

 
 
 
 