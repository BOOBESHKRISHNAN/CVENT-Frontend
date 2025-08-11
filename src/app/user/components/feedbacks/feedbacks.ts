// import { Component } from '@angular/core';
// import { ActivatedRoute, RouterModule } from '@angular/router';
// import { FeedbackService } from '../../services/feedback';
// import { Feedback } from '../../models/Feedback';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-feedbacks',
//   standalone: true,
//   imports: [RouterModule, FormsModule,CommonModule],
//   templateUrl: './feedbacks.html',
//   styleUrls: ['./feedbacks.css']
// })
// export class Feedbacks {
//   comments = '';
//   rating = 0;
//   userId = 0;
//   eventId = 0;
//   ticketID = 0;
//   ratingOptions: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

//   constructor(
//     private feedbackService: FeedbackService,
//     private route: ActivatedRoute
//   ) {}

//   ngOnInit(): void {
//     const storedId = localStorage.getItem('userId');
//     this.userId = storedId ? Number(storedId) : 0;


//     this.eventId = Number(this.route.snapshot.paramMap.get('eventId'));
//   }

//   submit() {
//     if (!this.userId || !this.rating || !this.comments.trim() || !this.ticketID) {
//       alert('Please fill in all fields before submitting.');
//       return;
//     }

//     const feedback: Feedback = {
//       EventId: this.eventId,
//       TicketID: this.ticketID,
//       UserId: this.userId,
//       Rating: this.rating,
//       Comments: this.comments
//     };

//     this.feedbackService.submitFeedback(feedback).subscribe({
//       next: () => {
//         alert('Feedback submitted successfully!');
//         this.comments = '';
//         this.rating = 0;
//         this.ticketID = 0;
//       },
//       error: (err) => {
//         console.error('Feedback submission error:', err);
//         alert(err.error?.message || 'Failed to submit feedback.');
//       }
//     });
//   }
// }

import { Component,} from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FeedbackService } from '../../services/feedback'; 
// import { FeedbackCreateDTO } from '../../models/Feedback'; 
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Feedback } from '../../models/Feedback';
// import { Feedback } from '../../models/Feedback';
 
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
  ticketID = 0;
  ratingOptions: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  isSubmitting = false;
  message = '';
  isError = false;
 
  // constructor(
  //   private feedbackService: FeedbackService
  // ) {
  //   const storedId = localStorage.getItem('userId');
  //   this.userId = storedId ? Number(storedId) : 0;
  // }

  constructor(
    private feedbackService: FeedbackService,private route: ActivatedRoute
  ) {
    const storedId = localStorage.getItem('userId');
    this.userId = storedId ? Number(storedId) : 0;
    this.route.queryParams.subscribe(params => {
      this.ticketID = Number(params['ticketID']) || 0;
    });
  }
 
  submit(): void {
    this.isSubmitting = true;
    this.isError = false;
    this.message = '';
 
    // Validate only the required fields: ticketID, rating, and comments
    if (this.userId === 0 || this.ticketID === 0 || this.rating === 0 || !this.comments.trim()) {
      this.isSubmitting = false;
      this.isError = true;
      this.message = 'Please fill in all required fields before submitting.';
      return;
    }
 
    const feedback: Feedback = {
      // EventId is set to 0 as it's not provided by the user
     // EventId: 0,
      TicketID: this.ticketID,
      UserId: this.userId,
      Rating: this.rating,
      Comments: this.comments.trim()
    };
   
    this.feedbackService.submitFeedback(feedback).subscribe({
      next: (response) => {
        this.message = response.message || 'Feedback submitted successfully!';
        this.isError = false;
       
        this.comments = '';
        this.rating = 0;
        this.ticketID = 0;
        this.isSubmitting = false;
      },
      error: (err) => {
        console.error('Feedback submission error:', err);
        this.isError = true;
        this.message = err.error?.message || err.error?.Message || 'Failed to submit feedback.';
        this.isSubmitting = false;
      }
    });
  }
}