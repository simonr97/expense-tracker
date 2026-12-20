import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { ExpensesService } from '../../expenses/expenses';
import { ChartCurrencyService } from '../chart-currency/chart-currency';
import { SelectedYearMonthService } from '../../shared/selected-year-month/selected-year-month';
import { DayTotal, groupByDay } from './expenses-by-day';
import { IconRenderer } from '../../shared/icon-renderer/icon-renderer';
import { AgCharts } from 'ag-charts-angular';
import {
  AgChartOptions,
  BarSeriesModule,
  ModuleRegistry,
  CategoryAxisModule,
  NumberAxisModule,
} from 'ag-charts-community';
import {
  formatAmount,
  formatShortAmount,
  formatShortCalendarDate,
} from '../../shared/field-formatter';

ModuleRegistry.registerModules([BarSeriesModule, CategoryAxisModule, NumberAxisModule]);

@Component({
  selector: 'app-daily-chart',
  imports: [AgCharts, IconRenderer],
  templateUrl: './daily-chart.html',
  styleUrl: './daily-chart.css',
})
export class DailyChart {
  private readonly expensesService = inject(ExpensesService);
  private readonly chartCurrencyService = inject(ChartCurrencyService);
  private readonly selectedYearMonthService = inject(SelectedYearMonthService);
  protected readonly loading = computed(() => {
    const resource = this.expensesService.getExpensesByYearMonth;
    return resource.isLoading() && !resource.hasValue();
  });

  protected readonly chartOptions = computed<AgChartOptions>(() => {
    const data = this.expensesByDay();
    const currency = this.chartCurrencyService.currency();
    const highestDay = this.highestDay();
    return {
      data: data,
      background: { visible: false },
      legend: { enabled: false },
      // The template shows its own card, like the donut.
      tooltip: { enabled: false },
      listeners: {
        activeChange: ({ datum }) => this.hoveredDay.set(datum && datum.total > 0 ? datum : null),
      },
      // Room for the amount over the highest bar, also when it is on the last day.
      padding: { top: 24, right: 40, bottom: 0, left: 0 },
      series: [
        {
          type: 'bar',
          xKey: 'day',
          yKey: 'total',
          // Px around the bar that respond too: next to a very high day, the others are only 1 or 2 px high.
          tooltip: { range: 6 },
          fill: 'var(--color-chart-bar)',
          itemStyler: ({ datum }) =>
            datum.total === highestDay?.total ? { fill: 'var(--color-chart-bar-strong)' } : {},
          label: {
            enabled: true,
            placement: 'outside-end',
            color: 'var(--color-text-primary)',
            fontWeight: 600,
            // Only the highest day; '' hides the rest.
            formatter: ({ datum }) =>
              datum.day === highestDay?.day ? formatAmount(datum.total, currency) : '',
            // Without this, AG Charts drops the amount when it touches an edge or another bar.
            collision: {
              alwaysShow: true,
              collideWith: { seriesArea: true, shapes: true, axisLabels: true },
            },
          },
        },
      ],
      axes: {
        x: {
          type: 'category',
          interval: { values: [1, 5, 10, 15, 20, 25, 30] },
          label: { color: 'var(--color-text-secondary)' },
          line: { stroke: 'var(--color-border-light)' },
        },
        y: {
          type: 'number',
          label: {
            color: 'var(--color-text-secondary)',
            // In the first days the amount over the bar would cover these labels.
            spacing: highestDay && highestDay.day <= 4 ? 44 : 11,
            formatter: ({ value }) => formatShortAmount(value, currency),
          },
          gridLine: { style: [{ stroke: 'var(--color-border-light)' }] },
        },
      },
    };
  });

  protected readonly expensesByDay = computed(() => {
    const expenses = this.expensesService.expensesOfMonth();
    const currency = this.chartCurrencyService.currency();
    const yearMonth = this.selectedYearMonthService.yearMonth();
    if (!yearMonth) return [];
    return groupByDay(expenses, currency, yearMonth);
  });

  // The first one if two days tie; undefined in a month without expenses.
  protected readonly highestDay = computed(() => {
    const days = this.expensesByDay();
    const highestTotal = Math.max(...days.map((day) => day.total));
    return days.find((day) => day.total === highestTotal && day.total > 0);
  });
  // Text for the screen reader: "Highest day: Nov 10, $ 45.000,00"
  protected readonly chartLabel = computed(() => {
    const highestDay = this.highestDay();
    return highestDay && `Highest day: ${this.formatDay(highestDay, ', ')}`;
  });

  // Day under the mouse. Cleared when the data changes, so the card never outlives its bar.
  protected readonly hoveredDay = linkedSignal<DayTotal[], DayTotal | null>({
    source: this.expensesByDay,
    computation: () => null,
  });
  // "Nov 12 · $ 8.300,00"
  protected readonly hoveredDayText = computed(() => {
    const hoveredDay = this.hoveredDay();
    return hoveredDay && this.formatDay(hoveredDay, ' · ');
  });
  // Mouse position inside the chart, in px: the card follows it. Null while the mouse is outside: the
  // keyboard can also activate a bar, and the card would have no place to go.
  protected readonly pointer = signal<{ x: number; y: number } | null>(null);

  protected movePointer(event: MouseEvent) {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.pointer.set({ x: event.clientX - box.left, y: event.clientY - box.top });
  }

  private formatDay({ day, total }: DayTotal, separator: string): string {
    const date = `${this.selectedYearMonthService.yearMonth()}-${String(day).padStart(2, '0')}`;
    return `${formatShortCalendarDate(date)}${separator}${formatAmount(total, this.chartCurrencyService.currency())}`;
  }
}
