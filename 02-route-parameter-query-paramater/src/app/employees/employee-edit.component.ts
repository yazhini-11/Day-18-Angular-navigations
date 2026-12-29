import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-employee-edit',
  imports: [RouterLink],
  template: `
    @if (employee; as e) {
      <h1>Edit employee {{ e.id }}</h1>
      <label>Name <input #name [value]="e.name" /></label>
      <label>Role <input #role [value]="e.role" /></label>
      <button type="button" (click)="save(name.value, role.value)">Save changes</button>
      <p><a [routerLink]="['/employees', e.id]">Cancel</a></p>
    } @else {
      <h1>Employee not found</h1>
      <a routerLink="/employees">Back to list</a>
    }
  `,
})
export class EmployeeEditComponent {
  private readonly router = inject(Router);
  private readonly service = inject(EmployeeService);
  readonly employee = this.service.getById(
    Number(inject(ActivatedRoute).snapshot.paramMap.get('id')),
  );

  save(name: string, role: string): void {
    if (!this.employee || !name.trim() || !role.trim()) return;
    this.service.update({ ...this.employee, name: name.trim(), role: role.trim() });
    this.router.navigate(['/employees', this.employee.id]);
  }
}
