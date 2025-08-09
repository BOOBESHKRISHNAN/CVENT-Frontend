import { TestBed } from '@angular/core/testing';

import { Bookticket } from './bookticket';

describe('Bookticket', () => {
  let service: Bookticket;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bookticket);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
