import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrgEvent } from '../models/event.model';
// import { OrgEvent } from '../models/editevent.model';
// import { OrgEvent } from '../../models/event.model';
// import { OrgEvent } from '../../models/event';


@Injectable({
  providedIn: 'root'
})
export class EventService {
  private apiUrl = 'https://localhost:7254/api/Event';

  constructor(private http: HttpClient) {}


getAllEvents(): Observable<any[]> {
  const token = localStorage.getItem('authToken');

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.get<any>(this.apiUrl, { headers });
}

getEventById(id: number): Observable<OrgEvent> {
  const headers = this.getAuthHeaders();
  return this.http.get<OrgEvent>(`${this.apiUrl}/${id}`, { headers });
}

updateEvent(id: number, data: OrgEvent): Observable<OrgEvent> {
  const headers = this.getAuthHeaders();
  return this.http.put<OrgEvent>(`${this.apiUrl}/${id}`, data, { headers });
}

private getAuthHeaders(): HttpHeaders {
  const token = localStorage.getItem('authToken'); // or sessionStorage
  return new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
}

}