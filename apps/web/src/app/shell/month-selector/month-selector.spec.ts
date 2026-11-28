import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { MonthSelector } from './month-selector';

describe('MonthSelector', () => {
  let component: MonthSelector;
  let fixture: ComponentFixture<MonthSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthSelector],
      // The month selector loads the expenses date range over HTTP. The testing backend
      // keeps the test from calling a real API (none runs in CI).
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(MonthSelector);
    component = fixture.componentInstance;
    // Render once: the request stays pending on the testing backend, so whenStable()
    // would wait for it forever.
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
