import { Expense } from '../../expenses/expenses.model';
import { CurrencyTotal } from '../summary.model';

type Currency = CurrencyTotal['currency'];

export interface CategoryTotal {
  categoryId: string;
  total: number;
  percentage: number;
  name: string;
  color: string;
  icon: string;
}

export function groupByCategory(expenses: Expense[], currency: Currency): CategoryTotal[] {
  const totals = new Map<string, CategoryTotal>();

  for (const expense of expenses) {
    if (expense.currency !== currency) continue;
    const cents = Math.round(Number(expense.amount) * 100);
    const current = totals.get(expense.categoryId);
    if (!current) {
      totals.set(expense.categoryId, {
        categoryId: expense.categoryId,
        total: cents,
        percentage: 0,
        name: expense.category.name,
        color: expense.category.color,
        icon: expense.category.icon,
      });
    } else {
      current.total += cents;
    }
  }

  const categories = [...totals.values()];
  let grandTotal = 0;
  for (const category of categories) {
    grandTotal += category.total;
  }

  for (const category of categories) {
    category.percentage = (category.total / grandTotal) * 100;
    category.total = category.total / 100;
  }

  return categories.sort((a, b) => b.total - a.total);
}

export function mainCurrency(expenses: Expense[]): Currency {
  const countARS = expenses.filter((expense) => expense.currency === 'ARS').length;
  const countUSD = expenses.length - countARS;
  return countUSD > countARS ? 'USD' : 'ARS';
}

export function limitCategories(expenses: CategoryTotal[]): CategoryTotal[] {
  if (expenses.length <= 6) return expenses;

  const top = expenses.slice(0, 5);
  const rest = expenses.slice(5);

  return [
    ...top,
    {
      categoryId: 'more',
      total: rest.reduce((sum, category) => sum + category.total, 0),
      percentage: rest.reduce((sum, category) => sum + category.percentage, 0),
      name: `${rest.length} more`,
      color: 'var(--color-border-medium)',
      icon: 'ellipsis',
    },
  ];
}
