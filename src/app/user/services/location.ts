import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private apiUrl = 'https://localhost:7254/api/Location'; // Your actual endpoint

  constructor(private http: HttpClient) {}

  // 🌍 Fetch all location objects (with events)
  getLocations(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
