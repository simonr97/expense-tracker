import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { ICellRendererParams } from 'ag-grid-community';

import { StatusBadgeCellRenderer } from './status-badge-cell-renderer';

describe('StatusBadgeCellRenderer', () => {
  let component: StatusBadgeCellRenderer;
  let fixture: ComponentFixture<StatusBadgeCellRenderer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatusBadgeCellRenderer],
    }).compileComponents();

    fixture = TestBed.createComponent(StatusBadgeCellRenderer);
    component = fixture.componentInstance;
    // AG Grid calls agInit with the row before rendering; the test does the same.
    component.agInit({ data: { status: 'Completed' } } as ICellRendererParams);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
