import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Income, IncomesForm } from './incomes.model';
import { environment } from '../../environments/environment';
import { AuthService } from '../auth/auth';

@Service()
export class IncomesService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);

  //--------------- HTTP GET ---------------
  getIncomes = httpResource<Income[]>(() => {
    if (!this.authService.userId()) return;
    return `${environment.apiUrl}/incomes`;
  });
  //--------------- HTTP GET ---------------

  //--------------- HTTP POST ---------------
  postIncomes(newIncome: IncomesForm) {
    return this.http.post<Income>(`${environment.apiUrl}/incomes`, newIncome);
  }
  //--------------- HTTP POST ---------------
}
