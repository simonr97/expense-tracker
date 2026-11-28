import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { Expense } from '../expenses.model';

import { ExpenseDetail } from './expense-detail';

describe('ExpenseDetail', () => {
  let component: ExpenseDetail;
  let fixture: ComponentFixture<ExpenseDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseDetail);
    component = fixture.componentInstance;
    // Required inputs must have a value before the first render.
    const expense: Expense = {
      id: '00000000-0000-0000-0000-000000000001',
      description: 'Groceries',
      amount: '1500.00',
      notes: '',
      status: 'Completed',
      date: '2026-11-05T03:00:00.000Z',
      createdAt: '2026-11-05T12:00:00.000Z',
      updatedAt: '2026-11-05T12:00:00.000Z',
      category: { name: 'Food', color: '#EF4444', icon: 'utensils' },
      categoryId: 'category-id',
      account: { name: 'Santander' },
      accountId: 'account-id',
      merchant: { name: 'Carrefour' },
      merchantId: 'merchant-id',
      paymentMethod: { name: 'Cash' },
      paymentMethodId: 'payment-method-id',
      currency: 'ARS',
    };
    fixture.componentRef.setInput('expense', expense);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
