import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Feedback } from '../models/Feedback';
 
@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private apiUrl = 'https://localhost:7254/api/Feedback';
 
  constructor(private http: HttpClient) {}
 
  submitFeedback(feedback: Feedback): Observable<any> {
    const token = localStorage.getItem('authToken'); // Ensure this is set during login
 
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    });
 
    return this.http.post(this.apiUrl, feedback, { headers });
  }
   getFeedbackByTicket(ticketID: number): Observable<any> {
    // Retrieve token from localStorage (or sessionStorage, depending on your app)
    const token = localStorage.getItem('authToken'); // Replace 'authToken' with your actual key
 
    // Set up headers with Authorization
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
 
    // Make the GET request with headers
    return this.http.get<any>(
      `https://localhost:7254/api/Feedback/ticket/${ticketID}`,
      { headers }
    );
   
}
 
}
 
 