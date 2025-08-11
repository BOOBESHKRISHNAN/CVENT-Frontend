import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EventDTO } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  deleteEventById(id: number) {
    throw new Error('Method not implemented.');
  }
  deleteEvent(id: number) {
    throw new Error('Method not implemented.');
  }
  updateEvent(eventId: number, payload: any) {
    throw new Error('Method not implemented.');
  }
  getEventById(eventId: number) {
    throw new Error('Method not implemented.');
  }
  private apiUrl = 'https://localhost:7254/api/Event/public';

  constructor(private http: HttpClient) {}

  getAllEvents(): Observable<EventDTO[]> {
    const token = localStorage.getItem('authToken');
    return this.http.get<EventDTO[]>(this.apiUrl);
  }
  
}
