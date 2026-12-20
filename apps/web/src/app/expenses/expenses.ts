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

  readonly expensesDateRange = computed(() => {
    const resource = this.getDateRange;
    return resource.hasValue() ? resource.value() : undefined;
  });

  // The month comes from the date range, so its expenses can't be requested until the range arrives. Loading and
  // error count both requests: while the range is on its way, or if it fails, the month isn't empty: it is unknown.
  // First load only; in a reload() the old data stays on screen.
  readonly dateRangeLoading = computed(
    () => this.getDateRange.isLoading() && !this.getDateRange.hasValue(),
  );
  readonly expensesLoading = computed(() => {
    const resource = this.getExpensesByYearMonth;
    return this.dateRangeLoading() || (resource.isLoading() && !resource.hasValue());
  });
  readonly expensesError = computed(
    () => this.getDateRange.error() ?? this.getExpensesByYearMonth.error(),
  );

  // Requests again what failed. When the range arrives, it sets the month and that requests the expenses.
  reloadExpenses() {
    if (this.getDateRange.error()) this.getDateRange.reload();
    else this.getExpensesByYearMonth.reload();
  }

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
