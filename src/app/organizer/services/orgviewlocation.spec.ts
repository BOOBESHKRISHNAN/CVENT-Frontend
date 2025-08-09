import { TestBed } from '@angular/core/testing';

import { Orgviewlocation } from './orgviewlocation';

describe('Orgviewlocation', () => {
  let service: Orgviewlocation;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Orgviewlocation);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
