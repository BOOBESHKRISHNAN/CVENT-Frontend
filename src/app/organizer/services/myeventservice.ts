import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Myeventservice {
  private baseUrl = 'https://localhost:7254/api/Event';

  constructor(private http: HttpClient) {}

  getEventsByOrganizerId(organizerId: number): Observable<any[]> {
    const url = `${this.baseUrl}/organizer/${organizerId}/events`;
    return this.http.get<any[]>(url);
  }

  getTotalRevenueByOrganizer(organizerId: number): Observable<number> {
    const url = `${this.baseUrl}/organizer/${organizerId}/total-revenue`;
    return this.http.get<number>(url);
  }
}
