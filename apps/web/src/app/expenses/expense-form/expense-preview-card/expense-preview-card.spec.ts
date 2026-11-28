import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { ExpensePreview } from '../../expenses.model';

import { ExpensePreviewCard } from './expense-preview-card';

describe('ExpensePreviewCard', () => {
  let component: ExpensePreviewCard;
  let fixture: ComponentFixture<ExpensePreviewCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpensePreviewCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpensePreviewCard);
    component = fixture.componentInstance;
    // Required inputs must have a value before the first render.
    const formData: ExpensePreview = {
      description: 'Groceries',
      amount: 1500,
      notes: '',
      status: 'Completed',
      date: '2026-11-05',
      category: { name: 'Food', color: '#EF4444', icon: 'utensils' },
      account: 'Santander',
      merchant: 'Carrefour',
      paymentMethod: 'Cash',
      currency: 'ARS',
    };
    fixture.componentRef.setInput('formData', formData);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
