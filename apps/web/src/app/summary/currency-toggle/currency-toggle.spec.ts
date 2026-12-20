import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurrencyToggle } from './currency-toggle';

describe('CurrencyToggle', () => {
  let component: CurrencyToggle;
  let fixture: ComponentFixture<CurrencyToggle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrencyToggle],
    }).compileComponents();

    fixture = TestBed.createComponent(CurrencyToggle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
