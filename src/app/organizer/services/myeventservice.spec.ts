import { TestBed } from '@angular/core/testing';

import { Myeventservice } from './myeventservice';

describe('Myeventservice', () => {
  let service: Myeventservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Myeventservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
