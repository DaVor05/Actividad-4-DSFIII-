import { TestBed } from '@angular/core/testing';
import { Authcls } from './authcls';

describe('Authcls', () => {
  let service: Authcls;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Authcls);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
