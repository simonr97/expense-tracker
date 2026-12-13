import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExpensesGrid } from '../../expenses/expenses-grid/expenses-grid';
import { Sidebar } from '../sidebar/sidebar';
import { Topbar } from '../topbar/topbar';
import { ExpenseDetailPanel } from '../../expenses/expense-detail-panel/expense-detail-panel';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, ExpensesGrid, Sidebar, Topbar, ExpenseDetailPanel],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}
