import { TestBed } from '@angular/core/testing';

import { Totaleventsbyorg } from './totaleventsbyorg';

describe('Totaleventsbyorg', () => {
  let service: Totaleventsbyorg;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Totaleventsbyorg);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
