import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FeedbackService } from '../../services/feedback';
import { CommonModule } from '@angular/common';

 
@Component({
  selector: 'app-view-feedback',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-feedback.html',
  styleUrls: ['./view-feedback.css'] // ✅ Corrected from styleUrl
})
export class ViewFeedback implements OnInit {
  ticketID: number = 0;
  feedback: any = null;
  message = '';
  isError = false;
  isLoading = true;
 
  constructor(
    private route: ActivatedRoute,
    private feedbackService: FeedbackService
  ) {}
 
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const id = params['ticketID'];
      this.ticketID = id ? Number(id) : 0;
 
      if (this.ticketID) {
        this.loadFeedback();
      } else {
        this.isLoading = false;
        this.message = 'Invalid Ticket ID';
        this.isError = true;
      }
    });
  }
 
  loadFeedback(): void {
    this.feedbackService.getFeedbackByTicket(this.ticketID).subscribe({
      next: (data) => {
        this.isLoading = false;
        if (data && Object.keys(data).length > 0) {
          this.feedback = data;
        } else {
          this.message = 'No feedback found for this ticket.';
          this.isError = true;
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.message = err.error?.message || 'Failed to load feedback.';
        this.isError = true;
      }
    });
   
  }
 
 
}
 