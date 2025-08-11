
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppEvent } from '../models/event.model';


@Injectable({
  providedIn: 'root'
})
export class EditEventService {
  private apiUrl = 'https://localhost:7254/api/Event';

  constructor(private http: HttpClient) {}


getAllEvents(): Observable<any[]> {
  const token = localStorage.getItem('authToken');

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.get<any[]>(this.apiUrl, { headers });
}

getEventById(id: number): Observable<AppEvent> {
  const headers = this.getAuthHeaders();
  return this.http.get<AppEvent>(`${this.apiUrl}/${id}`, { headers });
}

updateEvent(id: number, data: AppEvent): Observable<AppEvent> {
  const headers = this.getAuthHeaders();
  return this.http.put<AppEvent>(`${this.apiUrl}/${id}`, data, { headers });
}
deleteEventById(id: number): Observable<any> {
  const token = localStorage.getItem('authToken');
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  return this.http.delete(`https://localhost:7254/api/Event/${id}`, { headers });
}



private getAuthHeaders(): HttpHeaders {
  const token = localStorage.getItem('authToken'); // or sessionStorage
  return new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
}



}