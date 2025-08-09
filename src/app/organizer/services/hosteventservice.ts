import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import {Event} from '../models/createevent';

@Injectable({
  providedIn: 'root'
})
export class Hosteventservice {
  private apiUrl = 'https://localhost:7254/api/Event';

  constructor(private http: HttpClient) {}

  createEvent(event: Event): Observable<Event> {
    const token = localStorage.getItem('authToken');

    const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
    });
    return this.http.post<Event>(this.apiUrl, event,  { headers });
  }
}
