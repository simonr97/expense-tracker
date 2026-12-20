import { Component, computed, effect, ElementRef, inject, linkedSignal, model, signal, viewChild } from '@angular/core';
import { ExpensesService } from '../../expenses/expenses';
import { IconRenderer } from '../../shared/icon-renderer/icon-renderer';
import { MonthOption } from '../shell.model';

const monthFormatter = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' });

@Component({
  selector: 'app-month-selector',
  imports: [IconRenderer],
  templateUrl: './month-selector.html',
  styleUrl: './month-selector.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'isOpen.set(false)',
  },
})
export class MonthSelector {

  private readonly expensesService = inject(ExpensesService)

  private readonly expensesDateRange = this.expensesService.expensesDateRange;

  isOpen = signal(false);

  // Keyboard (listbox pattern): focus moves to the open list, the arrows move the active option
  // (aria-activedescendant), Enter / Space pick it, Escape closes; both return focus to the trigger.
  activeIndex = signal(0);
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');
  private readonly listbox = viewChild<ElementRef<HTMLUListElement>>('listbox');

  yearMonth = model<string | undefined>(undefined);

  formattedMaxDate = computed(() => {
  const max = this.expensesDateRange()?.max;
  return max ? new Date(max) : null;
  });

  formattedMinDate = computed(() => {
  const min = this.expensesDateRange()?.min;
  return min ? new Date(min) : null;
  });

  totalMonth = computed(()=>{
    const max = this.formattedMaxDate();
    const min = this.formattedMinDate();

    if(!max || !min) {
      return null;
    }
    else{
      return (max.getFullYear() - min.getFullYear()) * 12 + (max.getMonth() - min.getMonth())
    }
  });

  allDates = computed(()=>{
    const max = this.formattedMaxDate();
    const min = this.formattedMinDate();
    const months = this.totalMonth()
    let dates = [];
    if(months === null || !max || !min) return null;
    for (let i = 0; i <= months; i++) {
      dates.push(new Date(min.getFullYear(), min.getMonth()+i,1))
    }
    return dates;
  })

  monthOptions = computed(()=>{
    const dates = this.allDates()
    if(!dates?.length) return [];
    return [...dates].reverse().map(date => ({ date, label: monthFormatter.format(date), yearMonth: this.createYearMonth(date) }))
  })

  // Keeps the user's month if it still exists after a reload; otherwise falls back to the most recent one.
  selectedMonth = linkedSignal<MonthOption[], MonthOption | null>({
    source: this.monthOptions,
    computation: (options, previous) => {
      const previousTime = previous?.value?.date.getTime();
      return options.find(option => option.date.getTime() === previousTime) ?? options[0] ?? null;
    },
  });

  protected readonly loading = this.expensesService.dateRangeLoading;

  // Without a month: either the date range failed or the account has no expenses yet.
  protected readonly monthLabel = computed(() => {
    const month = this.selectedMonth();
    if (month) return month.label;
    return this.expensesService.expensesError() ? 'Month unavailable' : 'No expenses';
  });

  toggle(){
    if (!this.isOpen()) this.activeIndex.set(Math.max(this.calculateSelectedMonthIndex(), 0));
    this.isOpen.update(open => !open);
  }

  select(option: MonthOption){
    this.selectedMonth.set(option);
    this.isOpen.set(false);
    this.focusTrigger();
  }

  // Arrow keys on the closed trigger open the list (Enter / Space already do it through click).
  onTriggerKeydown(event: KeyboardEvent){
    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && !this.isOpen()) {
      event.preventDefault();
      this.toggle();
    }
  }

  onListboxKeydown(event: KeyboardEvent){
    const last = this.monthOptions().length - 1;
    switch (event.key) {
      case 'ArrowDown':
        this.activeIndex.update(i => Math.min(i + 1, last));
        break;
      case 'ArrowUp':
        this.activeIndex.update(i => Math.max(i - 1, 0));
        break;
      case 'Home':
        this.activeIndex.set(0);
        break;
      case 'End':
        this.activeIndex.set(last);
        break;
      case 'Enter':
      case ' ': {
        const option = this.monthOptions()[this.activeIndex()];
        if (option) this.select(option);
        break;
      }
      case 'Escape':
        this.isOpen.set(false);
        this.focusTrigger();
        break;
      case 'Tab':
        // Close and let the focus move on.
        this.isOpen.set(false);
        return;
      default:
        return;
    }
    event.preventDefault();
  }

  private focusTrigger(){
    this.trigger()?.nativeElement.focus();
  }

  onDocumentClick(event: MouseEvent){
    const target = event.target as HTMLElement;
    if(!target.closest('app-month-selector')) this.isOpen.set(false);
  }

  calculateSelectedMonthIndex(){
    return this.monthOptions().findIndex((option)=>
      option.date.getTime() === this.selectedMonth()?.date.getTime()
    )
  }

  goToPreviousMonth(){
    const i = this.calculateSelectedMonthIndex()
    this.selectedMonth.set(this.monthOptions()[i+1])
  }

  goToNextMonth(){
    const i = this.calculateSelectedMonthIndex()
    this.selectedMonth.set(this.monthOptions()[i-1])
  }

  isOldestMonth = computed(()=>{
    return this.calculateSelectedMonthIndex() === this.monthOptions().length-1;
  })

  isLatestMonth = computed(()=>{
    return this.calculateSelectedMonthIndex() === 0;
  })

  createYearMonth(date:Date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`
  }

  constructor() {
    effect(()=>{
      this.yearMonth.set(this.selectedMonth()?.yearMonth)
    })

    // The list appears: it takes the focus, so the arrow keys work right away.
    effect(()=>{
      this.listbox()?.nativeElement.focus();
    })

    // Keep the active option visible in the scrolling list.
    effect(()=>{
      const index = this.activeIndex();
      this.listbox()?.nativeElement.querySelector(`#month-option-${index}`)?.scrollIntoView({ block: 'nearest' });
    })
  }
}
