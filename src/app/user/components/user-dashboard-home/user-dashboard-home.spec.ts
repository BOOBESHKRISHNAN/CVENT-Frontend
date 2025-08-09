import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDashboardHome } from './user-dashboard-home';

describe('UserDashboardHome', () => {
  let component: UserDashboardHome;
  let fixture: ComponentFixture<UserDashboardHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDashboardHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDashboardHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
