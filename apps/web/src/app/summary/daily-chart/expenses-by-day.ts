import { Expense } from '../../expenses/expenses.model';
import { formatISODate } from '../../shared/field-formatter';
import { CurrencyTotal } from '../summary.model';

export interface DayTotal {
  day: number;
  total: number;
}

export function groupByDay(
  expenses: Expense[],
  currency: CurrencyTotal['currency'],
  yearMonth: string,
): DayTotal[] {
  const [year, month] = yearMonth.split('-').map(Number);
  const daysInMonth = new Date(year, month, 0).getDate();
  const totalByDay: DayTotal[] = Array.from({ length: daysInMonth }, (_, index) => ({
    day: index + 1,
    total: 0,
  }));

  for (const expense of expenses) {
    if (expense.currency !== currency) continue;
    const cents = Math.round(Number(expense.amount) * 100);
    const day = Number(formatISODate(expense.date).split('-')[2]);
    totalByDay[day - 1].total += cents;
  }

  for (const day of totalByDay) {
    day.total /= 100;
  }

  return totalByDay;
}
