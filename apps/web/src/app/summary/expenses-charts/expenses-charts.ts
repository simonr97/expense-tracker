import { Component, computed, inject } from '@angular/core';
import { ExpensesService } from '../../expenses/expenses';
import { IconRenderer } from '../../shared/icon-renderer/icon-renderer';
import { CategoryChart } from '../category-chart/category-chart';
import { CurrencyToggle } from '../currency-toggle/currency-toggle';
import { DailyChart } from '../daily-chart/daily-chart';

@Component({
  selector: 'app-expenses-charts',
  imports: [DailyChart, CategoryChart, CurrencyToggle, IconRenderer],
  templateUrl: './expenses-charts.html',
  styleUrl: './expenses-charts.css',
})
export class ExpensesCharts {
  private readonly expensesService = inject(ExpensesService);
  protected readonly expensesByYearMonth = this.expensesService.getExpensesByYearMonth;
  protected readonly loading = computed(
    () => this.expensesByYearMonth.isLoading() && !this.expensesByYearMonth.hasValue(),
  );

  reloadExpenses() {
    this.expensesByYearMonth.reload();
  }
}
