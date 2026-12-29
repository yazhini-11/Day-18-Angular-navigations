import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-employee-details',
  imports: [RouterLink],
  template: `
    @if (employee(); as e) {
      <span class="avatar big" aria-hidden="true">{{ e.name.charAt(0) }}</span>
      <h1>{{ e.name }}</h1>
      <p>ID: {{ e.id }}</p>
      <p>Department: {{ e.department }}</p>
      <p>Role: {{ e.role }}</p>
      <button type="button" (click)="edit(e.id)">Edit employee</button>
    } @else {
      <h1>Employee not found</h1>
    }
    <p><a routerLink="/employees">Back to list</a></p>
  `,
})
export class EmployeeDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(EmployeeService);

  private readonly params = toSignal(this.route.paramMap);
  readonly employee = computed(() => this.service.getById(Number(this.params()?.get('id'))));

  edit(id: number): void {
    this.router.navigate(['/employees', id, 'edit']);
  }
}
