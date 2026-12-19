import { formatPercentage } from './field-formatter';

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
