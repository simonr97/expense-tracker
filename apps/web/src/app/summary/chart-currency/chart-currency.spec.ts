import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Expense } from '../../expenses/expenses.model';
import { ExpensesService } from '../../expenses/expenses';
import { SelectedYearMonthService } from '../../shared/selected-year-month/selected-year-month';
import { ChartCurrencyService } from './chart-currency';

// Only the field this service reads.
function expensesIn(...currencies: ('ARS' | 'USD')[]): Expense[] {
  return currencies.map((currency) => ({ currency }) as Expense);
}

describe('ChartCurrencyService', () => {
  let service: ChartCurrencyService;
  let selectedYearMonthService: SelectedYearMonthService;
  const expensesOfMonth = signal<Expense[]>([]);

  beforeEach(() => {
    expensesOfMonth.set(expensesIn('ARS', 'ARS', 'USD'));
    TestBed.configureTestingModule({
      providers: [{ provide: ExpensesService, useValue: { expensesOfMonth } }],
    });
    service = TestBed.inject(ChartCurrencyService);
    selectedYearMonthService = TestBed.inject(SelectedYearMonthService);
    selectedYearMonthService.yearMonth.set('2026-11');
  });

  it('starts with the currency that has more expenses', () => {
    expect(service.currency()).toBe('ARS');

    expensesOfMonth.set(expensesIn('ARS', 'USD', 'USD'));
    expect(service.currency()).toBe('USD');
  });

  it('keeps the choice when the expenses change', () => {
    service.chooseCurrency('USD');
    expensesOfMonth.set(expensesIn('ARS', 'ARS', 'ARS', 'USD'));

    expect(service.currency()).toBe('USD');
  });

  it('drops the choice when the month changes', () => {
    service.chooseCurrency('USD');
    expect(service.currency()).toBe('USD');

    selectedYearMonthService.yearMonth.set('2026-10');
    expect(service.currency()).toBe('ARS');
  });

  // The control is hidden then, so the choice can't be undone.
  it('ignores the choice while the month has a single currency', () => {
    service.chooseCurrency('USD');
    expensesOfMonth.set(expensesIn('ARS'));

    expect(service.hasBothCurrencies()).toBe(false);
    expect(service.currency()).toBe('ARS');
  });
});
