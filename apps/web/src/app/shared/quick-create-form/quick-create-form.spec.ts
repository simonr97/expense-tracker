import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EMPTY } from 'rxjs';

import { QuickCreateForm } from './quick-create-form';

describe('QuickCreateForm', () => {
  let component: QuickCreateForm;
  let fixture: ComponentFixture<QuickCreateForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuickCreateForm],
    }).compileComponents();

    fixture = TestBed.createComponent(QuickCreateForm);
    component = fixture.componentInstance;
    // saveNew is required: a stand-in that never emits is enough to render the form.
    fixture.componentRef.setInput('label', 'Account');
    fixture.componentRef.setInput('saveNew', () => EMPTY);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
