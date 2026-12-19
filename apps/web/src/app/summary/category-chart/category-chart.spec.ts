import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgCharts } from 'ag-charts-angular';

import { CategoryChart } from './category-chart';

describe('CategoryChart', () => {
  let component: CategoryChart;
  let fixture: ComponentFixture<CategoryChart>;

  beforeEach(async () => {
    // The test DOM has no canvas, so <ag-charts> is left as an empty tag.
    TestBed.overrideComponent(CategoryChart, {
      remove: { imports: [AgCharts] },
      add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] },
    });

    await TestBed.configureTestingModule({
      imports: [CategoryChart],
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
