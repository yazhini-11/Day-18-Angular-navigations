import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink],
  template: `
    <h1>Meet the team</h1>

    <nav class="tiles" aria-label="Filter by department">
      <a routerLink="/employees" [class.on]="!department()">
        <strong>{{ service.employees().length }}</strong> Everyone
      </a>
      @for (d of departments; track d) {
        <a routerLink="/employees" [queryParams]="{ department: d }" [class.on]="d === department()">
          <strong>{{ count(d) }}</strong> {{ d }}
        </a>
      }
    </nav>

    <label>
      Search by name
      <input #search type="search" (input)="term.set(search.value)" />
    </label>

    <ul>
      @for (e of filtered(); track e.id) {
        <li>
          <span class="avatar" aria-hidden="true">{{ e.name.charAt(0) }}</span>
          <a [routerLink]="['/employees', e.id]">{{ e.name }}</a>
          {{ e.role }}
          <span class="badge">{{ e.department }}</span>
        </li>
      } @empty {
        <li>No matching employees. Try another name or department.</li>
      }
    </ul>
  `,
})
export class EmployeeListComponent {
  private readonly route = inject(ActivatedRoute);
  readonly service = inject(EmployeeService);

  readonly departments = ['Development', 'Testing', 'HR'];
  private readonly query = toSignal(this.route.queryParamMap);
  readonly department = computed(() => this.query()?.get('department') ?? '');
  readonly term = signal('');
  readonly filtered = computed(() =>
    this.service
      .employees()
      .filter((e) => !this.department() || e.department === this.department())
      .filter((e) => e.name.toLowerCase().includes(this.term().trim().toLowerCase())),
  );

  count(department: string): number {
    return this.service.employees().filter((e) => e.department === department).length;
  }
}
