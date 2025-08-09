import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrganizerModel } from '../models/organizer.model';



@Injectable({
  providedIn: 'root'
})
export class OrganizerService {
  private apiUrl = 'https://localhost:7254/api/User';

  constructor(private http: HttpClient) {}

  getOrganizerById(id: number): Observable<OrganizerModel> {
    return this.http.get<OrganizerModel>(`${this.apiUrl}/${id}`);
  }

  updateOrganizer(id: number, organizer: OrganizerModel): Observable<any> {
    const token = localStorage.getItem('authToken');
    
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.put(`${this.apiUrl}/${id}`, organizer,{ headers });
  }
}


