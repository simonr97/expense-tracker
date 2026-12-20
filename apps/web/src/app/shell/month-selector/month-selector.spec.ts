import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthSelector } from './month-selector';
import { ExpensesService } from '../../expenses/expenses';
import { ExpenseDateRange } from '../../expenses/expenses.model';

describe('MonthSelector', () => {
  let component: MonthSelector;
  let fixture: ComponentFixture<MonthSelector>;
  let host: HTMLElement;

  // The selector only reads the expenses date range. A stub with three months (Dec, Nov, Oct 2026, most recent
  // first) keeps the test away from HTTP and the session.
  const expensesStub = {
    expensesDateRange: signal<ExpenseDateRange | undefined>(undefined),
    dateRangeLoading: signal(false),
    expensesError: signal<Error | undefined>(undefined),
  };

  const press = (element: Element, key: string) =>
    element.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));

  const render = async () => {
    fixture.detectChanges();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    // jsdom has no scrollIntoView; the component calls it to keep the active option visible.
    Element.prototype.scrollIntoView ??= () => undefined;

    expensesStub.expensesDateRange.set({ min: '2026-10-15T12:00:00Z', max: '2026-12-15T12:00:00Z' });
    expensesStub.dateRangeLoading.set(false);
    expensesStub.expensesError.set(undefined);

    await TestBed.configureTestingModule({
      imports: [MonthSelector],
      providers: [{ provide: ExpensesService, useValue: expensesStub }],
    }).compileComponents();

    fixture = TestBed.createComponent(MonthSelector);
    component = fixture.componentInstance;
    host = fixture.nativeElement;
    await render();
  });

  const trigger = () => host.querySelector<HTMLButtonElement>('button[aria-haspopup="listbox"]')!;
  const listbox = () => host.querySelector<HTMLElement>('[role="listbox"]');

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.yearMonth()).toBe('2026-12');
  });

  // "No expenses" is only true when the date range arrived and is empty.
  it('tells loading, failed and no expenses apart', async () => {
    expensesStub.expensesDateRange.set(undefined);
    expensesStub.dateRangeLoading.set(true);
    await render();
    expect(trigger().textContent?.trim()).toBe('Loading month');

    expensesStub.dateRangeLoading.set(false);
    expensesStub.expensesError.set(new Error('500'));
    await render();
    expect(trigger().textContent?.trim()).toBe('Month unavailable');

    expensesStub.expensesError.set(undefined);
    expensesStub.expensesDateRange.set({ min: null, max: null });
    await render();
    expect(trigger().textContent?.trim()).toBe('No expenses');
  });

  it('opens with ArrowDown, moves with the arrows and picks with Enter', async () => {
    trigger().focus();
    press(trigger(), 'ArrowDown');
    await render();

    expect(listbox()).toBeTruthy();
    expect(document.activeElement).toBe(listbox());
    expect(listbox()!.getAttribute('aria-activedescendant')).toBe('month-option-0');

    press(listbox()!, 'ArrowDown');
    await render();
    expect(listbox()!.getAttribute('aria-activedescendant')).toBe('month-option-1');

    press(listbox()!, 'Enter');
    await render();
    expect(listbox()).toBeNull();
    expect(component.yearMonth()).toBe('2026-11');
    expect(document.activeElement).toBe(trigger());
  });

  it('Home / End jump to the ends and the active option never leaves the list', async () => {
    press(trigger(), 'ArrowDown');
    await render();

    press(listbox()!, 'End');
    await render();
    expect(listbox()!.getAttribute('aria-activedescendant')).toBe('month-option-2');

    press(listbox()!, 'ArrowDown');
    await render();
    expect(listbox()!.getAttribute('aria-activedescendant')).toBe('month-option-2');

    press(listbox()!, 'Home');
    await render();
    expect(listbox()!.getAttribute('aria-activedescendant')).toBe('month-option-0');
  });

  it('Escape closes without changing the month and returns focus to the trigger', async () => {
    press(trigger(), 'ArrowDown');
    await render();
    press(listbox()!, 'ArrowDown');
    press(listbox()!, 'Escape');
    await render();

    expect(listbox()).toBeNull();
    expect(component.yearMonth()).toBe('2026-12');
    expect(document.activeElement).toBe(trigger());
  });
});
