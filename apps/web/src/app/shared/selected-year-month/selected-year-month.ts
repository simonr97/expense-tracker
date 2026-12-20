import { Service, signal } from '@angular/core';

@Service()
export class SelectedYearMonthService {
  readonly yearMonth = signal<string | undefined>(undefined);
}
