import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Event } from '../models/Event';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private apiUrl = 'https://localhost:7254/api/Event';

  constructor(private http: HttpClient) {}

//   getAllEvents(): Observable<any[]> {
//     return this.http.get<any[]>(this.apiUrl);
//   }
// }


getAllEvents(): Observable<any[]> {
  const token = localStorage.getItem('authToken');

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.get<any>(this.apiUrl, { headers });
}
}
