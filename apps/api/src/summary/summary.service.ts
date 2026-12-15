import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { DateRange } from '../common/argentina-date';
import { Currency, Prisma } from '../../generated/prisma/client';

// A groupBy row: one currency and the sum of its amounts.
interface CurrencySum {
  currency: Currency;
  _sum: { amount: Prisma.Decimal | null };
}

// Rows of a user within a date range. Shared by every query of the summary.
interface MonthFilter {
  userId: string;
  date: { gte: Date; lt: Date };
}

export interface CurrencyTotal {
  currency: Currency;
  total: number;
}

export interface MostUsedCategory {
  id: string;
  name: string;
  color: string;
  icon: string;
  count: number;
}

// Grouped by card. Each list has one entry per currency with movements; a currency
// with none is missing, never 0. Percentages and the net balance are left to the client.
export interface CardSummary {
  expenses: { current: CurrencyTotal[]; previous: CurrencyTotal[] };
  incomes: { current: CurrencyTotal[]; previous: CurrencyTotal[] };
  mostUsedCategory: MostUsedCategory | null;
}

@Injectable()
export class SummaryService {
  constructor(private readonly prisma: PrismaService) {}

  async getCardSummary(
    currentMonth: DateRange,
    previousMonth: DateRange,
    userId: string,
  ): Promise<CardSummary> {
    const current = this.monthFilter(currentMonth, userId);
    const previous = this.monthFilter(previousMonth, userId);

    // Independent queries: run them at the same time instead of one after the other.
    const [
      expensesCurrent,
      expensesPrevious,
      incomesCurrent,
      incomesPrevious,
      mostUsedCategory,
    ] = await Promise.all([
      this.prisma.expense.groupBy({
        by: ['currency'],
        where: current,
        _sum: { amount: true },
      }),
      this.prisma.expense.groupBy({
        by: ['currency'],
        where: previous,
        _sum: { amount: true },
      }),
      this.prisma.income.groupBy({
        by: ['currency'],
        where: current,
        _sum: { amount: true },
      }),
      this.prisma.income.groupBy({
        by: ['currency'],
        where: previous,
        _sum: { amount: true },
      }),
      this.findMostUsedCategory(current),
    ]);

    return {
      expenses: {
        current: this.toCurrencyTotals(expensesCurrent),
        previous: this.toCurrencyTotals(expensesPrevious),
      },
      incomes: {
        current: this.toCurrencyTotals(incomesCurrent),
        previous: this.toCurrencyTotals(incomesPrevious),
      },
      mostUsedCategory,
    };
  }

  private monthFilter(range: DateRange, userId: string): MonthFilter {
    return { userId, date: { gte: range.start, lt: range.end } };
  }

  // Prisma's Decimal goes out as a number: Decimal(10,2) fits a double without losing cents.
  private toCurrencyTotals(rows: CurrencySum[]): CurrencyTotal[] {
    return rows.map((row) => ({
      currency: row.currency,
      total: row._sum.amount?.toNumber() ?? 0,
    }));
  }

  // The category with the most expenses in the month; ties go to the higher total.
  // The tie-break sums every currency together (rare case, accepted).
  // null when the month has no expenses.
  private async findMostUsedCategory(
    where: MonthFilter,
  ): Promise<MostUsedCategory | null> {
    const [winner] = await this.prisma.expense.groupBy({
      by: ['categoryId'],
      where,
      _count: { categoryId: true },
      _sum: { amount: true },
      orderBy: [
        { _count: { categoryId: 'desc' } },
        { _sum: { amount: 'desc' } },
      ],
      take: 1,
    });
    if (!winner) return null;

    const category = await this.prisma.category.findFirst({
      where: { id: winner.categoryId, userId: where.userId },
      select: { id: true, name: true, color: true, icon: true },
    });
    if (!category) return null;

    return { ...category, count: winner._count.categoryId };
  }
}
