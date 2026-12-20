import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgCharts } from 'ag-charts-angular';

import { DailyChart } from './daily-chart';

describe('DailyChart', () => {
  let component: DailyChart;
  let fixture: ComponentFixture<DailyChart>;

  beforeEach(async () => {
    // The test DOM has no canvas, so <ag-charts> is left as an empty tag.
    TestBed.overrideComponent(DailyChart, {
      remove: { imports: [AgCharts] },
      add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] },
    });

    await TestBed.configureTestingModule({
      imports: [DailyChart],
    }).compileComponents();

    fixture = TestBed.createComponent(DailyChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
