import { Component, computed, effect, inject, signal } from '@angular/core';
import { ExpensesService } from '../expenses';
import {
  ClientSideRowModelModule,
  ColDef,
  ModuleRegistry,
  RowSelectionModule,
  RowSelectionOptions,
  themeQuartz,
  SelectionChangedEvent,
  GetRowIdParams,
  GridApi,
  GridReadyEvent,
  CellStyleModule,
  LocaleModule,
} from 'ag-grid-community';
import { AgGridAngular } from 'ag-grid-angular';
import { CategoryBadgeCellRenderer } from './category-badge-cell-renderer/category-badge-cell-renderer';
import { Expense } from '../expenses.model';
import { StatusBadgeCellRenderer } from './status-badge-cell-renderer/status-badge-cell-renderer';
import { formatAmount, formatDate } from '../../shared/field-formatter';
import { IconRenderer } from '../../shared/icon-renderer/icon-renderer';

ModuleRegistry.registerModules([
  ClientSideRowModelModule,
  RowSelectionModule,
  CellStyleModule,
  LocaleModule,
]);

// Row and header heights in rem: the theme below and the grid height (gridHeightRem) both read them.
const ROW_HEIGHT_REM = 2.75;
const HEADER_HEIGHT_REM = 2.625;
// Room for the loading / "no rows" overlay when the month has few expenses.
const MIN_VISIBLE_ROWS = 4;
// Slack for the horizontal scrollbar, which appears when the columns don't fit the width.
const SCROLLBAR_SLACK_REM = 1;

const gastoProGridTheme = themeQuartz.withParams({
  // Colors read the design tokens (AG Grid passes a string straight into its CSS), so the grid follows the light /
  // dark theme with no extra code (design system: "Tema oscuro").
  backgroundColor: 'var(--color-bg-surface)',
  chromeBackgroundColor: 'var(--color-bg-surface-soft)',
  borderColor: 'var(--color-border-light)',
  rowHoverColor: 'var(--color-bg-hover)',
  // primary-selected: same as every other selected element (primary-soft was indistinguishable from hover).
  selectedRowBackgroundColor: 'var(--color-primary-selected)',
  foregroundColor: 'var(--color-text-primary)',
  // The page's light / dark scheme, for the scrollbars: by default AG Grid keeps them light.
  browserColorScheme: 'inherit',
  fontFamily: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'sans-serif'],
  // rem (13 / 44 / 42px at a 16px root) so the grid scales with the fluid root like the rest of the UI.
  fontSize: '0.8125rem',
  rowHeight: `${ROW_HEIGHT_REM}rem`,
  headerHeight: `${HEADER_HEIGHT_REM}rem`,
  // The grid sits inside a parent card, which already provides the border.
  wrapperBorder: false,
});

@Component({
  selector: 'app-expenses-grid',
  imports: [AgGridAngular, IconRenderer],
  templateUrl: './expenses-grid.html',
  styleUrl: './expenses-grid.css',
})
export class ExpensesGrid {
  private readonly expensesService = inject(ExpensesService);
  private readonly gridApi = signal<GridApi | undefined>(undefined);

  onGridReady(event: GridReadyEvent) {
    this.gridApi.set(event.api);
  }

  // Also in a reload, unlike the charts: the overlay covers the rows until the new ones arrive.
  protected readonly loading = computed(
    () =>
      this.expensesService.expensesLoading() ||
      this.expensesService.getExpensesByYearMonth.isLoading(),
  );
  protected readonly error = this.expensesService.expensesError;
  expensesOfMonth = this.expensesService.expensesOfMonth;

  protected readonly gridTheme = gastoProGridTheme;

  // Height that fits every row (at least MIN_VISIBLE_ROWS). The layout caps it at the space left in the column.
  protected readonly gridHeightRem = computed(() => {
    const rows = Math.max(this.expensesOfMonth().length, MIN_VISIBLE_ROWS);
    return HEADER_HEIGHT_REM + rows * ROW_HEIGHT_REM + SCROLLBAR_SLACK_REM;
  });

  // Same wording as the month band, instead of AG Grid's "No Rows To Show".
  protected readonly localeText = { noRowsToShow: 'No expenses this month' };

  rowId = (params: GetRowIdParams<Expense>) => params.data.id;

  columnDefs: ColDef<Expense>[] = [
    { field: 'description' },
    {
      field: 'amount',
      // Wide enough for "US$ 1.234.567,89": AG Grid cuts what doesn't fit with "…", and a cut amount is false data.
      minWidth: 160,
      valueGetter: (p) => (p.data ? Number(p.data.amount) : null),
      valueFormatter: (p) => (p.data ? formatAmount(p.data.amount, p.data.currency) : ''),
    },
    {
      field: 'date',
      valueFormatter: (p) => (p.value ? formatDate(p.value) : ''),
    },
    { field: 'notes' },
    {
      field: 'status',
      cellRenderer: StatusBadgeCellRenderer,
    },
    { field: 'account.name', headerName: 'Account' },
    {
      field: 'category',
      valueFormatter: (p) => p.value?.name ?? '',
      headerName: 'Category',
      cellRenderer: CategoryBadgeCellRenderer,
    },
    {
      field: 'merchant.name',
      headerName: 'Paid To',
    },
    {
      field: 'paymentMethod.name',
      headerName: 'Payment Method',
    },
  ];

  // Relative widths that fill the card; below minWidth the grid scrolls horizontally instead of squeezing columns.
  defaultColDef: ColDef = { flex: 1, minWidth: 120 };

  rowSelection: RowSelectionOptions = {
    mode: 'singleRow',
    // No checkbox column: it suggested multi-select and bulk actions that don't exist. Click or keyboard on the row.
    checkboxes: false,
    enableClickSelection: true,
  };

  onSelectionChanged(event: SelectionChangedEvent) {
    const [selectedRow] = event.api.getSelectedRows();
    this.expensesService.modifySelectedRowId(selectedRow?.id);
  }

  constructor() {
    effect(() => {
      const api = this.gridApi();
      const id = this.expensesService.selectedId();
      if (api && !id) api.deselectAll();
    });
  }
}
