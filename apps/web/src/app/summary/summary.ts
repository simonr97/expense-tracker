import { httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { CardSummary } from './summary.model';
import { environment } from '../../environments/environment';
import { SelectedYearMonthService } from '../shared/selected-year-month/selected-year-month';
import { AuthService } from '../auth/auth';
import { ExpensesService } from '../expenses/expenses';

@Service()
export class SummaryService {
  private readonly selectedYearMonthService = inject(SelectedYearMonthService);
  private readonly authService = inject(AuthService);
  private readonly expensesService = inject(ExpensesService);

  readonly summary = computed(() => {
    const resource = this.getSummary;
    return resource.hasValue() ? resource.value() : undefined;
  });

  // Both count the date range too: it gives the month this summary needs (see ExpensesService).
  readonly summaryLoading = computed(() => {
    const resource = this.getSummary;
    return (
      this.expensesService.dateRangeLoading() || (resource.isLoading() && !resource.hasValue())
    );
  });
  readonly summaryError = computed(
    () => this.expensesService.getDateRange.error() ?? this.getSummary.error(),
  );

  reloadSummary() {
    const range = this.expensesService.getDateRange;
    if (range.error()) range.reload();
    else this.getSummary.reload();
  }

  //--------------- HTTP GET ---------------
  getSummary = httpResource<CardSummary>(() => {
    const yearMonth = this.selectedYearMonthService.yearMonth();
    if (!yearMonth || !this.authService.userId()) return;
    return { url: `${environment.apiUrl}/summary`, params: { yearMonth } };
  });
  //--------------- HTTP GET ---------------
}
