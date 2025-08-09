import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Ticket } from '../models/Ticket';

@Injectable({
  providedIn: 'root'
})
export class MyticketService {
  private apiUrl = 'https://localhost:7254/api/Ticket/my-tickets'; // 🔁 Replace with your actual endpoint

  constructor(private http: HttpClient) {}

  getUserTickets(userId: string): Observable<Ticket[]> {
    const token = localStorage.getItem('authToken');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<Ticket[]>(`${this.apiUrl}?userId=${userId}`, { headers });
  }
  
}
