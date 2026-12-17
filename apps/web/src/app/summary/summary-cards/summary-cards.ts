import { Component, computed, inject } from '@angular/core';
import { SummaryService } from '../summary';
import { CurrencyTotal, CurrentPreviousTotal } from '../summary.model';
import { formatAmount } from '../../shared/field-formatter';
import { IconRenderer } from '../../shared/icon-renderer/icon-renderer';
import { SelectedYearMonth } from '../../shared/selected-year-month/selected-year-month';
import {
  colorCalculationBackground,
  colorCalculationForeground,
} from '../../shared/color-calculation';

type Currency = CurrencyTotal['currency'];
type Trend = 'up' | 'down' | 'flat';

// Whether the change is good news: the color of the arrow.
type Tone = 'good' | 'bad' | 'neutral';

interface Comparison {
  text: string;
  // Direction of the value: the arrow points up or down.
  trend: Trend;
  tone: Tone;
  // Net only: last month's value ("was -US$ 60,00"), so the difference can be checked at a glance.
  previous?: string;
}

interface SummaryLine {
  currency: Currency;
  amount: string;
  // Missing when last month has nothing to compare against.
  comparison?: Comparison;
  negative?: boolean;
}

// Footer arrows (decided 2026-12-15). The direction follows the value (up = it grew); the color says if that
// is good: income and net growing is green, expenses growing is red. The arrow is decorative: the "+" / "-"
// of the text carries the meaning.
const trendIcons: Record<Trend, string> = {
  up: 'arrow-up',
  down: 'arrow-down',
  flat: 'equal',
};

const toneColors: Record<Tone, string> = {
  good: 'text-success',
  bad: 'text-danger',
  neutral: 'text-text-tertiary',
};

// higherIsBetter: true for income and net, false for expenses.
function toComparison(text: string, change: number, higherIsBetter: boolean): Comparison {
  const trend = trendOf(change);
  if (trend === 'flat') return { text, trend, tone: 'neutral' };
  const grew = trend === 'up';
  return { text, trend, tone: grew === higherIsBetter ? 'good' : 'bad' };
}

// 0.12 -> "+12%", -0.08 -> "-8%", 0 -> "0%". Created once, like the amount formatters.
const percentFormatter = new Intl.NumberFormat('en', {
  style: 'percent',
  signDisplay: 'exceptZero',
  maximumFractionDigits: 0,
});

// "2026-12" -> "Nov 2026" (the month before). UTC on both sides, so the time zone never moves the month.
const monthLabelFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function trendOf(value: number): Trend {
  if (value > 0) return 'up';
  if (value < 0) return 'down';
  return 'flat';
}

// One line per currency of this month. The comparison only when last month has that currency
// with a total above 0 (no division by zero; decided 2026-12-14).
// Past ±100% the % is unreadable ("+2,400%" after a month with almost nothing): the comparison becomes the
// difference in money, like the net (critique F4, 2026-12-17). Only rises get there: a drop stops at -100%.
function toLines(
  current: CurrencyTotal[],
  previous: CurrencyTotal[],
  higherIsBetter: boolean,
): SummaryLine[] {
  return current.map(({ currency, total }) => {
    const amount = formatAmount(total, currency);
    const previousTotal = previous.find((p) => p.currency === currency)?.total;
    if (!previousTotal) return { currency, amount };

    // The trend follows the rounded %, so "0%" never gets an arrow up or down.
    const ratio = Math.round(((total - previousTotal) / previousTotal) * 100) / 100;
    const comparison =
      Math.abs(ratio) > 1
        ? toComparison(formatDifference(total - previousTotal, currency), ratio, higherIsBetter)
        : toComparison(percentFormatter.format(ratio), ratio, higherIsBetter);
    return { currency, amount, comparison };
  });
}

