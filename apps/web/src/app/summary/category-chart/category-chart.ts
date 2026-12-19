import { Component, computed, inject, linkedSignal } from '@angular/core';
import { ExpensesService } from '../../expenses/expenses';
import { groupByCategory, limitCategories, mainCurrency } from './expenses-by-category';
import { formatAmount, formatPercentage } from '../../shared/field-formatter';
import { AgChartOptions, DonutSeriesModule, ModuleRegistry } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-angular';
import { CurrencyTotal } from '../summary.model';
import { IconRenderer } from '../../shared/icon-renderer/icon-renderer';

ModuleRegistry.registerModules([DonutSeriesModule]);

@Component({
  selector: 'app-category-chart',
  imports: [AgCharts, IconRenderer],
  templateUrl: './category-chart.html',
  styleUrl: './category-chart.css',
})
export class CategoryChart {
  private readonly expenseService = inject(ExpensesService);
  protected readonly formatAmount = formatAmount;
  protected readonly formatPercentage = formatPercentage;
  protected readonly currencies = ['ARS', 'USD'] as const;
  protected readonly grandTotal = computed(() =>
    this.expensesByCategory().reduce((sum, category) => sum + category.total, 0),
  );
  protected readonly currency = linkedSignal<CurrencyTotal['currency']>(() =>
    mainCurrency(this.expenseService.expensesOfMonth()),
  );
  protected readonly hasBothCurrencies = computed(() => {
    const expenses = this.expenseService.expensesOfMonth();
    return expenses.some((e) => e.currency === 'ARS') && expenses.some((e) => e.currency === 'USD');
  });
  protected readonly loading = computed(() => {
    const resource = this.expenseService.getExpensesByYearMonth;
    return resource.isLoading() && !resource.hasValue();
  });
  protected readonly expensesSource = this.expenseService.getExpensesByYearMonth;

  protected readonly chartOptions = computed<AgChartOptions>(() => {
    // Every category, not just the ones in the list: the hover tells the rest apart.
    const categories = this.expensesByCategory();
    return {
      data: categories,
      theme: {
        params: {
          tooltipBackgroundColor: 'var(--color-bg-surface)',
          tooltipTextColor: 'var(--color-text-primary)',
          tooltipBorder: { color: 'var(--color-border-medium)' },
        },
      },
      background: { visible: false },
      padding: { top: 0, right: 0, bottom: 0, left: 0 },
      legend: { enabled: false },
      series: [
        {
          type: 'donut',
          angleKey: 'total',
          innerRadiusRatio: 0.75,
          gap: 2,
          strokeWidth: 0,
          fills: categories.map((category) => category.color),
          // Only the name. Returned as an object, not a string: a string would be inserted as HTML.
          tooltip: { renderer: ({ datum }) => ({ title: datum.name, data: [] }) },
        },
      ],
    };
  });

  protected readonly expensesByCategory = computed(() =>
    groupByCategory(this.expenseService.expensesOfMonth(), this.currency()),
  );
  // What the list shows: up to 6 rows.
  protected readonly visibleCategories = computed(() => limitCategories(this.expensesByCategory()));

  reloadExpenses() {
    this.expensesSource.reload();
  }
}
