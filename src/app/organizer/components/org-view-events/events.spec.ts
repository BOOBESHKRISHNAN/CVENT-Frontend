import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrgViewEvents } from './events';

describe('Events', () => {
  let component: OrgViewEvents;
  let fixture: ComponentFixture<OrgViewEvents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrgViewEvents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrgViewEvents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
