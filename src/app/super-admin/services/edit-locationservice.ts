import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LocationService  {
  private baseUrl = 'https://localhost:7254/api/Location';
 
  constructor(private http: HttpClient) {}
 
  getLocations(locationId?: number): Observable<Location[]> {
    const url = locationId ? `${this.baseUrl}/${locationId}` : this.baseUrl;
    return this.http.get<Location[]>(url);
  }
  
 
  updateLocation(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, data);
  }
    
}
 
 