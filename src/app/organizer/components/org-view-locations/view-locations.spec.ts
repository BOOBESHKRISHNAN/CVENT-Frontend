import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrgViewLocations } from './view-locations';

describe('OrgViewLocations', () => {
  let component: OrgViewLocations;
  let fixture: ComponentFixture<OrgViewLocations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrgViewLocations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrgViewLocations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
