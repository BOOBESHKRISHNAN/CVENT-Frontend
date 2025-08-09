import { TestBed } from '@angular/core/testing';

import { Hosteventservice } from './hosteventservice';

describe('Hosteventservice', () => {
  let service: Hosteventservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Hosteventservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
