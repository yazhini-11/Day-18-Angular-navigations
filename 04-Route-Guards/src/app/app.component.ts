import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <a routerLink="/admin" routerLinkActive="active">Admin Dashboard</a>
      <a routerLink="/employee-form" routerLinkActive="active">Employee form</a>
      @if (auth.role(); as role) {
        <span>Signed in as {{ role }}</span>
        <button type="button" (click)="logout()">Log out</button>
      }
    </header>
    <main><router-outlet /></main>
  `,
})
export class AppComponent {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  async logout(): Promise<void> {
    // Navigate first so the unsaved-changes guard can cancel the logout
    if (await this.router.navigate(['/login'])) this.auth.logout();
  }
}
