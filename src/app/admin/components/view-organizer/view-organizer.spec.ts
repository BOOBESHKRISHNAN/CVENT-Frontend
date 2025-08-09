import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewOrganizer } from './view-organizer';

describe('ViewOrganizer', () => {
  let component: ViewOrganizer;
  let fixture: ComponentFixture<ViewOrganizer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewOrganizer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewOrganizer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
