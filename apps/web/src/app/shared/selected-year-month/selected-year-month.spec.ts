import { TestBed } from '@angular/core/testing';

import { SelectedYearMonthService } from './selected-year-month';

describe('SelectedYearMonthService', () => {
  let service: SelectedYearMonthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SelectedYearMonthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
