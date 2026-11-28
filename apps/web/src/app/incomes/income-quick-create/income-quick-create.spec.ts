import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { DialogRef } from '@angular/cdk/dialog';

import { IncomeQuickCreate } from './income-quick-create';

describe('IncomeQuickCreate', () => {
  let component: IncomeQuickCreate;
  let fixture: ComponentFixture<IncomeQuickCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncomeQuickCreate],
      // The form lives inside a CDK dialog and its services load data over HTTP:
      // provide a stand-in DialogRef and a fake HTTP backend (no real requests).
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DialogRef, useValue: { close: () => undefined } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IncomeQuickCreate);
    component = fixture.componentInstance;
    // Render once without waiting for the stability: the httpResource requests stay pending
    // on the testing backend (nothing answers them), so whenStable() would never resolve.
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
