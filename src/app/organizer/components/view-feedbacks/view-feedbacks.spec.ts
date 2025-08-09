import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewFeedbacks } from './view-feedbacks';

describe('ViewFeedbacks', () => {
  let component: ViewFeedbacks;
  let fixture: ComponentFixture<ViewFeedbacks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewFeedbacks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewFeedbacks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
