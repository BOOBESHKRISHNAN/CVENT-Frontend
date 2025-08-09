import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class Bookticket {
  constructor(private http: HttpClient) {}
 bookTicket(payload: any): Observable<any> {
  const token = localStorage.getItem('authToken');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

  return this.http.post('https://localhost:7254/api/Ticket/book', payload, { headers });

}
}
