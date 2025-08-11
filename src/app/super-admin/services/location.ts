import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Location } from '../models/location.model';
 
@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private apiUrl = 'https://localhost:7254/api/Location';
 
  constructor(private http: HttpClient) {}

  getLocations(): Observable<Location[]> {
    const token = localStorage.getItem('authToken');
  
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  
    return this.http.get<Location[]>(this.apiUrl, { headers });
  }
  

  addLocation(data: any): Observable<any> {
  const token = localStorage.getItem('authToken'); // Ensure this is set after login

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.post<any>(this.apiUrl, data, { headers });
}

getLocationById(id: number): Observable<Location> {
  const headers = this.getAuthHeaders();
  return this.http.get<Location>(`${this.apiUrl}/${id}`, { headers });
}

updateLocation(id: number, data: Location): Observable<Location> {
  const headers = this.getAuthHeaders();
  return this.http.put<Location>(`${this.apiUrl}/${id}`, data, { headers });
}

deleteLocation(id: number): Observable<any> {
  const token = localStorage.getItem('authToken');
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
 
  return this.http.delete(`https://localhost:7254/api/Location/${id}`, { headers });
}

private getAuthHeaders(): HttpHeaders {
  const token = localStorage.getItem('authToken'); // or sessionStorage
  return new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
}
}

export type { Location };



