import { httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { CardSummary } from './summary.model';
import { environment } from '../../environments/environment';
import { SelectedYearMonthService } from '../shared/selected-year-month/selected-year-month';
import { AuthService } from '../auth/auth';

@Service()
export class SummaryService {
  private readonly selectedYearMonthService = inject(SelectedYearMonthService);
  private readonly authService = inject(AuthService);

  readonly summary = computed(() => {
    const resource = this.getSummary;
    return resource.hasValue() ? resource.value() : undefined;
  });

  //--------------- HTTP GET ---------------
  getSummary = httpResource<CardSummary>(() => {
    const yearMonth = this.selectedYearMonthService.yearMonth();
    if (!yearMonth || !this.authService.userId()) return;
    return { url: `${environment.apiUrl}/summary`, params: { yearMonth } };
  });
  //--------------- HTTP GET ---------------
}
