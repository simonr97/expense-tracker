import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { ICellRendererParams } from 'ag-grid-community';

import { CategoryBadgeCellRenderer } from './category-badge-cell-renderer';

describe('CategoryBadgeCellRenderer', () => {
  let component: CategoryBadgeCellRenderer;
  let fixture: ComponentFixture<CategoryBadgeCellRenderer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryBadgeCellRenderer],
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryBadgeCellRenderer);
    component = fixture.componentInstance;
    // AG Grid calls agInit with the row before rendering; the test does the same.
    component.agInit({ data: { category: { name: 'Food', color: '#EF4444', icon: 'utensils' } } } as ICellRendererParams);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
