import { Component, inject } from '@angular/core';
import { ChartCurrencyService } from '../chart-currency/chart-currency';

@Component({
  selector: 'app-currency-toggle',
  imports: [],
  templateUrl: './currency-toggle.html',
  styleUrl: './currency-toggle.css',
  // Takes no room in the card when the month has a single currency.
  host: { class: 'shrink-0 empty:hidden' },
})
export class CurrencyToggle {
  protected readonly chartCurrencyService = inject(ChartCurrencyService);

  protected readonly currencies = ['ARS', 'USD'] as const;
}
