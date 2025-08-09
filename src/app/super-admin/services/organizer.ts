import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrganizerModel } from '../models/organizer.model';


 
@Injectable({
  providedIn: 'root'
})
export class OrganizerService {
  private apiUrl = 'https://localhost:7254/api/User/organizers';
 
  constructor(private http: HttpClient) {}
 
  getOrganizers(): Observable<OrganizerModel[]> {
   
     const token = localStorage.getItem('authToken'); // Make sure this is set during login
   
        const headers = new HttpHeaders({
          Authorization: `Bearer ${token}`
        });
   
        return this.http.get<any[]>(this.apiUrl, { headers });
      }
}
 
 
 