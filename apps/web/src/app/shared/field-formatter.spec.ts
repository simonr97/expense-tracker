import { formatPercentage, formatShortAmount, formatShortCalendarDate } from './field-formatter';

describe('formatPercentage', () => {
  it('rounds to a whole number', () => {
    expect(formatPercentage(66.67)).toBe('67%');
    expect(formatPercentage(33.33)).toBe('33%');
  });

  it('shows "<1%" instead of 0% for a tiny share', () => {
    expect(formatPercentage(0.4)).toBe('<1%');
  });

  // Rounding before comparing would turn 0.99 into "1%".
  it('compares before rounding', () => {
    expect(formatPercentage(0.99)).toBe('<1%');
    expect(formatPercentage(1)).toBe('1%');
  });

  it('shows 100% for a single category', () => {
    expect(formatPercentage(100)).toBe('100%');
  });
});

describe('formatShortAmount', () => {
  // Intl separates with non-breaking spaces; \s matches them too.
  const short = (amount: number, currency: 'ARS' | 'USD') =>
    formatShortAmount(amount, currency).replace(/\s/g, ' ');

  it('shortens thousands and millions', () => {
    expect(short(30000, 'ARS')).toBe('$30 k');
    expect(short(1200000, 'USD')).toBe('US$1,2 M');
  });

  // Intl writes "2 K" but "30 k".
  it('always writes a lower case k', () => {
    expect(short(2000, 'USD')).toBe('US$2 k');
  });
});

describe('formatShortCalendarDate', () => {
  it('shows the month and the day, without moving to another day', () => {
    expect(formatShortCalendarDate('2026-11-05')).toBe('Nov 5');
    expect(formatShortCalendarDate('2026-12-31')).toBe('Dec 31');
  });
});
