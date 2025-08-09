import { TestBed } from '@angular/core/testing';

import { Viewfeedbacks } from './viewfeedbacks';

describe('Viewfeedbacks', () => {
  let service: Viewfeedbacks;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Viewfeedbacks);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
