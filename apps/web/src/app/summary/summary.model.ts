export interface CurrencyTotal {
  currency: 'ARS' | 'USD';
  total: number;
}

export interface MostUsedCategory {
  id: string;
  name: string;
  color: string;
  icon: string;
  count: number;
}

export interface CurrentPreviousTotal {
  current: CurrencyTotal[];
  previous: CurrencyTotal[];
}

export interface CardSummary {
  expenses: CurrentPreviousTotal;
  incomes: CurrentPreviousTotal;
  mostUsedCategory: MostUsedCategory | null;
}