// Net (income − expenses) per currency of one period, as numbers. Only currencies with movements in the
// period appear; when a currency has movements on one side only, the other side counts as 0.
function netByCurrency(incomes: CurrencyTotal[], expenses: CurrencyTotal[]): Map<Currency, number> {
  const currencies = new Set([
    ...incomes.map((i) => i.currency),
    ...expenses.map((e) => e.currency),
  ]);

  return new Map(
    [...currencies].map((currency): [Currency, number] => {
      const income = incomes.find((i) => i.currency === currency)?.total ?? 0;
      const expense = expenses.find((e) => e.currency === currency)?.total ?? 0;
      return [currency, income - expense];
    }),
  );
}

// A difference keeps its sign: "+$ 150.000,00", "-US$ 20,00", "$ 0,00".
function formatDifference(amount: number, currency: Currency): string {
  const formatted = formatAmount(amount, currency);
  return amount > 0 ? `+${formatted}` : formatted;
}

// One line per currency with movements this month. The net can be negative or 0, so a % against last
// month would mislead (from -100 to +50 gives -150%): the comparison is the difference in money
// (decided 2026-12-15). No comparison when last month had no movements in that currency.
function toNetLines(incomes: CurrentPreviousTotal, expenses: CurrentPreviousTotal): SummaryLine[] {
  const currentNet = netByCurrency(incomes.current, expenses.current);
  const previousNet = netByCurrency(incomes.previous, expenses.previous);

  return [...currentNet].map(([currency, net]) => {
    // A net of 0 last month is a valid comparison, so check for undefined, not for a falsy value.
    const previous = previousNet.get(currency);
    if (previous === undefined) return { currency, amount: formatAmount(net, currency), negative: net < 0 };

    const difference = net - previous;
    return {
      currency,
      amount: formatAmount(net, currency),
      // "was …" too: a net of US$ 0 next to "+US$ 60" looked wrong without the -US$ 60 it came from.
      comparison: {
        ...toComparison(formatDifference(difference, currency), difference, true),
        previous: formatAmount(previous, currency),
      },
      negative: net < 0,
    };
  });
}

@Component({
  selector: 'app-summary-cards',
  imports: [IconRenderer],
  templateUrl: './summary-cards.html',
  styleUrl: './summary-cards.css',
})
export class SummaryCards {
  private readonly summaryService = inject(SummaryService);
  private readonly selectedYearMonthService = inject(SelectedYearMonth);

  protected readonly trendIcons = trendIcons;
  protected readonly toneColors = toneColors;

  summary = this.summaryService.summary;
  getSummary = this.summaryService.getSummary;

  readonly incomeLines = computed(() => {
    const summary = this.summary();
    return summary ? toLines(summary.incomes.current, summary.incomes.previous, true) : [];
  });

  readonly expenseLines = computed(() => {
    const summary = this.summary();
    return summary ? toLines(summary.expenses.current, summary.expenses.previous, false) : [];
  });

  readonly netLines = computed(() => {
    const summary = this.summary();
    return summary ? toNetLines(summary.incomes, summary.expenses) : [];
  });

  // "Nov 2026" in the band footer ("Changes vs. …"): the month before the selected one.
  readonly previousMonthLabel = computed(() => {
    const yearMonth = this.selectedYearMonthService.yearMonth();
    if (!yearMonth) return undefined;
    const [year, month] = yearMonth.split('-').map(Number);
    // month - 2: month is 1-based and we want the one before; -1 rolls back to December of the year before.
    return monthLabelFormatter.format(new Date(Date.UTC(year, month - 2, 1)));
  });

  // Pill colors of the most used category, same mix as CategoryBadge.
  readonly categoryColors = computed(() => {
    const color = this.summary()?.mostUsedCategory?.color;
    return color
      ? { text: colorCalculationForeground(color), background: colorCalculationBackground(color) }
      : undefined;
  });

  readonly categoryCountLabel = computed(() => {
    const count = this.summary()?.mostUsedCategory?.count ?? 0;
    return count === 1 ? '1 expense' : `${count} expenses`;
  });
}
