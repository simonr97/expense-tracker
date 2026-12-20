import { SelectedYearMonthService } from '../shared/selected-year-month/selected-year-month';
import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, linkedSignal, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { Expense, ExpenseDateRange, ExpenseFormModel } from './expenses.model';
import { AuthService } from '../auth/auth';

@Service()
export class ExpensesService {
  private readonly http = inject(HttpClient);

  private readonly authService = inject(AuthService);

  private readonly selectedYearMonthService = inject(SelectedYearMonthService);

  // Selected grid row. Set by hand when a row is clicked; cleared when the signed-in user changes,
  // so a new account never starts with the previous account's selection.
  private readonly selectedRowId = linkedSignal<string | null, string | undefined>({
    source: this.authService.userId,
    computation: () => undefined,
  });
  readonly selectedId = this.selectedRowId.asReadonly();

  modifySelectedRowId = (id: string | undefined) => this.selectedRowId.set(id);

  readonly expensesOfMonth = computed(() => {
    const resource = this.getExpensesByYearMonth;
    return resource.hasValue() ? resource.value() : [];
  });

  selectExpense = computed(() => {
    const id = this.selectedRowId();
    return this.expensesOfMonth().find((e) => e.id === id) ?? undefined;
  });

  //--------------- HTTP GET ---------------
  //getExpenses = httpResource<Expense[]>(()=>`${environment.apiUrl}/expenses`)

  // Each resource reads userId even though the URL doesn't use it (the server knows the user from the
  // session cookie). Reading it makes the user a dependency: with no user the resource requests nothing and
  // drops its data; when the user changes it requests again. Without it, data from the previous account
  // stays in memory after signing out. Don't remove it as "unused".

  getDateRange = httpResource<ExpenseDateRange>(() => {
    if (!this.authService.userId()) return;
    return `${environment.apiUrl}/expenses/date-range`;
  });

  getExpensesByYearMonth = httpResource<Expense[]>(() => {
    const yearMonth = this.selectedYearMonthService.yearMonth();
    if (!yearMonth || !this.authService.userId()) return;
    return { url: `${environment.apiUrl}/expenses/by-year-month`, params: { yearMonth } };
  });
  //--------------- HTTP GET ---------------

  //--------------- HTTP POST ---------------
  postExpense(newExpense: ExpenseFormModel) {
    return this.http.post<Expense>(`${environment.apiUrl}/expenses`, newExpense);
  }
  //--------------- HTTP POST ---------------

  //--------------- HTTP DELETE ---------------
  deleteExpense(id: string) {
    return this.http.delete<Expense>(`${environment.apiUrl}/expenses/${id}`);
  }
  //--------------- HTTP DELETE ---------------

  //--------------- HTTP PATCH ---------------
  updateExpense(id: string, updateExpense: ExpenseFormModel) {
    return this.http.patch<Expense>(`${environment.apiUrl}/expenses/${id}`, updateExpense);
  }
  //--------------- HTTP PATCH ---------------
}
