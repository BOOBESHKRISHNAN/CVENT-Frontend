import { TestBed } from '@angular/core/testing';

import { Viewprofileservice } from './viewprofileservice';

describe('Viewprofileservice', () => {
  let service: Viewprofileservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Viewprofileservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
