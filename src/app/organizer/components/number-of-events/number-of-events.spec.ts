import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberOfEvents } from './number-of-events';

describe('NumberOfEvents', () => {
  let component: NumberOfEvents;
  let fixture: ComponentFixture<NumberOfEvents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumberOfEvents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NumberOfEvents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
