import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganizerEdit } from './organizer-edit';

describe('OrganizerEdit', () => {
  let component: OrganizerEdit;
  let fixture: ComponentFixture<OrganizerEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganizerEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrganizerEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
