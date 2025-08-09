import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Viewfeedbacksservice {
  private apiUrl = 'https://localhost:7254/api/Feedback';

  constructor(private http: HttpClient) {}

  getAllFeedbacks(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
