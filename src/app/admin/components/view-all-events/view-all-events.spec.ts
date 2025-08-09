import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAllEvents } from './view-all-events';

describe('ViewAllEvents', () => {
  let component: ViewAllEvents;
  let fixture: ComponentFixture<ViewAllEvents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAllEvents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAllEvents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
