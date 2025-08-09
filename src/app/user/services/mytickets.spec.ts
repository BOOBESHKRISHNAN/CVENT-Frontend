import { TestBed } from '@angular/core/testing';

import { Mytickets } from './mytickets';

describe('Mytickets', () => {
  let service: Mytickets;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mytickets);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
