import { Component, OnInit } from '@angular/core';
import { Viewfeedbacksservice } from '../../services/viewfeedbacks';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-feedbacks',
  imports: [CommonModule],
  templateUrl: './view-feedbacks.html',
  styleUrl: './view-feedbacks.css'
})
export class ViewFeedbacks {
  feedbacks: any[] = [];

  constructor(private feedbackService: Viewfeedbacksservice) {}

  ngOnInit(): void {
    this.feedbackService.getAllFeedbacks().subscribe({
      next: (data) => {
        this.feedbacks = data;
      },
      error: (err) => {
        console.error('Failed to load feedbacks:', err);
      }
    });
  }
}
