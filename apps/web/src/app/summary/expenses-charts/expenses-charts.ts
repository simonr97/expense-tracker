import { Component, inject } from '@angular/core';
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
  protected readonly loading = this.expensesService.expensesLoading;
  protected readonly error = this.expensesService.expensesError;

  protected reloadExpenses() {
    this.expensesService.reloadExpenses();
  }
}
