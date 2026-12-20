import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AgCharts } from 'ag-charts-angular';
import { CategoryChart } from '../../summary/category-chart/category-chart';
import { DailyChart } from '../../summary/daily-chart/daily-chart';

import { Layout } from './layout';

describe('Layout', () => {
  let component: Layout;
  let fixture: ComponentFixture<Layout>;

  beforeEach(async () => {
    TestBed.overrideComponent(CategoryChart, {
      remove: { imports: [AgCharts] },
      add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] },
    });
    TestBed.overrideComponent(DailyChart, {
      remove: { imports: [AgCharts] },
      add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] },
    });
    await TestBed.configureTestingModule({
      imports: [Layout],
      // The shell renders the grid, topbar and panels, whose services load data over HTTP:
      // fake HTTP backend (no real requests) and an empty router for the inner outlet.
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Layout);
    component = fixture.componentInstance;
    // Render once without waiting for the stability: the httpResource requests stay pending
    // on the testing backend (nothing answers them), so whenStable() would never resolve.
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
