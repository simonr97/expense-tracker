import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryAvatar } from './category-avatar';

describe('CategoryAvatar', () => {
  let component: CategoryAvatar;
  let fixture: ComponentFixture<CategoryAvatar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryAvatar],
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryAvatar);
    component = fixture.componentInstance;
    // Required inputs must have a value before the first render.
    fixture.componentRef.setInput('category', { name: 'Food', color: '#EF4444', icon: 'utensils' });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
