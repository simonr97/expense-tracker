import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgCharts } from 'ag-charts-angular';

import { CategoryChart } from '../category-chart/category-chart';
import { DailyChart } from '../daily-chart/daily-chart';
import { ExpensesCharts } from './expenses-charts';

describe('ExpensesCharts', () => {
  let component: ExpensesCharts;
  let fixture: ComponentFixture<ExpensesCharts>;

  beforeEach(async () => {
    // The test DOM has no canvas, so <ag-charts> is left as an empty tag.
    TestBed.overrideComponent(CategoryChart, {
      remove: { imports: [AgCharts] },
      add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] },
    });
    TestBed.overrideComponent(DailyChart, {
      remove: { imports: [AgCharts] },
      add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] },
    });

    await TestBed.configureTestingModule({
      imports: [ExpensesCharts],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpensesCharts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
