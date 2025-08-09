// import { Injectable } from '@angular/core';
// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { EditEventDTO } from '../models/event.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class EditEventService {
//   private baseUrl = 'https://localhost:7254/api/Event';

//   constructor(private http: HttpClient) {}

  
//   getAllEvents(EventId?: number): Observable<EditEventDTO[]> {
//     // return this.http.get<EditEventDTO[]>(`${this.baseUrl}`);
//     const token = localStorage.getItem('authToken');
//     const url = EventId ? `${this.baseUrl}/${EventId}` : this.baseUrl;
//     return this.http.get<EditEventDTO[]>(url);
//   }
   
//   updateLocation(id: number, data: any): Observable<any> {
//     return this.http.put<any>(`${this.baseUrl}/${id}`, data);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppEvent } from '../models/event.model';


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

getEventById(id: number): Observable<AppEvent> {
  const headers = this.getAuthHeaders();
  return this.http.get<AppEvent>(`${this.apiUrl}/${id}`, { headers });
}

updateEvent(id: number, data: AppEvent): Observable<AppEvent> {
  const headers = this.getAuthHeaders();
  return this.http.put<AppEvent>(`${this.apiUrl}/${id}`, data, { headers });
}

private getAuthHeaders(): HttpHeaders {
  const token = localStorage.getItem('authToken'); // or sessionStorage
  return new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
}

}