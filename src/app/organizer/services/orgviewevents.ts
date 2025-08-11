import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Orgvieweventsservice {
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

deleteEventById(id: number): Observable<any> {
  const token = localStorage.getItem('authToken');
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
 
  return this.http.delete(`https://localhost:7254/api/Event/${id}`, { headers });
}
}
