import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
      <a routerLink="/admin" routerLinkActive="active">Admin</a>
      <a routerLink="/reports" routerLinkActive="active">Reports</a>
    </header>
    <main><router-outlet /></main>
  `,
})
export class AppComponent {}
