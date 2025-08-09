import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FeedbackService } from '../../services/feedback';
import { Feedback } from '../../models/Feedback';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feedbacks',
  standalone: true,
  imports: [RouterModule, FormsModule,CommonModule],
  templateUrl: './feedbacks.html',
  styleUrls: ['./feedbacks.css']
})
export class Feedbacks {
  comments = '';
  rating = 0;
  userId = 0;
  eventId = 0;
  ticketID = 0;
  ratingOptions: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  constructor(
    private feedbackService: FeedbackService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const storedId = localStorage.getItem('userId');
    this.userId = storedId ? Number(storedId) : 0;

    // Only eventId is taken from route now
    this.eventId = Number(this.route.snapshot.paramMap.get('eventId'));
  }

  submit() {
    if (!this.userId || !this.rating || !this.comments.trim() || !this.ticketID) {
      alert('Please fill in all fields before submitting.');
      return;
    }

    const feedback: Feedback = {
      EventId: this.eventId,
      TicketID: this.ticketID,
      UserId: this.userId,
      Rating: this.rating,
      Comments: this.comments
    };

    this.feedbackService.submitFeedback(feedback).subscribe({
      next: () => {
        alert('Feedback submitted successfully!');
        this.comments = '';
        this.rating = 0;
        this.ticketID = 0;
      },
      error: (err) => {
        console.error('Feedback submission error:', err);
        alert(err.error?.message || 'Failed to submit feedback.');
      }
    });
  }
}
