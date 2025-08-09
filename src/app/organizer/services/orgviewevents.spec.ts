import { TestBed } from '@angular/core/testing';

import { Orgviewevents } from './orgviewevents';

describe('Orgviewevents', () => {
  let service: Orgviewevents;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Orgviewevents);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
