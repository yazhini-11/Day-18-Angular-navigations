import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1>404: Page not found</h1>
    <p>There is no page at this address.</p>
    <a routerLink="/home">Go to Home</a>
  `,
})
export class NotFoundComponent {}
