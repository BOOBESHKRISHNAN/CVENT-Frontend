import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewLocations } from './view-locations';

describe('ViewLocations', () => {
  let component: ViewLocations;
  let fixture: ComponentFixture<ViewLocations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewLocations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewLocations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
