import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { HasUnsavedChanges } from '../core/guards';

@Component({
  selector: 'app-employee-form',
  template: `
    @if (query()?.has('denied')) {
      <p class="warn" role="alert">Access denied: the Admin Dashboard needs the Admin role.</p>
    }
    <h1>Employee form</h1>
    <label>Name <input #name [value]="value()" (input)="value.set(name.value)" /></label>
    <button type="button" (click)="save()">Save changes</button>
    <p>{{ value() === saved() ? 'All changes saved.' : 'You have unsaved changes.' }}</p>
  `,
})
export class EmployeeFormComponent implements HasUnsavedChanges {
  readonly query = toSignal(inject(ActivatedRoute).queryParamMap);
  readonly value = signal('');
  readonly saved = signal('');

  save(): void {
    this.saved.set(this.value());
  }

  hasUnsavedChanges(): boolean {
    return this.value() !== this.saved();
  }
}
