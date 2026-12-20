import { Expense } from '../../expenses/expenses.model';
import { groupByDay } from './expenses-by-day';

// Only the fields this function reads. 15:00Z is noon in Argentina, far from a change of day.
function expense(day: string, amount: string, currency: 'ARS' | 'USD' = 'ARS'): Expense {
  return { amount, currency, date: `${day}T15:00:00.000Z` } as Expense;
}

describe('groupByDay', () => {
  it('returns every day of the month, with 0 where there are no expenses', () => {
    const result = groupByDay([expense('2026-11-10', '500')], 'ARS', '2026-11');

    expect(result.map(({ day }) => day)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
    expect(result.filter(({ total }) => total > 0)).toEqual([{ day: 10, total: 500 }]);
  });

  it('knows how long each month is', () => {
    expect(groupByDay([], 'ARS', '2026-12')).toHaveLength(31);
    expect(groupByDay([], 'ARS', '2026-02')).toHaveLength(28);
    expect(groupByDay([], 'ARS', '2028-02')).toHaveLength(29);
  });

  it('adds up the expenses of the same day', () => {
    const expenses = [
      expense('2026-11-01', '100'),
      expense('2026-11-30', '40'),
      expense('2026-11-01', '50'),
    ];
    const result = groupByDay(expenses, 'ARS', '2026-11');

    expect(result[0]).toEqual({ day: 1, total: 150 });
    expect(result[29]).toEqual({ day: 30, total: 40 });
  });

  // 0.1 + 0.2 is 0.30000000000000004 without adding in cents.
  it('adds up cents exactly', () => {
    const result = groupByDay(
      [expense('2026-11-05', '0.1'), expense('2026-11-05', '0.2')],
      'ARS',
      '2026-11',
    );

    expect(result[4].total).toBe(0.3);
  });

  // The other currency goes first: a return instead of a continue would lose everything after it.
  it('skips the other currency and keeps going', () => {
    const expenses = [expense('2026-11-05', '15', 'USD'), expense('2026-11-05', '100')];

    expect(groupByDay(expenses, 'ARS', '2026-11')[4].total).toBe(100);
    expect(groupByDay(expenses, 'USD', '2026-11')[4].total).toBe(15);
  });

  // 01:00Z is 22:00 of the day before in Argentina.
  it('uses the day in Argentina', () => {
    const late = { ...expense('2026-11-06', '100'), date: '2026-11-06T01:00:00.000Z' };
    const result = groupByDay([late], 'ARS', '2026-11');

    expect(result[4].total).toBe(100);
    expect(result[5].total).toBe(0);
  });
});
