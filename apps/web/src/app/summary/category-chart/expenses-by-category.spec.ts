import { Expense } from '../../expenses/expenses.model';
import { CategoryTotal, groupByCategory, limitCategories, mainCurrency } from './expenses-by-category';

// Only the fields these functions read; the rest of Expense doesn't matter here.
function expense(name: string, amount: string, currency: 'ARS' | 'USD' = 'ARS'): Expense {
  return {
    amount,
    currency,
    categoryId: `id-${name}`,
    category: { name, color: `color-${name}`, icon: `icon-${name}` },
  } as Expense;
}

// total and percentage are different on purpose, so a mix-up between them fails.
function categoryTotals(count: number): CategoryTotal[] {
  return Array.from({ length: count }, (_, index) => ({
    categoryId: `id-${index + 1}`,
    name: `Category ${index + 1}`,
    color: 'red',
    icon: 'car',
    total: (count - index) * 100,
    percentage: count - index,
  }));
}

describe('groupByCategory', () => {
  it('adds up the expenses of the same category', () => {
    const result = groupByCategory(
      [expense('Food', '50000'), expense('Car', '30000'), expense('Food', '10000')],
      'ARS',
    );

    expect(result.map(({ name, total }) => ({ name, total }))).toEqual([
      { name: 'Food', total: 60000 },
      { name: 'Car', total: 30000 },
    ]);
  });

  it('keeps the category data the chart draws', () => {
    expect(groupByCategory([expense('Food', '100')], 'ARS')).toEqual([
      {
        categoryId: 'id-Food',
        name: 'Food',
        color: 'color-Food',
        icon: 'icon-Food',
        total: 100,
        percentage: 100,
      },
    ]);
  });

  // The other currency goes first: a return instead of a continue would lose everything after it.
  it('skips the other currency and keeps going', () => {
    const expenses = [expense('Games', '15', 'USD'), expense('Food', '100'), expense('Car', '50')];

    expect(groupByCategory(expenses, 'ARS').map((category) => category.name)).toEqual(['Food', 'Car']);
    expect(groupByCategory(expenses, 'USD').map((category) => category.name)).toEqual(['Games']);
  });

  it('sorts from biggest to smallest', () => {
    const result = groupByCategory(
      [expense('Small', '10'), expense('Big', '300'), expense('Medium', '90')],
      'ARS',
    );

    expect(result.map((category) => category.name)).toEqual(['Big', 'Medium', 'Small']);
  });

  it('gives each category its share of the total', () => {
    const result = groupByCategory([expense('Food', '75'), expense('Car', '25')], 'ARS');

    expect(result.map((category) => category.percentage)).toEqual([75, 25]);
  });

  // 0.1 + 0.2 is 0.30000000000000004 in JavaScript: the sum has to be done in cents.
  it('adds cents without rounding errors', () => {
    const [food] = groupByCategory([expense('Food', '0.1'), expense('Food', '0.2')], 'ARS');

    expect(food.total).toBe(0.3);
  });

  it('keeps two categories with the same name apart', () => {
    const other: Expense = { ...expense('Food', '50'), categoryId: 'another-id' };

    expect(groupByCategory([expense('Food', '100'), other], 'ARS')).toHaveLength(2);
  });

  it('returns an empty list when there is nothing in that currency', () => {
    expect(groupByCategory([], 'ARS')).toEqual([]);
    expect(groupByCategory([expense('Food', '100')], 'USD')).toEqual([]);
  });
});

describe('mainCurrency', () => {
  it('picks the currency with more expenses', () => {
    expect(mainCurrency([expense('A', '1'), expense('B', '1'), expense('C', '1', 'USD')])).toBe('ARS');
    expect(mainCurrency([expense('A', '1'), expense('B', '1', 'USD'), expense('C', '1', 'USD')])).toBe('USD');
  });

  it('counts expenses, not amounts', () => {
    expect(mainCurrency([expense('A', '999999'), expense('B', '1', 'USD'), expense('C', '1', 'USD')])).toBe('USD');
  });

  it('picks USD when the month only has USD', () => {
    expect(mainCurrency([expense('A', '1', 'USD')])).toBe('USD');
  });

  it('falls back to ARS on a tie or an empty month', () => {
    expect(mainCurrency([expense('A', '1'), expense('B', '1', 'USD')])).toBe('ARS');
    expect(mainCurrency([])).toBe('ARS');
  });
});

describe('limitCategories', () => {
  it('leaves up to 6 categories as they are', () => {
    const six = categoryTotals(6);

    expect(limitCategories(six)).toEqual(six);
    expect(limitCategories([])).toEqual([]);
  });

  it('keeps the first 5 and groups the rest in one row', () => {
    const seven = categoryTotals(7);
    const result = limitCategories(seven);

    expect(result).toHaveLength(6);
    expect(result.slice(0, 5)).toEqual(seven.slice(0, 5));
    expect(result[5].name).toBe('2 more');
  });

  it('adds up the totals and the shares of the grouped ones', () => {
    // 12 categories: the last 7 have totals 700…100 and shares 7…1.
    const more = limitCategories(categoryTotals(12))[5];

    expect(more.name).toBe('7 more');
    expect(more.total).toBe(2800);
    expect(more.percentage).toBe(28);
  });

  it('does not change the list it receives', () => {
    const seven = categoryTotals(7);
    limitCategories(seven);

    expect(seven).toEqual(categoryTotals(7));
  });
});
