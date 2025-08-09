import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganizerUpdate } from './organizer-update';

describe('OrganizerUpdate', () => {
  let component: OrganizerUpdate;
  let fixture: ComponentFixture<OrganizerUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganizerUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrganizerUpdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
