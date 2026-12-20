import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { ExpensesService } from '../../expenses/expenses';
import { CategoryTotal, groupByCategory, limitCategories } from './expenses-by-category';
import { formatAmount, formatPercentage } from '../../shared/field-formatter';
import { AgChartOptions, DonutSeriesModule, ModuleRegistry } from 'ag-charts-community';
import { AgCharts } from 'ag-charts-angular';
import { ChartCurrencyService } from '../chart-currency/chart-currency';
import { IconRenderer } from '../../shared/icon-renderer/icon-renderer';
import { CategoryBadge } from '../../categories/category-badge/category-badge';

ModuleRegistry.registerModules([DonutSeriesModule]);

@Component({
  selector: 'app-category-chart',
  imports: [AgCharts, IconRenderer, CategoryBadge],
  templateUrl: './category-chart.html',
  styleUrl: './category-chart.css',
})
export class CategoryChart {
  private readonly expensesService = inject(ExpensesService);
  private readonly chartCurrencyService = inject(ChartCurrencyService);
  protected readonly formatAmount = formatAmount;
  protected readonly formatPercentage = formatPercentage;
  protected readonly grandTotal = computed(() =>
    this.expensesByCategory().reduce((sum, category) => sum + category.total, 0),
  );
  protected readonly currency = this.chartCurrencyService.currency;
  protected readonly loading = computed(() => {
    const resource = this.expensesService.getExpensesByYearMonth;
    return resource.isLoading() && !resource.hasValue();
  });

  protected readonly chartOptions = computed<AgChartOptions>(() => {
    // Every category, not just the ones in the list: the hover tells the rest apart.
    const categories = this.expensesByCategory();
    return {
      data: categories,
      background: { visible: false },
      // Room for the highlight border, drawn outside the ring: with 0 the canvas edge cuts it flat. The template
      // makes the chart that much bigger (-inset-1), so the ring keeps its size.
      padding: { top: 4, right: 4, bottom: 4, left: 4 },
      legend: { enabled: false },
      // The chart's own tooltip can't render Angular components: the template shows a CategoryBadge instead.
      tooltip: { enabled: false },
      listeners: { activeChange: ({ datum }) => this.hoveredCategory.set(datum ?? null) },
      series: [
        {
          type: 'donut',
          angleKey: 'total',
          innerRadiusRatio: 0.75,
          gap: 2,
          strokeWidth: 0,
          fills: categories.map((category) => category.color),
        },
      ],
    };
  });

  protected readonly expensesByCategory = computed(() =>
    groupByCategory(this.expensesService.expensesOfMonth(), this.currency()),
  );
  // What the list shows: up to 6 rows.
  protected readonly visibleCategories = computed(() => limitCategories(this.expensesByCategory()));

  // Category under the mouse. Cleared when the data changes, so a badge never outlives its segment.
  protected readonly hoveredCategory = linkedSignal<CategoryTotal[], CategoryTotal | null>({
    source: this.expensesByCategory,
    computation: () => null,
  });
  // Mouse position inside the donut, in px: the badge follows it. Null while the mouse is outside: the
  // keyboard can also activate a segment, and the badge would have no place to go.
  protected readonly pointer = signal<{ x: number; y: number } | null>(null);

  protected movePointer(event: MouseEvent) {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.pointer.set({ x: event.clientX - box.left, y: event.clientY - box.top });
  }
}
