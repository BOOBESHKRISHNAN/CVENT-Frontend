import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Location } from '../models/viewlocation';


@Injectable({
  providedIn: 'root'
})
export class Orgviewlocationservice {
  private apiUrl = 'https://localhost:7254/api/Location';
 
  constructor(private http: HttpClient) {}

  getLocations(): Observable<Location[]> {
    const token = localStorage.getItem('authToken');
  
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    console.log('Auth token:', token);

    return this.http.get<Location[]>(this.apiUrl, { headers });
  }
}

export type { Location };
