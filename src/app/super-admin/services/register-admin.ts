import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegisterpocService {
  private apiUrl = 'https://localhost:7254/api/User/register-Admin-by-SuperAdmin';

  constructor(private http: HttpClient) {}

  registerAdmin(data: any): Observable<any> {
    const token = localStorage.getItem('authToken'); // Ensure this is set after login

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    // return this.http.post<any>(this.apiUrl, data, { headers });
    return this.http.post(this.apiUrl, data, {
      headers,
      responseType: 'text'
    });
  }
}

 
 