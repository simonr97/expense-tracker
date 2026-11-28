import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { IncomePreview } from '../incomes.model';

import { IncomePreviewCard } from './income-preview-card';

describe('IncomePreviewCard', () => {
  let component: IncomePreviewCard;
  let fixture: ComponentFixture<IncomePreviewCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncomePreviewCard],
    }).compileComponents();

    fixture = TestBed.createComponent(IncomePreviewCard);
    component = fixture.componentInstance;
    // Required inputs must have a value before the first render.
    const formData: IncomePreview = {
      description: 'Salary',
      amount: 500000,
      currency: 'ARS',
      date: '2026-11-01',
      account: 'Santander',
    };
    fixture.componentRef.setInput('formData', formData);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
