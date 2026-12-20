import { computed, inject, linkedSignal, Service } from '@angular/core';
import { ExpensesService } from '../../expenses/expenses';
import { SelectedYearMonthService } from '../../shared/selected-year-month/selected-year-month';
import { mainCurrency } from '../category-chart/expenses-by-category';
import { CurrencyTotal } from '../summary.model';

type Currency = CurrencyTotal['currency'];

// Currency shown by the Overview charts. One choice for both, made in CurrencyToggle.
@Service()
export class ChartCurrencyService {
  private readonly expensesService = inject(ExpensesService);
  private readonly selectedYearMonthService = inject(SelectedYearMonthService);

  // What the user picked. Cleared when the month changes, not when the expenses do: saving or deleting one reloads
  // the list and must not undo the choice.
  private readonly userChoice = linkedSignal<string | undefined, Currency | undefined>({
    source: this.selectedYearMonthService.yearMonth,
    computation: () => undefined,
  });

  readonly hasBothCurrencies = computed(() => {
    const expenses = this.expensesService.expensesOfMonth();
    return expenses.some((e) => e.currency === 'ARS') && expenses.some((e) => e.currency === 'USD');
  });

  // The choice only counts while the month has both currencies; otherwise the control is hidden.
  readonly currency = computed<Currency>(() => {
    const choice = this.hasBothCurrencies() ? this.userChoice() : undefined;
    return choice ?? mainCurrency(this.expensesService.expensesOfMonth());
  });

  chooseCurrency(currency: Currency) {
    this.userChoice.set(currency);
  }
}
