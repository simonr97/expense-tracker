import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExpensesGrid } from '../../expenses/expenses-grid/expenses-grid';
import { Sidebar } from '../sidebar/sidebar';
import { Topbar } from '../topbar/topbar';
import { ExpenseDetailPanel } from '../../expenses/expense-detail-panel/expense-detail-panel';
import { SummaryCards } from '../../summary/summary-cards/summary-cards';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, SummaryCards, ExpensesGrid, Sidebar, Topbar, ExpenseDetailPanel],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}
