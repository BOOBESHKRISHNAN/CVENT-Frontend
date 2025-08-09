import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hostevent } from './hostevent';

describe('Hostevent', () => {
  let component: Hostevent;
  let fixture: ComponentFixture<Hostevent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hostevent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hostevent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
