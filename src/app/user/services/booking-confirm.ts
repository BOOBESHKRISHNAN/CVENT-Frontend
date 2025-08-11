import { HttpHeaders,HttpClient  } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class BookingConfirm {
  private bookingData: any = null;
  constructor(private http: HttpClient) {} 

  setBooking(data: any): void {
    this.bookingData = data;
    localStorage.setItem('bookingData', JSON.stringify(data));
  }

  getBooking(): any {
    if (!this.bookingData) {
      const stored = localStorage.getItem('bookingData');
      this.bookingData = stored ? JSON.parse(stored) : null;
    }
    return this.bookingData;
  }

  clearBooking(): void {
    this.bookingData = null;
    localStorage.removeItem('bookingData');
  }
// export class BookingConfirm {
//   private bookingData: any = null;
//   constructor(private http: HttpClient) {} 

//   setBooking(data: any): void {
//     this.bookingData = data;
//   }

//   getBooking(): any {
//     return this.bookingData;
//   }

//   clearBooking(): void {
//     this.bookingData = null;
//   }

  cancelTicket(ticketID: number): Observable<any> {
    const token = localStorage.getItem('authToken'); // Optional: if using auth
    const headers = token
      ? new HttpHeaders().set('Authorization', `Bearer ${token}`)
      : new HttpHeaders();

    return this.http.put(`https://localhost:7254/api/Ticket/cancel/${ticketID}`, {},{ headers ,responseType: 'text'});
  }
  makePayment(ticketId: number): Observable<any> {
  const token = localStorage.getItem('authToken');
  const headers = token
    ? new HttpHeaders().set('Authorization', `Bearer ${token}`)
    : new HttpHeaders();

  return this.http.post(
    `https://localhost:7254/api/Payment/ticket/${ticketId}`,{},{ headers, responseType: 'text'});
  
}
}
