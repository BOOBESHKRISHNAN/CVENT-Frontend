import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common'; 
 

interface EventWithLocationsDTO {
  name?: string; 
}
 
interface Event {
  id: number;
  title: string;
  description?: string;
  startDate: string; 
  endDate: string;   
  locationId: number;
  ticketPrice: number;
  organizerName: string;
  location: EventWithLocationsDTO; 
 
}
 
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class HomeComponent implements OnInit {
  events: Event[] = [];
  isLoading: boolean = true;
  errorMessage: string | null = null;
  CardImage = './assets/EventCard.jpg';
 
  constructor(private router: Router, private http: HttpClient) {}
 
  ngOnInit(): void {
    this.fetchEvents();
  }
 
  fetchEvents(): void {
    this.isLoading = true;
    this.errorMessage = null;
 
    const eventsUrl = 'https://localhost:7254/api/Event/public';
 
    this.http.get<Event[]>(eventsUrl).subscribe({
      next: (data) => {
        this.events = data;
        this.isLoading = false;
        console.log('Upcoming events fetched successfully:', this.events);
      },
      error: (err) => {
        console.error('Failed to fetch events:', err);
        this.errorMessage = 'Failed to load upcoming events. Please try again later.';
        this.isLoading = false;
        if (err.status === 404) {
          this.errorMessage = 'No public events endpoint found or events data is missing.';
        } else if (err.status >= 400 && err.status < 500) {
          this.errorMessage = `Client error: ${err.statusText || 'Bad Request'}. Please check your request.`;
        } else if (err.status >= 500) {
          this.errorMessage = `Server error: ${err.statusText || 'Internal Server Error'}. The backend might be down.`;
        }
      },
    });
  }
 
  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }
 
  navigateToRegister(): void {
    this.router.navigate(['/register']);
  }
 

  onViewDetailsClick(): void {
    this.router.navigate(['/login']);
  }
 
  formatDate(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  }
}
 
 