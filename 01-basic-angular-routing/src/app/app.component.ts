import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav aria-label="Main">
      <a routerLink="/home" routerLinkActive="active" ariaCurrentWhenActive="page">Home</a>
      <a routerLink="/about" routerLinkActive="active" ariaCurrentWhenActive="page">About</a>
      <a routerLink="/services" routerLinkActive="active" ariaCurrentWhenActive="page">Services</a>
      <a routerLink="/contact" routerLinkActive="active" ariaCurrentWhenActive="page">Contact</a>
    </nav>
    <main>
      <router-outlet />
    </main>
  `,
  styles: `
    nav { display: flex; flex-wrap: wrap; gap: 0.25rem; padding: 0.75rem 1.5rem; background: #12343b; }
    a { color: #fff; text-decoration: none; padding: 0.5rem 1rem; border-bottom: 3px solid transparent; }
    a:hover { background: #1f4d57; }
    a.active { border-bottom-color: #f2b134; font-weight: 700; }
    main { padding: 2rem 1.5rem; max-width: 40rem; }
  `,
})
export class AppComponent {}
