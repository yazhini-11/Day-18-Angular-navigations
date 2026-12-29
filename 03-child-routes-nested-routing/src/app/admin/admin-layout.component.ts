import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <aside>
      <h2>Admin Panel</h2>
      <!-- Relative links: resolved from /admin -->
      <nav>
        @for (link of links; track link.path) {
          <a [routerLink]="link.path" routerLinkActive="active">{{ link.label }}</a>
        }
      </nav>
    </aside>
    <main><router-outlet /></main>
  `,
})
export class AdminLayoutComponent {
  readonly links = [
    { path: 'dashboard', label: 'Dashboard' },
    { path: 'users', label: 'Users' },
    { path: 'employees', label: 'Employees' },
    { path: 'settings', label: 'Settings' },
    { path: 'reports', label: 'Reports' },
  ];
}
