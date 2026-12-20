import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AuthService } from '../auth/auth';
import { SelectedYearMonthService } from '../shared/selected-year-month/selected-year-month';
import { ExpensesService } from './expenses';

describe('ExpensesService', () => {
  let service: ExpensesService;
  let http: HttpTestingController;
  let selectedYearMonthService: SelectedYearMonthService;

  const serverError = { status: 500, statusText: 'Server Error' };
  const range = { min: '2026-10-15T12:00:00Z', max: '2026-12-15T12:00:00Z' };

  // The resources send their request in an effect, and take the response in a microtask.
  const settle = async () => {
    TestBed.tick();
    await new Promise((resolve) => setTimeout(resolve));
  };
  const rangeRequest = () => http.expectOne((req) => req.url.endsWith('/expenses/date-range'));
  const expensesRequest = () => http.expectOne((req) => req.url.endsWith('/expenses/by-year-month'));

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { userId: signal('user-1') } },
      ],
    });
    service = TestBed.inject(ExpensesService);
    http = TestBed.inject(HttpTestingController);
    selectedYearMonthService = TestBed.inject(SelectedYearMonthService);
    await settle();
  });

  afterEach(() => http.verify());

  it('is loading from the date range until the expenses of the month arrive', async () => {
    expect(service.expensesLoading()).toBe(true);

    rangeRequest().flush(range);
    await settle();
    expect(service.expensesDateRange()).toEqual(range);

    selectedYearMonthService.yearMonth.set('2026-12');
    await settle();
    expect(service.expensesLoading()).toBe(true);

    expensesRequest().flush([]);
    await settle();
    expect(service.expensesLoading()).toBe(false);
    expect(service.expensesError()).toBeUndefined();
  });

  // A new account: the range arrives empty, there is no month and nothing else to wait for.
  it('stops loading when there are no expenses at all', async () => {
    rangeRequest().flush({ min: null, max: null });
    await settle();

    expect(service.expensesLoading()).toBe(false);
    expect(service.expensesError()).toBeUndefined();
  });

  it('reports a date range that fails, and requests it again', async () => {
    rangeRequest().flush(null, serverError);
    await settle();
    expect(service.expensesLoading()).toBe(false);
    expect(service.expensesError()).toBeTruthy();
    expect(service.expensesDateRange()).toBeUndefined();

    service.reloadExpenses();
    await settle();
    rangeRequest().flush(range);
    await settle();
    expect(service.expensesError()).toBeUndefined();
    expect(service.expensesDateRange()).toEqual(range);
  });

  it('requests only the expenses again when they are what failed', async () => {
    rangeRequest().flush(range);
    selectedYearMonthService.yearMonth.set('2026-12');
    await settle();
    expensesRequest().flush(null, serverError);
    await settle();
    expect(service.expensesError()).toBeTruthy();

    service.reloadExpenses();
    await settle();
    expensesRequest().flush([]);
    await settle();
    expect(service.expensesError()).toBeUndefined();
  });
});
